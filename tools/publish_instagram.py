#!/usr/bin/env python3
"""Instagram Reels yükleyici (Graph API).

Kullanım:
  python tools/publish_instagram.py --video-url https://.../video.mp4 --caption-file out/caption.txt [--dry-run]

Ortam değişkenleri (GitHub Secrets):
  IG_TOKEN    erişim anahtarı (system-user token)
  IG_USER_ID  Instagram hesap numarası
Video, herkese açık bir adresten çekilir (Instagram dosya yüklemeyi kabul etmez).
"""
import argparse, os, sys, time, json, urllib.request, urllib.parse, urllib.error

API = "https://graph.facebook.com/v21.0"


def call(method, path, params):
    data = urllib.parse.urlencode(params).encode()
    url = f"{API}/{path}"
    req = urllib.request.Request(url if method == "POST" else url + "?" + data.decode(), data=data if method == "POST" else None, method=method)
    try:
        with urllib.request.urlopen(req, timeout=60) as r:
            return json.load(r)
    except urllib.error.HTTPError as e:
        sys.exit(f"HATA {e.code}: {e.read().decode()[:500]}")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--video-url", required=True)
    ap.add_argument("--caption-file", required=True)
    ap.add_argument("--dry-run", action="store_true")
    ap.add_argument("--cover-url", default="")  # Reels kapak resmi (isteğe bağlı)
    a = ap.parse_args()
    caption = open(a.caption_file, encoding="utf-8").read().strip()
    if a.dry_run:
        print("DRY RUN\nvideo:", a.video_url, "\ncaption:\n" + caption); return
    tok, uid = os.environ["IG_TOKEN"], os.environ["IG_USER_ID"]
    body = {"media_type": "REELS", "video_url": a.video_url, "caption": caption, "share_to_feed": "true", "access_token": tok}
    if a.cover_url: body["cover_url"] = a.cover_url
    c = call("POST", f"{uid}/media", body)
    cid = c["id"]; print("container:", cid)
    for i in range(40):                       # işlenmesini bekle (en çok ~7 dk)
        st = call("GET", cid, {"fields": "status_code,status", "access_token": tok})
        print(" durum:", st.get("status_code"));
        if st.get("status_code") == "FINISHED": break
        if st.get("status_code") in ("ERROR", "EXPIRED"): sys.exit(f"işlenemedi: {st}")
        time.sleep(10)
    else:
        sys.exit("zaman aşımı")
    p = call("POST", f"{uid}/media_publish", {"creation_id": cid, "access_token": tok})
    print("yayınlandı, medya id:", p["id"])


if __name__ == "__main__":
    main()
