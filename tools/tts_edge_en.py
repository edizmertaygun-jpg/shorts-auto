#!/usr/bin/env python3
"""English multi-voice voice-over (Microsoft Edge TTS, free) for the @ai.batuhan cartoon series.
python tools/tts_edge_en.py <project>

script.txt: plain sentences are read by the narrator. A sentence that starts with a speaker tag is read by that character:
    [STRANGER] One million dollars, cash, today.
One line = one speaker; the tag lasts until the end of the line. Tags never reach the subtitles.
Env: EDGE_VOICES  JSON {"N": narrator voice, "STRANGER": "en-US-ChristopherNeural", ...}  (N falls back to EDGE_VOICE / EDGE_VOICE_EN)
     EDGE_RATE (default +6%), EN_VOICE (Piper model for the offline fallback)
Out: work/voice.wav, work/words.json, work/phrases.json, work/duration.json (same as tools/tts_edge.py)
If Edge fails, the tags are stripped and Piper (tools/tts_en.py) reads everything with one voice."""
import asyncio, json, os, re, subprocess, sys, wave
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from tts_edge import synth, align  # noqa: E402

LEAD, TAIL, GAP, SR = 0.45, 0.9, 0.22, 48000
TAG = re.compile(r"^\[([A-Z0-9_]+)\]$")


def parse(txt):
    """-> [(speaker, [words])]. A line that starts with [KEY] is read by that character, every other line by the narrator."""
    chunks = []
    for line in txt.splitlines():
        ws = line.split()
        if not ws: continue
        m = TAG.match(ws[0]); spk = m.group(1) if m else "N"; ws = ws[1:] if m else ws
        if not ws: continue
        if chunks and chunks[-1][0] == spk: chunks[-1][1].extend(ws)
        else: chunks.append((spk, ws))
    return chunks


def clean(txt):
    return re.sub(r"\s+", " ", re.sub(r"\[[A-Z0-9_]+\]", " ", txt)).strip()


def piper(proj, why):
    print(f"Edge TTS unavailable ({why}) -> Piper, single voice", flush=True)
    p = os.path.join(proj, "script.txt"); open(p, "w", encoding="utf-8").write(clean(open(p, encoding="utf-8").read()) + "\n")
    sys.exit(subprocess.run([sys.executable, os.path.join(HERE, "tts_en.py"), proj]).returncode)


def main():
    proj = sys.argv[1]
    txt = open(os.path.join(proj, "script.txt"), encoding="utf-8").read().strip()
    vm = json.loads(os.environ.get("EDGE_VOICES", "") or "{}")
    narr = vm.get("N") or os.environ.get("EDGE_VOICE", "").strip() or os.environ.get("EDGE_VOICE_EN", "").strip() or "en-US-AndrewNeural"
    rate, pitch = os.environ.get("EDGE_RATE", "+6%"), os.environ.get("EDGE_PITCH", "+0Hz")
    pieces, words, t = [np.zeros(int(LEAD * SR), np.float32)], [], LEAD
    try:
        for spk, ws in parse(txt):
            voice = narr if spk == "N" else vm.get(spk, narr)
            print(f"  {spk:10s} {voice:28s} {' '.join(ws)[:70]}", flush=True)
            mp3, bounds = asyncio.run(synth(" ".join(ws), voice, rate, pitch))
            if not mp3 or not bounds: raise RuntimeError("empty response")
            raw = subprocess.run(["ffmpeg", "-v", "error", "-i", "pipe:0", "-f", "f32le", "-ac", "1", "-ar", str(SR), "pipe:1"],
                                 input=mp3, capture_output=True, check=True).stdout
            au = np.frombuffer(raw, np.float32).copy(); au /= max(1e-6, np.abs(au).max())   # every voice at the same level
            for w, s, e in align(ws, bounds, len(au) / SR): words.append({"w": w, "s": round(t + s, 3), "e": round(t + e, 3)})
            pieces += [au, np.zeros(int(GAP * SR), np.float32)]; t += len(au) / SR + GAP
    except Exception as e:
        piper(proj, str(e)[:200])
    out = np.concatenate(pieces + [np.zeros(int(TAIL * SR), np.float32)]); out = out / max(1e-6, np.abs(out).max()) * 0.9
    dur = max(len(out) / SR, words[-1]["e"] + TAIL)
    w = os.path.join(proj, "work"); os.makedirs(w, exist_ok=True)
    with wave.open(os.path.join(w, "voice.wav"), "wb") as wf:
        wf.setnchannels(1); wf.setsampwidth(2); wf.setframerate(SR); wf.writeframes((out * 32767).astype(np.int16).tobytes())
    json.dump(words, open(os.path.join(w, "words.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=0)
    ph, cur = [], []
    for k, x in enumerate(words):
        cur.append(k)
        if re.search(r"[.!?…;:,]$", x["w"]) or k == len(words) - 1:
            ph.append({"text": " ".join(words[i]["w"] for i in cur), "s": words[cur[0]]["s"], "e": words[cur[-1]]["e"], "w0": cur[0], "w1": cur[-1]}); cur = []
    json.dump(ph, open(os.path.join(w, "phrases.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    json.dump({"duration": round(dur, 2)}, open(os.path.join(w, "duration.json"), "w"))
    print(f"voice: {len(words)} words · {dur:.1f} s")


if __name__ == "__main__":
    main()
