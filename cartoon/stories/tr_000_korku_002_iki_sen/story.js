// Eksi Üç, 2. bölüm (izleyiciler B dedi: asansörde kaldın) — A/B oylamalı korku dizisi (kurgu), cizgi-short, Türkçe sesli
export const meta = { fps: 30, frames: 1802, anchors: [14, 134, 375, 475, 554, 693, 775, 908, 974, 1099, 1271, 1384, 1474, 1573, 1643] };

const SHOTS = [[0, "hook"], [130, "recap"], [371, "stop"], [471, "walk"], [550, "press"], [689, "landing"], [771, "ajar"], [904, "peek"], [970, "chair"], [1095, "phone"], [1267, "turn"], [1380, "choice"]];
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
const EX = 0, KX = 100, LX = 200, NX = 300, RX = 400; // asansör, eksi üç koridoru, kendi katın, telefon, salon
const LIFT = { sun: "#e6f2dc", sunI: 0.7, az: -20, el: 60, sky: "#cfe0c8", ground: "#3a4038", hemiI: 0.75, amb: 0.2, top: "#20281f", bot: "#20281f", fog: "#1a201a", fogNear: 20, fogFar: 80, card: "#dfe8d6", sat: 0.95, warm: -0.02, con: 1.12, vig: 0.55 };
const WARM = { ...LIFT, sun: "#ffd9a8", sunI: 0.3, sky: "#c8a07a", ground: "#3a2a20", hemiI: 0.5, amb: 0.14, top: "#140e0a", bot: "#140e0a", fog: "#140e0a", fogNear: 8, fogFar: 30, card: "#e6c9a4", vig: 0.62 };
const DARK = { ...LIFT, sunI: 0.12, sky: "#7a8fb0", ground: "#141824", hemiI: 0.42, amb: 0.12, top: "#05070c", bot: "#05070c", fog: "#05070c", fogNear: 6, fogFar: 30, card: "#8e9cbc", vig: 0.6 };
// A / B seçim kartları
const card = (k0, letter, txt, y, col) => (g, w) => {
  const k = w / 1080, s = k0, x = 70 * k, W = 940 * k, H = 170 * k; if (s <= 0) return;
  g.save(); g.translate(w / 2, (y + 85) * k); g.scale(s, s); g.translate(-w / 2, -(y + 85) * k);
  g.fillStyle = col; g.strokeStyle = "#0c0a10"; g.lineWidth = 10 * k; g.beginPath(); g.roundRect(x, y * k, W, H, 34 * k); g.fill(); g.stroke();
  g.fillStyle = "#ffffff"; g.beginPath(); g.arc(x + 92 * k, (y + 85) * k, 60 * k, 0, 7); g.fill(); g.stroke();
  g.textBaseline = "middle"; g.textAlign = "center"; g.fillStyle = col; g.font = `900 ${88 * k}px ${ff}`; g.fillText(letter, x + 92 * k, (y + 90) * k);
  g.textAlign = "left"; g.font = `900 ${74 * k}px ${ff}`; g.lineJoin = "round"; g.lineWidth = 12 * k; g.strokeText(txt, x + 185 * k, (y + 90) * k); g.fillStyle = "#ffffff"; g.fillText(txt, x + 185 * k, (y + 90) * k); g.restore();
};
const both = (...a) => (g, w, h, s) => a.forEach((x) => x && x(g, w, h, s));

