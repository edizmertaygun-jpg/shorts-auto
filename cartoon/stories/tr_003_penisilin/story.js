// Penisilinin şans eseri keşfi (Fleming, 1928) — cizgi-short, Türkçe sesli
export const meta = { fps: 30, frames: 1671, anchors: [14, 113, 194, 332, 454, 554, 637, 763, 859, 945, 1112, 1251, 1385, 1463, 1563] };

const SHOTS = [[0, "hook"], [109, "london"], [190, "holiday"], [328, "leave"], [450, "return"], [550, "petri"], [633, "name"], [759, "bored"], [855, "shelf"],
  [941, "oxford"], [1108, "factory"], [1247, "nobel"], [1381, "later"], [1459, "plan"], [1559, "final"]];
const shotAt = (f) => { let i = 0; while (i < SHOTS.length - 1 && f >= SHOTS[i + 1][0]) i++; return { i, name: SHOTS[i][1], f0: SHOTS[i][0], t: f - SHOTS[i][0] }; };

const LX = 0, OX = 100, KX = -100, FX_ = 200, NX = 300, PX = 400; // laboratuvar, Londra, Oxford, fabrika, Nobel, petri
let R = {};

const nameCard = (title, sub) => (g, w, h) => {
  const k = w / 1080, x = 70 * k, y = 1390 * k, pw = Math.max(430, 40 + title.length * 34) * k;
  g.save(); g.fillStyle = "rgba(20,14,24,.88)"; g.beginPath(); g.roundRect(x, y, pw, 112 * k, 22 * k); g.fill();
  g.fillStyle = "#ffcf4a"; g.fillRect(x, y, 10 * k, 112 * k);
  g.font = `900 ${46 * k}px CizgiFont, Nunito, sans-serif`; g.fillStyle = "#fff"; g.textBaseline = "middle"; g.fillText(title, x + 34 * k, y + 40 * k);
  g.font = `700 ${30 * k}px CizgiFont, Nunito, sans-serif`; g.fillStyle = "#ffcf4a"; g.fillText(sub, x + 34 * k, y + 82 * k); g.restore();
};
function canvasTex(THREE, w, h, draw) {
  const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
const rnd = (i) => { const x = Math.sin(i * 127.1 + 31.7) * 43758.5453; return x - Math.floor(x); };
const drawPetri = (mold) => (g, w, h) => {
  g.clearRect(0, 0, w, h);
  g.fillStyle = "#dfe9ef"; g.beginPath(); g.arc(w / 2, h / 2, w * 0.48, 0, 7); g.fill();
  g.strokeStyle = "#1d1622"; g.lineWidth = 12; g.stroke();
  g.fillStyle = "#f0d98a"; g.beginPath(); g.arc(w / 2, h / 2, w * 0.43, 0, 7); g.fill();
  const mx = w * 0.36, my = h * 0.36, halo = w * 0.2;
  if (mold) { g.fillStyle = "#f7ecc0"; g.beginPath(); g.arc(mx, my, halo, 0, 7); g.fill(); }
  for (let i = 0; i < 160; i++) {
    const a = rnd(i) * 7, r = Math.sqrt(rnd(i + 500)) * w * 0.4, x = w / 2 + r * Math.cos(a), y = h / 2 + r * Math.sin(a);
    const d = Math.hypot(x - mx, y - my);
    if (mold && d < halo) continue;
    g.fillStyle = mold && d < halo * 1.4 ? "#e8d9a0" : "#e8a92a"; g.beginPath(); g.arc(x, y, 7 + rnd(i + 900) * 6, 0, 7); g.fill();
    g.strokeStyle = "#a8701a"; g.lineWidth = 2; g.stroke();
  }
  if (mold) {
    for (let i = 0; i < 9; i++) { g.fillStyle = i % 2 ? "#4f9a5a" : "#3f7a4a"; g.beginPath(); g.arc(mx + (rnd(i + 40) - 0.5) * 70, my + (rnd(i + 70) - 0.5) * 70, 26 + rnd(i) * 16, 0, 7); g.fill(); }
    g.fillStyle = "#e8f4e0"; for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(mx + (rnd(i + 90) - 0.5) * 60, my + (rnd(i + 99) - 0.5) * 60, 6, 0, 7); g.fill(); }
  }
};

