#!/usr/bin/env python3
"""Ses tasarımı: tamamı kodla sentezlenir (örnek dosya yok). timeline.json'a göre:
  - atmosfer: rüzgâr + düşük drone + pad (Re minör), yoğunluk sıra 10 -> 1 yükselir
  - ritim: yumuşak kick / hat / arpej (sıra 10'dan itibaren)
  - geçişler: yükselen süpürme + sub boom (sıra 3-1'de daha büyük), sıra 1 öncesi riser
  - vurgular: sayaç tikleri + final çan, karşılaştırma çubuğu pop'u, özet çubuk tikleri, 'takip et' pop'u
  - konuşma varken müzik otomatik kısılır (ducking)
Kullanım: python tools/sounddesign.py [--voice]  -> out/mix.wav  (--voice: work/seg_XX.mp3 dosyalarını da karıştır)"""
import json, math, os, subprocess, sys
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve
import wave

SR = 48000
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PAD = 0.12
rs = np.random.RandomState(7)
mtof = lambda m: 440.0 * 2 ** ((m - 69) / 12)
db = lambda d: 10 ** (d / 20)


def filt(x, kind, fc, order=2):
    sos = butter(order, fc, btype=kind, fs=SR, output="sos"); return sosfilt(sos, x)


def bp(x, lo, hi): return filt(filt(x, "highpass", lo), "lowpass", hi)


class Mix:
    def __init__(self, dur):
        self.n = int(dur * SR); self.L = np.zeros(self.n); self.R = np.zeros(self.n)

    def add(self, sig, t0, gain=1.0, pan=0.0):
        i = int(t0 * SR)
        if i >= self.n or i + len(sig) <= 0: return
        a = max(0, -i); b = min(len(sig), self.n - i); s = sig[a:b] * gain
        p = (pan + 1) * math.pi / 4
        self.L[i + a:i + b] += s * math.cos(p); self.R[i + a:i + b] += s * math.sin(p)


def env(n, a, r, curve=2.0):
    e = np.ones(n); na, nr = int(a * SR), int(r * SR)
    if na: e[:na] = np.linspace(0, 1, na) ** curve
    if nr: e[-nr:] *= np.linspace(1, 0, nr) ** curve
    return e


def t_(d): return np.arange(int(d * SR)) / SR


# ---------------------------------------------------------------- ses nesneleri
def pad_note(f, d, bright):
    t = t_(d); x = np.zeros_like(t)
    for det in (-7, 0, 7):
        ff = f * 2 ** (det / 1200)
        for k in range(1, 9): x += np.sin(2 * math.pi * ff * k * t + rs.rand() * 6.28) / k ** 1.4
    x = filt(x, "lowpass", 400 + 2600 * bright) * env(len(t), 0.9, 1.6)
    return x / 6


def pluck(f, d=0.5):
    t = t_(d); x = np.sin(2 * math.pi * f * t) + 0.45 * np.sin(2 * math.pi * 2 * f * t) * np.exp(-t * 14) + 0.2 * np.sin(2 * math.pi * 3 * f * t) * np.exp(-t * 22)
    return x * np.exp(-t * 7.5) * env(len(t), 0.003, 0.02, 1)


def kick():
    t = t_(0.42); ph = 2 * math.pi * np.cumsum(46 + 110 * np.exp(-t * 28)) / SR
    return (np.sin(ph) * np.exp(-t * 8.5) + 0.25 * rs.randn(len(t)) * np.exp(-t * 90))


def hat(open_=False):
    t = t_(0.09 if not open_ else 0.25); return filt(rs.randn(len(t)), "highpass", 7500) * np.exp(-t * (60 if not open_ else 18))


def boom(big=1.0):
    d = 1.6 + 0.8 * big; t = t_(d); ph = 2 * math.pi * np.cumsum(38 + 60 * np.exp(-t * 7)) / SR
    x = np.sin(ph) * np.exp(-t * (2.2 / big)) * 1.4
    x += filt(rs.randn(len(t)), "lowpass", 260) * np.exp(-t * 9) * 1.2
    x += 0.5 * bp(rs.randn(len(t)), 900, 5000) * np.exp(-t * 26)
    return x


