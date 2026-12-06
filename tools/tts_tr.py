#!/usr/bin/env python3
"""Türkçe seslendirme (Piper, çevrimdışı). Cümle cümle sentezler, kelime zamanlarını yazar.
python tools/tts_tr.py <proje> [--voice models/tr_TR-fahrettin-medium.onnx] [--speed 1.0]
Girdi: <proje>/script.txt  Çıktı: work/voice.wav, work/words.json, work/phrases.json, work/duration.json"""
import argparse, json, os, re, wave, io
import numpy as np

VOW = set("aeıioöuüâîûAEIİOÖUÜÂÎÛ")
def syl(w):
    d = sum(c.isdigit() for c in w)
    return 2 * d + 1 if d else max(1, sum(c in VOW for c in w))

def synth(voice, text, length_scale):
    """piper-tts sürümleri arasında uyumlu: float32 numpy + örnekleme hızı döner"""
    sr = voice.config.sample_rate
    try:                                       # piper-tts >= 1.3
        from piper import SynthesisConfig
        chunks = list(voice.synthesize(text, syn_config=SynthesisConfig(length_scale=length_scale)))
        a = np.concatenate([c.audio_float_array for c in chunks])
        return a.astype(np.float32), sr
    except ImportError:                        # eski API
        buf = io.BytesIO()
        with wave.open(buf, "wb") as wf: voice.synthesize(text, wf, length_scale=length_scale)
        buf.seek(0)
        with wave.open(buf) as wf: a = np.frombuffer(wf.readframes(wf.getnframes()), dtype=np.int16)
        return a.astype(np.float32) / 32768, sr

def main():
    ap = argparse.ArgumentParser(); ap.add_argument("proj")
    ap.add_argument("--voice", default=os.environ.get("TR_VOICE", "models/tr_TR-fahrettin-medium.onnx"))
    ap.add_argument("--speed", type=float, default=float(os.environ.get("TR_SPEED", "1.05")))
    a = ap.parse_args()
    from piper import PiperVoice
    v = PiperVoice.load(a.voice)
    txt = open(os.path.join(a.proj, "script.txt"), encoding="utf-8").read().strip()
    sents = [s for s in re.split(r"(?<=[.!?])\s+", txt) if s]
    LEAD, GAP = 0.45, 0.32
    pcs, words, t = [], [], LEAD
    for s in sents:
        say = s
        au, sr = synth(v, say, 1.0 / a.speed)
        nz = np.where(np.abs(au) > 0.012)[0]
        if len(nz): au = au[max(0, nz[0] - int(0.02 * sr)): nz[-1] + int(0.06 * sr)]
        L = len(au) / sr; pcs.append((t, au))
        ws = s.split(); wt = [syl(w) + 0.6 for w in ws]; tot = sum(wt); acc = 0
        for w, k in zip(ws, wt):
            s0 = t + L * acc / tot; acc += k; e0 = t + L * acc / tot
            words.append({"w": w, "s": round(s0, 3), "e": round(e0 - 0.02, 3)})
        t += L + GAP + (0.12 if s.endswith("?") else 0)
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
    print(f"ses: {len(sents)} cümle · {len(words)} kelime · {dur:.2f} sn")

if __name__ == "__main__": main()
