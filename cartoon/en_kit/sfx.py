"""python3 cartoon/en_kit/sfx.py <story_id>...  -> sound.json (effects at every shot, A/B stamps, ticks) + voices.json (series default if missing)
Add new shot names to FX. post.json is written by hand (see GUIDE_EN.md)."""
import json, re, os
R = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "stories") + "/"
V = {"h": {"N": "en-US-ChristopherNeural", "VOICE": "en-US-GuyNeural", "DOUBLE": "en-US-AndrewNeural", "CLERK": "en-US-JennyNeural", "RADIO": "en-US-AndrewNeural", "RATE": "+4%"},
     "t": {"N": "en-US-AndrewNeural", "CALLER": "en-US-ChristopherNeural", "ANNOUNCER": "en-US-MichelleNeural", "WOMAN": "en-US-AriaNeural", "AGENT": "en-US-JennyNeural", "GREY": "en-US-GuyNeural", "RATE": "+6%"},
     "m": {"N": "en-US-AndrewNeural", "STRANGER": "en-GB-RyanNeural", "FRIEND": "en-US-EricNeural", "RATE": "+6%"}}
FX = {"hook": "sting", "outside": "riser", "door": "whoosh", "note": "paper", "send": "click", "photo": "click", "host1": "buzz", "knock": "thud", "voice": "door",
      "buzz": "buzz", "host2": "buzz", "stare": "riser", "recap": "swish", "handle": "door", "reveal": "sting", "mirror": "magic", "double": "impact", "table": "whoosh",
      "book": "paper", "speak": "sting", "run": "footsteps", "engine": "zip", "gps": "ding", "drive": "whoosh", "back": "riser", "open": "door", "claim": "whoosh",
      "grab": "footsteps", "tag": "paper", "ring": "bell", "answer": "click", "caller": "riser", "click": "click", "speaker": "ding", "look": "riser", "dark": "sting",
      "late": "impact", "shake": "swish", "pass": "paper", "warn": "riser", "steps": "footsteps", "smile": "pop", "bag": "success", "lean": "riser", "cctv": "sting",
      "bench": "whoosh", "case": "click", "env1": "cash", "env2": "coin", "rule": "stamp", "watch": "tick", "most": "pop", "notebook": "paper",
      "d10": "coin", "lost": "crash", "key": "magic", "offer": "riser", "laugh": "boing", "d1": "coin", "friend": "boing", "d20": "cash", "nobody": "success", "d29": "cash",
      "flip": "paper", "old": "riser", "turn": "paper", "last": "sting", "rise": "riser", "slam": "impact", "quiet": "whoosh",
      "plead": "riser", "yours": "sting", "self": "buzz", "stops": "riser", "front": "thud",
      "aisle": "footsteps", "env": "paper", "cockpit": "door", "pilot": "impact", "doors": "tick", "test": "riser", "badge": "stamp", "gone": "sting", "home": "buzz", "dont": "impact",
      "rip": "paper", "warm": "magic", "blackout": "thud", "swap": "sting", "exit": "riser", "shut": "impact", "write": "paper", "mine": "paper", "sink": "magic", "reply": "sting", "lock": "door",
      "real": "riser", "hands": "sting", "glow": "magic", "car": "zip", "wait": "riser", "clock": "tick", "arrive": "thud", "guest": "footsteps", "hello": "riser", "pen": "click",
      "cases": "whoosh", "pick": "pop", "empty": "sting", "dawn": "riser", "pile": "crash", "check": "paper", "trucks": "boing", "knows": "riser", "switch": "riser", "count": "coin", "beat": "success",
      "scream": "sting", "review": "paper", "lockcar": "click", "mirror2": "riser", "ash": "magic",
      "slam2": "impact", "window": "riser", "screen": "sting", "unlock": "click", "rollback": "whoosh", "lights": "impact", "clap": "pop", "seat": "buzz", "sprint": "footsteps",
      "panel": "sting", "floors": "riser", "lobby": "ding", "clerk": "riser", "press": "click", "climb": "riser", "display": "sting", "slide": "whoosh", "hall": "riser", "room": "thud",
      "card": "magic", "hello2": "sting", "sea": "riser", "desk": "paper", "notecu": "paper", "clock3": "tick", "crackle": "buzz", "radio": "riser", "voice2": "sting", "stairs": "footsteps", "slow": "footsteps", "beam": "whoosh", "speakr": "riser",
      "opens": "door", "lobby2": "riser", "clock2": "tick", "welcome": "sting", "ding": "ding", "oldkey": "paper", "hotcard": "magic",
      "press2": "click", "stuck": "riser", "warn2": "riser", "crack": "door", "lightsout": "thud", "ring": "bell", "call": "sting", "fall": "whoosh", "lobbyopen": "ding", "who": "sting"}
GAIN = {"sting": -5, "riser": -7, "footsteps": -8, "buzz": -8, "drumroll": -10, "tick": -5, "whoosh": -7}
import sys
for sid in sys.argv[1:]:
    d = R + sid; ser = sid.split("_")[1]; js = open(d + "/story.js").read()
    an = json.loads("[" + re.search(r"anchors: \[([^\]]+)\]", js).group(1) + "]"); fr = int(re.search(r"frames: (\d+)", js).group(1))
    sh = json.loads(re.search(r"const SH = (\[.*?\]);", js).group(1)); iA, iB, iQ = map(int, re.search(r'choice\(K, "[^"]+", "[^"]+", (\d+), (\d+), (\d+)\)', js).groups())
    sfx = []
    for i, name in sh:
        k = "drumroll" if name == "choice" else FX.get(name, "whoosh"); t0 = (an[i] if i else 2) / 30
        sfx.append({"t": round(t0, 2), "kind": k, "gain_db": GAIN.get(k, -5)})
        if i: sfx.append({"t": round(t0 - 0.12, 2), "kind": "swish", "gain_db": -9})
    sfx += [{"t": round(an[iA] / 30, 2), "kind": "stamp", "gain_db": -4}, {"t": round(an[iB] / 30, 2), "kind": "stamp", "gain_db": -4}]
    sfx += [{"t": round(an[iQ] / 30 + k, 2), "kind": "tick", "gain_db": -6} for k in (0, 0.5, 1.0)]
    sfx.append({"t": round(fr / 30 - 1.2, 2), "kind": "impact", "gain_db": -6})
    json.dump({"nominal": True, "sfx": sorted(sfx, key=lambda x: x["t"])}, open(d + "/sound.json", "w"), indent=1)
    if not os.path.exists(d + "/voices.json"): json.dump(V[ser], open(d + "/voices.json", "w"), indent=1)