def whoosh(d=0.55, up=True):
    n = int(d * SR); noise = rs.randn(n); out = np.zeros(n); blocks = 24; bl = n // blocks
    for b in range(blocks):
        p = (b + 0.5) / blocks; fc = 300 * (14 ** (p if up else 1 - p)); seg = noise[b * bl:(b + 1) * bl + 1]
        out[b * bl:b * bl + len(seg)] = bp(np.pad(seg, (0, 0)), fc * 0.55, min(fc * 1.7, 20000)) if len(seg) > 64 else 0
    e = (np.linspace(0, 1, n) ** 1.6) if up else (np.linspace(1, 0, n) ** 1.6)
    return out * e * 3.0


def riser(d):
    t = t_(d); n = len(t); nz = rs.randn(n)
    x = bp(nz, 500, 9000) * (t / d) ** 2.2
    ph = 2 * math.pi * np.cumsum(180 * 2 ** (2.2 * t / d)) / SR; x = x * 1.6 + 0.35 * np.sin(ph) * (t / d) ** 1.5
    return x * env(n, 0.2, 0.01, 1)


def tick(f):
    t = t_(0.06); return (np.sin(2 * math.pi * f * t) * np.exp(-t * 70) + 0.3 * rs.randn(len(t)) * np.exp(-t * 300))


def bell(f, d=1.8):
    t = t_(d); x = np.zeros_like(t)
    for r, a, dc in ((1, 1, 2.6), (2.76, 0.5, 3.4), (5.4, 0.28, 5.0), (8.9, 0.12, 7.0)): x += a * np.sin(2 * math.pi * f * r * t) * np.exp(-t * dc)
    return x * env(len(t), 0.002, 0.05, 1) * 0.6


def pop(f=520):
    t = t_(0.18); ph = 2 * math.pi * np.cumsum(f * (1 + 1.6 * np.exp(-t * 40))) / SR; return np.sin(ph) * np.exp(-t * 22)


def shimmer(d=2.5):
    t = t_(d); x = np.zeros_like(t)
    for k, f in enumerate((1174.7, 1568.0, 1760.0, 2349.3, 3136.0)): x += np.sin(2 * math.pi * f * t + k) * (0.5 + 0.5 * np.sin(2 * math.pi * (0.7 + k * 0.23) * t + k)) / 5
    return x * env(len(t), 0.3, 1.8, 1.5) * 0.5


def wind(dur):
    n = int(dur * SR); x = rs.randn(n); a = bp(x, 180, 900); b = bp(rs.randn(n), 900, 3200)
    t = np.arange(n) / SR; l1 = 0.55 + 0.45 * np.sin(2 * math.pi * 0.11 * t + 1.0) * np.sin(2 * math.pi * 0.047 * t + 2.0); l2 = 0.5 + 0.5 * np.sin(2 * math.pi * 0.23 * t)
    return a * l1 * 1.0 + b * l2 * 0.35


# ---------------------------------------------------------------- ana akış
def load_voice(path):
    r = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-f", "f32le", "-ar", str(SR), "-ac", "1", "-"], capture_output=True)
    return np.frombuffer(r.stdout, dtype=np.float32).astype(np.float64)