export function build(E) {
  const { S, T, THREE } = E;
  // ---- asansör içi ----
  E.ground(T.tiles("#6f7a78", "#5f6a68", 6), 20, 0.3, [EX, -0.015, 0]);
  S.room({ x: EX, w: 2.9, d: 2.6, h: 4.5, wall: T.metal("#8f9c98"), floor: T.tiles("#6f7a78", "#5f6a68", 6), floorRep: 0.3, window: false, door: false });
  E.box(2.8, 0.07, 0.07, E.mat("#c9d2d0"), [EX, 1.0, -1.2]);
  E.box(0.72, 0.5, 0.05, E.mat("#15181a"), [EX - 0.85, 2.15, -1.27]);
  R.num = {}; for (const n of ["-3", "-2", "0", "2", "5"]) R.num[n] = E.label(T.sign(n, { bg: "#15181a", fg: "#ff4a38", border: null, size: 330, w: 620 }), 0.66, 0.41, [EX - 0.85, 2.4, -1.23], { lit: false });
  R.spk = E.group(null, [EX + 0.9, 2.4, -1.24]); E.box(0.4, 0.4, 0.06, E.mat("#3a4242"), [0, 0, 0], { parent: R.spk, center: true });
  for (let i = 0; i < 9; i++) E.sphere(0.035, E.mat("#0c0e0f"), [((i % 3) - 1) * 0.11, (Math.floor(i / 3) - 1) * 0.11, 0.04], { parent: R.spk, seg: 10 });
  // ---- eksi üç koridoru ----
  E.ground(T.tiles("#4a4f58", "#3c414a", 6), 60, 0.3, [KX, -0.03, 0]);
  S.room({ x: KX, z: -8, w: 3.4, d: 18, h: 3.6, wall: T.plaster("#6a7078"), floor: T.tiles("#59606a", "#474d57", 6), floorRep: 0.3, window: false, door: false, ceiling: true });
  for (const s of [-1, 1]) for (let i = 0; i < 5; i++) E.box(0.06, 2.4, 0.16, E.mat("#33383f"), [KX + s * 1.66, 0, -2 - i * 3.2]);
  E.box(1.5, 2.75, 0.08, E.mat("#2a1c16"), [KX, 0, -16.9]); E.box(1.2, 2.5, 0.08, E.mat("#7a2420"), [KX, 0, -16.84]); E.sphere(0.07, E.mat("#e8c45a"), [KX + 0.45, 1.15, -16.76]);
  E.label(T.sign("15", { bg: "#e8c45a", fg: "#1d1622", border: "#1d1622", size: 300 }), 0.62, 0.3, [KX, 1.95, -16.78]);
  E.sphere(0.12, E.mat("#ffd9a0", { emissive: "#ffb060", glow: 2 }), [KX, 3.1, -16.4]);
  R.lamp = new THREE.PointLight(0xffa860, 14, 9, 1.4); R.lamp.position.set(KX, 2.7, -15.6); E.scene.add(R.lamp);
  R.gates = [-1, 1].map((s) => E.box(1.3, 4.2, 0.1, E.mat("#7d8a87", { map: T.metal("#8f9c98") }), [KX + s * 1.6, -0.3, 1.9]));
  // ---- kendi katın (5. kat sahanlığı) ----
  E.ground(T.tiles("#8a7f70", "#7a6f62", 6), 40, 0.3, [LX, -0.02, 0]);
  S.room({ x: LX, z: -2, w: 5, d: 8, h: 3.4, wall: T.plaster("#9a8f80"), floor: T.tiles("#8a7f70", "#7a6f62", 6), floorRep: 0.3, window: false, door: false, ceiling: true });
  E.box(1.5, 2.75, 0.08, E.mat("#2a1c16"), [LX, 0, -5.92]);
  E.plane(1.16, 2.46, E.flat("#ffcf86", { fog: false }), [LX, 1.25, -5.85], { noink: true, noShadow: true }); // içeriden sızan ışık
  R.door = E.group(null, [LX - 0.58, 0, -5.8]); E.box(1.16, 2.48, 0.07, E.mat("#7a2420"), [0.58, 0, 0], { parent: R.door }); E.sphere(0.07, E.mat("#e8c45a"), [1.0, 1.15, 0.07], { parent: R.door });
  E.label(T.sign("15", { bg: "#e8c45a", fg: "#1d1622", border: "#1d1622", size: 300 }), 0.62, 0.3, [LX, 2.95, -5.87]);
  E.box(0.9, 0.04, 0.6, E.mat("#5a3a2a"), [LX, 0, -5.3]);
  R.dlamp = new THREE.PointLight(0xffb060, 10, 6, 1.5); R.dlamp.position.set(LX, 1.4, -5.2); E.scene.add(R.dlamp);
  E.sphere(0.12, E.mat("#e8eef0", { emissive: "#c8d8e0", glow: 1.2 }), [LX, 3.3, 0.5]);
  // ---- telefon ----
  E.plane(30, 30, E.flat("#0b0e16", { fog: false }), [NX, 0, -4], { noink: true, noShadow: true });
  R.ph = E.plane(1.75, 2.7, E.flat("#ffffff", { fog: false, transparent: true, map: canvasTex(THREE, 700, 1080, (c) => {
    c.fillStyle = "#23262f"; c.fillRect(0, 0, 700, 1080); c.fillStyle = "#dfe8f4"; c.fillRect(34, 34, 632, 1012);
    c.fillStyle = "#2f6f5a"; c.fillRect(34, 34, 632, 170); c.fillStyle = "#ffffff"; c.textAlign = "center"; c.font = `900 60px ${ff}`; c.fillText("KENDİ NUMARAN", 350, 140);
    c.fillStyle = "#7a8494"; c.font = `800 44px ${ff}`; c.fillText("03:07", 350, 290);
    c.fillStyle = "#ffffff"; c.strokeStyle = "#1d1622"; c.lineWidth = 8; c.beginPath(); c.roundRect(74, 340, 552, 260, 40); c.fill(); c.stroke();
    c.fillStyle = "#b8202a"; c.font = `900 66px ${ff}`; c.fillText("Artık iki tane", 350, 450); c.font = `900 76px ${ff}`; c.fillText("sen var.", 350, 545);
  }) }), [NX, 0.2, 0], { noShadow: true });
  // ---- salon ----
  E.ground(T.planks("#6a4a32"), 40, 0.35, [RX, -0.02, 0]);
  S.room({ x: RX, z: -1, w: 6, d: 7, h: 3.4, wall: T.wallpaper("#8a6a58", "#7a5a4a"), floor: T.planks("#6a4a32"), floorRep: 0.35, window: false, door: false, ceiling: true });
  S.rug(RX, -1, 3.2, 2.4, "#6a2a2e");
  const arm = E.group(null, [RX, 0, -2.6]), ac = E.mat("#3f5a4a");
  E.box(1.5, 0.5, 1.0, ac, [0, 0.15, 0], { parent: arm }); E.box(1.5, 1.2, 0.25, ac, [0, 0.15, -0.45], { parent: arm });
  for (const s of [-1, 1]) E.box(0.22, 0.8, 1.0, ac, [s * 0.75, 0.15, 0], { parent: arm });
  for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) E.box(0.08, 0.16, 0.08, E.mat("#2a1c14"), [a * 0.7, 0, b * 0.42], { parent: arm });
  S.frame(RX - 1.8, 2.2, -4.42, { w: 1.0, h: 0.75 }); S.shelf(RX + 2.2, -4.2, { seed: 7 });
  E.cyl(0.04, 0.06, 1.5, E.mat("#2b2f3a"), [RX - 1.3, 0, -2.8], { seg: 8 }); E.cone(0.32, 0.4, E.mat("#ffe2a8", { emissive: "#ffb860", glow: 1.4 }), [RX - 1.3, 1.5, -2.8], { seg: 14 });
  R.rlamp = new THREE.PointLight(0xffb868, 16, 8, 1.4); R.rlamp.position.set(RX - 1.1, 1.8, -2.2); E.scene.add(R.rlamp);
  const me = { shirt: "#e8a33c", hair: "spiky", hairCol: "#2a1d16", seed: 4, skin: "#f2d6b8", jacket: "#3f5a7a" };
  E.actor("sen", me); E.actor("ikiz", me);
  E.actor("golge", { ...me, shirt: "#20222c", jacket: "#181a22", hairCol: "#0c0d12", skin: "#2a2d3a", pants: "#101218" });
}

