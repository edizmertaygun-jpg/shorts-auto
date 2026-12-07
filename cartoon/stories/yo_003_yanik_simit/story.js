// Ya simitçi sana her sabah yanık simit verseydi? — "Ya … olsaydı?" serisi, cizgi-short, Türkçe sesli
export const meta = { fps: 30, frames: 1975, anchors: [14, 127, 235, 307, 407, 525, 598, 722, 820, 915, 1036, 1188, 1314, 1405, 1522, 1648, 1793, 1867] };

const SHOTS = [[0, "hook"], [123, "school"], [231, "hungry"], [303, "sees"], [403, "burnt"], [521, "again"], [594, "everyday"], [718, "carpenter"], [816, "winter"], [911, "broken"], [1032, "question"], [1184, "never"], [1310, "workshop"], [1401, "newcart"], [1518, "cantpay"], [1644, "scratch"], [1789, "tears"], [1863, "ask"]];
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
const REST = [10, 4], OUT = [62, 28], HOLD = [20, 95];

const MX = 0, WX = 100; // mahalle köşesi, marangoz atölyesi

export function build(E) {
  const { S, T, THREE } = E;
  // ---- mahalle köşesi ----
  E.ground(T.grass("#86b860"), 200, 0.2, [MX, -0.02, 0]);
  S.street({ x: MX, len: 100, width: 7, z: 3.2 });
  E.box(60, 0.2, 9, E.mat("#d8ccb4", { map: T.stone("#d8ccb4") }), [MX, -0.2, -3.5]);
  S.row(MX - 45, MX + 45, -7.5, { seed: 12, d: 6 });
  for (const x of [-5.2, 5.2]) { S.tree(MX + x, -3.2, { s: 0.9 }); S.lamp(MX + x * 0.62, -3.2, { on: true }); }
  S.clouds({ n: 6, z: -120, y: 40 });
  // simit arabaları
  const torus = new THREE.TorusGeometry(0.13, 0.045, 8, 18);
  const simit = (parent, pos, rot = [0, 0, 0], s = 1) => { const m = new THREE.Mesh(torus, E.mat("#b8702e")); m.position.set(...pos); m.rotation.set(...rot); m.scale.setScalar(s); return E.add(m, parent); };
  const cart = (body, trim, roof, text, wheelOff) => {
    const g = E.group(null, [MX + 1.1, 0.2, -1.9]);
    E.box(1.9, 0.6, 0.9, E.mat(body), [0, 0.45, 0], { parent: g }); E.box(2.0, 0.07, 1.0, E.mat(trim), [0, 1.05, 0], { parent: g });
    for (const x of [-0.88, 0.88]) for (const z of [-0.4, 0.4]) E.box(0.06, 1.0, 0.06, E.mat(trim), [x, 1.1, z], { parent: g });
    E.box(1.8, 0.05, 0.8, E.mat(trim), [0, 1.5, 0], { parent: g });
    E.box(2.2, 0.12, 1.15, E.mat(roof), [0, 2.1, 0], { parent: g });
    for (let i = 0; i < 5; i++) { simit(g, [-0.64 + i * 0.32, 1.3, 0.3], [0.2, 0, 0], 1.05); simit(g, [-0.64 + i * 0.32, 1.74, 0.3], [0.2, 0, 0], 1.05); }
    E.label(T.sign(text, { bg: trim, fg: body, border: body, size: 190, h: 300 }), 1.5, 0.42, [0, 0.76, 0.47], { parent: g });
    [-0.6, 0.6].forEach((x, i) => { if (wheelOff && i === 0) return; for (const z of [0.5, -0.5]) { E.cyl(0.34, 0.34, 0.08, E.mat("#3a2a20"), [x, 0.34, z], { parent: g, center: true, rot: [Math.PI / 2, 0, 0] }); E.cyl(0.12, 0.12, 0.1, E.mat(trim), [x, 0.34, z], { parent: g, center: true, rot: [Math.PI / 2, 0, 0] }); } });
    return g;
  };
  R.cart = cart("#c23b3b", "#ffe9b8", "#c23b3b", "SİMİT", false);
  R.broken = cart("#96645a", "#c9bda0", "#8a5a52", "SİMİT", true); R.broken.rotation.z = 0.13; R.broken.position.y = 0.14;
  R.loose = E.cyl(0.34, 0.34, 0.08, E.mat("#3a2a20"), [MX + 0.35, 0.28, -0.95], { center: true, rot: [0.12, 0, 0] });
  R.fresh = cart("#1f8a8a", "#fff3d0", "#e8a33c", "RIZA AMCA", false);
  R.hand = simit(null, [0, 0, 0]); R.hand2 = simit(null, [0, 0, 0]);
  // kış
  R.winter = E.group(null, [MX, 0, 0]);
  E.box(60, 0.03, 9, E.mat("#f2f6fb"), [0, 0.0, -3.5], { parent: R.winter }); E.box(60, 0.03, 7, E.mat("#e4ebf4"), [0, 0.02, 3.2], { parent: R.winter });
  E.box(60, 0.02, 3, E.mat("#f2f6fb"), [0, 0.2, -1.8], { parent: R.winter });
  R.flakes = []; for (let i = 0; i < 70; i++) R.flakes.push(E.sphere(0.035, E.mat("#ffffff", { emissive: "#ffffff", glow: 0.6 }), [0, 0, 0], { parent: R.winter, seg: 6 }));
  // ---- atölye ----
  E.ground(T.planks("#a8743f"), 30, 0.4, [WX, -0.015, 0]);
  S.room({ x: WX, w: 7, d: 6, h: 6, wall: T.wallpaper("#d9b98a", "#cfae7e", "stripe"), floor: T.planks("#a8743f"), floorRep: 0.4, window: true, night: true, door: false });
  S.table(WX + 0.9, -1.5, { w: 2.2, d: 0.9, h: 0.9, col: "#8a5a36" });
  for (let i = 0; i < 5; i++) E.box(0.12, 2.2 + (i % 3) * 0.3, 0.1, E.mat(["#c79a5b", "#b9824f", "#d9b27a"][i % 3]), [WX - 2.9 + i * 0.2, 0, -2.8]);
  E.box(1.8, 0.9, 0.06, E.mat("#8a5a36"), [WX - 0.5, 2.0, -2.95]);
  for (let i = 0; i < 4; i++) { E.box(0.07, 0.5, 0.05, E.mat("#6b4428"), [WX - 1.1 + i * 0.4, 2.15, -2.88]); E.box(0.26, 0.14, 0.07, E.mat("#9aa4ae"), [WX - 1.1 + i * 0.4, 2.6, -2.88]); }
  E.cyl(0.34, 0.34, 0.08, E.mat("#b8702e"), [WX + 1.4, 1.24, -1.4], { center: true, rot: [Math.PI / 2 - 0.2, 0, 0] });
  E.cyl(0.12, 0.12, 0.1, E.mat("#fff3d0"), [WX + 1.4, 1.24, -1.39], { center: true, rot: [Math.PI / 2 - 0.2, 0, 0] });
  S.hangLamp(WX + 0.3, 4.3, -0.9, { col: "#1f8a8a", i: 7 });
  R.bench = E.box(1.0, 0.08, 0.4, E.mat("#1f8a8a"), [WX + 0.4, 0.92, -1.3]);
  // ---- karakterler ----
  const riza = { shirt: "#f4f1ea", apron: "#c23b3b", hat: "cap", moustache: "#3a2a20", hair: "short", hairCol: "#3a2a20", hatCol: "#5a4a3a", build: "stout", seed: 14, skin: "#e9c3a0" };
  E.actor("riza", riza);
  E.actor("yasli", { ...riza, shirt: "#8a7a6a", moustache: "#e4e4e4", hairCol: "#e4e4e4", glasses: true });
  E.actor("cocuk", { shirt: "#3f6fb5", hair: "spiky", hairCol: "#2a1d16", build: "kid", seed: 4, skin: "#f2d6b8" });
  E.actor("sen", { shirt: "#e8a33c", jacket: "#3f6fb5", hair: "spiky", hairCol: "#2a1d16", seed: 4, skin: "#f2d6b8" });
  E.actor("usta", { shirt: "#e8a33c", apron: "#6b4428", hair: "spiky", hairCol: "#2a1d16", seed: 4, skin: "#f2d6b8" });
  for (let i = 0; i < 3; i++) E.actor("c" + i, { shirt: ["#8c3b4a", "#5d7a3a", "#7b5ac9"][i], hair: i === 1 ? "short" : "long", hairCol: ["#2a1d16", "#6a4a2a", "#9a9a9a"][i], seed: 60 + i, skin: "#f6dcc0" });
}

