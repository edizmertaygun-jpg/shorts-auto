#!/usr/bin/env python3
"""English voice-over (Piper, offline). Synthesises sentence by sentence and writes word timings.
python tools/tts_en.py <project> [--voice models/en_US-voice.onnx] [--speed 1.0]
Input: <project>/script.txt   Output: work/voice.wav, work/words.json, work/phrases.json, work/duration.json
Subtitles keep the script's own spelling (e.g. "1925", "$5,000"); only the spoken text is expanded."""
import argparse, json, os, re, wave, io
import numpy as np

ONES = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split()
TENS = "_ _ twenty thirty forty fifty sixty seventy eighty ninety".split()


def n2w(n):
    if n < 20: return ONES[n]
    if n < 100: return TENS[n // 10] + ("" if n % 10 == 0 else "-" + ONES[n % 10])
    if n < 1000: return ONES[n // 100] + " hundred" + ("" if n % 100 == 0 else " and " + n2w(n % 100))
    for div, name in ((10**9, "billion"), (10**6, "million"), (1000, "thousand")):
        if n >= div: return n2w(n // div) + " " + name + ("" if n % div == 0 else (" " if n % div >= 100 else " and ") + n2w(n % div))


def year(n):
    if 2000 <= n <= 2009: return "two thousand" + ("" if n == 2000 else " " + ONES[n % 10])
    hi, lo = divmod(n, 100)
    return n2w(hi) + (" hundred" if lo == 0 else " oh " + ONES[lo] if lo < 10 else " " + n2w(lo))


def speak(text):
    """digits -> words for the voice only"""
    text = re.sub(r"\$([\d,]+(?:\.\d+)?)(?:\s+(million|billion|thousand))?", lambda m: m.group(1) + (" " + m.group(2) if m.group(2) else "") + " dollars", text)
    text = re.sub(r"(\d+)%", r"\1 percent", text)
    def num(m):
        s = m.group(0); raw = s.replace(",", "")
        if "." in raw:
            a, b = raw.split("."); return n2w(int(a)) + " point " + " ".join(ONES[int(c)] for c in b)
        n = int(raw)
        if "," not in s and len(raw) == 4 and 1100 <= n <= 2099: return year(n)
        return n2w(n)
    text = re.sub(r"\d[\d,]*(?:\.\d+)?", num, text)
    return re.sub(r"(\d)(st|nd|rd|th)\b", r"\1", text)


def syl(w):
    w2 = speak(w).lower()
    groups = re.findall(r"[aeiouy]+", w2)
    n = len(groups) - (1 if w2.rstrip(".,!?;:'\"").endswith("e") and len(groups) > 1 else 0)
    return max(1, n)


def synth(voice, text, length_scale):
    sr = voice.config.sample_rate
    try:                                       # piper-tts >= 1.3
        from piper import SynthesisConfig
        chunks = list(voice.synthesize(text, syn_config=SynthesisConfig(length_scale=length_scale)))
        a = np.concatenate([c.audio_float_array for c in chunks])
        return a.astype(np.float32), sr
    except ImportError:                        # older API
        buf = io.BytesIO()
        with wave.open(buf, "wb") as wf: voice.synthesize(text, wf, length_scale=length_scale)
        buf.seek(0)
        with wave.open(buf) as wf: a = np.frombuffer(wf.readframes(wf.getnframes()), dtype=np.int16)
        return a.astype(np.float32) / 32768, sr


def main():
    ap = argparse.ArgumentParser(); ap.add_argument("proj")
    ap.add_argument("--voice", default=os.environ.get("EN_VOICE", "models/en_US-voice.onnx"))
    ap.add_argument("--speed", type=float, default=float(os.environ.get("EN_SPEED", "1.08")))
    a = ap.parse_args()
    from piper import PiperVoice
    v = PiperVoice.load(a.voice)
    txt = open(os.path.join(a.proj, "script.txt"), encoding="utf-8").read().strip()
    sents = [s for s in re.split(r"(?<=[.!?])\s+", txt) if s]
    LEAD, GAP = 0.4, 0.26
    pcs, words, t = [], [], LEAD
    for s in sents:
        au, sr = synth(v, speak(s), 1.0 / a.speed)
        nz = np.where(np.abs(au) > 0.012)[0]
        if len(nz): au = au[max(0, nz[0] - int(0.02 * sr)): nz[-1] + int(0.06 * sr)]
        L = len(au) / sr; pcs.append((t, au))
        ws = s.split(); wt = [syl(w) + 0.5 for w in ws]; tot = sum(wt); acc = 0
        for w, k in zip(ws, wt):
            s0 = t + L * acc / tot; acc += k; e0 = t + L * acc / tot
            words.append({"w": w, "s": round(s0, 3), "e": round(e0 - 0.02, 3)})
        t += L + GAP + (0.1 if s.endswith("?") else 0)
    dur = t - GAP + 0.9
    out = np.zeros(int(dur * sr) + sr, dtype=np.float32)
    for t0, au in pcs: i = int(t0 * sr); out[i:i + len(au)] += au
    out = out / max(1e-6, np.abs(out).max()) * 0.9
    w = os.path.join(a.proj, "work"); os.makedirs(w, exist_ok=True)
    with wave.open(os.path.join(w, "voice.wav"), "wb") as wf:
        wf.setnchannels(1); wf.setsampwidth(2); wf.setframerate(sr); wf.writeframes((out * 32767).astype(np.int16).tobytes())
    json.dump(words, open(os.path.join(w, "words.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=0)
    ph, cur = [], []
    for i, x in enumerate(words):
        cur.append(i)
        if re.search(r"[.!?…;:,]$", x["w"]) or i == len(words) - 1:
            ph.append({"text": " ".join(words[j]["w"] for j in cur), "s": words[cur[0]]["s"], "e": words[cur[-1]]["e"], "w0": cur[0], "w1": cur[-1]}); cur = []
    json.dump(ph, open(os.path.join(w, "phrases.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    json.dump({"duration": round(dur, 2)}, open(os.path.join(w, "duration.json"), "w"))
    print(f"voice: {len(sents)} sentences · {len(words)} words · {dur:.2f} s")


if __name__ == "__main__": main()
