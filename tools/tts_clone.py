#!/usr/bin/env python3
"""Ses klonlama ile seslendirme — Chatterbox Multilingual (Resemble AI, MIT, CPU'da çalışır).
Referans ses şifreli olarak cartoon/voice_ref/ref_tr.enc'de; VOICE_REF_KEY ile çözülür (depo herkese açık).
  python tools/tts_clone.py <proje>            # tts_tr.py ile aynı çıktı (work/voice.wav, words.json, ...)
  python tools/tts_clone.py --say "metin" out.wav
Hata olursa Edge TTS'e (tools/tts_edge.py) düşer."""
import json, os, re, subprocess, sys, tempfile, time, wave
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
REF = os.path.join(ROOT, "cartoon", "voice_ref", "ref_tr.enc")
LEAD, GAP, TAIL = 0.45, 0.30, 0.9
VOW = set("aeıioöuüâîûAEIİOÖUÜÂÎÛ")


def syl(w):
    return max(1, sum(c in VOW for c in w))


def ref_wav():
    key = os.environ.get("VOICE_REF_KEY", "").strip()
    if not key or not os.path.exists(REF): raise RuntimeError("VOICE_REF_KEY ya da referans ses yok")
    d = tempfile.mkdtemp(); ogg, wav = os.path.join(d, "r.ogg"), os.path.join(d, "r.wav")
    subprocess.run(["openssl", "enc", "-d", "-aes-256-cbc", "-pbkdf2", "-in", REF, "-out", ogg, "-pass", "pass:" + key], check=True)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", ogg, "-ac", "1", "-ar", "24000", wav], check=True)
    return wav


def model():
    import torch
    from chatterbox.mtl_tts import ChatterboxMultilingualTTS
    torch.set_num_threads(os.cpu_count() or 4)
    return ChatterboxMultilingualTTS.from_pretrained(device="cpu")


def gen(m, text, ref):
    w = m.generate(text, language_id="tr", audio_prompt_path=ref,
                   exaggeration=float(os.environ.get("CLONE_EXAG", "0.55")), cfg_weight=float(os.environ.get("CLONE_CFG", "0.5")))
    a = w.squeeze(0).detach().cpu().numpy().astype(np.float32)
    nz = np.where(np.abs(a) > 0.01)[0]
    return (a[max(0, nz[0] - int(0.02 * m.sr)): nz[-1] + int(0.06 * m.sr)] if len(nz) else a), m.sr


def save(path, a, sr):
    a = a / max(1e-6, np.abs(a).max()) * 0.9
    with wave.open(path, "wb") as wf:
        wf.setnchannels(1); wf.setsampwidth(2); wf.setframerate(sr); wf.writeframes((a * 32767).astype(np.int16).tobytes())


def main():
    t0 = time.time()
    if sys.argv[1] == "--say":
        m, ref = model(), ref_wav(); a, sr = gen(m, sys.argv[2], ref); save(sys.argv[3], a, sr)
        print(f"klon: {len(a)/sr:.1f} sn ses, {time.time()-t0:.0f} sn sürdü"); return
    proj = sys.argv[1]
    try:
        m, ref = model(), ref_wav()
        txt = re.sub(r"\s+", " ", open(os.path.join(proj, "script.txt"), encoding="utf-8").read().strip())
        sents = [s for s in re.split(r"(?<=[.!?])\s+", txt) if s]
        pcs, words, t, sr = [], [], LEAD, 24000
        for s in sents:
            au, sr = gen(m, s, ref); L = len(au) / sr; pcs.append((t, au))
            ws = s.split(); wt = [syl(w) + 0.6 for w in ws]; tot = sum(wt); acc = 0
            for w, k in zip(ws, wt):
                s0 = t + L * acc / tot; acc += k; words.append({"w": w, "s": round(s0, 3), "e": round(t + L * acc / tot - 0.02, 3)})
            t += L + GAP + (0.12 if s.endswith("?") else 0)
            print(f"  {len(pcs)}/{len(sents)} cümle · {time.time()-t0:.0f} sn", flush=True)
    except Exception as e:
        print(f"Klon ses kullanılamadı ({str(e)[:200]}) -> Edge TTS", flush=True)
        sys.exit(subprocess.run([sys.executable, os.path.join(HERE, "tts_edge.py"), proj]).returncode)
    dur = t - GAP + TAIL
    out = np.zeros(int(dur * sr) + sr, dtype=np.float32)
    for t0_, au in pcs: i = int(t0_ * sr); out[i:i + len(au)] += au
    w = os.path.join(proj, "work"); os.makedirs(w, exist_ok=True); save(os.path.join(w, "voice.wav"), out, sr)
    json.dump(words, open(os.path.join(w, "words.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=0)
    ph, cur = [], []
    for k, x in enumerate(words):
        cur.append(k)
        if re.search(r"[.!?…;:,]$", x["w"]) or k == len(words) - 1:
            ph.append({"text": " ".join(words[i]["w"] for i in cur), "s": words[cur[0]]["s"], "e": words[cur[-1]]["e"], "w0": cur[0], "w1": cur[-1]}); cur = []
    json.dump(ph, open(os.path.join(w, "phrases.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    json.dump({"duration": round(dur, 2)}, open(os.path.join(w, "duration.json"), "w"))
    print(f"ses (klon): {len(sents)} cümle · {dur:.1f} sn · üretim {time.time()-t0:.0f} sn")


if __name__ == "__main__": main()
