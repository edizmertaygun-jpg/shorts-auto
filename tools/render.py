#!/usr/bin/env python3
"""Kareleri Chromium (WebGL) ile üretir.
  python tools/render.py stills 20,120,300           # tek kareler -> work/stills
  python tools/render.py frames 0-399 [--scale .75]  # aralık -> work/frames  (--resume eksikleri tamamlar)
  python tools/render.py frames --workers 2          # tüm kareler, N işlemle paralel
GPU yoksa SwiftShader (CPU) kullanılır."""
import argparse, base64, functools, http.server, json, os, subprocess, sys, threading, time

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def serve():
    class Q(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a): pass
        def end_headers(self):
            self.send_header("Cache-Control", "no-store"); super().end_headers()
    Q.extensions_map.update({".js": "text/javascript", ".otf": "font/otf", ".json": "application/json"})
    srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Q, directory=ROOT))
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv


def parse(s, n):
    out = []
    for p in s.split(","):
        p = p.strip()
        if not p: continue
        if "-" in p:
            a, b = p.split("-"); out += range(int(a), min(int(b), n - 1) + 1)
        else: out.append(min(int(p), n - 1))
    return out


def worker(a, todo, outdir):
    from playwright.sync_api import sync_playwright
    srv = serve()
    args = ["--ignore-gpu-blocklist", "--disable-dev-shm-usage", "--no-sandbox", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--use-gl=angle"]
    with sync_playwright() as p:
        exe = "/usr/bin/google-chrome" if os.path.exists("/usr/bin/google-chrome") else None
        b = p.chromium.launch(executable_path=exe, args=args) if exe else p.chromium.launch(args=args)
        pg = b.new_page(viewport={"width": 540, "height": 960}); errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.on("console", lambda m: print("  [sayfa]", m.text) if m.type == "error" else None)
        entry = json.load(open(os.path.join(ROOT, "timeline.json"))).get("entry", "engine/index.html")
        pg.goto(f"http://127.0.0.1:{srv.server_port}/{entry}?scale={a.scale}")
        try: pg.wait_for_function("window.ready === true", timeout=240000)
        except Exception:
            print("HATA: sahne yüklenemedi", *errs, sep="\n  "); sys.exit(1)
        t0 = time.time()
        for i, f in enumerate(todo):
            url = pg.evaluate(f"window.renderFrame({f})")
            tmp = os.path.join(outdir, f"f{f:05d}.part"); fin = os.path.join(outdir, f"f{f:05d}.jpg")
            open(tmp, "wb").write(base64.b64decode(url.split(",", 1)[1])); os.replace(tmp, fin)
            if errs: print("HATA kare", f, errs[-1]); sys.exit(1)
            if (i + 1) % 25 == 0 or i + 1 == len(todo):
                per = (time.time() - t0) / (i + 1); print(f"  [{a.shard}] {i+1}/{len(todo)} · {per:.2f} sn/kare", flush=True)
        b.close()


def main():
    ap = argparse.ArgumentParser(); ap.add_argument("mode", choices=["frames", "stills"]); ap.add_argument("which", nargs="?")
    ap.add_argument("--scale", type=float, default=0.75); ap.add_argument("--resume", action="store_true"); ap.add_argument("--workers", type=int, default=1)
    ap.add_argument("--shard", default="0/1"); a = ap.parse_args()
    tl = json.load(open(os.path.join(ROOT, "timeline.json"))); n = tl["frames"]
    outdir = os.path.join(ROOT, "work", "frames" if a.mode == "frames" else "stills"); os.makedirs(outdir, exist_ok=True)
    todo = parse(a.which, n) if a.which else list(range(n))
    if a.resume: todo = [f for f in todo if not os.path.exists(os.path.join(outdir, f"f{f:05d}.jpg"))]
    if a.workers > 1 and a.shard == "0/1":
        procs = [subprocess.Popen([sys.executable, __file__, a.mode] + ([a.which] if a.which else []) + ["--scale", str(a.scale), "--shard", f"{k}/{a.workers}"] + (["--resume"] if a.resume else [])) for k in range(a.workers)]
        sys.exit(max(p.wait() for p in procs))
    k, m = map(int, a.shard.split("/")); todo = todo[k::m]
    print(f"kare: {len(todo)} · ölçek {a.scale} · shard {a.shard}")
    worker(a, todo, outdir)


if __name__ == "__main__":
    main()