export function frame(f, E) {
  const X = E.X, sh = shotAt(f), { t, d, f0, f1 } = sh, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const C = (p0, l0, v0, p1, l1, v1) => E.camAt(f, [{ f: f0, pos: p0, look: l0, fov: v0 }, { f: f1, pos: p1 || p0, look: l1 || l0, fov: v1 || v0 }]);
  const put = (id, seed, pos, o) => A.push({ id, pos, st: st(seed, o) });
  const give = (m, pos, arm, side, build) => { m.visible = true; m.position.set(...handAt(pos, arm, side, build)); m.scale.setScalar(1.25); };
  const pulse = (k, n = 6) => Math.max(0, 1 - Math.abs(f - k) / n);
  let cam, light = "day", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  R.cart.visible = R.broken.visible = R.loose.visible = R.fresh.visible = R.hand.visible = R.hand2.visible = R.winter.visible = false;
  const winter = (snow = true) => { R.winter.visible = true; R.flakes.forEach((m, i) => { m.visible = snow; m.position.set(((i * 37) % 70) / 10 - 3.5 + 0.2 * Math.sin(f / 20 + i), 4.5 - ((i * 0.83 + f * 0.03) % 4.5), ((i * 53) % 60) / 12 - 3); }); };
  const K = [MX - 0.75, 0.2, -0.9], Z = [MX + 0.45, 0.2, -1.05]; // çocuk / Rıza amca

  switch (sh.name) {
    case "hook": {
      R.cart.visible = true; light = "golden";
      put("riza", 14, Z, { face: "happy", arms: [OUT, REST], look: -0.6 }); give(R.hand, Z, OUT, -1, "stout");
      put("cocuk", 4, K, { face: "wow", arms: "hang", look: 0.6 });
      cam = C([MX, 1.7, 3.9], [MX, 1.45, -1], 54, [MX, 1.7, 3.5], [MX, 1.4, -1], 53);
      overlay = title("YA SİMİTÇİ SANA\nHER SABAH YANIK\nSİMİT VERSEYDİ?", 250, 84, "#ffd86a");
      break;
    }
    case "school": {
      put("cocuk", 4, [MX - 2.4 + (t / d) * 1.4, 0.2, -0.6], { legs: "walk", phase: t / 18, face: "neutral", look: 0.4, prop: { kind: "briefcase", hand: "r" } });
      cam = C([MX - 2.2, 1.4, 3.0], [MX - 2.2, 0.95, -0.8], 50, [MX - 1.1, 1.4, 2.8], [MX - 1.1, 0.95, -0.8], 50);
      overlay = title("8 YAŞINDASIN", 330, 90, "#ffd86a");
      break;
    }
    case "hungry": {
      put("cocuk", 4, [MX - 1.0, 0.2, -0.8], { face: "sad", arms: "shrug", look: 0.5 });
      cam = C([MX - 0.9, 1.3, 2.0], [MX - 0.95, 0.95, -0.8], 48, null, [MX - 0.95, 1.0, -0.8], 45);
      overlay = title("CEPTE PARA YOK", 330, 88, "#ffffff");
      break;
    }
    case "sees": {
      R.cart.visible = true;
      put("riza", 14, [MX - 0.45, 0.2, -1.1], { face: t < 40 ? "neutral" : "think", arms: t < 40 ? "hold" : "chin", look: -0.6 });
      cam = C([MX + 0.2, 1.8, 3.2], [MX + 0.1, 1.45, -1.4], 52, [MX, 1.8, 2.8], [MX, 1.45, -1.4], 50);
      overlay = tag("RIZA AMCA");
      break;
    }
    case "burnt": {
      R.cart.visible = true;
      put("riza", 14, Z, { face: t > 45 ? "talk" : "happy", talk: E.talk(f), arms: [OUT, REST], look: -0.6 }); give(R.hand, Z, OUT, -1, "stout");
      put("cocuk", 4, K, { face: "wow", arms: "hang", look: 0.6 });
      cam = C([MX - 0.1, 1.7, 2.9], [MX - 0.1, 1.2, -1], 52, null, [MX - 0.1, 1.2, -1], 50);
      overlay = t > 45 ? tag("RIZA AMCA") : null;
      break;
    }
    case "again": {
      R.cart.visible = true; light = ["golden", "day", t / d];
      put("riza", 14, Z, { face: "laugh", arms: [OUT, REST], look: -0.6 }); give(R.hand, Z, OUT, -1, "stout");
      put("cocuk", 4, K, { face: "grin", arms: "cheer", look: 0.6 });
      cam = C([MX - 0.6, 1.6, 2.9], [MX - 0.1, 1.2, -1], 52, [MX + 0.3, 1.6, 2.9]);
      overlay = title("ERTESİ SABAH", 330, 90, "#ffd86a");
      break;
    }
    case "everyday": {
      const n = Math.min(4, Math.floor((t / d) * 5)), P = [MX - 0.3, 0.2, -0.6];
      light = n % 2 ? "golden" : "day"; R.cart.visible = true;
      put("cocuk", 4, P, { face: ["happy", "grin", "laugh", "happy", "laugh"][n], arms: [REST, [30, 118]], look: 0.2, blush: true }); give(R.hand, P, [30, 118], 1, "kid");
      cam = C([MX - 0.1, 1.3, 2.1], [MX - 0.15, 1.05, -0.7], 48);
      overlay = title(["PAZARTESİ", "SALI", "ÇARŞAMBA", "PERŞEMBE", "CUMA"][n], 330, 96, "#ffd86a"); flash = t > 5 ? pulse(f0 + Math.round((d * n) / 5), 3) * 0.35 : 0;
      break;
    }
    case "carpenter": {
      light = "interior";
      put("usta", 4, [WX + 0.3, 0, -2.1], { face: "happy", arms: "hold", look: 0.2, prop: { kind: "pen", hand: "r" } });
      cam = C([WX + 0.1, 1.9, 2.4], [WX, 1.7, -2], 54, [WX + 0.1, 1.9, 2.0], [WX, 1.7, -2], 53);
      overlay = title("YILLAR SONRA", 330, 88, "#ffffff");
      break;
    }
    case "winter": {
      winter();
      put("sen", 4, [MX - 2.2 + (t / d) * 1.2, 0.2, -0.7], { legs: "walk", phase: t / 20, face: "think", look: 0.6 });
      cam = C([MX - 1.6, 1.9, 4.0], [MX - 1.4, 1.35, -1], 52, [MX - 0.9, 1.9, 3.6], [MX - 0.7, 1.35, -1], 52);
      R.broken.visible = R.loose.visible = true;
      break;
    }
    case "broken": {
      winter(); R.broken.visible = R.loose.visible = true;
      put("yasli", 14, [MX - 0.55, 0.2, -1.5], { face: "sad", arms: "hang", look: 0.5 });
      cam = C([MX + 0.4, 1.8, 4.2], [MX + 0.4, 1.3, -1.5], 54, [MX + 0.4, 1.7, 3.7], [MX + 0.4, 1.25, -1.5], 54);
      break;
    }
    case "question": {
      winter(); R.broken.visible = true;
      put("yasli", 14, [MX + 0.5, 0.2, -1.05], { face: "neutral", arms: "hang", look: -0.6 });
      put("sen", 4, [MX - 0.55, 0.2, -0.9], { face: t > 55 ? "talk" : "nervous", talk: E.talk(f), arms: "holdR", look: 0.6 });
      cam = C([MX, 1.8, 3.1], [MX, 1.4, -1], 52, null, null, 50);
      overlay = t > 55 ? tag("SEN") : null;
      break;
    }
    case "never": {
      winter(); R.broken.visible = true;
      put("yasli", 14, [MX + 0.3, 0.2, -0.9], { face: t > 46 ? "talk" : "laugh", talk: E.talk(f), arms: t > 46 ? "shrug" : "hang", look: -0.3 });
      if (t > 100) FX.push({ kind: "hearts", pos: [MX + 0.75, 2.35, -0.9], size: 0.5, t: (t - 100) / 60 });
      cam = C([MX + 0.35, 1.9, 1.9], [MX + 0.3, 1.55, -0.9], 48, null, null, 45);
      overlay = t > 46 ? tag("RIZA AMCA") : null; dof = { focus: [MX + 0.3, 1.7, -0.9], amount: 5 };
      break;
    }
    case "workshop": {
      light = ["interior", "dramatic", 0.45];
      put("usta", 4, [WX + 0.3, 0, -2.1], { face: "determined", arms: [REST, [60 + 45 * Math.abs(Math.sin(t / 5)), 60]], look: 0.4, sweat: true });
      if (t % 30 < 12) FX.push({ kind: "dust", pos: [WX + 0.75, 1.2, -1.1], size: 0.5, t: (t % 30) / 12 });
      cam = C([WX + 0.6, 1.9, 1.9], [WX + 0.35, 1.6, -2], 54, [WX, 1.9, 1.9], [WX + 0.3, 1.6, -2], 53);
      break;
    }
    case "newcart": {
      winter(false); R.fresh.visible = true; light = "golden";
      FX.push({ kind: "sparkle", pos: [MX + 1.1, 2.5, -1.2], size: 1.1, t: t / 30 });
      cam = C([MX + 2.0, 1.8, 3.6], [MX + 1.1, 1.4, -1.8], 54, [MX + 0.8, 1.7, 2.6], [MX + 1.1, 1.35, -1.8], 54); flash = pulse(f0, 5) * 0.5;
      overlay = title("ERTESİ SABAH", 330, 90, "#ffd86a");
      break;
    }
    case "cantpay": {
      winter(false); R.fresh.visible = true; light = "golden";
      put("yasli", 14, [MX - 0.1, 0.2, -0.9], { face: t > 50 ? "talk" : "shock", talk: E.talk(f), arms: t > 50 ? "shrug" : "up", look: 0.2 });
      cam = C([MX + 0.2, 1.85, 2.2], [MX + 0.1, 1.5, -1], 50, null, null, 47);
      overlay = t > 50 ? tag("RIZA AMCA") : null;
      break;
    }
    case "scratch": {
      winter(false); R.fresh.visible = true; light = "golden";
      put("yasli", 14, [MX + 0.5, 0.2, -1.05], { face: t > 95 ? "happy" : "wow", arms: "hang", look: -0.6 });
      put("sen", 4, [MX - 0.55, 0.2, -0.9], { face: t > 38 ? "talk" : "happy", talk: E.talk(f), arms: "present", look: 0.6 });
      cam = C([MX, 1.8, 3.1], [MX, 1.4, -1], 52, null, null, 50);
      overlay = t > 38 ? tag("SEN") : null;
      break;
    }
    case "tears": {
      winter(false); R.fresh.visible = true; light = "golden"; const a = [MX + 0.42, 0.2, -1.0], b = [MX - 0.45, 0.2, -0.9];
      put("yasli", 14, a, { face: "happy", arms: [HOLD, REST], look: -0.4, blush: true });
      put("sen", 4, b, { face: "laugh", arms: [HOLD, REST], look: 0.4, blush: true }); give(R.hand, b, HOLD, -1);
      FX.push({ kind: "hearts", pos: [MX, 2.65, -0.9], size: 0.7, t: t / 60 });
      cam = C([MX - 0.12, 1.8, 3.2], [MX - 0.12, 1.5, -1], 52, null, null, 50);
      break;
    }
    case "ask": {
      winter(false); R.fresh.visible = true; light = "golden"; const b = [MX - 0.1, 0.2, -0.8];
      put("sen", 4, b, { face: "smug", arms: [REST, OUT], look: 0 }); give(R.hand, b, OUT, 1);
      cam = C([MX, 1.85, 2.5], [MX, 1.65, -0.8], 50, null, null, 48);
      overlay = title("SEN OLSAN\nO SİMİTLERİ\nUNUTUR MUYDUN?\nYORUMLARA YAZ!", 220, 76, "#ffd86a");
      break;
    }
  }
  return { cam, light, dof, actors: A, fx: FX, flash, overlay, focusPt: focusPt || cam.look };
}
