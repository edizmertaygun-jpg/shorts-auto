// Eksi Üç, 1. bölüm — izleyicinin A/B seçtiği korku dizisi (kurgu), cizgi-short, Türkçe sesli
export const meta = { fps: 30, frames: 1664, anchors: [14, 95, 204, 298, 441, 541, 602, 700, 824, 989, 1136, 1190, 1316, 1376, 1435, 1506] };

const SHOTS = [[0, "hook"], [91, "arrived"], [200, "home"], [294, "press"], [437, "count"], [537, "open"], [598, "hall"], [696, "door"], [820, "phone"], [985, "speaker"], [1132, "myvoice"], [1186, "figure"], [1312, "choice"]];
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
const EX = 0, KX = 100, NX = 300; // asansör, koridor, yakın çekim
const LIFT = { sun: "#e6f2dc", sunI: 0.7, az: -20, el: 60, sky: "#cfe0c8", ground: "#3a4038", hemiI: 0.75, amb: 0.2, top: "#20281f", bot: "#20281f", fog: "#1a201a", fogNear: 20, fogFar: 80, card: "#dfe8d6", sat: 0.95, warm: -0.02, con: 1.12, vig: 0.55 };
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
  R.num = {}; for (const n of ["5", "0", "-1", "-2", "-3"]) R.num[n] = E.label(T.sign(n, { bg: "#15181a", fg: "#ff4a38", border: null, size: 330, w: 620 }), 0.66, 0.41, [EX - 0.85, 2.4, -1.23], { lit: false });
  // hoparlör
  R.spk = E.group(null, [EX + 0.9, 2.4, -1.24]); E.box(0.4, 0.4, 0.06, E.mat("#3a4242"), [0, 0, 0], { parent: R.spk, center: true });
  for (let i = 0; i < 9; i++) E.sphere(0.035, E.mat("#0c0e0f"), [((i % 3) - 1) * 0.11, (Math.floor(i / 3) - 1) * 0.11, 0.04], { parent: R.spk, seg: 10 });
  // ---- koridor ----
  E.ground(T.tiles("#4a4f58", "#3c414a", 6), 60, 0.3, [KX, -0.03, 0]);
  S.room({ x: KX, z: -8, w: 3.4, d: 18, h: 3.6, wall: T.plaster("#6a7078"), floor: T.tiles("#59606a", "#474d57", 6), floorRep: 0.3, window: false, door: false, ceiling: true });
  for (const s of [-1, 1]) for (let i = 0; i < 5; i++) E.box(0.06, 2.4, 0.16, E.mat("#33383f"), [KX + s * 1.66, 0, -2 - i * 3.2]);
  E.box(1.5, 2.75, 0.08, E.mat("#2a1c16"), [KX, 0, -16.9]); E.box(1.2, 2.5, 0.08, E.mat("#7a2420"), [KX, 0, -16.84]); E.sphere(0.07, E.mat("#e8c45a"), [KX + 0.45, 1.15, -16.76]);
  E.label(T.sign("15", { bg: "#e8c45a", fg: "#1d1622", border: "#1d1622", size: 300 }), 0.62, 0.3, [KX, 1.95, -16.78]);
  E.sphere(0.12, E.mat("#ffd9a0", { emissive: "#ffb060", glow: 2 }), [KX, 3.1, -16.4]);
  R.lamp = new THREE.PointLight(0xffa860, 14, 9, 1.4); R.lamp.position.set(KX, 2.7, -15.6); E.scene.add(R.lamp);
  // asansör kapıları (içeriden bakış)
  R.gates = [-1, 1].map((s) => E.box(1.3, 4.2, 0.1, E.mat("#7d8a87", { map: T.metal("#8f9c98") }), [KX + s * 0.65, -0.3, 1.9]));
  // ---- telefon ----
  E.plane(30, 30, E.flat("#0b0e16", { fog: false }), [NX, 0, -4], { noink: true, noShadow: true });
  R.ph = E.plane(1.75, 2.7, E.flat("#ffffff", { fog: false, transparent: true, map: canvasTex(THREE, 700, 1080, (c) => {
    c.fillStyle = "#23262f"; c.fillRect(0, 0, 700, 1080); c.fillStyle = "#dfe8f4"; c.fillRect(34, 34, 632, 1012);
    c.fillStyle = "#2f6f5a"; c.fillRect(34, 34, 632, 170); c.fillStyle = "#ffffff"; c.textAlign = "center"; c.font = `900 60px ${ff}`; c.fillText("KENDİ NUMARAN", 350, 140);
    c.fillStyle = "#7a8494"; c.font = `800 44px ${ff}`; c.fillText("03:00", 350, 290);
    c.fillStyle = "#ffffff"; c.strokeStyle = "#1d1622"; c.lineWidth = 8; c.beginPath(); c.roundRect(74, 340, 552, 260, 40); c.fill(); c.stroke();
    c.fillStyle = "#b8202a"; c.font = `900 76px ${ff}`; c.fillText("Sakın", 350, 450); c.font = `900 62px ${ff}`; c.fillText("asansörde kalma!", 350, 542);
  }) }), [NX, 0.2, 0], { noShadow: true });
  const me = { shirt: "#e8a33c", hair: "spiky", hairCol: "#2a1d16", seed: 4, skin: "#f2d6b8" };
  E.actor("sen", { ...me, jacket: "#3f5a7a" }); E.actor("golge", { ...me, shirt: "#20222c", jacket: "#181a22", hairCol: "#0c0d12", skin: "#2a2d3a", pants: "#101218" });
}

