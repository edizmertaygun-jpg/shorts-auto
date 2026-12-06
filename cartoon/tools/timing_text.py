#!/usr/bin/env python3
"""cizgi-short (sessiz sürüm) · senaryo metninden kelime zamanları üretir (ses dosyası yok).
Kullanım: python timing_text.py <proje>
Girdi : <proje>/script.txt        Çıktı: work/words.json, work/phrases.json
Okuma hızı: hece başına SYL sn + noktalama payı. Zamanlama tahminidir; altyazı bu hızla akar.
"""
import sys, os, re, json
SYL, PAD0 = 0.165, 0.5
PUNCT = {".": 0.3, "!": 0.3, "?": 0.34, ",": 0.1, ":": 0.15, ";": 0.15, "…": 0.3}
VOW = set("aeiouyAEIOUY")
def syl(w):
    w2 = re.sub(r"[^A-Za-zÀ-ÿ]", "", w).lower()
    if not w2: return 1
    n = len(re.findall(r"[aeiouyàâäéèêëîïôöùûü]+", w2))
    if w2.endswith("e") and n > 1 and not w2.endswith("le"): n -= 1
    return max(1, n)
def main():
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
    print(f"{len(words)} kelime · {len(ph)} parça · süre {dur:.2f} sn · {round(dur*30)} kare")
    for i, p in enumerate(ph): print(f"  P{i:02d} {p['s']:6.2f}-{p['e']:6.2f}  kare {round(p['s']*30):4d}-{round(p['e']*30):4d}  w{p['w0']}-{p['w1']}  {p['text']}")
if __name__ == "__main__": main()
