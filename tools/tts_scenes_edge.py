#!/usr/bin/env python3
"""3D şablon seslendirmesi — Microsoft Edge TTS (ücretsiz, anahtarsız). tts_scenes.py ile aynı çıktı:
work/voice.wav + work/voice_plan.json. Her beat'in "say" metni tek parça okunur (doğal tonlama); kelime zamanları WordBoundary'den.
Hata olursa Piper sürümüne (tools/tts_scenes.py) düşer.
  python tools/tts_scenes_edge.py content.json
Ortam: EDGE_VOICE_EN (varsayılan en-US-AndrewNeural), EDGE_RATE_EN (varsayılan +8%)"""
import asyncio, json, os, re, subprocess, sys, wave
import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, "tools"))
from tts_edge import synth, align  # noqa: E402

SR = 48000


def main():
    content = sys.argv[1]
    voice = os.environ.get("EDGE_VOICE_EN", "").strip() or "en-US-AndrewNeural"
    rate = os.environ.get("EDGE_RATE_EN", "+8%")
    c = json.load(open(content, encoding="utf-8"))
    GAP = 0.55
    try:
        pcs, lines, t = [], [], 0.0
        for n, sc in enumerate(c.get("beats") or c["scenes"]):
            say = re.sub(r"\s+", " ", sc["say"].strip())
            mp3, bounds = asyncio.run(synth(say, voice, rate, "+0Hz"))
            if not mp3 or not bounds: raise RuntimeError("boş yanıt: " + say[:40])
            raw = subprocess.run(["ffmpeg", "-v", "error", "-i", "pipe:0", "-f", "f32le", "-ac", "1", "-ar", str(SR), "pipe:1"],
                                 input=mp3, capture_output=True, check=True).stdout
            au = np.frombuffer(raw, np.float32).copy()
            nz = np.where(np.abs(au) > 0.012)[0]
            off = 0
            if len(nz): off = max(0, nz[0] - int(0.02 * SR)); au = au[off: nz[-1] + int(0.08 * SR)]
            off_s = off / SR
            al = align(re.findall(r"\S+", say), bounds, len(au) / SR)
            words = [{"w": w, "t0": round(t + max(0, s - off_s), 3), "t1": round(t + max(0, e - off_s), 3)} for w, s, e in al]
            L = len(au) / SR; pcs.append((t, au))
            lines.append({"id": sc.get("id", f"b{n}"), "start": round(t, 3), "end": round(t + L, 3), "words": words})
            t += L + GAP + sc.get("hold", 0)
    except Exception as e:
        print(f"Edge TTS kullanılamadı ({str(e)[:200]}) -> Piper", flush=True)
        sys.exit(subprocess.run([sys.executable, os.path.join(ROOT, "tools", "tts_scenes.py"), content]).returncode)
    dur = t - GAP + 0.2
    out = np.zeros(int(dur * SR) + SR // 4, dtype=np.float32)
    for t0, au in pcs: i = int(t0 * SR); out[i:i + len(au)] += au
    out = out / max(1e-6, np.abs(out).max()) * 0.9
    w = os.path.join(ROOT, "work"); os.makedirs(w, exist_ok=True)
    with wave.open(os.path.join(w, "voice.wav"), "wb") as wf:
        wf.setnchannels(1); wf.setsampwidth(2); wf.setframerate(SR); wf.writeframes((out * 32767).astype(np.int16).tobytes())
    json.dump({"audio": "work/voice.wav", "duration": round(dur, 3), "lines": lines}, open(os.path.join(w, "voice_plan.json"), "w"), indent=1)
    print(f"voice (Edge {voice}): {len(lines)} scenes · {dur:.1f} s")


if __name__ == "__main__": main()