export function frame(f, E) {
  const X = E.X, sh = shotAt(f), { t, d, f0, f1 } = sh, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const C = (p0, l0, v0, p1, l1, v1) => E.camAt(f, [{ f: f0, pos: p0, look: l0, fov: v0 }, { f: f1, pos: p1 || p0, look: l1 || l0, fov: v1 || v0 }], { creep: 0.04 });
  const put = (id, seed, pos, o, tint) => A.push({ id, pos, tint, st: st(seed, o) });
  const pulse = (k, n = 6) => Math.max(0, 1 - Math.abs(f - k) / n);
  const num = (n) => { for (const k in R.num) R.num[k].visible = k === n; };
  // ışık titremesi: yumuşak, göz yormayan
  const flick = (a = 0.35) => [LIFT, DARK, a * (0.5 + 0.5 * Math.sin(t / 5) * Math.sin(t / 13))];
  const shake = 1.5 * Math.sin(t * 1.4), PH = { kind: "phone", hand: "r" }, P = [EX, 0, -0.3];
  const WV = [[10, 4], [100, 48 + 24 * Math.sin(t / 5)]];
  let cam, light = LIFT, flash = 0, overlay = null;
  num("-3"); R.gates.forEach((m, i) => { m.visible = false; m.position.x = KX + (i ? 0.65 : -0.65); }); R.lamp.intensity = 14;
  const lift = (z0 = 3.5, v = 50, dv = 0) => C([EX, 1.85, z0], [EX, 1.32, -0.5], v, null, null, v + dv);
  const figure = (o) => put("golge", 4, [KX - 0.15, 0, -14.2], { face: "neutral", blink: 1, ...o }, "#4a5068");

  switch (sh.name) {
    case "hook": light = flick(0.5); put("sen", 4, P, { face: "scared", arms: "hang", look: 0, tilt: shake }); cam = lift(3.5, 50, -5); overlay = title("BU BİNADA\n-3 YOK!", 180, 104, "#ff5a4a"); break;
    case "arrived": light = flick(0.5); cam = C([EX - 0.6, 2.2, 1.6], [EX - 0.8, 2.3, -1.2], 46, [EX - 0.7, 2.3, 0.6], [EX - 0.85, 2.3, -1.2], 46); flash = pulse(f0 + 50, 4) * 0.12; break;
    case "home": num("0"); put("sen", 4, P, { face: t > 45 ? "sleep" : "neutral", arms: "hang", prop: { kind: "briefcase", hand: "r" }, look: 0.2 }); cam = lift(); overlay = title("SAAT 03:00", 250, 110, "#ffffff"); break;
    case "press": { const g = t > 78; num(t < 78 ? "5" : "0"); light = g ? flick(0.4) : LIFT; put("sen", 4, P, { face: g ? "shock" : "neutral", arms: g ? "up" : "point", look: g ? 0 : 0.7, tilt: g ? shake : 0 }); cam = lift(); overlay = g ? title("AŞAĞI İNİYOR!", 250, 100, "#ff5a4a") : null; break; }
    case "count": num(t < 20 ? "0" : t < 45 ? "-1" : t < 73 ? "-2" : "-3"); light = flick(0.6); cam = C([EX - 0.75, 2.35, 0.9], [EX - 0.85, 2.3, -1.2], 46, [EX - 0.75, 2.35, 0.5], null, 44); break;
    case "open": case "hall": {
      light = DARK; R.gates.forEach((m, i) => { m.visible = true; m.position.x = KX + (i ? 1 : -1) * (0.65 + (sh.name === "open" ? X.smooth(X.span(t, 6, 58)) : 1) * 0.95); });
      cam = sh.name === "open" ? C([KX, 1.75, 5.2], [KX, 1.75, -8], 46) : C([KX, 1.75, 5.2], [KX, 1.75, -8], 46, [KX, 1.75, 2.6]); break;
    }
    case "door": light = DARK; cam = C([KX, 1.75, -7.5], [KX, 1.6, -16.8], 46, [KX, 1.75, -11.8], [KX, 1.65, -16.8], 46); overlay = t > 50 ? title("SENİN DAİREN", 250, 104, "#ffd86a") : null; break;
    case "phone": if (t < 44) { light = flick(0.5); put("sen", 4, P, { face: "scared", arms: "holdR", prop: PH, look: 0.5, tilt: shake }); cam = lift(3.2); } else { R.ph.rotation.z = t < 60 ? 0.03 * Math.sin(t * 2) : 0; cam = C([NX, 0, 6.2], [NX, -0.1, 0], 34, null, null, 31); } break;
    case "speaker": if (t < 92) { light = flick(0.6); put("sen", 4, [EX - 0.3, 0, -0.3], { face: "shock", arms: "holdR", prop: PH, look: 0.9, tilt: shake }); FX.push({ kind: "exclaim", pos: [EX + 0.52, 2.35, -0.9], size: 0.35, t: 0 }); cam = C([EX, 1.85, 3.5], [EX, 1.32, -0.5], 50); } else { light = flick(0.5); R.spk.scale.setScalar(1 + 0.05 * E.talk(f)); cam = C([EX + 0.8, 2.35, 0.7], [EX + 0.9, 2.27, -1.2], 40, null, null, 35); overlay = both(tag("HOPARLÖR"), title("“DIŞARI ÇIKMA!”", 260, 98, "#ff5a4a")); } break;
    case "myvoice": light = flick(0.6); put("sen", 4, P, { face: "shock", arms: "up", look: 0, tilt: shake }); cam = C([EX, 1.8, 2.7], [EX, 1.35, -0.3], 47, null, null, 43); overlay = title("KENDİ SESİN!", 250, 108, "#ffd86a"); break;
    case "figure": light = DARK; figure({ arms: t > 62 ? WV : "hang" }); cam = C([KX, 1.75, 0], [KX, 1.6, -15], 44, [KX, 1.75, -8.2], [KX, 1.2, -15], 44); break;
    case "choice": {
      const a = X.smooth(X.span(t, 2, 12)), b = X.smooth(X.span(t, 62, 72)), q = t > 190;
      if (t < 62) { light = DARK; figure({ arms: WV }); cam = C([KX, 1.8, -8.4], [KX, 1.35, -15], 46); }
      else { light = flick(0.4); put("sen", 4, P, { face: q ? "scared" : "think", arms: q ? "shrug" : "chin", look: q ? 0 : 0.5, tilt: q ? shake : 0 }); cam = C([EX, 1.85, 4.1], [EX, 1.5, -0.5], 52); }
      overlay = both(q ? title("SEN OLSAN? A MI B Mİ?", 190, 80, "#ffd86a") : null, card(a, "A", "KORİDORA ÇIK", 240, "#b8262e"), card(b, "B", "ASANSÖRDE KAL", 430, "#2a5fa8")); break;
    }
  }
  const dof = { focus: A.length ? A[0].pos.map((v, i) => (i === 1 ? 1.4 : v)) : cam.look, amount: 4, range: A.length ? 0.9 : 2 };
  return { cam, light, dof, actors: A, fx: FX, flash, overlay, focusPt: cam.look };
}
