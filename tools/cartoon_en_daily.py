#!/usr/bin/env python3
"""@ai.batuhan: English A/B cartoon series. Picks today's episode, counts the A/B votes of the previous episode, renders it.

  python tools/cartoon_en_daily.py                    # series from the clock (UTC): 09-14 money, 14-19 thriller, else horror
  python tools/cartoon_en_daily.py --series m         # force a series (m | t | h)
  python tools/cartoon_en_daily.py --story en_m_001_penny_deal
  python tools/cartoon_en_daily.py --save-media ID MEDIA_ID     # after posting: remember the Instagram media id (votes)

Folders: cartoon/stories/en_<s>_<NNN><branch>_<name>   s = m (money) | t (thriller) | h (horror)
  Episode NNN may have several versions (002a, 002b): the letter is the choice at the end of episode NNN-1.
  The version whose letter won the comment vote is posted; the others are never posted.
Votes: Instagram comments of the posted previous episode (IG_TOKEN, IG_USER_ID). A comment counts when it is clearly A or B
  ("A", "b!", "option A", "I pick B", 🅰️/🅱️); one vote per account (the latest), the channel's own comments are ignored.
  No votes / a tie / no API access -> the series' default letter (series.json). Usernames and comment texts are never written to disk.
Output: same as tools/cartoon_daily.py (out/<id>.mp4, caption.txt, video_url.txt, item_id.txt) + out/choice.txt
"""
import argparse, collections, datetime, glob, json, os, re, subprocess, sys, urllib.parse, urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
STORIES = os.path.join(ROOT, "cartoon", "stories")
POSTED = os.path.join(ROOT, "posted.json")
MEDIA = os.path.join(ROOT, "cartoon", "en_media.json")
SERIES = os.path.join(ROOT, "cartoon", "en_series.json")
API = "https://graph.facebook.com/v21.0"
PAT = re.compile(r"^en_([a-z])_(\d{3})([a-z]?)_")


def load(p, d):
    try: return json.load(open(p, encoding="utf-8"))
    except Exception: return d


def episodes(s):
    """{num: {branch: sid}}"""
    eps = collections.defaultdict(dict)
    for d in sorted(glob.glob(os.path.join(STORIES, f"en_{s}_*"))):
        sid = os.path.basename(d); m = PAT.match(sid)
        if m and os.path.exists(os.path.join(d, "story.js")): eps[int(m.group(2))][m.group(3)] = sid
    return dict(sorted(eps.items()))


def vote_of(text):
    t = text.strip().lower()
    if "🅰" in t and "🅱" not in t: return "a"
    if "🅱" in t and "🅰" not in t: return "b"
    t = re.sub(r"[^\w\s]", " ", t); t = re.sub(r"\s+", " ", t).strip()
    m = re.fullmatch(r"(?:(?:i|id|i d|i would|i ll|i will|definitely|def|100)\s+)?(?:(?:pick|choose|chose|go with|say|vote|take)\s+)?(?:option|choice|team)?\s*([ab])(?:\s+(?:for sure|all the way|obviously|100))?", t)
    return m.group(1) if m else None


def count_votes(media_id):
    tok, uid = os.environ.get("IG_TOKEN", ""), os.environ.get("IG_USER_ID", "")
    if not (tok and media_id): return None, "no token or media id"
    get = lambda url: json.load(urllib.request.urlopen(url, timeout=30))
    try:
        me = get(f"{API}/{uid}?" + urllib.parse.urlencode({"fields": "username", "access_token": tok})).get("username", "") if uid else ""
        url = f"{API}/{media_id}/comments?" + urllib.parse.urlencode({"fields": "text,username,timestamp", "limit": 50, "access_token": tok})
        last, n, seen = {}, 0, 0
        while url and n < 40:
            r = get(url); n += 1
            for c in r.get("data", []):
                seen += 1
                u = c.get("username") or c.get("id")
                if not u or u == me: continue
                v = vote_of(c.get("text", ""))
                if v and (u not in last or c.get("timestamp", "") >= last[u][0]): last[u] = (c.get("timestamp", ""), v)
            url = r.get("paging", {}).get("next")
        print(f"comments read: {seen}, valid A/B votes: {len(last)}")      # counts only, never names or texts
        return collections.Counter(v for _, v in last.values()), None
    except Exception as e:
        msg = str(e)
        if hasattr(e, "read"):
            try: msg += " " + e.read().decode()[:300]
            except Exception: pass
        print("comment read FAILED:", msg[:400]); return None, msg[:200]


def pick(series, posted):
    eps = episodes(series)
    for num, br in eps.items():
        if any(sid in posted for sid in br.values()): continue
        if len(br) == 1: return next(iter(br.values())), "single version"
        prev = eps.get(num - 1, {}); prev_sid = next((s for s in prev.values() if s in posted), None)
        if prev and not prev_sid: return None, f"episode {num - 1} not posted yet"
        default = load(SERIES, {}).get(series, {}).get("default", "a")
        votes, err = count_votes(load(MEDIA, {}).get(prev_sid)) if prev_sid else (None, "no previous episode")
        if votes and votes.get("a", 0) != votes.get("b", 0):
            win = "a" if votes["a"] > votes["b"] else "b"; why = f"votes A {votes['a']} · B {votes['b']}"
        else:
            win = default; why = f"default {default.upper()} ({err or 'no votes or a tie: ' + str(dict(votes or {}))})"
        return br.get(win) or next(iter(br.values())), why
    return None, "no unposted episode"


def main():
    ap = argparse.ArgumentParser(); ap.add_argument("--series"); ap.add_argument("--story"); ap.add_argument("--save-media", nargs=2)
    a = ap.parse_args()
    if a.save_media:
        m = load(MEDIA, {}); m[a.save_media[0]] = a.save_media[1]
        json.dump(m, open(MEDIA, "w", encoding="utf-8"), indent=1); print("saved media id:", a.save_media[0]); return
    posted = set(load(POSTED, []))
    if a.story: sid, why = a.story, "--story"
    else:
        h = datetime.datetime.now(datetime.timezone.utc).hour
        first = a.series or ("m" if 9 <= h < 14 else "t" if 14 <= h < 19 else "h")
        sid = None
        for s in [first] + [x for x in "mth" if x != first]:          # empty series -> another series' NEW story (never a vote episode out of its slot)
            sid, why = pick(s, posted); print(f"series {s}: {sid or '-'} ({why})")
            if sid and (s == first or why == "single version"): break
            sid = None
        if not sid: sys.exit("No English episode ready: add cartoon/stories/en_* (see GUIDE_EN.md).")
    os.makedirs(os.path.join(ROOT, "out"), exist_ok=True)
    open(os.path.join(ROOT, "out", "choice.txt"), "w").write(f"{sid}\n{why}\n")
    voices = load(os.path.join(STORIES, sid, "voices.json"), {})
    env = {**os.environ, "TTS_SCRIPT": "tools/tts_edge_en.py", "EDGE_VOICES": json.dumps(voices)}
    if voices.get("N"): env["EDGE_VOICE_EN"] = voices["N"]
    if voices.get("RATE"): env["EDGE_RATE"] = voices["RATE"]
    sys.exit(subprocess.run([sys.executable, os.path.join(ROOT, "tools", "cartoon_daily.py"), "--story", sid], env=env).returncode)


if __name__ == "__main__":
    main()
