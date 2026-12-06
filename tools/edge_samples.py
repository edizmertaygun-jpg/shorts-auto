#!/usr/bin/env python3
"""Edge TTS ses örnekleri (Türkçe + İngilizce) -> out/samples/*.mp3 + LISTE.md. Seçim için dinletilir."""
import asyncio, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tts_edge import synth

OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "out", "samples")
TR = ("Ya otobüste yer verdiğin amca, yeni patronun çıksaydı? Bugün hayatının iş görüşmesi var. "
      "Amca gülümsüyor: Sağ olasın evlat. Kapı açılıyor ve içeride otobüsteki amca oturuyor! Sen olsan yer verir miydin?")
EN = ("Which is older: Oxford University, or the Aztec Empire? Most people get this wrong. "
      "Oxford was already teaching students in 1096. The Aztec capital was founded in 1325. Did you guess right? Tell me in the comments.")
VOICES = [("tr", "tr-TR-AhmetNeural", TR, "+6%"), ("tr", "tr-TR-EmelNeural", TR, "+6%"),
          ("tr", "en-US-AndrewMultilingualNeural", TR, "+0%"), ("tr", "en-US-EmmaMultilingualNeural", TR, "+0%"),
          ("en", "en-US-AndrewNeural", EN, "+8%"), ("en", "en-US-BrianNeural", EN, "+8%"), ("en", "en-US-AvaNeural", EN, "+8%"),
          ("en", "en-US-EmmaNeural", EN, "+8%"), ("en", "en-US-GuyNeural", EN, "+8%"), ("en", "en-GB-RyanNeural", EN, "+8%")]


async def main():
    os.makedirs(OUT, exist_ok=True); rows = []
    for i, (lang, v, txt, rate) in enumerate(VOICES, 1):
        try:
            mp3, b = await synth(txt, v, rate, "+0Hz")
            fn = f"{lang}_{i:02d}_{v.split('-')[2].replace('Neural', '')}.mp3"; open(os.path.join(OUT, fn), "wb").write(mp3)
            rows.append(f"| {fn} | {v} | {rate} | {len(b)} kelime sınırı |"); print("+", fn, flush=True)
        except Exception as e:
            rows.append(f"| - | {v} | HATA: {str(e)[:80]} |"); print("!", v, e, flush=True)
    open(os.path.join(OUT, "LISTE.md"), "w").write("| Dosya | Ses | Hız | Not |\n|---|---|---|---|\n" + "\n".join(rows) + "\n")

asyncio.run(main())
