// Ya son dolmuş her gece seni bekleseydi? — "Ya … olsaydı?" serisi, cizgi-short, Türkçe sesli
export const meta = { fps: 30, frames: 2192, anchors: [14, 110, 252, 350, 497, 574, 659, 728, 862, 974, 1121, 1195, 1262, 1442, 1592, 1663, 1803, 1908, 2114] };

const SHOTS = [[0, "hook"], [106, "dish"], [248, "run"], [346, "driver"], [493, "rain"], [570, "snow"], [655, "empty"], [724, "taxi"], [858, "found"], [970, "guard"], [1117, "wait"], [1191, "why"], [1258, "daughter"], [1438, "hope"], [1588, "phone"], [1659, "come"], [1799, "push"], [1904, "call"], [2110, "ask"]];
const shotAt = (f) => { let i = 0; while (i < SHOTS.length - 1 && f >= SHOTS[i + 1][0]) i++; const f0 = SHOTS[i][0], f1 = i < SHOTS.length - 1 ? SHOTS[i + 1][0] : meta.frames; return { name: SHOTS[i][1], f0, f1, t: f - f0, d: f1 - f0 }; };
let R = {};
const ff = `CizgiFont, Nunito, sans-serif`;
const tag = (name) => (g, w) => {
  const k = w / 1080; g.save(); g.font = `900 ${34 * k}px ${ff}`; const tw = g.measureText(name).width + 50 * k, x = w / 2 - tw / 2, y = 1150 * k;
  g.fillStyle = "#e9f1fa"; g.strokeStyle = "#1d1622"; g.lineWidth = 5 * k; g.beginPath(); g.roundRect(x, y, tw, 52 * k, 14 * k); g.fill(); g.stroke();
  g.fillStyle = "#1d1622"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(name, w / 2, y + 27 * k); g.restore();
};
const title = (txt, y = 300, size = 84, col = "#ffffff") => (g, w) => {
  const k = w / 1080; g.save(); g.font = `900 ${size * k}px ${ff}`; g.textAlign = "center"; g.lineJoin = "round";
  txt.split("\n").forEach((l, i) => { const yy = (y + i * size * 1.12) * k; g.lineWidth = 16 * k; g.strokeStyle = "#1d1622"; g.strokeText(l, w / 2, yy); g.fillStyle = col; g.fillText(l, w / 2, yy); }); g.restore();
};
function canvasTex(THREE, w, h, draw) {
  const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
// kartın elinin dünyadaki yeri: side -1 = ekranda sol el, 1 = sağ el
const handAt = (pos, [ua, la], side = 1, build = "adult") => {
  const kid = build === "kid", H = kid ? 1.7 : 2.2, tw = kid ? 118 : build === "stout" ? 190 : 150, sy = kid ? 613 : build === "stout" ? 453 : 468, U = kid ? 96 : 112, L = kid ? 86 : 100, r = Math.PI / 180;
  const x = tw * 0.44 + U * Math.sin(ua * r) + L * Math.sin((ua + la) * r), y = sy + U * Math.cos(ua * r) + L * Math.cos((ua + la) * r);
  return [pos[0] + side * x * H / 1000, pos[1] + (975 - y) * H / 1000, pos[2] + 0.06];
};
const DX = 0, KX = 100, YX = 200, SX = 300, PX = 400; // durak, mutfak, yokuş, kızının şehri, itme sahnesi

// önü +z'ye bakan dolmuş: 2.3 m geniş, 4.6 m uzun
function van(E, col, text, pos, rot = 0, o = {}) {
  const { T, THREE } = E, g = E.group(null, pos, rot), L = o.len || 4.6, hz = L / 2, B = E.mat(col), K = E.mat("#22252c"), glass = E.mat("#ffe9b0", { emissive: "#ffcf7a", glow: 0.55 });
  E.box(2.3, 1.15, L, B, [0, 0.4, 0], { parent: g }); E.box(2.2, 1.15, L - 0.3, B, [0, 1.55, -0.1], { parent: g }); E.box(2.32, 0.16, L + 0.02, E.mat("#ffffff"), [0, 1.05, 0], { parent: g });
  E.box(1.9, 0.85, 0.06, glass, [0, 1.66, hz - 0.25], { parent: g }); E.box(1.3, 0.3, 0.06, K, [0, 0.62, hz], { parent: g }); E.box(2.4, 0.18, 0.12, E.mat("#8d97a6"), [0, 0.38, hz + 0.02], { parent: g });
  for (const s of [-1, 1]) {
    const n = Math.floor((L - 0.8) / 0.95); for (let i = 0; i < n; i++) E.box(0.06, 0.75, 0.75, glass, [s * 1.1, 1.7, -hz + 0.75 + i * 0.95], { parent: g });
    for (const z of [-hz + 0.9, hz - 0.9]) E.cyl(0.4, 0.4, 0.26, K, [s * 1.08, 0.4, z], { parent: g, center: true, rot: [0, 0, Math.PI / 2] });
    const l = E.cyl(0.17, 0.17, 0.08, new THREE.MeshToonMaterial({ color: "#fff6d8", emissive: "#ffe08a", emissiveIntensity: 1 }), [s * 0.85, 0.78, hz + 0.02], { parent: g, center: true, rot: [Math.PI / 2, 0, 0] }); (g.lights = g.lights || []).push(l.material);
    E.box(0.2, 0.3, 0.05, E.mat("#c8242c"), [s * 0.95, 0.85, -hz - 0.01], { parent: g });
  }
  E.label(T.sign(text, { bg: "#1d2238", fg: "#ffd86a", border: "#ffd86a", size: 170, h: 260 }), 1.7, 0.43, [0, 2.95, hz - 0.5], { parent: g }); E.box(1.8, 0.5, 0.1, K, [0, 2.7, hz - 0.58], { parent: g });
  return g;
}
const weather = (kind, f) => (g, w, h) => {
  const k = w / 1080, r = (i, n) => { const x = Math.sin(i * 127.1 + n * 311.7) * 43758.5453; return x - Math.floor(x); }; g.save();
  if (kind === "rain") { g.strokeStyle = "rgba(190,215,255,.65)"; g.lineWidth = 4 * k; for (let i = 0; i < 90; i++) { const y = ((r(i, 1) * 2000 + f * (48 + r(i, 3) * 14)) % 2000) * k, x = (r(i, 2) * 1180 - 20) * k; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 12 * k, y + 60 * k); g.stroke(); } }
  else { g.fillStyle = "rgba(255,255,255,.92)"; for (let i = 0; i < 90; i++) { const y = ((r(i, 1) * 1960 + f * (5 + r(i, 3) * 5)) % 1960) * k, x = (r(i, 2) * 1080 + 26 * Math.sin(f / 18 + i)) * k; g.beginPath(); g.arc(x, y, (5 + r(i, 4) * 8) * k, 0, 7); g.fill(); } }
  g.restore();
};
const both = (...a) => (g, w, h) => a.forEach((o) => o && o(g, w, h));

