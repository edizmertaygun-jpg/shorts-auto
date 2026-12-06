#!/usr/bin/env python3
"""Sound design for 'fmt' videos — everything synthesised in code and tied to the visual events in timeline.json:
music bed (pads + soft beat + pluck arpeggio, ducked under the voice), transitions (whoosh + sub boom),
reveals (pop + bell, rising pitch), countdown ticks, answer reveal chord, landing thuds, stacking clicks.
python tools/sounddesign_fmt.py -> out/mix.wav"""
import json, math, os, subprocess, sys, wave
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import sounddesign as sd

ROOT, SR, db = sd.ROOT, sd.SR, sd.db
mtof = lambda m: 440.0 * 2 ** ((m - 69) / 12)


def chord(m):  # reveal chord (major triad bells)
    x = sum(sd.bell(mtof(m + d), 1.6) for d in (0, 4, 7, 12)); return x / 3


def music(dur, bpm=100, seed=0):
    m = sd.Mix(dur); beat = 60 / bpm; bar = beat * 4
    prog = [(57, (0, 3, 7)), (53, (0, 4, 7)), (48, (0, 4, 7)), (55, (0, 4, 7))]  # Am F C G
    t, i = 0.0, 0
    while t < dur:
        root, iv = prog[i % 4]
        for d in iv: m.add(sd.pad_note(mtof(root + d - 12), bar * 1.05 + 1.2, 0.35), t, 0.55)
        for b in range(4):
            tb = t + b * beat
            m.add(sd.kick(), tb, 0.55 if b in (0, 2) else 0.3); m.add(sd.hat(), tb + beat / 2, 0.18, pan=0.3)
            for s in range(2): m.add(sd.pluck(mtof(root + 12 + iv[(b * 2 + s) % 3] + (12 if s else 0)), 0.35), tb + s * beat / 2, 0.12, pan=(-0.35, 0.35)[s])
        t += bar; i += 1
    return m


def main():
    tl = json.load(open(os.path.join(ROOT, "timeline.json"), encoding="utf-8")); fps = tl["fps"]; dur = tl["frames"] / fps + 0.2
    F = lambda f: f / fps; fx = sd.Mix(dur); fmt = tl["format"]; data = tl["data"]; beats = tl["beats"]
    fx.add(sd.boom(1.2), 0.05, 0.8); fx.add(sd.whoosh(0.7, False), 0.0, 0.4)
    seen = 0
    for i, b in enumerate(beats):
        t0 = F(b["f0"]); s = b["step"]
        if i > 0: fx.add(sd.whoosh(0.45, True), max(0, t0 - 0.45), 0.35); fx.add(sd.boom(0.6), t0, 0.35)
        if b.get("ask"): fx.add(sd.pop(620), t0 + 0.15, 0.5); fx.add(sd.bell(1568, 1.0), t0 + 0.2, 0.25)
        if b.get("outro"): fx.add(sd.pop(520), t0 + 0.2, 0.6); fx.add(sd.bell(1318.5), t0 + 0.4, 0.35); fx.add(sd.shimmer(2.2), t0 + 0.4, 0.35)
        if s > seen:                                            # new reveal
            seen = s; last = (fmt in ("countdown", "size", "timeline", "stacks") and s >= len(data.get("items", [])))
            if last: fx.add(sd.riser(1.4), max(0, t0 - 1.4), 0.35)
            fx.add(sd.pop(380 + 70 * s), t0 + 0.12, 0.55); fx.add(sd.bell(880 * 2 ** (min(s, 8) / 12), 1.2), t0 + 0.35, 0.22)
            if last: fx.add(chord(72), t0 + 0.5, 0.35); fx.add(sd.shimmer(2.5), t0 + 0.5, 0.35)
            if fmt == "countdown": fx.add(sd.riser(0.9) * 0.6, t0, 0.18)
            if fmt == "versus" and s in (1, 2): fx.add(sd.boom(1.0), t0 + 0.6, 0.8)
            if fmt == "stacks":
                its = data["items"]; mx = max(x["value"] for x in its); it = its[min(s, len(its)) - 1]
                rows = max(1, round(it["value"] / mx * 16 * (3 if data.get("unit") == "coin" else 1)))
                for r in range(rows): fx.add(sd.tick(900 + 40 * (r % 12)), t0 + F(r * 1.6 + 2), 0.18, pan=-0.2 + 0.4 * (r % 2))
            if fmt in ("quiz", "older") and s == 2:
                for n in range(3): fx.add(sd.tick(1200 if n < 2 else 1600), t0 + n, 0.6); fx.add(sd.pop(300), t0 + n, 0.3)
            if fmt in ("quiz", "older") and s == 3: fx.add(chord(72), t0 + 0.1, 0.6); fx.add(sd.shimmer(2.5), t0 + 0.1, 0.4)
            if fmt == "depth" and s == 2: fx.add(sd.whoosh(1.2, False), t0, 0.5); fx.add(sd.boom(1.6), t0 + 1.2, 0.8)
            if fmt == "quiz" and s == 1 or fmt == "older" and s == 1:
                for n in range(len(data.get("options", [0, 0]))): fx.add(sd.pop(500 + 90 * n), t0 + F(6 * n + 4), 0.4)
    N = len(fx.L); vox = np.zeros(N); spe = np.zeros(N)
    if tl.get("voice"):
        r = subprocess.run(["ffmpeg", "-v", "error", "-i", os.path.join(ROOT, tl["voice_src"]), "-f", "f32le", "-ar", str(SR), "-ac", "1", "-"], capture_output=True)
        v = np.frombuffer(r.stdout, dtype=np.float32).astype(np.float64); a = int(tl["voice_pad"] * SR); e = min(N, a + len(v)); vox[a:e] = v[:e - a]
        sp = np.zeros(N)
        for w in tl["words"]: sp[int(max(0, F(w["f0"]) - 0.05) * SR):int(min(N, (F(w["f1"]) + 0.15) * SR))] = 1
        kk = np.exp(-np.arange(int(0.4 * SR)) / (0.15 * SR)); kk /= kk.sum(); spe = np.minimum(1, np.convolve(sp, kk)[:N] * 1.15)
    mus = music(dur); mL, mR = mus.L[:N], mus.R[:N]
    g_mus = db(-21) * (1 - 0.6 * spe); g_fx = db(-11) * (1 - 0.35 * spe)
    L = mL * g_mus + fx.L[:N] * g_fx + vox * 0.9; R = mR * g_mus + fx.R[:N] * g_fx + vox * 0.9
    fade = np.ones(N); fn = int(0.8 * SR); fade[-fn:] = np.linspace(1, 0, fn) ** 1.5
    L, R = np.tanh(L) * fade, np.tanh(R) * fade; pk = max(abs(L).max(), abs(R).max()); g = 0.89 / pk if pk > 0.89 else 1.0
    os.makedirs(os.path.join(ROOT, "out"), exist_ok=True); path = os.path.join(ROOT, "out", "mix.wav")
    with wave.open(path, "wb") as wf: wf.setnchannels(2); wf.setsampwidth(2); wf.setframerate(SR); wf.writeframes((np.stack([L * g, R * g], 1) * 32767).astype("<i2").tobytes())
    print(f"mix.wav ({fmt}) · {dur:.1f} s · peak {pk:.2f}")


if __name__ == "__main__":
    main()
