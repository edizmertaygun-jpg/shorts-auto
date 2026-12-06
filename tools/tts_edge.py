#!/usr/bin/env python3
"""Seslendirme — Microsoft Edge TTS (ücretsiz, anahtarsız; edge-tts paketi). Kelime zamanlarını WordBoundary olaylarından alır.
Hata olursa Piper'a (tools/tts_tr.py) düşer.
python tools/tts_edge.py <proje>
Ortam: EDGE_VOICE (varsayılan tr-TR-AhmetNeural), EDGE_RATE (örn. +8%), EDGE_PITCH (örn. +0Hz)
Girdi: <proje>/script.txt  Çıktı: work/voice.wav, work/words.json, work/phrases.json, work/duration.json (tts_tr.py ile aynı)"""
import asyncio, json, os, re, subprocess, sys, wave
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
LEAD, TAIL, SR = 0.45, 0.9, 48000


def fallback(proj, why):
    print(f"Edge TTS kullanılamadı ({why}) -> Piper", flush=True)
    sys.exit(subprocess.run([sys.executable, os.path.join(HERE, "tts_tr.py"), proj]).returncode)


async def synth(text, voice, rate, pitch):
    import edge_tts
    c = edge_tts.Communicate(text, voice, rate=rate, pitch=pitch, boundary="WordBoundary")
    audio, bounds = bytearray(), []
    async for ch in c.stream():
        if ch["type"] == "audio": audio += ch["data"]
        elif ch["type"] == "WordBoundary":  # offset/duration: 100 ns birimi
            bounds.append((ch["offset"] / 1e7, (ch["offset"] + ch["duration"]) / 1e7, ch["text"]))
    return bytes(audio), bounds


def letters(s):
    return re.sub(r"[^\w]", "", s.lower(), flags=re.UNICODE)


def align(words, bounds, total):
    """Senaryo kelimelerini sırayla sınır olaylarına eşler (harf sayısına göre; bölünen/birleşen kelimelere dayanıklı)."""
    out, j = [], 0
    for w in words:
        need, got, s, e = len(letters(w)), 0, None, None
        while j < len(bounds) and (got < need or need == 0):
            b = bounds[j]; s = b[0] if s is None else s; e = b[1]; got += len(letters(b[2])); j += 1
            if need == 0: break
        out.append([w, s, e])
    # eşleşmeyenleri komşulardan doldur
    for i, x in enumerate(out):
        if x[1] is None:
            prev = out[i - 1][2] if i else 0.0
            x[1], x[2] = prev + 0.05, prev + 0.35
    return out


def main():
    proj = sys.argv[1]
    voice = os.environ.get("EDGE_VOICE", "").strip() or "tr-TR-AhmetNeural"
    rate, pitch = os.environ.get("EDGE_RATE", "+6%"), os.environ.get("EDGE_PITCH", "+0Hz")
    txt = re.sub(r"\s+", " ", open(os.path.join(proj, "script.txt"), encoding="utf-8").read().strip())
    try:
        mp3, bounds = asyncio.run(synth(txt, voice, rate, pitch))
        if not mp3 or not bounds: raise RuntimeError("boş yanıt")
        raw = subprocess.run(["ffmpeg", "-v", "error", "-i", "pipe:0", "-f", "f32le", "-ac", "1", "-ar", str(SR), "pipe:1"],
                             input=mp3, capture_output=True, check=True).stdout
    except Exception as e:
        fallback(proj, str(e)[:200])
    au = np.frombuffer(raw, np.float32).copy()
    ws = re.findall(r"\S+", txt)
    al = align(ws, bounds, len(au) / SR)
    words = [{"w": w, "s": round(LEAD + s, 3), "e": round(LEAD + e, 3)} for w, s, e in al]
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
            ph.append({"text": " ".join(words[i]["w"] for i in cur), "s": words[cur[0]]["s"], "e": words[cur[-1]]["e"], "w0": cur[0], "w1": cur[-1]}); cur = []
    json.dump(ph, open(os.path.join(w, "phrases.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    json.dump({"duration": round(dur, 2)}, open(os.path.join(w, "duration.json"), "w"))
    print(f"ses (Edge {voice}): {len(words)} kelime · {len(bounds)} sınır · {dur:.2f} sn")


if __name__ == "__main__":
    main()
