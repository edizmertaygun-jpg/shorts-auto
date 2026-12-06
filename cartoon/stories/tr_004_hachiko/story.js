// Sadık köpek Haçiko (Tokyo, 1924-1935) — cizgi-short, Türkçe sesli
export const meta = { fps: 30, frames: 1573, anchors: [14, 142, 223, 369, 487, 669, 763, 867, 969, 1120, 1195, 1286, 1373, 1409] };

const SHOTS = [[0, "hook"], [138, "japan"], [219, "puppy"], [365, "meet"], [483, "gone"], [665, "train"], [759, "daily"], [863, "years"], [965, "news"],
  [1116, "famous"], [1191, "statue"], [1282, "opening"], [1369, "then"], [1405, "reunion"]];
const shotAt = (f) => { let i = 0; while (i < SHOTS.length - 1 && f >= SHOTS[i + 1][0]) i++; return { i, name: SHOTS[i][1], f0: SHOTS[i][0], t: f - SHOTS[i][0] }; };

const SX = 0, HX = -100, UX = -200, CX = 200, NX = 400; // istasyon, ev, üniversite, kampüs, gazete
let R = {};

const nameCard = (title, sub) => (g, w, h) => {
  const k = w / 1080, x = 70 * k, y = 1390 * k, pw = Math.max(430, 40 + title.length * 34) * k;
  g.save(); g.fillStyle = "rgba(20,14,24,.88)"; g.beginPath(); g.roundRect(x, y, pw, 112 * k, 22 * k); g.fill();
  g.fillStyle = "#ffcf4a"; g.fillRect(x, y, 10 * k, 112 * k);
  g.font = `900 ${46 * k}px CizgiFont, Nunito, sans-serif`; g.fillStyle = "#fff"; g.textBaseline = "middle"; g.fillText(title, x + 34 * k, y + 40 * k);
  g.font = `700 ${30 * k}px CizgiFont, Nunito, sans-serif`; g.fillStyle = "#ffcf4a"; g.fillText(sub, x + 34 * k, y + 82 * k); g.restore();
};
const bigText = (txt, y = 420, col = "#ffcf4a") => (g, w, h) => {
  const k = w / 1080; g.save(); g.font = `900 ${130 * k}px CizgiFont, Nunito, sans-serif`; g.textAlign = "center"; g.lineJoin = "round";
  g.lineWidth = 18 * k; g.strokeStyle = "#1d1622"; g.strokeText(txt, w / 2, y * k); g.fillStyle = col; g.fillText(txt, w / 2, y * k); g.restore();
};
function canvasTex(THREE, w, h, draw) {
  const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

// Akita köpeği: +x yönüne bakar. parts: body (oturma için döner), tail
function mkDog(E, col, chest, pos) {
  const root = E.group(null, pos), M = (c) => E.mat(c), dark = "#2b2633";
  const body = E.group(root, [0, 0, 0]);
  E.sphere(0.34, M(col), [0, 0.62, 0], { parent: body, scale: [1.55, 0.95, 0.9] });
  E.sphere(0.24, M(chest), [0.36, 0.58, 0], { parent: body, scale: [0.8, 1.1, 0.85] });
  const head = E.group(body, [0.55, 0.98, 0]);
  E.sphere(0.25, M(col), [0, 0, 0], { parent: head, scale: [1, 0.95, 0.95] });
  E.sphere(0.14, M(chest), [0.2, -0.08, 0], { parent: head, scale: [1.2, 0.8, 0.9] });
  E.sphere(0.05, M(dark), [0.36, -0.03, 0], { parent: head });
  for (const z of [-0.1, 0.1]) { E.sphere(0.035, M(dark), [0.19, 0.07, z], { parent: head }); E.cone(0.09, 0.2, M(col), [-0.04, 0.16, z * 1.4], { parent: head, seg: 4 }); }
  R.legs = R.legs || [];
  const legs = [];
  for (const [x, z] of [[0.32, 0.14], [0.32, -0.14], [-0.32, 0.14], [-0.32, -0.14]]) { const l = E.group(body, [x, 0.52, z]); E.cyl(0.065, 0.06, 0.52, M(col), [0, -0.52, 0], { parent: l, seg: 8 }); E.sphere(0.075, M(chest), [0.03, -0.5, 0], { parent: l }); legs.push(l); }
  const tail = E.group(body, [-0.5, 0.82, 0]);
  E.sphere(0.13, M(col), [0, 0.1, 0], { parent: tail, scale: [1, 1.2, 0.8] }); E.sphere(0.08, M(chest), [0.04, 0.22, 0], { parent: tail });
  return { root, body, head, legs, tail };
}
// poz: mode = "stand" | "walk" | "sit" ; yaw: radyan
function poseDog(d, f, o = {}) {
  const { pos = [0, 0, 0], yaw = -Math.PI / 2, mode = "stand", wag = true, jump = 0, scale = 1, visible = true } = o;
  d.root.visible = visible; if (!visible) return;
  d.root.position.set(pos[0], pos[1] + jump, pos[2]); d.root.rotation.set(0, yaw, 0); d.root.scale.setScalar(scale);
  d.body.rotation.set(0, 0, 0); d.body.position.set(0, 0, 0);
  d.legs.forEach((l, i) => { l.rotation.set(0, 0, mode === "walk" ? Math.sin(f / 3 + (i % 2 ? Math.PI : 0) + (i > 1 ? Math.PI : 0)) * 0.5 : 0); l.visible = true; });
  if (mode === "sit") { d.body.rotation.z = 0.5; d.body.position.set(0.1, 0.02, 0); d.legs[2].visible = d.legs[3].visible = false; }
  d.tail.rotation.set(wag ? Math.sin(f / 2.5) * 0.4 : 0, 0, 0);
  d.head.rotation.set(0, 0, (mode === "sit" ? -0.5 : 0) + (o.headUp || 0));
}

export function build(E) {
  const { S, T, THREE } = E;
  // ---- Şibuya istasyonu (x = SX) ----
  E.ground(T.stone("#d8ccb4"), 200, 0.25, [SX, -0.02, 0]);
  const st = S.building(SX, -9, { w: 20, d: 7, floors: 2, fh: 3.4, wall: "#e9dcc0", roof: "#3a3a4a", win: "#7fb2d8", cols: 6, flatRoof: true });
  E.label(T.sign("ŞİBUYA İSTASYONU", { bg: "#2b2633", fg: "#ffd86a", border: "#ffd86a", size: 110 }), 7, 1.1, [SX, 5.6, -5.4]);
  E.box(30, 0.6, 3, E.mat("#9a8a74"), [SX, 0, -3.8]);
  for (const z of [-2.0, -1.2]) E.box(60, 0.08, 0.12, E.mat("#5a5a64"), [SX, 0.02, z]);
  R.train = E.group(null, [SX + 40, 0, -1.6]);
  E.box(12, 2.8, 2.6, E.mat("#3f7a5a"), [0, 0.3, 0], { parent: R.train }); E.box(12.2, 0.3, 2.8, E.mat("#2b2633"), [0, 3.1, 0], { parent: R.train });
  for (let i = 0; i < 4; i++) E.box(1.6, 1.0, 0.06, E.mat("#bfe6ff"), [-4.2 + i * 2.8, 1.8, 1.31], { parent: R.train });
  const clk = E.group(null, [SX + 6, 0, -2.6]); E.cyl(0.08, 0.08, 3.4, E.mat("#2b2f3a"), [0, 0, 0], { parent: clk, seg: 8 });
  E.label(T.sign("6:00", { bg: "#f4efe4", fg: "#2b2633", border: "#2b2633", size: 220 }), 1.2, 0.6, [0, 3.6, 0.06], { parent: clk });
  for (const x of [-9, 9]) { S.tree(SX + x, 2.5, { type: "round", s: 0.9, col: "#e89ab0" }); }
  S.bench(SX - 4, 1.2); S.lamp(SX + 3.5, -2.4, { on: true });
  R.statue = E.group(null, [SX - 2.4, 0, 0.9]);
  E.box(1.2, 1.0, 0.8, E.mat("#9a948a", { map: T.stone("#9a948a") }), [0, 0, 0], { parent: R.statue });
  R.sdog = mkDog(E, "#7a6a4a", "#8a7a5a", [0, 1.0, 0]); R.statue.add(R.sdog.root); R.sdog.root.position.set(0, 1.0, 0);
  R.sSign = E.label(T.sign("HAÇİKO", { bg: "#2b2633", fg: "#ffd86a", border: "#ffd86a", size: 150 }), 1.0, 0.3, [0, 0.55, 0.42], { parent: R.statue });
  S.clouds({ n: 6, z: -120, y: 40 });
  // ---- Profesörün evi (x = HX) ----
  E.ground(T.planks("#c9a46a"), 30, 0.4, [HX, -0.015, 0]);
  S.room({ x: HX, w: 8, d: 6, h: 6, wall: T.wallpaper("#efe3c4", "#e4d6b2", "stripe"), floor: T.tiles("#cfd9a0", "#a8b47a", 4), floorRep: 0.3, window: true, door: true });
  E.box(2.2, 0.35, 1.2, E.mat("#6b4428"), [HX + 1.6, 0, -1.8]);
  S.frame(HX - 1.8, 2.4, -2.95, { w: 1.2, h: 0.9 });
  S.hangLamp(HX, 6, -1, { col: "#e9c87a", i: 8 });
  // ---- Üniversite odası (x = UX) ----
  E.ground(T.planks("#9a6a3a"), 30, 0.4, [UX, -0.015, 0]);
  S.room({ x: UX, w: 8, d: 6, h: 6, wall: T.wallpaper("#9aa6b4", "#8e9aa8", "stripe"), floor: T.planks("#9a6a3a"), floorRep: 0.4, window: true, door: false });
  S.desk(UX, -1.6, { col: "#5a3a22" }); S.chair(UX - 0.3, -0.8, { col: "#5a3a22", rot: Math.PI });
  S.shelf(UX - 2.8, -2.7, { seed: 5 });
  E.label(T.sign("TOKYO İMPARATORLUK ÜNİVERSİTESİ", { bg: "#2b2633", fg: "#ffd86a", border: "#ffd86a", size: 80 }), 4.6, 0.5, [UX + 0.6, 3.2, -2.93]);
  R.hat = E.group(null, [UX + 0.5, 0.96, -1.6]); E.cyl(0.22, 0.22, 0.03, E.mat("#3a3a44"), [0, 0, 0], { parent: R.hat }); E.sphere(0.15, E.mat("#3a3a44"), [0, 0.02, 0], { parent: R.hat, scale: [1, 0.8, 1] });
  E.label(T.sign("1925", { bg: "#f4efe4", fg: "#b8262e", border: "#2b2633", size: 200 }), 1.0, 0.5, [UX + 2.4, 2.2, -2.94]);
  // ---- kampüs (x = CX) ----
  E.ground(T.grass("#86b860"), 120, 0.2, [CX, -0.02, 0]);
  S.building(CX, -10, { w: 18, d: 7, floors: 3, fh: 3.4, wall: "#c98a6a", roof: "#5a4a4a", cols: 6, brick: true });
  E.label(T.sign("TOKYO ÜNİVERSİTESİ · 2015", { bg: "#2b2633", fg: "#ffd86a", border: "#ffd86a", size: 100 }), 6, 0.9, [CX, 7.6, -6.45]);
  for (const x of [-7, -4, 4, 7]) S.tree(CX + x, -4, { s: 1.1, col: x < 0 ? "#e89ab0" : "#5f9e4a" });
  E.box(2.2, 1.0, 1.2, E.mat("#9a948a", { map: T.stone("#9a948a") }), [CX, 0, -1.0]);
  R.rdog = mkDog(E, "#8a6a3a", "#9a7a4a", [CX + 0.55, 1.0, -1.0]);
  E.label(T.sign("HAÇİKO VE PROFESÖR UENO", { bg: "#2b2633", fg: "#ffd86a", border: "#ffd86a", size: 90 }), 2.0, 0.3, [CX, 0.55, -0.38]);
  S.clouds({ n: 5, z: -100, y: 40, seed: 7 });
  // ---- gazete (x = NX) ----
  const btex = canvasTex(THREE, 512, 512, (bg) => { bg.fillStyle = "#ffcf4a"; bg.fillRect(0, 0, 512, 512); bg.fillStyle = "#ffb43a";
    for (let i = 0; i < 24; i++) { const a = (i / 24) * Math.PI * 2; bg.beginPath(); bg.moveTo(256, 256); bg.lineTo(256 + 600 * Math.cos(a), 256 + 600 * Math.sin(a)); bg.lineTo(256 + 600 * Math.cos(a + 0.13), 256 + 600 * Math.sin(a + 0.13)); bg.fill(); } });
  E.plane(30, 30, E.flat("#ffffff", { map: btex, fog: false }), [NX, 0, -6], { noink: true, noShadow: true });
  R.paper = E.plane(2.3, 3.07, E.flat("#ffffff", { map: T.newspaper("SADIK KÖPEK\nHAÇİKO", { paper: "TOKYO GAZETESİ", date: "1932", col: "#b8262e",
    picDraw: (g, x, y, w, h) => { g.fillStyle = "#e8c48a"; g.beginPath(); g.ellipse(x + w / 2, y + h * 0.62, 120, 70, 0, 0, 7); g.fill(); g.beginPath(); g.arc(x + w / 2 + 110, y + h * 0.38, 62, 0, 7); g.fill(); g.fillStyle = "#2b2633"; g.beginPath(); g.arc(x + w / 2 + 130, y + h * 0.36, 9, 0, 7); g.fill(); g.beginPath(); g.arc(x + w / 2 + 168, y + h * 0.42, 12, 0, 7); g.fill(); } }), side: THREE.DoubleSide, fog: false }), [NX, 0, 0], { noShadow: true });
  // ---- karakterler ----
  R.dog = mkDog(E, "#e8c48a", "#f8eedc", [SX, 0, 0]);
  E.actor("ueno", { shirt: "#f4f1ea", jacket: "#3a3a44", tie: "#2f5f8a", hat: "bowler", hatCol: "#3a3a44", moustache: "#2a1d16", glasses: true, seed: 8, skin: "#f2d6b8" });
  E.actor("col", { shirt: "#f4f1ea", jacket: "#5a4a3a", tie: "#8a3a3a", hair: "part", hairCol: "#2a1d16", glasses: true, seed: 18, skin: "#f2d6b8" });
  const sh = ["#3f6fb5", "#8c3b4a", "#5d7a3a", "#b5653f", "#7b5ac9", "#c2843a", "#2f7a7a"];
  for (let i = 0; i < 7; i++) E.actor("c" + i, { shirt: sh[i], dress: i % 3 === 1 ? sh[(i + 2) % 7] : null, jacket: i % 3 === 0 ? "#4a4a55" : null, hair: i % 3 === 1 ? "bun" : "short", hairCol: "#1d1622", hat: i === 3 ? "cap" : i === 0 ? "bowler" : null, seed: 60 + i, skin: ["#f2d6b8", "#f6dcc0", "#e9c3a0"][i % 3], build: i === 5 ? "kid" : "adult" });
}

export function frame(f, E) {
  const X = E.X, sh = shotAt(f), t = sh.t, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  let cam, light = "day", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  const pulse = (f0, n = 6) => Math.max(0, 1 - Math.abs(f - f0) / n);
  const dog = (o) => poseDog(R.dog, f, o);
  poseDog(R.sdog, 0, { pos: [0, 1.0, 0], mode: "sit", wag: false, yaw: -Math.PI / 2 + 0.3 });
  poseDog(R.rdog, f, { pos: [CX + 0.55, 1.0, -1.0], mode: "stand", yaw: Math.PI, jump: 0.25, wag: false, headUp: 0.4 });
  R.rdog.body.rotation.z = 0.6;
  R.statue.visible = false; R.train.position.x = SX + 40;
  R.dog.root.visible = true;

  switch (sh.name) {
    case "hook": {
      light = "golden";
      dog({ pos: [SX + 0.4, 0, 0.6], mode: "sit", yaw: -Math.PI / 2 - 0.5, wag: false, headUp: 0.15 });
      cam = E.camAt(f, [{ f: 0, pos: [SX + 2.4, 1.3, 6.4], look: [SX + 0.2, 1.1, -0.4], fov: 46 }, { f: 138, pos: [SX + 1.8, 1.1, 5.0], look: [SX + 0.3, 1.0, 0.0], fov: 44 }]);
      if (f >= 70) FX.push({ kind: "question", pos: [SX + 0.6, 1.8, 0.6], size: 0.5, t: (f - 70) / 30 });
      dof = { focus: [SX + 0.4, 0.8, 0.6], amount: 5 }; focusPt = [SX, 0, 0];
      break;
    }
    case "japan": {
      dog({ visible: false });
      for (let i = 0; i < 5; i++) A.push({ id: "c" + i, pos: [SX - 6 + i * 3 + X.keyed(f, [[138, 0], [223, 2]]) * (i % 2 ? 1 : -1), 0, 1.6 + (i % 2) * 2], st: st(60 + i, { legs: "walk", phase: t / 22 + i, face: "happy", arms: "hang" }) });
      cam = E.camAt(f, [{ f: 138, pos: [SX - 3, 3.4, 15], look: [SX, 3.4, -6], fov: 58 }, { f: 223, pos: [SX - 1, 3.0, 13], look: [SX, 3.4, -6], fov: 56 }]);
      overlay = bigText("TOKYO · 1924", 330);
      focusPt = [SX, 0, 0];
      break;
    }
    case "puppy": {
      light = "interior";
      dog({ pos: [HX + 0.3, 0, -0.2], mode: "stand", yaw: -Math.PI / 2 - 0.9, scale: 0.6, jump: 0.08 * Math.abs(Math.sin(f / 5)) });
      A.push({ id: "ueno", pos: [HX - 0.6, 0, -0.8], st: st(8, { face: "happy", arms: "reach", look: 0.4 }) });
      if (f >= 260) FX.push({ kind: "hearts", pos: [HX + 0.1, 2.3, -0.5], size: 0.7, t: (f - 260) / 30 });
      cam = E.camAt(f, [{ f: 219, pos: [HX, 1.7, 3.2], look: [HX, 1.1, -0.5], fov: 52 }, { f: 369, pos: [HX, 1.6, 2.6], look: [HX, 1.1, -0.5], fov: 50 }]);
      overlay = f >= 250 ? nameCard("Profesör Hidesaburo Ueno", "tarım bilimci · Tokyo") : null;
      dof = { focus: [HX, 1, -0.5], amount: 4 };
      break;
    }
    case "meet": {
      light = "golden";
      R.train.position.x = SX + X.keyed(f, [[365, 22], [400, 0]]);
      const k = X.span(f, 405, 440);
      A.push({ id: "ueno", pos: [SX - 2.0 + k * 1.4, 0, -0.6 + k * 0.6], st: st(8, { legs: k < 1 ? "walk" : "stand", phase: t / 14, face: k < 1 ? "happy" : "laugh", arms: k < 1 ? "hold" : "reach", look: 0.4, prop: { kind: "briefcase", hand: "r" } }) });
      const jump = f > 440 ? 0.25 * Math.abs(Math.sin(f / 4)) : 0;
      dog({ pos: [SX + 0.4, 0, -0.1], mode: f > 420 ? "stand" : "sit", yaw: -Math.PI + 0.5, jump });
      if (f >= 440) FX.push({ kind: "hearts", pos: [SX - 0.1, 2.5, -0.1], size: 0.8, t: (f - 440) / 30 });
      cam = E.camAt(f, [{ f: 365, pos: [SX + 0.6, 1.6, 5.0], look: [SX - 0.6, 1.2, -0.6], fov: 52 }, { f: 487, pos: [SX + 0.2, 1.5, 4.0], look: [SX - 0.3, 1.1, -0.2], fov: 50 }]);
      dof = { focus: [SX - 0.2, 1, 0], amount: 4 }; focusPt = [SX, 0, 0];
      break;
    }
    case "gone": {
      light = "interior";
      dog({ visible: false });
      A.push({ id: "col", pos: [UX + 1.1, 0, -0.3], st: st(18, { face: "sad", arms: "hang", look: -0.5 }) });
      cam = E.camAt(f, [{ f: 483, pos: [UX + 0.6, 1.9, 3.2], look: [UX + 0.4, 1.2, -1.4], fov: 50 }, { f: 669, pos: [UX + 0.5, 1.6, 2.2], look: [UX + 0.4, 1.1, -1.5], fov: 46 }]);
      dof = { focus: [UX + 0.5, 1, -1.5], amount: 5 }; flash = 0;
      break;
    }
    case "train": {
      light = ["golden", "night", 0.3];
      R.train.position.x = SX + X.keyed(f, [[665, 22], [700, 0]]);
      for (let i = 0; i < 3; i++) { const x = X.keyed(f, [[700 + i * 8, SX - 1.5 + i * 0.6], [760, SX - 5 - i]]); A.push({ id: "c" + i, pos: [x, 0, -0.4 + i * 0.4], st: st(60 + i, { legs: "walk", phase: t / 14 + i, face: "neutral", arms: "hang" }) }); }
      dog({ pos: [SX + 0.6, 0, 0.8], mode: "sit", yaw: -Math.PI / 2 - 2.2, wag: false, headUp: 0.2 });
      if (f >= 720) FX.push({ kind: "question", pos: [SX + 0.6, 1.7, 0.8], size: 0.6, t: (f - 720) / 30 });
      cam = E.camAt(f, [{ f: 665, pos: [SX + 2.2, 1.3, 4.6], look: [SX - 0.4, 1.0, -0.6], fov: 52 }, { f: 763, pos: [SX + 1.8, 1.2, 3.8], look: [SX - 0.2, 0.9, -0.2], fov: 50 }]);
      dof = { focus: [SX + 0.5, 0.8, 0.6], amount: 4 }; focusPt = [SX, 0, 0];
      break;
    }
    case "daily": {
      light = "day";
      const x = X.keyed(f, [[759, SX + 7], [850, SX + 1.2]]);
      dog({ pos: [x, 0, 1.4], mode: f < 850 ? "walk" : "sit", yaw: Math.PI, wag: true });
      cam = E.camAt(f, [{ f: 759, pos: [x + 1.2, 1.4, 5.2], look: [x, 0.8, 1.2], fov: 48 }]);
      dof = { focus: [x, 0.8, 1.4], amount: 4 }; focusPt = [x, 0, 1];
      break;
    }
    case "years": {
      const k = X.span(f, 863, 965), ph = (k * 3) % 1;
      light = ph < 0.33 ? ["day", "golden", ph * 3] : ph < 0.66 ? ["golden", "night", (ph - 0.33) * 3] : ["night", "day", (ph - 0.66) * 3];
      dog({ pos: [SX + 0.4, 0, 0.6], mode: "sit", yaw: -Math.PI / 2 - 0.5, wag: false, headUp: 0.15 });
      overlay = bigText(String(1926 + Math.floor(k * 7)), 400);
      for (let i = 0; i < 4; i++) { const x = SX - 6 + ((t * 0.12 + i * 3.1) % 12); A.push({ id: "c" + i, pos: [x, 0, -0.6 + (i % 2) * 2.6], st: st(60 + i, { legs: "walk", phase: t / 10 + i, face: "neutral", arms: "hang" }) }); }
      cam = E.camAt(f, [{ f: 863, pos: [SX + 1.8, 1.4, 5.4], look: [SX + 0.3, 1.1, 0.2], fov: 50 }, { f: 969, pos: [SX + 1.5, 1.3, 4.8], look: [SX + 0.3, 1.1, 0.2], fov: 48 }]);
      dof = { focus: [SX + 0.4, 0.8, 0.6], amount: 3 }; focusPt = [SX, 0, 0];
      break;
    }
    case "news": {
      dog({ visible: false });
      R.paper.rotation.set(0, 0, Math.sin(t / 20) * 0.04); R.paper.scale.setScalar(0.85 + X.span(f, 965, 995) * 0.05);
      cam = E.camAt(f, [{ f: 965, pos: [NX, 0, 6.4], look: [NX, 0, 0], fov: 40 }, { f: 1120, pos: [NX, 0, 5.6], look: [NX, 0, 0], fov: 40 }]);
      if (f >= 1000) FX.push({ kind: "hearts", pos: [NX + 1.1, 1.3, 0.4], size: 0.6, t: (f - 1000) / 30 });
      break;
    }
    case "famous": {
      dog({ pos: [SX + 0.4, 0, 0.6], mode: "sit", yaw: -Math.PI / 2 - 0.4, wag: true });
      const P = [[-1.2, -0.2], [-0.4, -0.6], [1.4, -0.4], [2.0, 0.6], [-1.4, 1.4], [1.6, 1.6]];
      P.forEach(([x, z], i) => A.push({ id: "c" + i, pos: [SX + x, 0, z], st: st(60 + i, { face: ["happy", "wow", "laugh", "happy", "grin", "wow"][i], arms: i % 2 ? "point" : "reach", look: x > 0.4 ? -0.4 : 0.4 }) }));
      FX.push({ kind: "hearts", pos: [SX + 0.4, 1.6, 0.6], size: 0.7, t: t / 30 });
      cam = E.camAt(f, [{ f: 1116, pos: [SX + 0.4, 2.2, 5.4], look: [SX + 0.3, 1.0, 0.2], fov: 56 }, { f: 1195, pos: [SX + 0.4, 2.0, 4.8], look: [SX + 0.3, 1.0, 0.2], fov: 56 }]);
      dof = { focus: [SX + 0.4, 1, 0.4], amount: 3 }; focusPt = [SX, 0, 0];
      break;
    }
    case "statue": {
      R.statue.visible = true; dog({ visible: false });
      const k = X.span(f, 1191, 1225);
      R.statue.position.y = -1.6 * (1 - k);
      if (f >= 1225) FX.push({ kind: "sparkle", pos: [SX - 2.4, 1.8, 1.2], size: 1.2, t: (f - 1225) / 30 });
      cam = E.camAt(f, [{ f: 1191, pos: [SX - 1.6, 1.7, 6.0], look: [SX - 2.4, 1.5, 0.9], fov: 50 }, { f: 1286, pos: [SX - 1.8, 1.7, 5.2], look: [SX - 2.4, 1.5, 0.9], fov: 48 }]);
      flash = pulse(1225, 4) * 0.4; dof = { focus: [SX - 2.4, 1.3, 0.9], amount: 4 }; focusPt = [SX - 2, 0, 0];
      break;
    }
    case "opening": {
      R.statue.visible = true;
      dog({ pos: [SX - 1.3, 0, 1.3], mode: "sit", yaw: -Math.PI / 2 - 0.4, wag: true });
      const P = [[-4.0, 0.4], [-3.4, 1.8], [-0.3, 0.6], [0.3, 1.9]];
      P.forEach(([x, z], i) => A.push({ id: "c" + i, pos: [SX + x, 0, z], st: st(60 + i, { face: ["laugh", "happy", "wow", "grin"][i], arms: "cheer", look: x < -2 ? 0.4 : -0.4, bob: 8 * Math.abs(Math.sin(f / 6 + i)) }) }));
      FX.push({ kind: "stars", pos: [SX - 2.0, 2.6, 1.0], size: 1.2, t: t / 30 });
      cam = E.camAt(f, [{ f: 1282, pos: [SX - 1.8, 1.8, 5.6], look: [SX - 1.8, 1.1, 0.9], fov: 52 }, { f: 1373, pos: [SX - 1.8, 1.7, 5.0], look: [SX - 1.8, 1.1, 0.9], fov: 50 }]);
      dof = { focus: [SX - 1.8, 1, 1], amount: 3 }; focusPt = [SX - 2, 0, 0];
      break;
    }
    case "then": {
      dog({ pos: [SX + 0.4, 0, 0.6], mode: "sit", yaw: -Math.PI / 2 - 0.5, wag: false, headUp: 0.2 });
      FX.push({ kind: "question", pos: [SX + 0.5, 1.7, 0.6], size: 0.5, t: t / 30 });
      cam = E.camAt(f, [{ f: 1369, pos: [SX + 1.4, 1.1, 4.0], look: [SX + 0.3, 1.0, 0.2], fov: 44 }, { f: 1409, pos: [SX + 1.3, 1.1, 3.6], look: [SX + 0.3, 1.0, 0.2], fov: 42 }]);
      dof = { focus: [SX + 0.4, 0.9, 0.6], amount: 6 }; focusPt = [SX, 0, 0];
      break;
    }
    case "reunion": {
      dog({ visible: false });
      A.push({ id: "ueno", pos: [CX - 0.45, 1.0, -1.0], tint: "#b08a50", blob: false, st: { face: "laugh", arms: "reach", look: 0.4, bob: 0, tilt: 0, headTilt: 0 } });
      A.push({ id: "c5", pos: [CX + 2.0, 0, 0.8], st: st(65, { face: "happy", arms: "point", look: -0.4 }) });
      A.push({ id: "c1", pos: [CX - 2.0, 0, 0.9], st: st(61, { face: "wow", arms: "hang", look: 0.4 }) });
      if (f >= 1440) FX.push({ kind: "hearts", pos: [CX, 3.1, -0.9], size: 0.9, t: (f - 1440) / 30 }, { kind: "sparkle", pos: [CX, 2.2, -0.6], size: 1.4, t: (f - 1440) / 30 });
      cam = E.camAt(f, [{ f: 1405, pos: [CX, 1.6, 4.6], look: [CX, 1.7, -1.0], fov: 54 }, { f: 1573, pos: [CX, 2.6, 7.4], look: [CX, 2.6, -1.0], fov: 58 }]);
      flash = pulse(1440, 4) * 0.5; dof = { focus: [CX, 1.8, -1], amount: 3 }; focusPt = [CX, 0, -1];
      break;
    }
  }
  return { cam, light, dof, actors: A, fx: FX, flash, overlay, focusPt };
}
