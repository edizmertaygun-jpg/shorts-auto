#!/usr/bin/env python3
"""cizgi-short · bölüm kapak resmi (Instagram Reels / YouTube küçük resmi), 1080x1920 JPG.
Kullanım: python tools/cover.py <cartoon_dizini> <hikaye_id> <cikti.jpg>
Hikâyenin story.js ve script.txt dosyaları cartoon dizinine kopyalanmış ve work/words.json hazır olmalı (cartoon_daily.py bunu yapar).
post.json içindeki isteğe bağlı alan:  "cover": {"frame": 960, "subtitle": "İLK EV"}
  frame: kapakta kullanılacak nominal kare (yoksa videonun ~%60'ı), subtitle: alt satır (yoksa yazılmaz).
Dizi adı ve bölüm numarası başlıktaki "(Blok Köy N. bölüm)" kısmından alınır.
Instagram profil ızgarası kapağın ortasındaki 3:4 alanı gösterir; yazılar o alanın içinde kalır.
"""
import sys, os, re, json, subprocess, shutil, tempfile
from PIL import Image, ImageDraw, ImageFont, ImageFilter

def main():
    cart, sid, out = os.path.abspath(sys.argv[1]), sys.argv[2], os.path.abspath(sys.argv[3])
    post = json.load(open(os.path.join(cart, "stories", sid, "post.json"), encoding="utf-8")) if os.path.exists(os.path.join(cart, "stories", sid, "post.json")) else {}
    cv = post.get("cover", {})
    js = open(os.path.join(cart, "story.js"), encoding="utf-8").read()
    m = re.search(r"frames:\s*(\d+)", js); n = int(m.group(1)) if m else 900
    f = int(cv.get("frame", n * 0.6))
    tmp = tempfile.mkdtemp()
    subprocess.run([sys.executable, "tools/render.py", ".", "stills", str(f), "--scale", "1", "--clean", "--out", tmp], cwd=cart, check=True)
    img = Image.open(os.path.join(tmp, f"f{f:05d}.jpg")).convert("RGB").resize((1080, 1920)); shutil.rmtree(tmp, ignore_errors=True)
    W, H = img.size
    # okunurluk: üstte ve altta yumuşak karartma
    sh = Image.new("L", (W, H), 0); d = ImageDraw.Draw(sh)
    for y in range(H):
        a = max(0, 1 - y / 900) * 170 if y < 900 else max(0, (y - 1250) / 670) * 190
        d.line([(0, y), (W, y)], fill=int(a))
    img = Image.composite(Image.new("RGB", (W, H), (10, 12, 20)), img, sh)
    dr = ImageDraw.Draw(img)
    font = os.path.join(cart, "fonts", "Nunito.ttf")
    def F(sz):
        fo = ImageFont.truetype(font, sz)
        try: fo.set_variation_by_axes([900])
        except Exception: pass
        return fo
    def txt(t, y, sz, fill, stroke=14, maxw=980):
        fo = F(sz)
        while dr.textlength(t, font=fo) > maxw and sz > 40: sz -= 4; fo = F(sz)
        dr.text((W // 2, y), t, font=fo, fill=fill, anchor="mm", stroke_width=stroke, stroke_fill=(20, 16, 30))
    t = post.get("title", "")
    mm = re.search(r"\(([^()]*?)\s+(\d+)\.\s*bölüm\)", t, re.I)
    series, ep = (mm.group(1).strip(), mm.group(2)) if mm else ("", "")
    if series:  # dizi adı rozeti
        fo = F(64); tw = dr.textlength(series.upper(), font=fo)
        x0, y0 = W // 2 - tw / 2 - 40, 300
        dr.rounded_rectangle([x0, y0, x0 + tw + 80, y0 + 104], radius=22, fill=(90, 154, 58), outline=(20, 16, 30), width=8)
        dr.text((W // 2, y0 + 54), series.upper(), font=fo, fill=(255, 255, 255), anchor="mm")
    if ep: txt(f"{ep}. BÖLÜM", 540, 210, (255, 216, 106), stroke=18)
    if cv.get("subtitle"): txt(cv["subtitle"].upper(), 1520, 110, (255, 255, 255))
    img.save(out, "JPEG", quality=92); print("kapak:", out)

if __name__ == "__main__":
    main()
