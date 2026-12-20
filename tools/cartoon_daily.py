#!/usr/bin/env python3
"""Günlük çizgi hikâye: kuyruktaki sıradaki Türkçe hikâyeyi seslendirir, çizer, MP4 + açıklama yazar.

  python tools/cartoon_daily.py                 # sıradaki yayınlanmamış hikâye (STORY_PREFIX=auto: 10:00 pa_*, 15:00 tr_*, 20:00 ge_*; yedek yo_*)
  python tools/cartoon_daily.py --story tr_001_eyfel
Çıktı: out/<id>.mp4, out/caption.txt, out/video_url.txt, out/item_id.txt
Ortam: SCALE (0.75), TR_VOICE (Piper modeli), MEDIA_BASE_URL
       STORY_PREFIX (auto | tr | yo | en | virgüllü liste, varsayılan auto) · TTS_SCRIPT (varsayılan tools/tts_tr.py; İngilizce: tools/tts_en.py)
"""
import argparse, glob, json, os, re, shutil, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CART = os.path.join(ROOT, "cartoon")
POSTED = os.path.join(ROOT, "posted.json")


def sh(*a, cwd=ROOT):
    print("$", " ".join(a), flush=True); subprocess.run(a, cwd=cwd, check=True)


def warp_fn(anchors, nominal_frames, words, fps=30, tail=0.9):
    """nominal kare -> gerçek saniye (engine/index.html ile aynı eşleme, ters yönde)"""
    starts = [0] + [i for i in range(1, len(words)) if re.search(r"[.!?]$", words[i - 1]["w"])]
    A = [round(words[i]["s"] * fps) for i in starts]; A[0] = min(A[0], anchors[0])
    n = min(len(A), len(anchors)); A, N = A[:n], anchors[:n]
    total = int(-(-(words[-1]["e"] + tail) * fps // 1)); A.append(total); N.append(nominal_frames)
    def f(nom):
        k = 0
        while k < len(N) - 2 and nom >= N[k + 1]: k += 1
        u = (nom - N[k]) / max(1, N[k + 1] - N[k]); return (A[k] + u * (A[k + 1] - A[k])) / fps
    return f, total / fps, len(starts)


def main():
    ap = argparse.ArgumentParser(); ap.add_argument("--story"); a = ap.parse_args()
    done = set(json.load(open(POSTED))) if os.path.exists(POSTED) else set()
    if a.story: sid = a.story
    else:
        pref = os.environ.get("STORY_PREFIX", "auto")
        if pref == "auto":
            # Türkçe kanal: 10:00 para dizisi (pa_), 15:00 korku dizisi (tr_), 20:00 gerilim dizisi (ge_); hepsi A/B oylamalı.
            # Bir dizinin bölümü yoksa önce "Ya … olsaydı?" yedekleri (yo_), sonra diğer kuyruklar.
            import datetime as _d
            h = _d.datetime.now(_d.timezone.utc).hour
            order = ["tr", "yo", "pa", "ge"] if 9 <= h < 14 else (["pa", "yo", "ge", "tr"] if h < 9 else ["ge", "yo", "pa", "tr"])
        else:
            order = pref.split(",")
        sid = None
        for pf in order:
            todo = [os.path.basename(d) for d in sorted(glob.glob(os.path.join(CART, "stories", pf + "_*"))) if os.path.basename(d) not in done]
            if todo: sid = todo[0]; break
        if not sid: sys.exit("Kuyruk boş: cartoon/stories/ altına yeni hikâye eklenmeli.")
    sd = os.path.join(CART, "stories", sid); print("hikâye:", sid)
    for d in ("work", "frames", "out"): shutil.rmtree(os.path.join(CART, d), ignore_errors=True); os.makedirs(os.path.join(CART, d))
    os.makedirs(os.path.join(ROOT, "out"), exist_ok=True)
    for f in ("script.txt", "story.js"): shutil.copy(os.path.join(sd, f), os.path.join(CART, f))
    # ElevenLabs: seriye göre ses (ELEVEN_VOICE_YO / ELEVEN_VOICE_TR), yoksa ELEVEN_VOICE_ID
    vk = "TR"  # tüm Türkçe diziler (korku, para, gerilim, yedek yo_) aynı sesi kullanır: ELEVEN_VOICE_TR / EDGE_VOICE_TR
    ev = os.environ.get("ELEVEN_VOICE_" + vk, "").strip()
    if ev: os.environ["ELEVEN_VOICE_ID"] = ev
    ed = os.environ.get("EDGE_VOICE_" + vk, "").strip()
    if ed: os.environ["EDGE_VOICE"] = ed
    sh(sys.executable, os.environ.get("TTS_SCRIPT", "tools/tts_tr.py"), CART)
    # efektleri nominal zamandan gerçek zamana taşı
    words = json.load(open(os.path.join(CART, "work", "words.json"), encoding="utf-8"))
    js = open(os.path.join(sd, "story.js"), encoding="utf-8").read()
    m = re.search(r"meta\s*=\s*\{[^}]*frames:\s*(\d+)[^}]*anchors:\s*\[([\d,\s]+)\]", js)
    snd = json.load(open(os.path.join(sd, "sound.json")))
    if m:
        nomF, anchors = int(m.group(1)), [int(x) for x in m.group(2).split(",")]
        W, dur, nsent = warp_fn(anchors, nomF, words)
        if nsent != len(anchors): print(f"UYARI: {nsent} cümle var, {len(anchors)} anchor")
        for q in snd.get("sfx", []): q["t"] = round(W(q["t"] * 30), 3)
    else:
        dur = words[-1]["e"] + 0.9
    snd.pop("nominal", None); snd["voice"] = "work/voice.wav"; snd["duration"] = round(dur, 2)
    for q in snd.get("sfx", []): q["gain_db"] = q.get("gain_db", 0) - 4
    json.dump(snd, open(os.path.join(CART, "sound.json"), "w"), indent=1)
    sh(sys.executable, "tools/audio.py", ".", cwd=CART)
    sh(sys.executable, "tools/render.py", ".", "frames", "--scale", os.environ.get("SCALE", "0.75"), cwd=CART)
    sh(sys.executable, "tools/finish.py", ".", sid, cwd=CART)
    shutil.copy(os.path.join(CART, "out", sid + ".mp4"), os.path.join(ROOT, "out", sid + ".mp4"))
    post = json.load(open(os.path.join(sd, "post.json"), encoding="utf-8"))
    tags = " ".join("#" + t.lstrip("#") for t in post.get("hashtags", []))
    cap = post.get("text", post.get("title", "")).strip() + "\n\n" + tags
    open(os.path.join(ROOT, "out", "caption.txt"), "w", encoding="utf-8").write(cap.strip() + "\n")
    open(os.path.join(ROOT, "out", "item_id.txt"), "w").write(sid)
    open(os.path.join(ROOT, "out", "title.txt"), "w", encoding="utf-8").write(post.get("title", ""))
    open(os.path.join(ROOT, "out", "video_url.txt"), "w").write(os.environ.get("MEDIA_BASE_URL", "") + sid + ".mp4")
    # kapak resmi (Instagram kapağı / YouTube küçük resmi): hata olursa paylaşım kapaksız sürer
    try:
        sh(sys.executable, "tools/cover.py", ".", sid, os.path.join(ROOT, "out", sid + "_cover.jpg"), cwd=CART)
        open(os.path.join(ROOT, "out", "cover_url.txt"), "w").write(os.environ.get("MEDIA_BASE_URL", "") + sid + "_cover.jpg")
    except Exception as e:
        print("UYARI: kapak üretilemedi:", e)
    print("hazır:", "out/" + sid + ".mp4")


if __name__ == "__main__":
    main()
