#!/usr/bin/env python3
"""cizgi-short (sessiz sürüm) · senaryo metninden kelime zamanları üretir (ses dosyası yok).
Kullanım: python timing_text.py <proje> [--en]   (--en: İngilizce hece sayımı)
Girdi : <proje>/script.txt        Çıktı: work/words.json, work/phrases.json
Okuma hızı: hece başına SYL sn + noktalama payı. Zamanlama tahminidir; altyazı bu hızla akar.
"""
import sys, os, re, json
SYL, PAD0 = 0.15, 0.45
PUNCT = {".": 0.3, "!": 0.3, "?": 0.34, ",": 0.1, ":": 0.15, ";": 0.15, "…": 0.3}
VOW = set("aeıioöuüâîûAEIİOÖUÜ")
def syl(w):
    d = sum(c.isdigit() for c in w)
    return 2 * d + 1 if d else max(1, sum(c in VOW for c in w))
def syl_en(w):
    w = re.sub(r"\d", "aa", w.lower()); g = re.findall(r"[aeiouy]+", w)
    return max(1, len(g) - (1 if w.rstrip(".,!?;:'\"").endswith("e") and len(g) > 1 else 0))
def main():
    global syl
    if "--en" in sys.argv: sys.argv.remove("--en"); syl = syl_en
    proj = os.path.abspath(sys.argv[1]); work = os.path.join(proj, "work"); os.makedirs(work, exist_ok=True)
    sw = re.split(r"\s+", open(os.path.join(proj, "script.txt"), encoding="utf-8").read().strip())
    t, words = PAD0, []
    for w in sw:
        d = 0.10 + SYL * syl(w); words.append({"w": w, "s": round(t, 3), "e": round(t + d, 3)})
        t += d + PUNCT.get(w[-1], 0.0) + 0.03
    json.dump(words, open(os.path.join(work, "words.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=0)
    ph, cur = [], []
    for i, w in enumerate(words):
        cur.append(i)
        if re.search(r"[.!?…;:,]$", w["w"]) or i == len(words) - 1:
            ph.append({"text": " ".join(words[j]["w"] for j in cur), "s": words[cur[0]]["s"], "e": words[cur[-1]]["e"], "w0": cur[0], "w1": cur[-1]}); cur = []
    json.dump(ph, open(os.path.join(work, "phrases.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    dur = words[-1]["e"] + 0.9
    json.dump({"duration": round(dur, 2)}, open(os.path.join(work, "duration.json"), "w"))
    st = [0] + [i for i in range(1, len(words)) if re.search(r"[.!?]$", words[i - 1]["w"])]
    print("anchors (cümle başı nominal kareler):", [round(words[i]["s"] * 30) for i in st], "· frames:", round(dur * 30))
    print(f"{len(words)} kelime · {len(ph)} parça · süre {dur:.2f} sn · {round(dur*30)} kare")
    for i, p in enumerate(ph): print(f"  P{i:02d} {p['s']:6.2f}-{p['e']:6.2f}  kare {round(p['s']*30):4d}-{round(p['e']*30):4d}  w{p['w0']}-{p['w1']}  {p['text']}")
if __name__ == "__main__": main()