// Takip çağrısı: son cümlede alt-orta bölgede çıkan sarı rozet
const followCTA = (f, from, sub) => (g, w) => {
  if (f < from) return; const k = w / 1080, a = Math.min(1, (f - from) / 8), s = (0.8 + 0.2 * a) * (1 + 0.025 * Math.sin((f - from) / 5));
  const W = 760 * k, H = 150 * k, cx = w / 2, cy = 1470 * k, F = `CizgiFont, Nunito, sans-serif`;
  g.save(); g.globalAlpha = a; g.translate(cx, cy); g.scale(s, s);
  g.fillStyle = "#ffd86a"; g.strokeStyle = "#1d1622"; g.lineWidth = 9 * k; g.beginPath(); g.roundRect(-W / 2, -H / 2, W, H, 40 * k); g.fill(); g.stroke();
  const ix = -W / 2 + 85 * k; g.fillStyle = "#e0303a"; g.beginPath(); g.arc(ix, 0, 50 * k, 0, 7); g.fill(); g.stroke();
  g.fillStyle = "#ffffff"; g.fillRect(ix - 26 * k, -7 * k, 52 * k, 14 * k); g.fillRect(ix - 7 * k, -26 * k, 14 * k, 52 * k);
  g.fillStyle = "#1d1622"; g.textAlign = "center"; g.textBaseline = "middle"; const tx = 45 * k;
  g.font = `900 ${66 * k}px ${F}`; g.fillText("TAKİP ET", tx, -22 * k); g.font = `800 ${34 * k}px ${F}`; g.fillText(sub, tx, 38 * k); g.restore();
};

