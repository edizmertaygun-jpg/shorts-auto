#!/usr/bin/env python3
"""Türkçe seslendirme — ElevenLabs (with-timestamps). Anahtar yoksa ya da hata olursa Edge TTS'e (tools/tts_edge.py), o da olmazsa Piper'a düşer.
python tools/tts_eleven.py <proje>
Ortam: ELEVENLABS_API_KEY (zorunlu), ELEVEN_VOICE_ID (ses kimliği), ELEVEN_MODEL (varsayılan eleven_multilingual_v2),
       ELEVEN_STABILITY / ELEVEN_STYLE / ELEVEN_SPEED (isteğe bağlı)
Girdi: <proje>/script.txt  Çıktı: work/voice.wav, work/words.json, work/phrases.json, work/duration.json (tts_tr.py ile aynı)"""
import base64, json, os, re, subprocess, sys, urllib.request, wave
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
API = "https://api.elevenlabs.io/v1/text-to-speech/{vid}/with-timestamps?output_format=mp3_44100_128"
LEAD, TAIL, SR = 0.45, 0.9, 44100


def fallback(proj, why):
    print(f"ElevenLabs kullanılamadı ({why}) -> Edge TTS", flush=True)
    sys.exit(subprocess.run([sys.executable, os.path.join(HERE, "tts_edge.py"), proj]).returncode)


def call(text, key, vid):
    body = {"text": text, "model_id": os.environ.get("ELEVEN_MODEL", "eleven_multilingual_v2"),
            "voice_settings": {"stability": float(os.environ.get("ELEVEN_STABILITY", "0.45")), "similarity_boost": 0.8,
                               "style": float(os.environ.get("ELEVEN_STYLE", "0.25")), "use_speaker_boost": True,
                               "speed": float(os.environ.get("ELEVEN_SPEED", "1.0"))}}
    if "flash" in body["model_id"] or "turbo" in body["model_id"]: body["language_code"] = "tr"
    req = urllib.request.Request(API.format(vid=vid), data=json.dumps(body).encode(), method="POST",
                                 headers={"xi-api-key": key, "Content-Type": "application/json", "Accept": "application/json"})
    with urllib.request.urlopen(req, timeout=180) as r:
        return json.loads(r.read())


def mp3_to_float(mp3):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", "pipe:0", "-f", "f32le", "-ac", "1", "-ar", str(SR), "pipe:1"],
                         input=mp3, capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).copy()


def main():
    proj = sys.argv[1]
    key, vid = os.environ.get("ELEVENLABS_API_KEY", "").strip(), os.environ.get("ELEVEN_VOICE_ID", "").strip()
    if not key: fallback(proj, "ELEVENLABS_API_KEY yok")
    if not vid: fallback(proj, "ELEVEN_VOICE_ID yok")
    txt = re.sub(r"\s+", " ", open(os.path.join(proj, "script.txt"), encoding="utf-8").read().strip())
    try:
        res = call(txt, key, vid)
    except Exception as e:
        detail = e.read().decode()[:300] if hasattr(e, "read") else str(e)
        fallback(proj, detail)
    au = mp3_to_float(base64.b64decode(res["audio_base64"]))
    al = res.get("alignment") or res.get("normalized_alignment")
    chars, cs, ce = al["characters"], al["character_start_times_seconds"], al["character_end_times_seconds"]
    if "".join(chars) != txt:  # beklenmedik: hizalama metni farklı -> karakter sırasıyla eşle
        print("UYARI: hizalama metni senaryodan farklı, yaklaşık eşleme", flush=True)
    # kelime zamanları: senaryodaki her boşlukla ayrılmış parça için karakter aralığı
    words, i = [], 0
    for m in re.finditer(r"\S+", txt):
        a, b = m.start(), m.end() - 1
        a, b = min(a, len(cs) - 1), min(b, len(ce) - 1)
        words.append({"w": m.group(0), "s": round(LEAD + cs[a], 3), "e": round(LEAD + ce[b], 3)})
    # baştan LEAD sn sessizlik, sonda TAIL
    out = np.concatenate([np.zeros(int(LEAD * SR), np.float32), au, np.zeros(int(TAIL * SR), np.float32)])
    out = out / max(1e-6, np.abs(out).max()) * 0.9
    dur = max(len(out) / SR, words[-1]["e"] + TAIL)
    w = os.path.join(proj, "work"); os.makedirs(w, exist_ok=True)
    with wave.open(os.path.join(w, "voice.wav"), "wb") as wf:
        wf.setnchannels(1); wf.setsampwidth(2); wf.setframerate(SR); wf.writeframes((out * 32767).astype(np.int16).tobytes())
    json.dump(words, open(os.path.join(w, "words.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=0)
    ph, cur = [], []
    for k, x in enumerate(words):
        cur.append(k)
        if re.search(r"[.!?…;:,]$", x["w"]) or k == len(words) - 1:
            ph.append({"text": " ".join(words[j]["w"] for j in cur), "s": words[cur[0]]["s"], "e": words[cur[-1]]["e"], "w0": cur[0], "w1": cur[-1]}); cur = []
    json.dump(ph, open(os.path.join(w, "phrases.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    json.dump({"duration": round(dur, 2)}, open(os.path.join(w, "duration.json"), "w"))
    print(f"ses (ElevenLabs): {len(words)} kelime · {dur:.2f} sn · {len(txt)} karakter")


if __name__ == "__main__":
    main()
