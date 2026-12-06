#!/usr/bin/env python3
"""python tools/sheet.py <klasör> <çıktı.jpg> [sütun]  -> kontak sayfası"""
import sys, glob, os
from PIL import Image
d, out = sys.argv[1], sys.argv[2]; c = int(sys.argv[3]) if len(sys.argv) > 3 else 5
fs = sorted(glob.glob(os.path.join(d, "f*.jpg"))); W, H = 288, 512; rows = (len(fs) + c - 1) // c
im = Image.new("RGB", (c * W, rows * H), "#111")
for i, f in enumerate(fs): im.paste(Image.open(f).resize((W, H)), ((i % c) * W, (i // c) * H))
im.save(out, quality=85); print(out, len(fs))