def main():
    use_voice = "--voice" in sys.argv
    tl = json.load(open(os.path.join(ROOT, "timeline.json"), encoding="utf-8")); fps = tl["fps"]; dur = tl["frames"] / fps + 0.2
    N = int(dur * SR); fT = lambda f: f / fps
    segs = {s["id"]: s for s in tl["segments"]}
    # yoğunluk eğrisi: hook 0.35, sıra 10 -> 1 yükselir, outro iner
    ks, vs = [0.0], [0.30]
    for s in tl["segments"]:
        c = fT((s["f0"] + s["f1"]) / 2)
        v = 0.32 if s["type"] == "hook" else 0.45 if s["type"] == "outro" else 0.40 + 0.60 * (10 - s["rank"]) / 9
        ks.append(c); vs.append(v)
    ks.append(dur); vs.append(0.3)
    inten = np.interp(np.arange(N) / SR, ks, vs)

    music = Mix(dur); sfx = Mix(dur); atmos = Mix(dur)
    # --- atmosfer: rüzgâr (hook ve outro'da daha açık)
    w = wind(dur); wv = np.interp(np.arange(N) / SR, [0, fT(segs["hook"]["f1"]), fT(segs["hook"]["f1"]) + 1.5, fT(segs["outro"]["f0"]) - 0.5, fT(segs["outro"]["f0"]) + 1.0, dur], [1.0, 0.9, 0.45, 0.45, 0.9, 0.7])
    atmos.L += w[:N] * wv * 0.20; atmos.R += np.roll(w, 4800)[:N] * wv * 0.20
    # --- müzik: Re minör, 104 bpm
    bpm = 104; beat = 60 / bpm; bar = 4 * beat
    chords = [(38, [50, 53, 57, 62]), (34, [46, 50, 53, 58]), (41, [53, 57, 60, 65]), (36, [48, 52, 55, 60])]  # Dm Bb F C (kök, pad notaları)
    nb = int(dur / bar) + 2
    for b in range(nb):
        root, notes = chords[b % 4]; t0 = b * bar; br = float(inten[min(N - 1, int(t0 * SR))])
        for k, m in enumerate(notes): music.add(pad_note(mtof(m), bar + 1.6, br), t0, 0.5 * (0.6 + 0.4 * br), pan=(-0.6, -0.2, 0.2, 0.6)[k])
        sub = np.sin(2 * math.pi * mtof(root) * t_(bar)) * env(int(bar * SR), 0.05, 0.4, 1); music.add(sub, t0, 0.55 * br)
        # arpej (8'lik)
        pat = [0, 2, 1, 3, 2, 3, 1, 2]
        for i, pi in enumerate(pat):
            tt = t0 + i * beat / 2
            if tt >= dur: break
            v = float(inten[int(tt * SR)]); music.add(pluck(mtof(notes[pi] + 24), 0.5), tt, 0.20 * max(0, v - 0.30), pan=-0.5 + 0.2 * (i % 5))
    # ritim: sıra 10 -> outro başı
    r_on = segs["r10"]["f0"] / fps; r_off = segs["outro"]["f0"] / fps
    t = math.ceil(r_on / beat) * beat
    while t < r_off:
        i = int(round(t / beat)); v = float(inten[int(t * SR)])
        music.add(kick(), t, 0.55 * (0.5 + 0.5 * v))
        music.add(hat(i % 2 == 1), t + beat / 2, 0.12 * v, pan=0.3)
        if i % 4 == 2: music.add(hat(False), t + beat * 0.75, 0.08 * v, pan=-0.3)
        t += beat
    # --- geçişler ve vurgular
    for s in tl["segments"]:
        t0 = fT(s["f0"])
        if s["type"] == "item":
            big = 1.0 + (10 - s["rank"]) / 9 * 0.9
            if s["rank"] == 1:
                sfx.add(riser(2.2), max(0, t0 - 2.2), 0.55); music.add(shimmer(3.0), t0 + 0.05, 0.28)
                sfx.add(boom(2.0), t0, 1.15); sfx.add(bp(rs.randn(int(2.2 * SR)), 5000, 14000) * np.exp(-t_(2.2) * 2.4), t0, 0.22)
            else:
                sfx.add(whoosh(0.5, True), max(0, t0 - 0.5), 0.34); sfx.add(boom(big), t0, 0.62 + 0.2 * (big - 1))
            # sayaç tikleri (hud.js ile aynı eğri: lf 9 -> 49, easeOutCubic) + final çan
            for k in range(1, 17):
                p = k / 16.0; x = 1 - (1 - p) ** (1 / 3); tt = t0 + (9 + 40 * x) / fps
                sfx.add(tick(700 + 55 * k), tt, 0.20, pan=0.15)
            sfx.add(bell(1318.5 if s["rank"] > 1 else 1568.0), t0 + 49 / fps, 0.25 if s["rank"] > 1 else 0.34)
            sfx.add(pop(380), t0 + 5 / fps, 0.22)         # isim girişi
        elif s["type"] == "hook":
            sfx.add(riser(1.1), 0.0, 0.0); sfx.add(whoosh(0.9, False), 0.15, 0.30); sfx.add(boom(1.2), 0.45, 0.55)
            tw = next((w for w in tl["words"] if w["seg"] == "hook" and "ikincisinden" in w["w"].lower()), None); a = fT(tw["f0"]) if tw else fT(s["f0"]) + 1.8
            sfx.add(whoosh(0.35, True), a - 0.2, 0.22); sfx.add(pop(300), a + 0.1, 0.35); sfx.add(bell(1046.5), a + 0.8, 0.22)
            sfx.add(riser(1.4), fT(s["f1"]) - 1.4, 0.40)
        else:
            sfx.add(whoosh(0.5, True), max(0, t0 - 0.5), 0.3); sfx.add(boom(1.0), t0, 0.5)
            for i in range(10): sfx.add(tick(900 + 40 * (9 - i)), t0 + (3 + 3 * i + 6) / fps, 0.14, pan=-0.2)
            sfx.add(pop(440), t0 + 40 / fps, 0.4); sfx.add(shimmer(2.2), t0 + 40 / fps, 0.22)
    # --- konuşma zarfı -> ducking
    sp = np.zeros(N)
    for w_ in tl["words"]:
        a, b = int(max(0, fT(w_["f0"]) - 0.05) * SR), int(min(N, (fT(w_["f1"]) + 0.15) * SR)); sp[a:b] = 1
    sm = np.exp(-np.arange(int(0.5 * SR)) / (0.18 * SR)); sm /= sm.sum(); spe = fftconvolve(sp, sm)[:N]; spe = np.minimum(1, spe * 1.15)
    duck = 1 - 0.58 * spe
    # --- ses (varsa)
    voice = np.zeros(N)
    if use_voice:
        for s in tl["segments"]:
            if s.get("file"):
                v = load_voice(os.path.join(ROOT, s["file"])); a = int((fT(s["f0"]) + PAD) * SR); b = min(N, a + len(v)); voice[a:b] += v[:b - a]
    # --- toplama
    mL = music.L * duck * db(-9.5); mR = music.R * duck * db(-9.5)
    sL = sfx.L * db(-9) * (1 - 0.35 * spe); sR = sfx.R * db(-9) * (1 - 0.35 * spe)
    aL = atmos.L * db(6) * (1 - 0.3 * spe); aR = atmos.R * db(6) * (1 - 0.3 * spe)
    L = mL + sL + aL + voice * 0.9; R = mR + sR + aR + voice * 0.9
    fade = np.ones(N); fn = int(1.0 * SR); fade[-fn:] = np.linspace(1, 0, fn) ** 1.5; fade[:int(0.05 * SR)] = np.linspace(0, 1, int(0.05 * SR))
    L, R = np.tanh(L * 1.1) * fade, np.tanh(R * 1.1) * fade
    pk = max(np.abs(L).max(), np.abs(R).max()); g = 0.89 / pk if pk > 0.89 else 1.0; L, R = L * g, R * g
    os.makedirs(os.path.join(ROOT, "out"), exist_ok=True); path = os.path.join(ROOT, "out", "mix.wav")
    st = (np.stack([L, R], 1) * 32767).astype("<i2")
    with wave.open(path, "wb") as wf: wf.setnchannels(2); wf.setsampwidth(2); wf.setframerate(SR); wf.writeframes(st.tobytes())
    rms = lambda x: 20 * math.log10(np.sqrt(np.mean(x ** 2)) + 1e-9)
    print(f"mix.wav · {dur:.1f} sn · tepe {pk:.2f} · müzik {rms(mL):.1f} dB · sfx {rms(sL):.1f} dB · atmosfer {rms(aL):.1f} dB" + (f" · ses {rms(voice):.1f} dB" if use_voice else " · (ses yok)"))


if __name__ == "__main__":
    main()
