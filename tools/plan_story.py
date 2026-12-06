#!/usr/bin/env python3
"""Sessiz 'story' şablonu: content/*.json -> timeline.json (sabit sahne süreleri, altyazı kelimeleri sahne içine yayılır)."""
import json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FPS = 30


PAD, TAIL = 0.35, 1.0     # sahne başında ses öncesi pay; son sahnede ses sonrası pay


def norm(w): return re.sub(r"[^\w-]", "", w.lower())


def from_voice(c, vp):
    segs, words, L = [], [], vp["lines"]
    for i, (sc, ln) in enumerate(zip(c["scenes"], L)):
        f0 = 0 if i == 0 else round(ln["start"] * FPS)
        f1 = round((L[i + 1]["start"]) * FPS) if i + 1 < len(L) else round((ln["end"] + PAD + TAIL) * FPS)
        s = dict(sc); s.update(f0=f0, f1=f1, type="story", dur=(f1 - f0) / FPS); segs.append(s)
        ws = [{"w": w["w"], "f0": round((w["t0"] + PAD) * FPS), "f1": max(round((w["t1"] + PAD) * FPS), round((w["t0"] + PAD) * FPS) + 3), "seg": sc["id"]} for w in ln["words"]]
        words += ws
        sy = sc.get("sync")
        if sy:                                   # senkron anahtarları: kelime eşleşmesinden sahne-içi kare
            sx = {}
            for key, val in sy.items():
                keys = val if isinstance(val, list) else [val]; found, k = [], 0
                for tgt in keys:
                    for j in range(k, len(ws)):
                        if norm(ws[j]["w"]) == norm(tgt): found.append(ws[j]["f0"] - f0 - 4); k = j + 1; break
                    else: sys.exit(f"HATA: sync kelimesi bulunamadı: {tgt} ({sc['id']})")
                sx[key] = found if isinstance(val, list) else found[0]
            s["sx"] = sx
    tl = {"fps": FPS, "w": 1080, "h": 1920, "frames": segs[-1]["f1"], "template": "story", "entry": "engine/story.html", "voice": True, "voice_pad": PAD, "voice_src": vp["audio"],
          "highlight": c.get("highlight"), "title": c["title"], "header": c["header"], "source": c["source"], "segments": segs, "words": words}
    json.dump(tl, open(os.path.join(ROOT, "timeline.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(f"timeline.json (story + ses): {tl['frames']} kare · {tl['frames']/FPS:.1f} sn · {len(segs)} sahne · {len(words)} kelime")


def main():
    c = json.load(open(sys.argv[1], encoding="utf-8"))
    vp_path = os.path.join(ROOT, "work", "voice_plan.json"); vp = json.load(open(vp_path)) if os.path.exists(vp_path) else None
    if vp: return from_voice(c, vp)
    segs, words, f = [], [], 0
    for sc in c["scenes"]:
        n = round(sc["dur"] * FPS)
        s = dict(sc); s.update(f0=f, f1=f + n, type="story")
        segs.append(s)
        toks = re.findall(r"\S+", sc.get("caption", ""))
        if toks:
            a, b = f + 10, f + int(n * 0.66)           # okuma payı: kalan süre ekranda durur
            wts = [len(t) + 2 for t in toks]; tot = sum(wts); t = a
            for tok, w in zip(toks, wts):
                d = (b - a) * w / tot
                words.append({"w": tok, "f0": round(t), "f1": round(t + d), "seg": sc["id"]}); t += d
        f += n
    tl = {"fps": FPS, "w": 1080, "h": 1920, "frames": f, "template": "story", "entry": "engine/story.html", "highlight": c.get("highlight"),
          "title": c["title"], "header": c["header"], "source": c["source"], "segments": segs, "words": words}
    json.dump(tl, open(os.path.join(ROOT, "timeline.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(f"timeline.json (story): {f} kare · {f/FPS:.1f} sn · {len(segs)} sahne · {len(words)} altyazı kelimesi")


if __name__ == "__main__":
    main()
