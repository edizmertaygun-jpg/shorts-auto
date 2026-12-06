#!/usr/bin/env python3
"""Openverse API'den ses efekti bulur ve indirir. YALNIZCA source=freesound ve license=cc0 olanlar.

  python tools/fetch_sfx.py                 # tüm efekt türleri, her türden 1 dosya
  python tools/fetch_sfx.py --per-kind 3    # her türden 3 dosya
  python tools/fetch_sfx.py --kinds whoosh,pop

Çıktı: cartoon/sfx/<tür>_<n>.<uzantı>, cartoon/sfx/sources.json, cartoon/sfx/KAYNAKLAR.md
Not: Openverse anonim erişimde dakikada sınırlı istek kabul eder; betik istekler arasında bekler.
"""
import argparse, json, os, re, sys, time, urllib.parse, urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "cartoon", "sfx")
API = "https://api.openverse.org/v1/audio/"
UA = "shorts-auto-sfx-fetcher/1.0 (github.com/edizmertaygun-jpg/shorts-auto)"

# efekt türü -> (arama sorgusu, en uzun süre ms)
KINDS = {
    "whoosh": ("whoosh", 3000), "swish": ("swish swoosh", 2000), "pop": ("pop cartoon", 1500),
    "boing": ("boing spring cartoon", 2500), "thud": ("thud", 2000), "stamp": ("rubber stamp", 2000),
    "impact": ("impact hit", 3000), "crash": ("crash", 4000), "ding": ("ding", 3000), "bell": ("bell ring", 4000),
    "cash": ("cash register", 4000), "coin": ("coin", 2500), "paper": ("paper rustle", 3000), "click": ("click", 1000),
    "tick": ("clock tick", 3000), "door": ("door open", 4000), "footsteps": ("footsteps", 6000), "splash": ("splash water", 4000),
    "glass": ("glass clink", 3000), "magic": ("magic sparkle", 4000), "buzz": ("buzzer wrong", 3000), "success": ("success jingle", 4000),
    "riser": ("riser", 8000), "sting": ("dramatic sting", 5000), "drumroll": ("drum roll", 8000), "zip": ("zipper", 2500),
    "typing": ("typing keyboard", 6000),
}


def get(url, tries=5):
    for i in range(tries):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "application/json"})
            with urllib.request.urlopen(req, timeout=60) as r:
                return r.read()
        except urllib.error.HTTPError as e:
            if e.code == 429 or e.code >= 500:
                wait = int(e.headers.get("Retry-After", 0) or 0) or 15 * (i + 1)
                print(f"  {e.code}, {wait} sn bekleniyor", flush=True); time.sleep(wait); continue
            raise
        except Exception as e:  # ağ hatası
            print("  hata:", e, flush=True); time.sleep(5 * (i + 1))
    raise RuntimeError("istek başarısız: " + url)


def search(q, maxdur, n):
    params = {"q": q, "source": "freesound", "license": "cc0", "page_size": 20, "mature": "false"}
    data = json.loads(get(API + "?" + urllib.parse.urlencode(params)))
    out = []
    for r in data.get("results", []):
        # güvenlik: filtreyi istemci tarafında da uygula
        if (r.get("source") or r.get("provider")) != "freesound" or (r.get("license") or "").lower() != "cc0":
            continue
        d = r.get("duration") or 0
        if not r.get("url") or (d and (d < 150 or d > maxdur)):
            continue
        out.append(r)
        if len(out) >= n: break
    return out


def main():
    ap = argparse.ArgumentParser(); ap.add_argument("--per-kind", type=int, default=1); ap.add_argument("--kinds", default="")
    a = ap.parse_args()
    kinds = [k for k in (a.kinds.split(",") if a.kinds else KINDS) if k in KINDS]
    os.makedirs(OUT, exist_ok=True)
    src_path = os.path.join(OUT, "sources.json")
    sources = json.load(open(src_path, encoding="utf-8")) if os.path.exists(src_path) else []
    have = {s["openverse_id"] for s in sources}
    for kind in kinds:
        q, maxdur = KINDS[kind]
        print(f"[{kind}] '{q}'", flush=True)
        try:
            res = search(q, maxdur, a.per_kind)
        except Exception as e:
            print("  arama başarısız:", e); continue
        if not res: print("  uygun CC0 freesound sonucu yok"); continue
        n = sum(1 for s in sources if s["kind"] == kind)
        for r in res:
            if r["id"] in have: continue
            n += 1
            ext = (r.get("filetype") or os.path.splitext(urllib.parse.urlparse(r["url"]).path)[1].lstrip(".") or "mp3").lower()
            fn = f"{kind}_{n}.{re.sub(r'[^a-z0-9]', '', ext) or 'mp3'}"
            try:
                blob = get(r["url"])
            except Exception as e:
                print("  indirilemedi:", e); n -= 1; continue
            open(os.path.join(OUT, fn), "wb").write(blob)
            sources.append({"file": fn, "kind": kind, "title": r.get("title"), "creator": r.get("creator"), "creator_url": r.get("creator_url"),
                            "freesound_page": r.get("foreign_landing_url"), "download_url": r["url"], "license": "CC0 1.0",
                            "license_url": r.get("license_url") or "https://creativecommons.org/publicdomain/zero/1.0/",
                            "source": "freesound (Openverse üzerinden)", "openverse_id": r["id"], "duration_ms": r.get("duration")})
            have.add(r["id"]); print(f"  + {fn}  ({r.get('title')} — {r.get('creator')})", flush=True)
        time.sleep(2)
    json.dump(sources, open(src_path, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    lines = ["# Ses efektleri — kaynak listesi", "",
             "Tümü [Openverse API](https://api.openverse.org) ile bulundu; yalnızca `source=freesound` ve `license=cc0` (CC0 1.0, kamu malı) sonuçlar alındı.",
             "CC0 atıf gerektirmez; yine de kaynaklar aşağıda listelenmiştir.", "",
             "| Dosya | Tür | Başlık | Yapan | Freesound sayfası | Lisans |", "|---|---|---|---|---|---|"]
    for s in sorted(sources, key=lambda s: (s["kind"], s["file"])):
        t = (s["title"] or "").replace("|", "/")
        lines.append(f"| {s['file']} | {s['kind']} | {t} | {s['creator'] or ''} | {s['freesound_page'] or ''} | [CC0 1.0]({s['license_url']}) |")
    open(os.path.join(OUT, "KAYNAKLAR.md"), "w", encoding="utf-8").write("\n".join(lines) + "\n")
    print(f"tamam: {len(sources)} dosya -> cartoon/sfx/")


if __name__ == "__main__":
    main()
