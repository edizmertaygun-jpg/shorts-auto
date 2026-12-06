#!/usr/bin/env python3
"""'fmt' videos (engine/fmt.js): content json (format + data + beats[].say) + work/voice_plan.json -> timeline.json.
  python tools/fmt_plan.py queue_en/<file>.json [--fake]     (--fake: no voice, 0.33 s per word, for stills)"""
import json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FPS, PAD, TAIL, LEAD = 30, 0.35, 1.2, 4      # voice starts PAD s after video; beat visuals lead the voice by LEAD frames


def fake_plan(beats):
    t, L = 0.0, []
    for b in beats:
        ws, st = [], t
        for w in b["say"].split(): ws.append({"w": w, "t0": round(t, 2), "t1": round(t + 0.3, 2)}); t += 0.33
        L.append({"start": round(st, 2), "end": round(t, 2), "words": ws}); t += 0.6 + (b.get("hold", 0))
    return {"audio": None, "duration": t, "lines": L}


def main():
    c = json.load(open(sys.argv[1], encoding="utf-8")); beats = c["beats"]
    vp = fake_plan(beats) if "--fake" in sys.argv else json.load(open(os.path.join(ROOT, "work", "voice_plan.json")))
    L = vp["lines"]; assert len(L) == len(beats), f"{len(L)} voice lines for {len(beats)} beats"
    out, words = [], []
    for i, (b, ln) in enumerate(zip(beats, L)):
        f0 = 0 if i == 0 else max(0, round((ln["start"] + PAD) * FPS) - LEAD)
        f1 = (round((L[i + 1]["start"] + PAD) * FPS) - LEAD) if i + 1 < len(L) else round((ln["end"] + PAD + TAIL) * FPS)
        out.append({"f0": f0, "f1": f1, "step": b.get("step", i), "say": b["say"], **{k: b[k] for k in ("ask", "askY", "outro") if k in b}})
        for w in ln["words"]:
            a = round((w["t0"] + PAD) * FPS); words.append({"w": w["w"], "f0": a, "f1": max(a + 3, round((w["t1"] + PAD) * FPS)), "b": i})
    # caption phrases: up to 4 words, break after punctuation
    ph, cur = [], []
    for i, w in enumerate(words):
        cur.append(i)
        last = i == len(words) - 1 or words[i + 1]["b"] != w["b"]
        if last or re.search(r"[.!?,;:]$", w["w"]) or len(cur) >= 4:
            ph.append({"w0": cur[0], "w1": cur[-1], "f0": words[cur[0]]["f0"], "f1": words[cur[-1]]["f1"]}); cur = []
    for j in range(len(ph) - 1): ph[j]["f1"] = min(ph[j]["f1"], ph[j + 1]["f0"] - 11)
    frames = out[-1]["f1"]
    tl = {"fps": FPS, "w": 1080, "h": 1920, "frames": frames, "entry": "engine/fmt.html", "format": c["format"], "data": c["data"],
          "header": c.get("header", ""), "title": c.get("title", ""), "capY": c.get("capY", 1700), "beats": out, "words": words, "phrases": ph,
          "voice": bool(vp.get("audio")), "voice_pad": PAD, "voice_src": vp.get("audio")}
    json.dump(tl, open(os.path.join(ROOT, "timeline.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(f"timeline.json ({c['format']}): {frames} frames · {frames / FPS:.1f} s · {len(out)} beats · {len(words)} words")


if __name__ == "__main__":
    main()