export function frame(f, E) {
  const X = E.X, sh = shotAt(f), { t, d, f0, f1 } = sh, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const C = (p0, l0, v0, p1, l1, v1) => E.camAt(f, [{ f: f0, pos: p0, look: l0, fov: v0 }, { f: f1, pos: p1 || p0, look: l1 || l0, fov: v1 || v0 }], { creep: 0.04 });
  const put = (id, seed, pos, o, tint) => A.push({ id, pos, tint, st: st(seed, o) });
  const num = (n) => { for (const k in R.num) R.num[k].visible = k === n; };
  const flick = (a = 0.35) => [LIFT, DARK, a * (0.5 + 0.5 * Math.sin(t / 5) * Math.sin(t / 13))];
  const shake = 1.5 * Math.sin(t * 1.4), PH = { kind: "phone", hand: "r" }, P = [EX, 0, -0.3];
  const WV = [[10, 4], [100, 48 + 24 * Math.sin(t / 5)]];
  let cam, light = LIFT, flash = 0, overlay = null;
  num("-3"); R.gates.forEach((m) => (m.visible = true)); R.door.rotation.y = -0.6;
  const lift = (z0 = 3.5, v = 50, dv = 0) => C([EX, 1.85, z0], [EX, 1.32, -0.5], v, null, null, v + dv);
  const figure = (pos, o) => put("golge", 4, pos, { face: "neutral", blink: 1, ...o }, "#4a5068");
  const twin = (o) => put("ikiz", 9, [RX, 0, -1.85], { legs: "sit", arms: "hang", ...o }, "#b8a8a0");
  const hallCam = (z0, z1) => C([KX, 1.75, z0], [KX, 1.5, -15], 44, [KX, 1.75, z1], null, 44);

  switch (sh.name) {
    case "hook": light = flick(0.5); put("sen", 4, P, { face: "scared", arms: "hang", look: 0, tilt: shake }); cam = lift(3.5, 50, -5); overlay = title("ASIL KORKU\nŞİMDİ BAŞLIYOR", 170, 96, "#ff5a4a"); break;
    case "recap":
      if (t < 120) { light = DARK; figure([KX - 0.15, 0, -14.2], { arms: WV }); cam = hallCam(3.5, 0); overlay = title("ÖNCEKİ BÖLÜM:\nEKSİ ÜÇÜNCÜ KAT", 180, 84, "#ffffff"); }
      else { light = flick(0.4); put("sen", 4, P, { face: "scared", arms: "hang", look: 0.2, tilt: shake }); cam = lift(3.3); overlay = title("SİZ B DEDİNİZ:\nASANSÖRDE KAL", 180, 90, "#6aa8ff"); }
      break;
    case "stop": light = DARK; figure([KX - 0.15, 0, -14.2], { arms: t < 30 ? WV : "hang" }); cam = C([KX, 1.75, -4], [KX, 1.4, -15], 44, [KX, 1.75, -7.5], null, 44); break;
    case "walk": { const z = -14.2 - X.smooth(X.span(t, 5, 79)) * 2.4; light = DARK; R.lamp.intensity = 14 * (1 - X.span(t, 30, 79) * 0.75); figure([KX - 0.15 + Math.sin(t / 6) * 0.03, 0, z], { legs: "walk", phase: t / 7, arms: "hang" }); cam = C([KX, 1.75, -7.5], [KX, 1.4, -15], 44); break; }
    case "press": { const up = t > 40; num(t < 40 ? "-3" : t < 70 ? "-2" : t < 100 ? "0" : t < 120 ? "2" : "5"); light = up ? LIFT : flick(0.5); put("sen", 4, P, { face: up ? "neutral" : "scared", arms: up ? "hang" : "point", look: up ? 0 : 0.7 }); cam = lift(); overlay = up ? title("YUKARI ÇIKIYOR", 230, 96, "#ffffff") : null; break; }
    case "landing": num("5"); light = LIFT; put("sen", 4, [LX, 0, 1.2], { face: "happy", arms: "hang", look: 0 }); cam = C([LX, 1.8, 4.6], [LX, 1.4, 0], 48, null, null, 45); overlay = title("KENDİ KATIN", 230, 100, "#ffffff"); break;
    case "ajar": light = WARM; R.door.rotation.y = -0.6 - 0.08 * Math.sin(t / 20); put("sen", 4, [LX + 0.8, 0, -2.6], { face: "shock", arms: "hang", look: -0.8 }); cam = C([LX + 0.1, 1.8, 2.2], [LX + 0.2, 1.2, -5.5], 48, [LX + 0.35, 1.8, 1.4], [LX + 0.35, 1.2, -5.5], 48); overlay = t > 70 ? title("İÇERİDE IŞIK VAR", 220, 92, "#ffd86a") : null; break;
    case "peek": light = WARM; twin({ face: "neutral", look: -0.9, blink: 0.9 }); cam = C([RX + 0.3, 1.9, 3.2], [RX, 0.75, -2.4], 46, [RX + 0.2, 1.85, 2.5], null, 44); break;
    case "chair": light = WARM; twin({ face: "neutral", look: -0.9 }); cam = C([RX, 1.75, 2.0], [RX, 0.7, -2.3], 42, [RX, 1.7, 1.4], null, 40); overlay = t > 55 ? title("AYNI MONT!", 220, 108, "#ffd86a") : null; break;
    case "phone": if (t < 60) { light = WARM; put("sen", 4, [LX + 1.0, 0, -2.2], { face: "scared", arms: "holdR", prop: PH, look: 0.3, tilt: shake }); cam = C([LX + 0.6, 1.8, 1.4], [LX + 1.0, 1.4, -2.2], 46); } else { R.ph.rotation.z = t < 80 ? 0.03 * Math.sin(t * 2) : 0; cam = C([NX, 0, 6.2], [NX, -0.1, 0], 34, null, null, 31); } break;
    case "turn": { const tn = X.smooth(X.span(t, 10, 60)); light = WARM; twin({ face: tn > 0.8 ? "smirk" : "neutral", look: -0.9 * (1 - tn) }); cam = C([RX, 1.7, 1.8], [RX, 0.8, -2.3], 36, [RX, 1.65, 1.3], null, 33); overlay = t > 62 ? title("SANA BAKIYOR", 220, 100, "#ff5a4a") : null; break; }
    case "choice": {
      const a = X.smooth(X.span(t, 2, 12)), b = X.smooth(X.span(t, 92, 102)), q = t > 190;
      if (t < 92) { light = WARM; twin({ face: "smirk", look: 0 }); cam = C([RX, 1.8, 2.4], [RX, 0.6, -2.3], 44); }
      else { light = WARM; put("sen", 4, [LX + 1.0, 0, -2.2], { face: q ? "scared" : "think", arms: q ? "shrug" : "chin", look: q ? 0 : -0.5, tilt: q ? shake : 0 }); cam = C([LX + 0.7, 1.75, 1.8], [LX + 0.9, 1.45, -2.2], 50); }
      overlay = both(q ? title("SEN OLSAN? A MI B Mİ?", 190, 80, "#ffd86a") : null, card(a, "A", "İÇERİ GİR", 240, "#b8262e"), card(b, "B", "EKSİ ÜÇE İN", 430, "#2a5fa8")); break;
    }
  }
  const dof = { focus: A.length ? A[0].pos.map((v, i) => (i === 1 ? 1.4 : v)) : cam.look, amount: 4, range: A.length ? 0.9 : 2 };
  return { cam, light, dof, actors: A, fx: FX, flash, overlay, focusPt: cam.look };
}