export function build(E) {
  const { S, T, THREE } = E;
  const petri0 = canvasTex(THREE, 512, 512, drawPetri(false)), petri1 = canvasTex(THREE, 512, 512, drawPetri(true));
  const glass = E.mat("#cfeaf6"), lid = E.mat("#e9f4fa");
  const dish = (x, y, z, moldy, parent) => {
    const g = E.group(parent, [x, y, z]);
    E.cyl(0.2, 0.2, 0.04, glass, [0, 0, 0], { parent: g, seg: 20 });
    E.plane(0.36, 0.36, E.flat("#ffffff", { map: moldy ? petri1 : petri0, transparent: true }), [0, 0.045, 0], { parent: g, rot: [-Math.PI / 2, 0, 0], noShadow: true, noink: true });
    return g;
  };
  // ---- Fleming'in laboratuvarı (x = LX) ----
  E.ground(T.tiles("#d9d2c0", "#8a8478", 10), 30, 0.25, [LX, -0.015, 0]);
  S.room({ x: LX, w: 9, d: 7, h: 7, wall: T.wallpaper("#7a9a8a", "#6e8e7e", "stripe"), floor: T.tiles("#d9d2c0", "#8a8478", 10), floorRep: 0.25, window: true, door: false });
  S.table(LX, -1.6, { w: 3.6, d: 1.2, col: "#6b4428" });
  R.dishes = E.group(null, [LX, 0, -1.6]);
  const DP = [[-1.4, -0.3], [-1.0, 0.2], [-0.6, -0.25], [-0.2, 0.25], [0.2, -0.2], [0.6, 0.2], [1.0, -0.3], [1.4, 0.15], [-1.3, 0.35], [0.9, 0.38]];
  DP.forEach(([x, z], i) => dish(x, 0.96 + (i % 3 === 0 ? 0.05 : 0), z, false, R.dishes));
  R.moldDish = dish(-0.2, 1.01, -1.35, true);
  for (let i = 0; i < 4; i++) E.cyl(0.2, 0.2, 0.04, lid, [-1.2 + i * 0.12, 0.96 + i * 0.045, -1.95], {});
  S.shelf(LX - 3.4, -3.2, { seed: 3 }); S.shelf(LX + 3.4, -3.2, { seed: 9 });
  for (let i = 0; i < 5; i++) E.cyl(0.12, 0.16, 0.5, E.mat(["#bfe6ff", "#cfe8c0", "#f4d6a0"][i % 3]), [LX + 1.2 + i * 0.28, 0.96, -2.0], { seg: 12 });
  S.hangLamp(LX, 7, -1.4, { col: "#3f8a6a", i: 8 });
  R.sign1928 = E.label(T.sign("1928", { bg: "#f4efe4", fg: "#b8262e", border: "#2b2633", size: 200 }), 1.2, 0.6, [LX - 2.5, 2.6, -3.45]);
  R.penSign = E.label(T.sign("PENİSİLİN", { bg: "#2f7a4a", fg: "#ffffff", border: "#ffd86a", size: 170 }), 3.2, 0.9, [LX, 3.0, -3.4]);
  R.bottle = E.group(null, [LX + 0.9, 0.96, -1.5]);
  E.cyl(0.14, 0.16, 0.5, E.mat("#9fd6f0"), [0, 0, 0], { parent: R.bottle, seg: 14 }); E.cyl(0.06, 0.06, 0.14, E.mat("#2b2633"), [0, 0.5, 0], { parent: R.bottle, seg: 10 });
  E.cyl(0.15, 0.15, 0.2, E.mat("#ffffff"), [0, 0.12, 0], { parent: R.bottle, seg: 14 });
  // ---- Londra (x = OX) ----
  E.ground(T.grass("#86b860"), 200, 0.2, [OX, -0.02, 0]);
  S.street({ x: OX, len: 120, width: 8, z: 2 });
  S.building(OX, -8, { w: 18, d: 8, floors: 3, fh: 3.4, wall: "#c98a6a", roof: "#5a4a4a", win: "#7fb2d8", cols: 6, brick: true, chimney: true });
  E.label(T.sign("ST MARY'S HASTANESİ", { bg: "#2b2633", fg: "#ffd86a", border: "#ffd86a", size: 110 }), 6.5, 1.0, [OX, 7.2, -3.95]);
  const tw = E.group(null, [OX - 16, 0, -14]);
  E.box(4, 24, 4, E.mat("#d9c08a", { map: T.stone("#d9c08a") }), [0, 0, 0], { parent: tw }); E.cone(3, 6, E.mat("#4a5a6a"), [0, 24, 0], { parent: tw, seg: 4 });
  E.label(T.sign("XII", { bg: "#f4efe4", fg: "#2b2633", border: "#2b2633", size: 160 }), 3, 3, [0, 19, 2.05], { parent: tw });
  S.row(OX + 12, OX + 60, -10, { seed: 5, walls: ["#c98a6a", "#d9b08a", "#b8765a"] }); S.row(OX - 60, OX - 20, -10, { seed: 2, walls: ["#c98a6a", "#d9b08a", "#b8765a"] });
  for (const x of [-6, 6]) S.lamp(OX + x, -2.4);
  S.signpost(OX + 4.5, -1.2, "İSKOÇYA →", { bg: "#2f5f8a", fg: "#ffffff", border: "#ffffff", size: 140, w: 2.2 });
  S.clouds({ n: 7, z: -120, y: 40 });
  // ---- Oxford laboratuvarı (x = KX) ----
  E.ground(T.planks("#9a6a3a"), 30, 0.4, [KX, -0.015, 0]);
  S.room({ x: KX, w: 9, d: 7, h: 7, wall: T.wallpaper("#d9c79a", "#c9b78a", "stripe"), floor: T.planks("#9a6a3a"), floorRep: 0.4, window: true, door: false });
  S.table(KX, -1.6, { w: 3.6, d: 1.2, col: "#5a3a22" });
  for (let i = 0; i < 6; i++) { const c = ["#f4d06a", "#9fd6f0", "#cfe8c0"][i % 3]; E.cyl(0.1, 0.22, 0.45, E.mat(c), [KX - 1.3 + i * 0.52, 0.96, -1.6 + (i % 2) * 0.2], { seg: 12 }); E.cyl(0.05, 0.05, 0.25, E.mat(c), [KX - 1.3 + i * 0.52, 1.4, -1.6 + (i % 2) * 0.2], { seg: 8 }); }
  S.shelf(KX + 3.4, -3.2, { seed: 11 });
  S.hangLamp(KX, 7, -1.4, { col: "#c9a24a", i: 8 });
  E.label(T.sign("OXFORD", { bg: "#2b2633", fg: "#ffd86a", border: "#ffd86a", size: 150 }), 2.4, 0.6, [KX - 1.6, 3.1, -3.45]);
  // ---- fabrika (x = FX_) ----
  E.ground(T.tiles("#bfc4c8", "#8a8e92", 6), 40, 0.25, [FX_, -0.015, 0]);
  S.room({ x: FX_, w: 14, d: 8, h: 8, wall: T.wallpaper("#8a9aaa", "#7a8a9a", "stripe"), floor: T.tiles("#bfc4c8", "#8a8e92", 6), floorRep: 0.25, window: false, door: false });
  E.box(13, 0.9, 1.1, E.mat("#4a4f5a"), [FX_, 0, -1.6]); E.box(13, 0.06, 1.0, E.mat("#2b2f3a"), [FX_, 0.9, -1.6]);
  R.belt = [];
  for (let i = 0; i < 22; i++) { const b = E.group(null, [FX_, 0.93, -1.6]); E.cyl(0.13, 0.15, 0.45, E.mat("#9fd6f0"), [0, 0, 0], { parent: b, seg: 12 }); E.cyl(0.15, 0.15, 0.18, E.mat("#ffffff"), [0, 0.1, 0], { parent: b, seg: 12 }); E.cyl(0.06, 0.06, 0.12, E.mat("#b8262e"), [0, 0.45, 0], { parent: b, seg: 8 }); R.belt.push(b); }
  E.label(T.sign("PENİSİLİN ÜRETİMİ", { bg: "#2f7a4a", fg: "#ffffff", border: "#ffd86a", size: 120 }), 5, 0.9, [FX_, 3.6, -3.9]);
  for (let i = 0; i < 4; i++) { E.cyl(0.9, 0.9, 3.2, E.mat("#c9ccd0", { map: T.metal ? T.metal("#c9ccd0") : null }), [FX_ - 5 + i * 3.3, 0, -3.2], { seg: 18 }); }
  // ---- Nobel töreni (x = NX) ----
  E.ground(T.planks("#7a4a2a"), 30, 0.4, [NX, -0.015, 0]);
  S.room({ x: NX, w: 10, d: 7, h: 8, wall: T.wallpaper("#8a2a34", "#7a2430", "stripe"), floor: T.planks("#7a4a2a"), floorRep: 0.4, window: false, door: false });
  E.box(7, 0.4, 2.6, E.mat("#5a3420"), [NX, 0, -2.0]); S.rug(NX, -2.0, 6, 2, "#c9a24a");
  E.label(T.sign("NOBEL ÖDÜLÜ", { bg: "#2b2633", fg: "#ffd86a", border: "#ffd86a", size: 150, sub: "1945", subSize: 80 }), 4.2, 1.5, [NX, 3.9, -3.45]);
  // ---- petri yakın çekim (x = PX) ----
  const btex = canvasTex(THREE, 512, 512, (bg) => { bg.fillStyle = "#9fd6f0"; bg.fillRect(0, 0, 512, 512); bg.fillStyle = "#8ac6e6";
    for (let i = 0; i < 24; i++) { const a = (i / 24) * Math.PI * 2; bg.beginPath(); bg.moveTo(256, 256); bg.lineTo(256 + 600 * Math.cos(a), 256 + 600 * Math.sin(a)); bg.lineTo(256 + 600 * Math.cos(a + 0.13), 256 + 600 * Math.sin(a + 0.13)); bg.fill(); } });
  E.plane(30, 30, E.flat("#ffffff", { map: btex, fog: false }), [PX, 0, -6], { noink: true, noShadow: true });
  R.bigPetri = E.plane(2.6, 2.6, E.flat("#ffffff", { map: petri1, transparent: true, fog: false }), [PX, 0, 0], { noShadow: true, noink: true });
  R.lblBac = E.label(T.sign("BAKTERİ", { bg: "#e8a92a", fg: "#2b2633", border: "#2b2633", size: 150 }), 1.1, 0.4, [PX + 0.5, -1.05, 0.3], { lit: false });
  R.lblMold = E.label(T.sign("KÜF", { bg: "#3f7a4a", fg: "#ffffff", border: "#2b2633", size: 170 }), 0.8, 0.35, [PX - 0.55, 1.1, 0.3], { lit: false });
  // ---- karakterler ----
  const coat = { shirt: "#f4f4f4", jacket: "#f8f8f8", tie: "#2f5f8a", skin: "#f6dcc0" };
  E.actor("fle", { ...coat, hair: "part", hairCol: "#8a7a6a", seed: 3 });
  E.actor("fleOld", { ...coat, hair: "part", hairCol: "#d0d0d0", seed: 3, glasses: true });
  E.actor("flo", { ...coat, tie: "#b8262e", hair: "short", hairCol: "#6a4a2a", seed: 15, skin: "#f6dcc0" });
  E.actor("cha", { ...coat, tie: "#3f8a4a", hair: "spiky", hairCol: "#2a1d16", moustache: "#2a1d16", seed: 17, skin: "#e9c3a0" });
  const sh = ["#3f6fb5", "#8c3b4a", "#5d7a3a", "#b5653f", "#7b5ac9", "#c2843a"];
  for (let i = 0; i < 6; i++) E.actor("c" + i, { shirt: sh[i], jacket: i % 2 ? "#4a4a55" : null, hair: i % 3 === 1 ? "long" : "short", hairCol: ["#2a1d16", "#6a4a2a", "#9a9a9a"][i % 3], hat: i === 0 ? "bowler" : null, glasses: i === 2, moustache: i === 4 ? "#3a2a20" : null, seed: 60 + i, skin: ["#f6dcc0", "#e9c3a0", "#f6dcc0"][i % 3], build: i % 3 === 2 ? "stout" : "adult" });
  E.actor("w0", { shirt: "#2f5f8a", apron: "#f4f4f4", hat: "cap", hatCol: "#f4f4f4", seed: 81, skin: "#e9c3a0" });
  E.actor("w1", { shirt: "#2f5f8a", apron: "#f4f4f4", hair: "bun", hairCol: "#6a4a2a", seed: 82, skin: "#f6dcc0", dress: "#2f5f8a" });
}

