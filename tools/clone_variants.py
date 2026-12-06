#!/usr/bin/env python3
"""Klon ses ayar denemeleri: aynı metni farklı ayarlarla üretir (out/clone/*.mp3)."""
import asyncio, os, subprocess, sys, time
import numpy as np, torch
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import tts_clone as C
from tts_edge import synth

TEXT = sys.argv[1]; OUT = "out/clone"; os.makedirs(OUT, exist_ok=True)
ref = C.ref_wav(); m = C.model()
def run(name, **kw):
    t = time.time()
    w = m.generate(TEXT, language_id="tr", audio_prompt_path=ref, **kw)
    a = w.squeeze(0).cpu().numpy().astype(np.float32); C.save(f"{OUT}/{name}.wav", a, m.sr); print(name, f"{time.time()-t:.0f} sn", flush=True)
run("A_standart", exaggeration=0.5, cfg_weight=0.5)
run("B_duygulu", exaggeration=0.75, cfg_weight=0.3)
run("C_sakin", exaggeration=0.4, cfg_weight=0.3, temperature=0.7)
# D: Edge Ahmet'in doğal okuması + ses dönüştürme (tını arkadaşın sesine)
mp3, _ = asyncio.run(synth(TEXT, "tr-TR-AhmetNeural", "+4%", "+0Hz"))
open("/tmp/edge.mp3", "wb").write(mp3); subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", "/tmp/edge.mp3", "-ac", "1", "-ar", "24000", "/tmp/edge.wav"], check=True)
from chatterbox.vc import ChatterboxVC
vc = ChatterboxVC.from_pretrained("cpu"); t = time.time()
w = vc.generate("/tmp/edge.wav", target_voice_path=ref); C.save(f"{OUT}/D_edge_donusum.wav", w.squeeze(0).cpu().numpy().astype(np.float32), vc.sr); print("D", f"{time.time()-t:.0f} sn")
for f in os.listdir(OUT):
    if f.endswith(".wav"): subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{OUT}/{f}", "-b:a", "128k", f"{OUT}/{f[:-4]}.mp3"], check=True); os.remove(f"{OUT}/{f}")