export function build(E) {
  const { S, T } = E;
  const road = (x, seed) => { E.ground(T.plaster("#8f949e"), 90, 0.1, [x, -0.02, 0]); E.box(60, 0.12, 3, E.mat("#b9b4a8"), [x, -0.02, -8]); S.row(x - 24, x + 24, -13, { seed, d: 6 }); };
  // ---- durak ----
  road(DX, 4); S.lamp(DX - 1.9, -3.6, { on: true });
  R.stop = E.group(null, [DX + 1.2, 0, -2.55]); E.cyl(0.05, 0.05, 2.9, E.mat("#e9edf2"), [0, 0, 0], { parent: R.stop, seg: 8 }); E.label(T.sign("DURAK", { bg: "#2f5fb0", fg: "#ffffff", border: "#ffffff", size: 240 }), 0.72, 0.29, [0, 2.75, 0.07], { parent: R.stop });
  R.van = van(E, "#3f9a8a", "SON DOLMUŞ", [DX - 0.1, 0, -5]);
  R.taxi = E.group(null, [DX, 0, 0]); const car = S.car(0, 0, { col: "#f2c23a" }); R.taxi.add(car); car.position.set(-0.3, 0, -3.4); E.label(T.sign("TAKSİ", { bg: "#1d1622", fg: "#ffd86a", border: "#ffd86a", size: 260 }), 0.9, 0.34, [-0.4, 2.2, -2.95], { parent: R.taxi });
  // ---- lokanta mutfağı ----
  E.ground(T.tiles("#e6e2d8", "#b9c4c4", 6), 30, 0.25, [KX, -0.015, 0]);
  S.room({ x: KX, w: 7, d: 6, h: 6, wall: T.tiles("#f1efe8", "#d8e6e6", 10), floor: T.tiles("#e6e2d8", "#b9c4c4", 6), floorRep: 0.25, window: false, door: false });
  S.counter(KX, -0.5, { w: 4.6, col: "#8d97a6", top: "#dfe5ec" });
  for (const [x, n] of [[-0.92, 9], [0.92, 13]]) for (let i = 0; i < n; i++) E.cyl(0.27, 0.2, 0.045, E.mat(i % 4 ? "#ffffff" : "#8fc0e0"), [KX + x, 1.18 + i * 0.055, -0.5], { seg: 22 });
  for (let i = 0; i < 7; i++) E.sphere(0.07 + (i % 3) * 0.03, E.mat("#eaf6ff"), [KX - 0.3 + i * 0.1, 1.22 + (i % 2) * 0.06, -0.3], { seg: 12 });
  E.cyl(0.42, 0.42, 0.08, E.mat("#ffffff"), [KX + 0.75, 2.95, -2.9], { center: true, rot: [Math.PI / 2, 0, 0] }); E.box(0.04, 0.3, 0.03, E.mat("#1d1622"), [KX + 0.75, 2.95, -2.84]); R.hand = E.group(null, [KX + 0.75, 2.95, -2.82]); E.box(0.03, 0.36, 0.02, E.mat("#c8242c"), [0, 0, 0], { parent: R.hand });
  // ---- yokuş ----
  road(YX, 9); S.lamp(YX + 1.9, -3.2, { on: true }); R.broken = van(E, "#3f9a8a", "SON DOLMUŞ", [YX - 0.1, 0, -5]);
  // ---- kızının şehri ----
  road(SX, 15); S.lamp(SX - 1.9, -3.4, { on: true }); van(E, "#c8505a", "SON OTOBÜS", [SX + 0.1, 0, -5.2], 0, { len: 5.4 });
  // ---- itme ----
  road(PX, 21); S.lamp(PX - 2.1, -3.4, { on: true }); R.push = van(E, "#3f9a8a", "SON DOLMUŞ", [PX + 2.55, 0, -1.6], Math.PI / 2);
  // ---- karakterler ----
  const me = { hair: "spiky", hairCol: "#2a1d16", seed: 4, skin: "#f2d6b8" };
  E.actor("sena", { ...me, shirt: "#f4f1ea", apron: "#3f8ad0" }); E.actor("sen", { ...me, shirt: "#e8a33c" });
  E.actor("kem", { shirt: "#f4f1ea", jacket: "#7a3f34", hair: "short", hairCol: "#7a7a80", moustache: "#5a5a60", hat: "cap", hatCol: "#3a4a6a", seed: 21, skin: "#e9c3a0", build: "stout" });
  E.actor("bek", { shirt: "#2f4a7a", buttons: "#e8c45a", hat: "police", hatCol: "#22305a", hair: "short", hairCol: "#8a8a8a", glasses: true, seed: 33, skin: "#f6dcc0" });
  E.actor("asci", { shirt: "#ffffff", buttons: "#1d1622", hat: "chef", moustache: "#2a1d16", seed: 41, skin: "#f2d6b8", build: "stout" });
  E.actor("gar", { shirt: "#ffffff", jacket: "#2b2633", tie: "#c8242c", hair: "bun", hairCol: "#8a4a2a", seed: 43, skin: "#f6dcc0" });
  E.actor("y1", { shirt: "#7b5ac9", hair: "long", hairCol: "#2a1d16", seed: 45, skin: "#e9c3a0" }); E.actor("y2", { shirt: "#4f9a5a", hair: "part", hairCol: "#c98a3a", glasses: true, seed: 47, skin: "#f2d6b8" });
  E.actor("kiz", { shirt: "#8fd6d0", pants: "#5fb0aa", hair: "long", hairCol: "#4a2f20", seed: 51, skin: "#e9c3a0" });
}

