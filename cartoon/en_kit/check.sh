#!/bin/bash
# cartoon/en_kit/check.sh <story_id> [frames] : stills at the middle of each shot (+ last second) -> /tmp/<id>.jpg (contact sheet)
set -e
SID=$1; C=$(cd "$(dirname "$0")/.." && pwd); SC=/tmp
cd $C; rm -rf work stills; mkdir -p work; trap "rm -f story.js; rm -rf work stills" EXIT
python3 -c "
import re;t=open('stories/$SID/script.txt').read();open('work/s.txt','w').write(' '.join(re.sub(r'^\[[A-Z0-9_]+\]\s*','',l) for l in t.splitlines() if l.strip()))"
mkdir -p /tmp/tt && cp work/s.txt /tmp/tt/script.txt && python3 tools/timing_text.py /tmp/tt --en >/dev/null && cp /tmp/tt/work/*.json work/
cp stories/$SID/story.js story.js
F=$(node -e "
const s=require('fs').readFileSync('story.js','utf8');const m=JSON.parse('['+s.match(/anchors: \[([^\]]+)\]/)[1]+']');const fr=+s.match(/frames: (\d+)/)[1];
const sh=JSON.parse(s.match(/const SH = (\[.*?\]);/)[1]);const st=sh.map(([i])=>i?m[i]-4:0);st.push(fr);
const out=[];for(let k=0;k<sh.length;k++)out.push(Math.round((st[k]+st[k+1])/2));out.push(fr-15);console.log(out.join(','))")
python3 tools/render.py . stills ${2:-$F} --scale 0.5 2>&1 | grep -i "error\|hata\|uyuşm" || true
python3 tools/sheet.py stills $SC/$SID.jpg 7 >/dev/null; echo "$SID frames $F"
