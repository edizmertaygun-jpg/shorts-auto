#!/usr/bin/env python3
"""work/frames + out/mix.wav -> out/<ad>.mp4 (1080x1920, H.264, -14 LUFS) + donma/siyah kare kontrolü + QA sayfası
python tools/finish.py "dosya_adi" """
import glob, json, os, re, subprocess, sys
from PIL import Image
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
name = re.sub(r"[^\w\-]+", "_", sys.argv[1] if len(sys.argv) > 1 else "video").strip("_")
tl = json.load(open(os.path.join(ROOT, "timeline.json"))); n = tl["frames"]
frames = sorted(glob.glob(os.path.join(ROOT, "work", "frames", "f*.jpg")))
if len(frames) != n: sys.exit(f"HATA: {n} kare beklenirken {len(frames)} var")
mix = os.path.join(ROOT, "out", "mix.wav"); dst = os.path.join(ROOT, "out", name + ".mp4"); tmp = dst + ".part.mp4"
r = subprocess.run(["ffmpeg", "-hide_banner", "-i", mix, "-af", "loudnorm=I=-14:TP=-1:LRA=11:print_format=json", "-f", "null", "-"], capture_output=True, text=True)
m = json.loads(r.stderr[r.stderr.rfind("{"):r.stderr.rfind("}") + 1])
af = f"loudnorm=I=-14:TP=-1:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true"
w0, h0 = Image.open(frames[0]).size
vf = "format=yuv420p" if (w0, h0) == (1080, 1920) else "scale=1080:1920:flags=lanczos,format=yuv420p"
subprocess.run(["ffmpeg", "-v", "error", "-y", "-framerate", str(tl["fps"]), "-i", os.path.join(ROOT, "work", "frames", "f%05d.jpg"), "-i", mix,
    "-vf", vf, "-af", af, "-ar", "48000", "-c:v", "libx264", "-preset", "medium", "-crf", "18", "-pix_fmt", "yuv420p", "-movflags", "+faststart",
    "-c:a", "aac", "-b:a", "192k", "-shortest", tmp], check=True)
os.replace(tmp, dst)
q = subprocess.run(["ffmpeg", "-hide_banner", "-i", dst, "-vf", "freezedetect=n=0.001:d=0.5,blackdetect=d=0.3:pix_th=0.06", "-af", "ebur128", "-f", "null", "-"], capture_output=True, text=True).stderr
print(f"{dst}\n  {n} kare · {n/tl['fps']:.2f} sn · {w0}x{h0} -> 1080x1920 · loudness {(re.findall(r'I:\s+(-?[\d.]+) LUFS', q) or ['?'])[-1]} LUFS")
print("  donma:", re.findall(r"freeze_start: ([\d.]+)", q) or "yok", "· siyah:", re.findall(r"black_start:([\d.]+)", q) or "yok")
pick = frames[::30][:60]; W, H, c = 144, 256, 10; rows = (len(pick) + c - 1) // c; im = Image.new("RGB", (c * W, rows * H), "#111")
for i, f in enumerate(pick): im.paste(Image.open(f).resize((W, H)), ((i % c) * W, (i // c) * H))
im.save(os.path.join(ROOT, "out", "qa_sheet.jpg"), quality=82)
