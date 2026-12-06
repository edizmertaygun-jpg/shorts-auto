#!/usr/bin/env python3
"""Tek parça seslendirmeyi (ElevenLabs mp3) sahne satırlarına böler ve kelime zamanlarını çıkarır.
  python tools/align_voice.py content/<id>.json <ses.mp3>  -> work/voice_plan.json
Yöntem: sessizlik tespiti -> uzun boşluklar (>=0.55 sn) satır sınırı; kısa duraklar (>=0.28 sn) konuşma parçalarını ayırır;
kelimeler parçalara harf ağırlığıyla dağıtılır (sözcük düzeyi tahmin; ±0.15-0.25 sn sapabilir)."""
import json, os, re, subprocess, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LINE_GAP, PAUSE = 0.55, 0.28


def main():
    c = json.load(open(sys.argv[1], encoding="utf-8")); audio = sys.argv[2]
    lines = [s["say"] for s in c["scenes"]]
    dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", audio], capture_output=True, text=True).stdout)
    err = subprocess.run(["ffmpeg", "-hide_banner", "-i", audio, "-af", "silencedetect=noise=-38dB:d=0.18", "-f", "null", "-"], capture_output=True, text=True).stderr
    st = [float(x) for x in re.findall(r"silence_start: ([\d.]+)", err)]; en = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", err)]
    sil = list(zip(st, en[:len(st)])) + ([(st[-1], dur)] if len(en) < len(st) else [])
    sil = [(a, b) for a, b in sil if b - a >= 0.18]
    seps = [(a, b) for a, b in sil if b - a >= LINE_GAP and a > 0.3 and b < dur - 0.05]
    if "--seps" in sys.argv:   # elle ayırıcı: satır sonu boşluklarının yaklaşık başlangıç zamanları (sn)
        want = [float(x) for x in sys.argv[sys.argv.index("--seps") + 1].split(",")]
        seps = [min([x for x in sil if x[1] - x[0] >= 0.18], key=lambda x: abs(x[0] - w)) for w in want]
    if len(seps) != len(lines) - 1: sys.exit(f"HATA: {len(lines)} satır için {len(lines)-1} ayırıcı boşluk beklendi, {len(seps)} bulundu: {seps}")
    starts = [0.0] + [b for a, b in seps]; ends = [a for a, b in seps] + [min(dur, (sil[-1][0] if sil and sil[-1][1] >= dur - 0.3 else dur))]
    pauses = [(a, b) for a, b in sil if PAUSE <= b - a < LINE_GAP]
    out = []
    for i, text in enumerate(lines):
        s, e = starts[i], ends[i]; toks = re.findall(r"\S+", text)
        inner = [(max(a, s), min(b, e)) for a, b in pauses if a > s + 0.05 and b < e - 0.05]
        chunks, cur = [], s
        for a, b in inner: chunks.append((cur, a)); cur = b
        chunks.append((cur, e))
        wts = [len(re.sub(r"\W", "", t)) + 1.0 for t in toks]; tw = sum(wts); cd = sum(b - a for a, b in chunks)
        # kelimeleri parçalara dağıt: kümülatif ağırlık oranı ~ kümülatif süre oranı
        assign, wi, cumw, cumd = [], 0, 0.0, 0.0
        for ci, (a, b) in enumerate(chunks):
            cumd += b - a; target = cumd / cd; start_i = wi
            if ci == len(chunks) - 1: wi = len(toks)
            else:
                best, bi = 9, wi
                for k in range(wi + 1, len(toks)):
                    d = abs((cumw + sum(wts[wi:k])) / tw - target)
                    if d < best: best, bi = d, k
                wi = bi if bi > wi else wi + 1
            cumw += sum(wts[start_i:wi]); assign.append((start_i, wi))
        words = []
        for (a, b), (i0, i1) in zip(chunks, assign):
            if i1 <= i0: continue
            ww = wts[i0:i1]; t = a
            for tok, w in zip(toks[i0:i1], ww):
                d = (b - a) * w / sum(ww); words.append({"w": tok, "t0": round(t, 3), "t1": round(t + d * 0.94, 3)}); t += d
        out.append({"id": c["scenes"][i]["id"], "start": round(s, 3), "end": round(e, 3), "words": words})
    json.dump({"audio": audio, "duration": dur, "lines": out}, open(os.path.join(ROOT, "work", "voice_plan.json"), "w"), indent=1)
    for l in out: print(f"{l['id']}  {l['start']:6.2f} - {l['end']:6.2f}  ({l['end']-l['start']:.2f} sn, {len(l['words'])} kelime)")


if __name__ == "__main__":
    main()
