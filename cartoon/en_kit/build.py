#!/usr/bin/env python3
"""python3 cartoon/en_kit/build.py <series> <ep> <story_id>
  eps/<ep>.txt (one sentence per line, optional [SPEAKER] tag) + common.js + <series>.js + eps/<ep>.js
  -> cartoon/stories/<story_id>/{script.txt, story.js}  (meta anchors/frames computed with timing_text.py --en)"""
import os, re, subprocess, sys, tempfile, shutil
H = os.path.dirname(os.path.abspath(__file__)); REPO = os.path.dirname(os.path.dirname(H))
ser, ep, sid = sys.argv[1:4]
txt = open(f"{H}/eps/{ep}.txt").read().strip()
lines = [l for l in txt.splitlines() if l.strip()]
for i, l in enumerate(lines):
    body = re.sub(r"^\[[A-Z0-9_]+\]\s*", "", l)
    n = len(re.findall(r"[.!?](?=\s|$)", body))
    assert n == 1 and re.search(r"[.!?]$", body), f"line {i} must be exactly one sentence: {l}"
clean = " ".join(re.sub(r"^\[[A-Z0-9_]+\]\s*", "", l) for l in lines)
tmp = tempfile.mkdtemp(); open(f"{tmp}/script.txt", "w").write(clean)
out = subprocess.run([sys.executable, f"{REPO}/cartoon/tools/timing_text.py", tmp, "--en"], capture_output=True, text=True).stdout
anchors = re.search(r"\[([\d, ]+)\]", out).group(1); frames = re.search(r"frames: (\d+)", out).group(1)
assert len(anchors.split(",")) == len(lines), (len(anchors.split(",")), len(lines))
epjs = open(f"{H}/eps/{ep}.js").read(); first, rest = epjs.split("\n", 1)
js = f"// {sid} — @ai.batuhan English A/B cartoon series (fiction). Built by cartoon/en_kit/build.py; edit the parts there and rebuild.\n" \
     f"export const meta = {{ fps: 30, frames: {frames}, anchors: [{anchors}], style: \"hd2d\" }};\n" + first + "\n" + open(f"{H}/common.js").read() + "\n" + open(f"{H}/{ser}.js").read() + "\n" + rest
d = f"{REPO}/cartoon/stories/{sid}"; os.makedirs(d, exist_ok=True)
open(f"{d}/story.js", "w").write(js); open(f"{d}/script.txt", "w").write("\n".join(lines) + "\n")
words = len(clean.split()); print(f"{sid}: {len(lines)} sentences, {words} words, nominal {int(frames)/30:.1f} s")
