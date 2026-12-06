#!/usr/bin/env python3
"""Günlük üretim: kuyruktan sıradaki konuyu al, videoyu üret, açıklama + video adresini yaz.

  python tools/run_daily.py              # sıradaki yayınlanmamış konu
  python tools/run_daily.py --item queue/001_turkey_foods.json
  python tools/run_daily.py --mark ID    # yayınlandı olarak işaretle (posted.json)

Çıktılar: out/<id>.mp4, out/caption.txt, out/video_url.txt, out/item_id.txt
Ortam: SCALE (varsayılan 1.0), MEDIA_BASE_URL (video herkese açık adresi, sonu / ile biter)
       QUEUE_DIR (varsayılan queue) · VOICE=1 ise sahnelerin "say" satırları Piper ile seslendirilir (tools/tts_scenes.py)
"""
import argparse, glob, json, os, shutil, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
POSTED = os.path.join(ROOT, "posted.json")


def sh(*a):
    print("$", " ".join(a), flush=True)
    subprocess.run(a, cwd=ROOT, check=True)


def posted():
    return json.load(open(POSTED)) if os.path.exists(POSTED) else []


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--item"); ap.add_argument("--mark")
    a = ap.parse_args()
    if a.mark:
        p = posted(); p.append(a.mark) if a.mark not in p else None
        json.dump(p, open(POSTED, "w"), indent=1); print("işaretlendi:", a.mark); return
    if a.item: path = a.item
    else:
        done = set(posted())
        todo = [f for f in sorted(glob.glob(os.path.join(ROOT, os.environ.get("QUEUE_DIR", "queue"), "*.json"))) if json.load(open(f))["id"] not in done]
        if not todo: sys.exit("Kuyruk boş: yeni konular eklenmeli (queue/*.json).")
        path = todo[0]
    c = json.load(open(path, encoding="utf-8")); vid = c["id"]
    print("konu:", vid, "·", c["title"])
    for d in ("work", "out"):                                  # temiz başla (eski kareler videoya karışmasın)
        shutil.rmtree(os.path.join(ROOT, d), ignore_errors=True); os.makedirs(os.path.join(ROOT, d), exist_ok=True)
    cj = os.path.join(ROOT, "content", "_today.json"); json.dump(c, open(cj, "w", encoding="utf-8"), ensure_ascii=False)
    if os.environ.get("VOICE") == "1": sh(sys.executable, os.environ.get("TTS_SCENES", "tools/tts_scenes.py"), cj)
    if c.get("format"):                                        # 10-format 3D engine (engine/fmt.js)
        sh(sys.executable, "tools/fmt_plan.py", cj); sh(sys.executable, "tools/sounddesign_fmt.py")
    else:
        sh(sys.executable, "tools/plan_story.py", cj); sh(sys.executable, "tools/sounddesign_story.py")
    sh(sys.executable, "tools/render.py", "frames", "--scale", os.environ.get("SCALE", "1.0"), "--workers", "2")
    sh(sys.executable, "tools/finish.py", vid)
    post = c.get("post", {})
    tags = " ".join("#" + t.lstrip("#") for t in post.get("hashtags", []))
    cap = post.get("text", c["title"]).strip() + "\n\n" + tags + ("\n\n" + c["source"] if c.get("source") else "")
    open(os.path.join(ROOT, "out", "caption.txt"), "w", encoding="utf-8").write(cap.strip() + "\n")
    open(os.path.join(ROOT, "out", "item_id.txt"), "w").write(vid)
    base = os.environ.get("MEDIA_BASE_URL", "")
    open(os.path.join(ROOT, "out", "video_url.txt"), "w").write(base + vid + ".mp4")
    print("hazır:", os.path.join("out", vid + ".mp4"))


if __name__ == "__main__":
    main()