export function frame(f, E) {
  const X = E.X, sh = shotAt(f), { t, d, f0, f1 } = sh, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const C = (p0, l0, v0, p1, l1, v1) => E.camAt(f, [{ f: f0, pos: p0, look: l0, fov: v0 }, { f: f1, pos: p1 || p0, look: l1 || l0, fov: v1 || v0 }], { creep: 0.04 });
  const put = (id, seed, pos, o) => A.push({ id, pos, tint: sh.name === "dish" ? undefined : "#dcdcf2", st: st(seed, o) });
  const PH = { kind: "phone", hand: "r" }, EAR = [[10, 4], [52, 112]], wide = (x) => C([x, 1.7, 3.9], [x, 1.45, -1], 52, null, null, 50);
  let cam, light = ["night", "interior", 0.45], flash = 0, overlay = null;
  R.van.visible = R.stop.visible = true; R.taxi.visible = false; R.van.position.set(DX - 0.1, 0.012 * Math.sin(f * 1.3), -5); R.hand.rotation.z = 0; R.push.position.x = PX + 2.55;
  R.broken.lights.forEach((m) => { m.emissiveIntensity = 0; m.color.set("#8a8a80"); });
  const kemal = (o) => put("kem", 21, [YX + 0.6, 0, -0.9], { look: -0.5, ...o }), sen = (o) => put("sen", 4, [YX - 0.6, 0, -0.9], { look: 0.5, ...o });
  const smoke = () => { for (const i of [0, 1]) FX.push({ kind: "puff", pos: [YX - 0.4 + i * 0.6, 1.5 + ((t / 40 + i * 0.5) % 1) * 0.9, -2.3], size: 0.8, t: 0.3 * ((t / 40 + i * 0.5) % 1) }); };

  switch (sh.name) {
    case "hook": { put("kem", 21, [DX - 0.6, 0, -1.5], { face: "happy", arms: "wave", phase: t / 60, look: 0.4 }); put("sen", 4, [DX + 0.55, 0, -1.2], { face: "wow", arms: "up", look: -0.5 }); cam = C([DX, 1.8, 4.4], [DX, 1.7, -2], 52, [DX, 1.8, 3.9]); overlay = title("YA SON DOLMUŞ\nHER GECE SENİ\nBEKLESEYDİ?", 210, 92, "#ffd86a"); break; }
    case "dish": {
      light = "interior"; const n = t > 70; R.hand.rotation.z = n ? 0 : (70 - t) / 70 * 1.4; put("sena", 4, [KX, 0.5, -1.2], { face: n ? "nervous" : "sad", arms: [[24, 40 + 14 * Math.sin(t / 4)], [24, 40 - 14 * Math.sin(t / 4)]], look: n ? 0.7 : 0, sweat: true });
      cam = C([KX, 1.9, 2.9], [KX, 1.75, -1], 54, null, null, 52); overlay = n ? title("SAAT 00:00", 230, 104, "#ffffff") : null; break;
    }
    case "run": { const k = X.smooth(X.span(t, 0, 60)); put("sen", 4, [DX + 0.9 - 0.9 * k, 0, 0.2 - 1.4 * k], k < 1 ? { legs: "run", phase: t / 16, face: "nervous", sweat: true } : { face: "grin", arms: "up" }); cam = C([DX, 1.8, 4.6], [DX, 1.5, -2], 52); break; }
    case "driver": { const s = t > 62; put("kem", 21, [DX + 0.6, 0, -1.2], { face: s ? "talk" : "happy", talk: E.talk(f), arms: s ? "present" : "hip", look: -0.5 }); put("sen", 4, [DX - 0.6, 0, -1.2], { face: "happy", look: 0.5 }); cam = wide(DX); overlay = s ? tag("KEMAL ABİ") : null; break; }
    case "rain": { put("kem", 21, [DX - 0.6, 0, -1.2], { face: "grin", arms: "wave", phase: t / 60, look: 0.5 }); put("sen", 4, [DX + 0.6, 0, -1.0], { legs: "run", phase: t / 16, arms: "up", face: "laugh", look: -0.4 }); cam = wide(DX); overlay = both(weather("rain", f), title("YAĞMURDA…", 290, 100)); break; }
    case "snow": { put("kem", 21, [DX + 0.55, 0, -1.2], { face: "happy", arms: "present", look: -0.5 }); put("sen", 4, [DX - 0.6, 0, -1.2], { face: "happy", arms: "cross", look: 0.5, tilt: 2 * Math.sin(t * 1.4), blush: true }); cam = wide(DX); overlay = both(weather("snow", f), title("KARDA…", 290, 100)); break; }
    case "empty": { R.van.visible = false; put("sen", 4, [DX - 0.1, 0, -1.4], { face: "shock", arms: "shrug", look: 0.8 * Math.sin(t / 10) }); cam = C([DX, 1.8, 4.0], [DX, 1.5, -1.4], 52, [DX, 1.9, 4.8]); overlay = title("DOLMUŞ YOK!", 260, 104); break; }
    case "taxi": { R.van.visible = false; R.taxi.visible = true; R.stop.visible = false; const s = t > 58; put("sen", 4, [DX - 0.1, 0, -1.0], { face: s ? "sad" : "think", arms: "think", look: s ? 0.9 : -0.5 }); if (s) FX.push({ kind: "question", pos: [DX + 0.65, 2.3, -1], size: 0.5, t: 0 }); cam = C([DX, 1.8, 3.4], [DX, 1.5, -1], 52, null, null, 50); overlay = title("YA BAŞINA BİR\nŞEY GELDİYSE?", 220, 90, s ? "#ffd86a" : "#ffffff"); if (!s) overlay = null; break; }
    case "found": { smoke(); put("kem", 21, [YX + 0.65, 0, -1.5], { face: "sad", arms: "facepalm", look: -0.5 }); const k = X.smooth(X.span(t, 0, 50)); put("sen", 4, [YX - 1.0 + 0.4 * k, 0, 0.4 - 1.4 * k], { legs: k < 1 ? "run" : "stand", phase: t / 16, face: k < 1 ? "nervous" : "shock", look: 0.6 }); cam = C([YX, 1.8, 4.4], [YX, 1.5, -1.8], 52); break; }
    case "guard": { const s = t > 66; put("bek", 33, [YX + 0.55, 0, -0.9], { face: s ? "talk" : "neutral", talk: E.talk(f), arms: "hip", look: -0.5, headTilt: s ? 0 : 7 * Math.sin(t / 5) }); sen({ face: "think" }); cam = wide(YX); overlay = s ? tag("DURAK BEKÇİSİ") : null; break; }
    case "wait": { put("sen", 4, [YX, 0, -0.8], { face: "shock", arms: "hang", look: 0.2 }); FX.push({ kind: "exclaim", pos: [YX + 0.75, 2.1, -0.8], size: 0.5, t: 0 }); cam = C([YX, 1.75, 2.9], [YX, 1.5, -0.8], 48, [YX, 1.75, 2.3]); overlay = title("HER GECE BİR SAAT!", 185, 92, "#ffd86a"); break; }
    case "why": { sen({ face: t > 28 ? "talk" : "wow", talk: E.talk(f), arms: "shrug" }); kemal({ face: "nervous" }); cam = wide(YX); overlay = t > 28 ? tag("SEN") : null; break; }
    case "daughter": { const s = t > 70; kemal({ face: s ? "talk" : "sad", talk: E.talk(f), look: s ? -0.3 : 0.9, arms: s ? "present" : "hang" }); sen({ face: "sad" }); cam = wide(YX); overlay = tag("KEMAL ABİ"); break; }
    case "hope": {
      if (t < 66) { put("kem", 21, [YX, 0, -0.8], { face: "talk", talk: E.talk(f), arms: "hang", look: -0.2 }); cam = C([YX, 1.75, 2.7], [YX, 1.45, -0.8], 47); overlay = tag("KEMAL ABİ"); }
      else { put("kiz", 51, [SX, 0, -0.8], { face: "sad", arms: "cross", look: 0.7 }); cam = C([SX, 1.8, 3.6], [SX, 1.5, -1], 52); overlay = title("UZAK BİR ŞEHİRDE", 270, 92); } break;
    }
    case "phone": { put("sen", 4, [YX - 0.1, 0, -0.8], { face: "determined", arms: EAR, prop: PH, look: 0.3 }); cam = C([YX, 1.75, 2.9], [YX, 1.5, -0.8], 49, [YX, 1.75, 2.5]); break; }
    case "come": {
      const w = (id, seed, x, z, at) => { if (t >= at) { const k = X.smooth(X.span(t, at, at + 22)); put(id, seed, [YX + x + Math.sign(x) * 1.6 * (1 - k), 0, z], k < 1 ? { legs: "run", phase: t / 14, face: "determined" } : { face: "grin", arms: "hip" }); } };
      w("asci", 41, -0.5, -0.7, 0); w("gar", 43, 0.6, -0.7, 36); w("y1", 45, -1.1, -2.2, 68); w("y2", 47, 1.15, -2.2, 76); w("bek", 33, 0.08, -2.5, 84); cam = C([YX, 1.9, 4.3], [YX, 1.5, -1], 52); overlay = t > 70 ? title("KİMSE YALNIZ DEĞİL!", 250, 88, "#ffd86a") : null; break;
    }
    case "push": {
      const g = t > 62, k = X.span(t, 62, 110), P = [[10, 4], [84, 4]]; R.push.position.x = PX + 2.55 + 0.12 * X.span(t, 10, 62) + 1.6 * k * k;
      [["y2", 47, -1.5, -2.3], ["asci", 41, -0.62, -2.0], ["gar", 43, -1.05, -0.9], ["sen", 4, -0.2, -0.7]].forEach(([id, s, x, z], i) => put(id, s, [PX + x, 0, z], { face: g ? "laugh" : "determined", arms: g ? "up" : P, tilt: g ? 0 : 12, look: 0.7, sweat: !g, legs: g ? "stand" : "walk", phase: t / 40 + i * 0.2 }));
      if (g) FX.push({ kind: "puff", pos: [PX + 0.75 + k, 0.5, -0.5], size: 0.8, t: 0.4 * k }); cam = C([PX - 0.35, 1.9, 4.9], [PX - 0.35, 1.4, -1.2], 52); overlay = g ? title("ÇALIŞTI!", 270, 130, "#ffd86a") : null; break;
    }
    case "call": {
      if (t < 102) { R.broken.lights.forEach((m) => { m.emissiveIntensity = 1; m.color.set("#fff6d8"); }); put("kem", 21, [YX + 0.4, 0, -0.9], { face: t > 70 ? "wow" : "think", arms: t > 60 ? EAR : "holdR", prop: PH, look: -0.2 }); put("sen", 4, [YX - 0.75, 0, -1.4], { face: "happy", look: 0.6 }); cam = wide(YX); }
      else { put("kiz", 51, [SX, 0, -0.8], { face: "talk", talk: E.talk(f), arms: EAR, prop: PH, blush: true, look: 0.1 }); FX.push({ kind: "hearts", pos: [SX - 0.7, 2.2, -0.8], size: 0.55, t: (t - 102) / 100 }); cam = C([SX, 1.8, 3.6], [SX, 1.5, -1], 52, [SX, 1.8, 3.3]); overlay = tag("KIZI"); } break;
    }
    case "ask": { put("kem", 21, [DX - 0.6, 0, -1.3], { face: "laugh", arms: "hip", look: 0.4, blush: true }); put("sen", 4, [DX + 0.45, 0, -1.0], { face: "smug", arms: "point", look: 0 }); cam = C([DX, 1.8, 4.2], [DX, 1.6, -1.6], 52, null, null, 50); overlay = title("SEN OLSAN\nKİMİ BEKLERDİN?\nYORUMLARA YAZ!", 210, 88, "#ffd86a"); break; }
  }
  const dof = { focus: A.length ? [cam.look[0], 1.4, Math.max(...A.map((a) => a.pos[2]))] : cam.look, amount: 3, range: 2.5 };
  { const o0 = overlay, cta = followCTA(f, meta.anchors[meta.anchors.length - 1], "HER GÜN YENİ HİKÂYE"); overlay = (g, w, h, x) => { if (o0) o0(g, w, h, x); cta(g, w, h, x); }; }
  return { cam, light, dof, actors: A, fx: FX, flash, overlay, focusPt: cam.look };
}
