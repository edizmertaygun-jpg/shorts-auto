#!/usr/bin/env python3
"""Sessiz 'story' videosu için SADECE EFEKT sesleri (müzik ve atmosfer yok). Hepsi kodla sentezlenir ve
sahnedeki görsel olaylara (story.js animasyon zamanları) kare doğrulukla bağlanır.
Kullanım: python tools/sounddesign_story.py  -> out/mix.wav"""
import json, math, os, sys, wave
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import sounddesign as sd

ROOT = sd.ROOT; SR = sd.SR; db = sd.db


def crack():
    t = sd.t_(0.35); x = sd.filt(sd.rs.randn(len(t)), "highpass", 1800) * np.exp(-t * 60)
    x += sd.filt(sd.rs.randn(len(t)), "lowpass", 300) * np.exp(-t * 25) * 0.8; return x


def drip(f=1500):
    t = sd.t_(0.12); ph = 2 * math.pi * np.cumsum(f * (1 + 1.2 * np.exp(-t * 60))) / SR; return np.sin(ph) * np.exp(-t * 38)


def stamp():
    t = sd.t_(0.5); return (np.sin(2 * math.pi * 90 * t) * np.exp(-t * 14) * 1.2 + sd.filt(sd.rs.randn(len(t)), "lowpass", 1200) * np.exp(-t * 40))


def sweep_up(d, lo=400, hi=3200):
    n = int(d * SR); ph = 2 * math.pi * np.cumsum(np.geomspace(lo, hi, n)) / SR; return np.sin(ph) * np.linspace(0, 1, n) ** 1.8 * sd.env(n, 0.01, 0.06, 1)


