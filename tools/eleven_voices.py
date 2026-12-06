#!/usr/bin/env python3
"""ElevenLabs ses kütüphanesinden Türkçe anlatıcı adaylarını bulur, önizlemelerini indirir (kredi harcamaz).
   --add VOICE_ID:PUBLIC_OWNER_ID  sesi hesabın kütüphanesine ekler (API ile kullanılabilmesi için gerekli)
python tools/eleven_voices.py [--n 12] [--add id:owner]
Çıktı: out/voices/NN_<ad>.mp3 + out/voices/voices.json + out/voices/LISTE.md"""
import argparse, json, os, re, urllib.parse, urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "out", "voices")


def req(url, key, data=None, method="GET"):
    r = urllib.request.Request(url, data=data, method=method, headers={"xi-api-key": key, "Accept": "application/json", **({"Content-Type": "application/json"} if data else {})})
    with urllib.request.urlopen(r, timeout=60) as f: return f.read()


def main():
    ap = argparse.ArgumentParser(); ap.add_argument("--n", type=int, default=12); ap.add_argument("--add", default="")
    a = ap.parse_args(); key = os.environ["ELEVENLABS_API_KEY"].strip()
    if a.add:
        vid, owner = a.add.split(":")
        print(req(f"https://api.elevenlabs.io/v1/voices/add/{owner}/{vid}", key, json.dumps({"new_name": "anlatici_" + vid[:6]}).encode(), "POST").decode()); return
    os.makedirs(OUT, exist_ok=True)
    seen, found = set(), []
    for uc in ("narrative_story", "", "conversational"):
        q = {"language": "tr", "page_size": 30, "sort": "usage_character_count_7d"}
        if uc: q["use_cases"] = uc
        data = json.loads(req("https://api.elevenlabs.io/v1/shared-voices?" + urllib.parse.urlencode(q), key))
        for v in data.get("voices", []):
            if v["voice_id"] in seen or not v.get("preview_url"): continue
            seen.add(v["voice_id"]); found.append(v)
        if len(found) >= a.n: break
    found = found[: a.n]
    rows = []
    for i, v in enumerate(found, 1):
        fn = f"{i:02d}_{re.sub(r'[^A-Za-z0-9]+', '_', v.get('name', 'ses'))[:24]}.mp3"
        open(os.path.join(OUT, fn), "wb").write(urllib.request.urlopen(v["preview_url"], timeout=60).read())
        rows.append({"no": i, "file": fn, "name": v.get("name"), "gender": v.get("gender"), "age": v.get("age"), "accent": v.get("accent"),
                     "use_case": v.get("use_case"), "descriptive": v.get("descriptive"), "voice_id": v["voice_id"], "public_owner_id": v.get("public_owner_id"),
                     "description": (v.get("description") or "")[:160]})
    json.dump(rows, open(os.path.join(OUT, "voices.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    md = ["| No | Ad | Cinsiyet | Yaş | Tür | voice_id |", "|---|---|---|---|---|---|"] + [f"| {r['no']} | {r['name']} | {r['gender']} | {r['age']} | {r['use_case']} | {r['voice_id']} |" for r in rows]
    open(os.path.join(OUT, "LISTE.md"), "w", encoding="utf-8").write("\n".join(md) + "\n"); print("\n".join(md))


if __name__ == "__main__":
    main()
