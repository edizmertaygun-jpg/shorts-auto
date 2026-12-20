#!/usr/bin/env python3
"""YouTube'a Shorts yükler (YouTube Data API v3, resumable upload). Yalnızca standart kütüphane.
python tools/publish_youtube.py --video out/x.mp4 --caption-file out/caption.txt [--privacy public]
Ortam: YT_CLIENT_ID, YT_CLIENT_SECRET, YT_REFRESH_TOKEN  (yoksa sessizce atlar, çıkış 0)
       YT_PRIVACY (public | unlisted | private, varsayılan public), YT_CATEGORY (varsayılan 24 = Eğlence)
Başlık: açıklamanın ilk satırı (≤ 95 karakter) + " #Shorts". Etiketler açıklamadaki #etiketlerden."""
import argparse, json, os, re, sys, urllib.parse, urllib.request


def token():
    data = urllib.parse.urlencode({"client_id": os.environ["YT_CLIENT_ID"], "client_secret": os.environ["YT_CLIENT_SECRET"],
                                   "refresh_token": os.environ["YT_REFRESH_TOKEN"], "grant_type": "refresh_token"}).encode()
    with urllib.request.urlopen("https://oauth2.googleapis.com/token", data=data, timeout=60) as r:
        return json.loads(r.read())["access_token"]


def main():
    ap = argparse.ArgumentParser(); ap.add_argument("--video", required=True); ap.add_argument("--caption-file", required=True)
    ap.add_argument("--title", default=""); ap.add_argument("--thumb", default=""); ap.add_argument("--privacy", default=os.environ.get("YT_PRIVACY", "public"))
    a = ap.parse_args()
    if not all(os.environ.get(k, "").strip() for k in ("YT_CLIENT_ID", "YT_CLIENT_SECRET", "YT_REFRESH_TOKEN")):
        print("YouTube bilgileri yok, atlanıyor"); return
    cap = open(a.caption_file, encoding="utf-8").read().strip()
    tags = [t.lstrip("#") for t in re.findall(r"#[\wÀ-ɏ]+", cap)][:15]
    first = re.sub(r"#\S+", "", cap.split("\n")[0]).strip()
    title = (a.title or first or "Shorts")
    title = (title[:92].rsplit(" ", 1)[0] + "…") if len(title) > 95 else title
    title = (title + " #Shorts")[:100]
    meta = {"snippet": {"title": title, "description": cap[:4900] + ("\n\n#Shorts" if "#shorts" not in cap.lower() else ""),
                        "tags": tags, "categoryId": os.environ.get("YT_CATEGORY", "24")},
            "status": {"privacyStatus": a.privacy, "selfDeclaredMadeForKids": False}}
    tok = token(); size = os.path.getsize(a.video)
    req = urllib.request.Request("https://www.googleapis.com/upload/youtube/v3/videos?uploadType=resumable&part=snippet,status",
                                 data=json.dumps(meta).encode(), method="POST",
                                 headers={"Authorization": "Bearer " + tok, "Content-Type": "application/json; charset=UTF-8",
                                          "X-Upload-Content-Type": "video/mp4", "X-Upload-Content-Length": str(size)})
    with urllib.request.urlopen(req, timeout=60) as r:
        loc = r.headers["Location"]
    with open(a.video, "rb") as f:
        up = urllib.request.Request(loc, data=f.read(), method="PUT", headers={"Content-Type": "video/mp4", "Content-Length": str(size)})
    with urllib.request.urlopen(up, timeout=600) as r:
        res = json.loads(r.read())
    st = res.get("status", {})
    print(f"YouTube'a yüklendi: https://youtube.com/shorts/{res['id']} · durum: {st.get('privacyStatus')} · {st.get('uploadStatus')}")
    if a.thumb and os.path.exists(a.thumb):  # küçük resim (kanal doğrulanmamışsa YouTube reddedebilir; video etkilenmez)
        try:
            with open(a.thumb, "rb") as f:
                tr = urllib.request.Request(f"https://www.googleapis.com/upload/youtube/v3/thumbnails/set?videoId={res['id']}", data=f.read(), method="POST",
                                            headers={"Authorization": "Bearer " + tok, "Content-Type": "image/jpeg"})
            urllib.request.urlopen(tr, timeout=60).read(); print("küçük resim yüklendi")
        except urllib.error.HTTPError as e:
            print("UYARI: küçük resim yüklenemedi:", e.code, e.read().decode()[:300])
    if a.privacy == "public" and st.get("privacyStatus") != "public":
        print("UYARI: video herkese açık değil (Google onaylanmamış API projelerinde videoları gizli tutabiliyor)")


if __name__ == "__main__":
    try:
        main()
    except urllib.error.HTTPError as e:
        print("YouTube hatası:", e.code, e.read().decode()[:500]); sys.exit(1)