export function frame(f, E) {
  const X = E.X, sh = shotAt(f), t = sh.t, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  let cam, light = "interior", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  const pulse = (f0, n = 6) => Math.max(0, 1 - Math.abs(f - f0) / n);
  R.penSign.visible = false; R.bottle.visible = false; R.sign1928.visible = true;
  R.belt.forEach((b) => (b.visible = false));

  switch (sh.name) {
    case "hook": {
      const k = X.span(f, 0, 60);
      if (f >= 55) FX.push({ kind: "sparkle", pos: [LX - 0.2, 1.4, -1.3], size: 1.0, t: (f - 55) / 30 }, { kind: "hearts", pos: [LX + 1.2, 1.6, -1.6], size: 0.7, t: (f - 60) / 30 });
      cam = E.camAt(f, [{ f: 0, pos: [LX + 0.2, 2.6, 1.2], look: [LX, 1.0, -1.6], fov: 50 }, { f: 109, pos: [LX, 2.2, 0.4], look: [LX - 0.1, 1.0, -1.5], fov: 46 }]);
      dof = { focus: [LX, 1, -1.5], amount: 5 }; flash = pulse(55, 5) * 0.5;
      break;
    }
    case "london": {
      light = "day";
      for (let i = 0; i < 4; i++) A.push({ id: "c" + i, pos: [OX - 6 + i * 3.6 + X.keyed(f, [[109, 0], [194, 2]]) * (i % 2 ? 1 : -1), 0, 1 + (i % 2) * 2], st: st(60 + i, { legs: "walk", phase: t / 22 + i, face: "happy", arms: "hang" }) });
      cam = E.camAt(f, [{ f: 109, pos: [OX - 6, 3.2, 16], look: [OX - 4, 7, -8], fov: 60 }, { f: 194, pos: [OX - 3, 3.0, 14], look: [OX - 2, 6, -8], fov: 58 }]);
      focusPt = [OX, 0, -2];
      break;
    }
    case "holiday": {
      light = "day";
      const x = X.keyed(f, [[190, OX - 1.5], [300, OX + 2.8]]);
      A.push({ id: "fle", pos: [x, 0, -0.4], st: st(3, { legs: f < 300 ? "walk" : "stand", phase: t / 16, face: "happy", arms: f < 300 ? "hold" : "wave", look: 0.4, prop: { kind: "briefcase", hand: "r" } }) });
      cam = E.camAt(f, [{ f: 190, pos: [OX + 0.5, 1.8, 4.6], look: [OX + 0.5, 1.6, -0.8], fov: 50 }, { f: 332, pos: [OX + 2.6, 1.8, 4.2], look: [OX + 3.0, 1.7, -0.8], fov: 50 }]);
      overlay = f >= 215 ? nameCard("Alexander Fleming", "bakteri bilimci") : null;
      dof = { focus: [x, 1.6, -0.4], amount: 4 }; focusPt = [x, 0, -0.4];
      break;
    }
    case "leave": {
      const k = X.span(f, 340, 380);
      A.push({ id: "fle", pos: [LX + 0.9, 0, -0.3], st: st(3, { face: "happy", arms: f < 400 ? "present" : "wave", look: -0.6, phase: t / 8, prop: { kind: "briefcase", hand: "l" } }) });
      if (f >= 400) FX.push({ kind: "lines", pos: [LX + 1.4, 1.7, -0.2], size: 0.6, t: (f - 400) / 30 });
      FX.push({ kind: "question", pos: [LX - 0.6, 1.5, -1.6], size: 0.5, t: t / 30 });
      cam = E.camAt(f, [{ f: 328, pos: [LX + 0.4, 2.1, 3.0], look: [LX + 0.3, 1.3, -1.0], fov: 56 }, { f: 454, pos: [LX + 0.5, 2.0, 2.6], look: [LX + 0.4, 1.35, -1.0], fov: 54 }]);
      dof = { focus: [LX + 0.5, 1.2, -1.2], amount: 4 };
      break;
    }
    case "return": {
      const see = f >= 495;
      A.push({ id: "fle", pos: [LX + 0.45, 0, -0.5], st: st(3, { face: see ? "wow" : "think", arms: "hold", look: -0.6, prop: { kind: "magnifier", hand: "r" } }) });
      if (see) FX.push({ kind: "exclaim", pos: [LX + 0.45, 2.6, -0.5], size: 0.7, t: (f - 495) / 30 });
      cam = E.camAt(f, [{ f: 450, pos: [LX - 0.2, 1.95, 2.2], look: [LX + 0.15, 1.4, -0.9], fov: 52 }, { f: 554, pos: [LX - 0.1, 1.85, 1.8], look: [LX + 0.15, 1.35, -0.9], fov: 50 }]);
      flash = pulse(495, 4) * 0.4; dof = { focus: [LX, 1.2, -1.2], amount: 5 };
      break;
    }
    case "petri": {
      light = "day";
      R.bigPetri.rotation.set(0, 0, t / 200); R.bigPetri.scale.setScalar(0.9 + X.span(f, 550, 580) * 0.1);
      cam = E.camAt(f, [{ f: 550, pos: [PX, 0, 6.2], look: [PX, 0, 0], fov: 40 }, { f: 637, pos: [PX, 0, 5.4], look: [PX, 0, 0], fov: 40 }]);
      if (f >= 575) FX.push({ kind: "cross", pos: [PX - 0.35, 0.2, 0.4], size: 0.6, t: (f - 575) / 30 }, { kind: "cross", pos: [PX + 0.3, -0.5, 0.4], size: 0.5, t: (f - 585) / 30 });
      flash = pulse(575, 4) * 0.4;
      break;
    }
    case "name": {
      R.penSign.visible = f >= 660; R.bottle.visible = true;
      A.push({ id: "fle", pos: [LX - 0.6, 0, -0.4], st: st(3, { face: "grin", arms: "present", look: 0.5 }) });
      if (f >= 660) FX.push({ kind: "sparkle", pos: [LX + 0.9, 1.7, -1.4], size: 0.9, t: (f - 660) / 30 }, { kind: "stars", pos: [LX, 3.7, -3.3], size: 1.0, t: (f - 660) / 30 });
      cam = E.camAt(f, [{ f: 633, pos: [LX, 2.1, 3.0], look: [LX, 1.9, -1.6], fov: 54 }, { f: 763, pos: [LX, 2.2, 2.4], look: [LX, 2.0, -1.6], fov: 54 }]);
      flash = pulse(660, 4) * 0.5; dof = { focus: [LX, 1.5, -1.2], amount: 3 };
      break;
    }
    case "bored": {
      R.bottle.visible = true;
      A.push({ id: "fle", pos: [LX + 0.9, 0, -0.6], st: st(3, { face: "talk", talk: E.talk(f), arms: "present", look: -0.6 }) });
      for (let i = 0; i < 3; i++) A.push({ id: "c" + i, pos: [LX - 1.4 + i * 0.8, 0, 0.1 + (i % 2) * 0.4], st: st(60 + i, { face: i === 1 ? "sleep" : ["neutral", "sleep", "sad"][i], arms: i === 2 ? "cross" : "hang", look: 0.4 }) });
      FX.push({ kind: "zzz", pos: [LX - 0.6, 2.5, 0.5], size: 0.7, t: t / 30 });
      cam = E.camAt(f, [{ f: 759, pos: [LX - 0.2, 2.0, 4.6], look: [LX - 0.2, 1.5, -0.6], fov: 56 }, { f: 859, pos: [LX - 0.2, 2.0, 4.0], look: [LX - 0.2, 1.5, -0.6], fov: 54 }]);
      dof = { focus: [LX, 1.5, -0.3], amount: 3 };
      break;
    }
    case "shelf": {
      R.sign1928.visible = false;
      const yr = Math.round(1929 + X.span(f, 870, 935) * 10);
      overlay = (g, w, h) => { const k = w / 1080; g.save(); g.font = `900 ${150 * k}px CizgiFont, Nunito, sans-serif`; g.textAlign = "center"; g.lineWidth = 18 * k; g.strokeStyle = "#1d1622"; g.strokeText(String(yr), w / 2, 420 * k); g.fillStyle = "#ffcf4a"; g.fillText(String(yr), w / 2, 420 * k); g.restore(); };
      R.bottle.visible = true; R.bottle.position.set(LX + 3.4, 1.65, -3.0);
      FX.push({ kind: "zzz", pos: [LX + 3.6, 2.4, -2.8], size: 0.6, t: t / 30 }, { kind: "dust", pos: [LX + 3.3, 1.8, -2.8], size: 0.6, t: t / 30 });
      cam = E.camAt(f, [{ f: 855, pos: [LX + 2.4, 2.0, -0.4], look: [LX + 3.4, 1.8, -3.0], fov: 46 }, { f: 945, pos: [LX + 2.6, 2.0, -0.9], look: [LX + 3.4, 1.8, -3.0], fov: 44 }]);
      dof = { focus: [LX + 3.4, 1.8, -3], amount: 5 };
      break;
    }
    case "oxford": {
      const ok = f >= 1040;
      A.push({ id: "flo", pos: [KX - 0.7, 0, -0.4], st: st(15, { face: ok ? "grin" : "think", arms: ok ? "cheer" : "chin", look: 0.4 }) });
      A.push({ id: "cha", pos: [KX + 0.7, 0, -0.5], st: st(17, { face: ok ? "laugh" : "determined", arms: ok ? "cheer" : "hold", look: -0.4, prop: ok ? null : { kind: "pen", hand: "r" } }) });
      if (ok) FX.push({ kind: "sparkle", pos: [KX, 1.7, -1.6], size: 1.2, t: (f - 1040) / 30 }, { kind: "check", pos: [KX, 2.8, -0.8], size: 0.8, t: (f - 1040) / 30 });
      cam = E.camAt(f, [{ f: 941, pos: [KX, 1.9, 3.8], look: [KX, 1.5, -0.8], fov: 58 }, { f: 1112, pos: [KX, 1.85, 3.2], look: [KX, 1.5, -0.8], fov: 56 }]);
      overlay = f >= 965 && f < 1100 ? nameCard("Howard Florey · Ernst Chain", "bilim insanları") : null;
      flash = pulse(1040, 4) * 0.4; dof = { focus: [KX, 1.5, -0.6], amount: 4 };
      break;
    }
    case "factory": {
      R.belt.forEach((b, i) => { b.visible = true; b.position.x = FX_ - 6.3 + ((i * 0.6 + t * 0.03) % 13.2); });
      A.push({ id: "w0", pos: [FX_ - 0.9, 0, -0.4], st: st(81, { face: "happy", arms: "hold", look: 0.3 }) });
      A.push({ id: "w1", pos: [FX_ + 0.9, 0, -0.4], st: st(82, { face: "determined", arms: "point", look: -0.3 }) });
      if (f >= 1150) FX.push({ kind: "stars", pos: [FX_, 2.4, -1.6], size: 0.9, t: (f - 1150) / 30 });
      cam = E.camAt(f, [{ f: 1108, pos: [FX_ - 2, 2.6, 4.4], look: [FX_, 1.2, -1.6], fov: 56 }, { f: 1251, pos: [FX_ + 2, 2.4, 4.0], look: [FX_, 1.2, -1.6], fov: 56 }]);
      dof = { focus: [FX_, 1.2, -1], amount: 3 };
      break;
    }
    case "nobel": {
      const P = [["flo", 15, -1.4], ["fleOld", 3, 0], ["cha", 17, 1.4]];
      P.forEach(([id, s, x]) => A.push({ id, pos: [NX + x, 0.4, -2.0], st: st(s, { face: id === "fleOld" ? "laugh" : "grin", arms: f >= 1290 ? "cheer" : "hold", look: -x * 0.3, prop: f < 1290 ? { kind: "coin", hand: "r" } : null, bob: f >= 1290 ? 8 * Math.abs(Math.sin(f / 6 + x)) : 0 }) }));
      for (let i = 0; i < 4; i++) A.push({ id: "c" + i, pos: [NX - 2.4 + i * 1.6, 0, 1.4], st: st(60 + i, { face: "happy", arms: "cheer" }) });
      if (f >= 1290) FX.push({ kind: "sparkle", pos: [NX, 3.0, -1.8], size: 2.0, t: (f - 1290) / 30 }, { kind: "stars", pos: [NX, 3.6, -2.6], size: 1.4, t: (f - 1290) / 30 });
      cam = E.camAt(f, [{ f: 1247, pos: [NX, 2.2, 6.0], look: [NX, 2.2, -2], fov: 56 }, { f: 1385, pos: [NX, 2.1, 5.0], look: [NX, 2.1, -2], fov: 54 }]);
      flash = pulse(1290, 4) * 0.5; dof = { focus: [NX, 1.8, -2], amount: 3 };
      break;
    }
    case "later": {
      A.push({ id: "fleOld", pos: [LX - 0.2, 0, -0.4], st: st(3, { face: "talk", talk: E.talk(f), arms: "hold", look: 0.2 }) });
      cam = E.camAt(f, [{ f: 1381, pos: [LX + 0.3, 1.8, 2.6], look: [LX - 0.1, 1.6, -0.4], fov: 46 }, { f: 1463, pos: [LX + 0.2, 1.8, 2.2], look: [LX - 0.1, 1.65, -0.4], fov: 46 }]);
      dof = { focus: [LX - 0.1, 1.7, -0.4], amount: 8 };
      break;
    }
    case "plan": {
      A.push({ id: "fleOld", pos: [LX - 0.2, 0, -0.4], st: st(3, { face: "nervous", talk: E.talk(f), arms: "shrug", look: 0.2 }) });
      FX.push({ kind: "question", pos: [LX + 0.3, 2.6, -0.4], size: 0.6, t: t / 30 });
      cam = E.camAt(f, [{ f: 1459, pos: [LX + 0.5, 1.8, 2.6], look: [LX - 0.1, 1.6, -0.4], fov: 48 }, { f: 1563, pos: [LX + 0.4, 1.8, 2.2], look: [LX - 0.1, 1.65, -0.4], fov: 44 }]);
      dof = { focus: [LX - 0.1, 1.6, -0.4], amount: 7 };
      break;
    }
    case "final": {
      R.penSign.visible = true;
      A.push({ id: "fleOld", pos: [LX + 1.4, 0, -0.5], st: st(3, { face: "grin", arms: "present", look: -0.6 }) });
      if (f >= 1585) FX.push({ kind: "check", pos: [LX + 1.4, 2.7, -0.5], size: 0.8, t: (f - 1585) / 30 }, { kind: "sparkle", pos: [LX, 1.5, -1.6], size: 1.4, t: (f - 1585) / 30 });
      cam = E.camAt(f, [{ f: 1559, pos: [LX + 1.2, 2.0, 2.0], look: [LX + 1.0, 1.6, -0.8], fov: 48 }, { f: 1671, pos: [LX + 0.3, 2.6, 4.4], look: [LX, 1.9, -1.6], fov: 56 }]);
      flash = pulse(1585, 4) * 0.5; dof = { focus: [LX + 0.8, 1.5, -1], amount: 3 };
      break;
    }
  }
  return { cam, light, dof, actors: A, fx: FX, flash, overlay, focusPt };
}