def main():
    tl = json.load(open(os.path.join(ROOT, "timeline.json"), encoding="utf-8")); fps = tl["fps"]; dur = tl["frames"] / fps + 0.1
    m = sd.Mix(dur); F = lambda f: f / fps
    for i, s in enumerate(tl["segments"]):
        t0 = F(s["f0"]); lf = lambda k: t0 + k / fps; kind = s["kind"]
        # --- geçiş: yükselen süpürme + alt vuruş
        if i == 0: m.add(sd.boom(1.4), 0.15, 0.9); m.add(sd.whoosh(0.8, False), 0.1, 0.45)
        else: m.add(sd.whoosh(0.5, True), max(0, t0 - 0.5), 0.5); m.add(sd.boom(1.0 + 0.3 * (kind == "headline")), t0, 0.85)
        if s["id"] == "s8": m.add(sd.riser(1.8), max(0, t0 - 1.8), 0.5); m.add(sd.shimmer(2.5), t0 + 0.1, 0.35)
        if s.get("marker"): m.add(sd.bell(1760, 1.0), lf(14), 0.18)       # işaretçi halkası
        # --- türe göre vurgular
        if kind == "headline":
            for k, (_, _, sz) in enumerate(s["lines"]): m.add(sd.pop(360 + 70 * k), lf(k * 6 + 5), 0.5 - 0.05 * k, pan=(-0.4, 0.4)[k % 2])
        elif kind == "stat":
            A = (s.get("sx") or {}).get("counter", 12)
            for k in range(1, 17):
                p = k / 16.0; x = 1 - (1 - p) ** (1 / 3); m.add(sd.tick(700 + 55 * k), lf(A + 46 * x), 0.30, pan=0.15)
            m.add(sd.bell(1318.5), lf(A + 46), 0.42); m.add(sd.pop(300), lf(max(2, A - 6)), 0.35)
            if s["viz"] == "gauge": m.add(sweep_up(1.4), lf(A), 0.22)
            if s["viz"] == "rank":
                for k in range(len(s["rank"])): m.add(sweep_up(0.8, 300 + 80 * k, 1600 + 250 * k), lf(6 + 4 * k), 0.22)
            if s["viz"] == "years": m.add(stamp(), lf(A + 50), 0.9); m.add(sd.whoosh(0.7, False), lf(A), 0.25)
            if s["viz"] == "dots":
                nd = int(s["value"])
                for k in range(nd):
                    p = (k + 1) / nd; x = 1 - (1 - p) ** (1 / 3); m.add(sd.pop(500 + 12 * k), lf(A + 46 * x), 0.10, pan=-0.3 + 0.6 * (k % 7) / 6)
                m.add(sd.shimmer(2.0), lf(A + 46), 0.4)
        elif kind == "place":
            bb = (s.get("sx") or {}).get("badges", [20, 34])
            m.add(sd.pop(380), lf(6), 0.5)
            for k in range(len(s["badges"])): m.add(sd.pop(520 + 140 * k), lf(bb[k]), 0.5); m.add(sd.bell(1318.5 + 250 * k, 1.2), lf(bb[k] + 2), 0.25)
            m.add(sd.shimmer(2.2), lf(bb[0]), 0.28)
        elif kind == "bars":
            bs = (s.get("sx") or {}).get("bars", [6, 14, 22])
            for k in range(3):
                m.add(sweep_up(0.9, 300 + 100 * k, 1800 + 300 * k), lf(bs[k] + 4), 0.25); m.add(sd.pop(420 + 80 * k), lf(bs[k] + 22), 0.45)
        elif kind == "icons":
            ib = (s.get("sx") or {}).get("icons", [6, 15, 24])
            for k, (ic, _) in enumerate(s["icons"]):
                tt = lf(ib[k]); m.add(sd.pop(420 + 90 * k), tt, 0.5)
                if ic == "sun": m.add(sd.shimmer(2.2), tt + 0.1, 0.35)
                if ic == "rain":
                    for d in range(5): m.add(drip(1300 + 140 * (d % 3)), tt + 0.12 + 0.11 * d, 0.22)
                if ic == "dry": m.add(crack(), tt + 0.1, 0.6)
        else:  # outro
            m.add(sd.pop(520), lf(8), 0.8); m.add(sd.bell(1568), lf(14), 0.4); m.add(sd.shimmer(2.2), lf(14), 0.4)
    # --- altyazı kelimeleri: çok hafif daktilo tiki
    voice = tl.get("voice"); N = len(m.L); spe = np.zeros(N); vox = np.zeros(N)
    if voice:
        r = __import__("subprocess").run(["ffmpeg", "-v", "error", "-i", os.path.join(ROOT, tl["voice_src"]) if not os.path.isabs(tl["voice_src"]) else tl["voice_src"], "-f", "f32le", "-ar", str(SR), "-ac", "1", "-"], capture_output=True)
        v = np.frombuffer(r.stdout, dtype=np.float32).astype(np.float64); a = int(tl["voice_pad"] * SR); b = min(N, a + len(v)); vox[a:b] = v[:b - a]
        sp = np.zeros(N)
        for w in tl["words"]: sp[int(max(0, F(w["f0"]) - 0.04) * SR):int(min(N, (F(w["f1"]) + 0.12) * SR))] = 1
        k = np.exp(-np.arange(int(0.4 * SR)) / (0.15 * SR)); k /= k.sum(); spe = np.minimum(1, np.convolve(sp, k)[:N] * 1.15)
    else:
        for w in tl["words"]: m.add(sd.tick(2100), F(w["f0"]), 0.07, pan=0.0)
    g_sfx = db(-12) if voice else db(-5); duck = 1 - 0.55 * spe
    L, R = m.L[:N] * g_sfx * duck + vox * 0.85, m.R[:N] * g_sfx * duck + vox * 0.85
    fade = np.ones(N); fn = int(0.7 * SR); fade[-fn:] = np.linspace(1, 0, fn) ** 1.5
    L, R = np.tanh(L) * fade, np.tanh(R) * fade; pk = max(abs(L).max(), abs(R).max()); g = 0.89 / pk if pk > 0.89 else 1.0; L, R = L * g, R * g
    os.makedirs(os.path.join(ROOT, "out"), exist_ok=True); path = os.path.join(ROOT, "out", "mix.wav")
    st = (np.stack([L, R], 1) * 32767).astype("<i2")
    with wave.open(path, "wb") as wf: wf.setnchannels(2); wf.setsampwidth(2); wf.setframerate(SR); wf.writeframes(st.tobytes())
    print(f"mix.wav ({'ses + efekt' if voice else 'yalnızca efekt'}) · {dur:.1f} sn · tepe {pk:.2f}")


if __name__ == "__main__":
    main()
