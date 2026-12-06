#!/usr/bin/env python3
"""3D 'story' template voice-over (Piper, offline): synthesises each scene's "say" line and writes
work/voice.wav + work/voice_plan.json (same format as align_voice.py) so plan_story.py times scenes to the voice.
  python tools/tts_scenes.py content.json [--voice models/en_US-voice.onnx] [--speed 1.08]"""
import argparse, json, os, re, sys, wave
import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, "tools"))
from tts_en import speak, syl, synth  # noqa: E402


def main():
    ap = argparse.ArgumentParser(); ap.add_argument("content")
    ap.add_argument("--voice", default=os.environ.get("EN_VOICE", "models/en_US-voice.onnx"))
    ap.add_argument("--speed", type=float, default=float(os.environ.get("EN_SPEED", "1.08")))
    a = ap.parse_args()
    from piper import PiperVoice
    v = PiperVoice.load(a.voice)
    c = json.load(open(a.content, encoding="utf-8"))
    GAP, SENT = 0.6, 0.25            # pause between scenes / between sentences inside a scene
    pcs, lines, t, sr = [], [], 0.0, v.config.sample_rate
    for n, sc in enumerate(c.get("beats") or c["scenes"]):
        sents = [s for s in re.split(r"(?<=[.!?])\s+", sc["say"].strip()) if s]
        start, words = t, []
        for k, s in enumerate(sents):
            au, sr = synth(v, speak(s), 1.0 / a.speed)
            nz = np.where(np.abs(au) > 0.012)[0]
            if len(nz): au = au[max(0, nz[0] - int(0.02 * sr)): nz[-1] + int(0.06 * sr)]
            L = len(au) / sr; pcs.append((t, au))
            ws = s.split(); wt = [syl(w) + 0.5 for w in ws]; tot = sum(wt); acc = 0
            for w, q in zip(ws, wt):
                s0 = t + L * acc / tot; acc += q; e0 = t + L * acc / tot
                words.append({"w": w, "t0": round(s0, 3), "t1": round(e0 - 0.03, 3)})
            t += L + (SENT if k < len(sents) - 1 else 0)
        lines.append({"id": sc.get("id", f"b{n}"), "start": round(start, 3), "end": round(t, 3), "words": words})
        t += GAP + sc.get("hold", 0)
    dur = t - GAP + 0.2
    out = np.zeros(int(dur * sr) + sr // 4, dtype=np.float32)
    for t0, au in pcs: i = int(t0 * sr); out[i:i + len(au)] += au
    out = out / max(1e-6, np.abs(out).max()) * 0.9
    w = os.path.join(ROOT, "work"); os.makedirs(w, exist_ok=True)
    with wave.open(os.path.join(w, "voice.wav"), "wb") as wf:
        wf.setnchannels(1); wf.setsampwidth(2); wf.setframerate(sr); wf.writeframes((out * 32767).astype(np.int16).tobytes())
    json.dump({"audio": "work/voice.wav", "duration": round(dur, 3), "lines": lines}, open(os.path.join(w, "voice_plan.json"), "w"), indent=1)
    print(f"voice: {len(lines)} scenes · {dur:.1f} s")


if __name__ == "__main__": main()
