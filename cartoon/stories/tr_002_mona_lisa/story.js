// Mona Lisa'nın çalınması (Louvre, 1911) — cizgi-short, Türkçe sesli
export const meta = { fps: 30, frames: 1658, anchors: [14, 135, 206, 328, 459, 515, 651, 785, 850, 989, 1094, 1250, 1411, 1493, 1538] };

const SHOTS = [[0, "hook"], [131, "paris"], [202, "closed"], [324, "lift"], [455, "name"], [511, "out"], [647, "notice"], [781, "news"], [846, "crowd"],
  [985, "picasso"], [1090, "trunk"], [1246, "florence"], [1407, "police"], [1489, "back"], [1534, "final"]];
const shotAt = (f) => { let i = 0; while (i < SHOTS.length - 1 && f >= SHOTS[i + 1][0]) i++; return { i, name: SHOTS[i][1], f0: SHOTS[i][0], t: f - SHOTS[i][0] }; };

const GX = 0, OX = 100, RX = -100, PX = 200, FX_ = 300, NX = 400; // galeri, sokak, oda, karakol, Floransa, gazete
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
// Leonardo'nun portresinin (kamu malı) çizgi film yorumu
const drawLady = (g, w, h) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#8a9a6a"); gr.addColorStop(0.5, "#6a7a4e"); gr.addColorStop(1, "#3a3a24"); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = "#9aa67a"; g.beginPath(); g.moveTo(0, h * 0.42); g.quadraticCurveTo(w * 0.2, h * 0.3, w * 0.35, h * 0.4); g.lineTo(w * 0.35, h); g.lineTo(0, h); g.fill();
  g.beginPath(); g.moveTo(w, h * 0.38); g.quadraticCurveTo(w * 0.8, h * 0.3, w * 0.65, h * 0.42); g.lineTo(w * 0.65, h); g.lineTo(w, h); g.fill();
  g.fillStyle = "#2a2418"; g.beginPath(); g.ellipse(w / 2, h * 0.36, w * 0.2, h * 0.2, 0, 0, 7); g.fill();
  g.beginPath(); g.moveTo(w * 0.18, h); g.quadraticCurveTo(w * 0.2, h * 0.55, w / 2, h * 0.52); g.quadraticCurveTo(w * 0.8, h * 0.55, w * 0.82, h); g.fill();
  g.fillStyle = "#d9b37a"; g.beginPath(); g.ellipse(w / 2, h * 0.34, w * 0.13, h * 0.13, 0, 0, 7); g.fill();
  g.beginPath(); g.moveTo(w * 0.42, h * 0.56); g.lineTo(w * 0.58, h * 0.56); g.lineTo(w * 0.62, h * 0.66); g.lineTo(w * 0.38, h * 0.66); g.fill();
  g.fillStyle = "#3a2a18"; g.fillRect(w * 0.43, h * 0.32, w * 0.04, h * 0.012); g.fillRect(w * 0.53, h * 0.32, w * 0.04, h * 0.012);
  g.strokeStyle = "#5a2a20"; g.lineWidth = w * 0.012; g.beginPath(); g.arc(w / 2, h * 0.37, w * 0.045, 0.3, Math.PI - 0.3); g.stroke();
  g.fillStyle = "#d9b37a"; g.beginPath(); g.ellipse(w * 0.46, h * 0.86, w * 0.1, h * 0.04, 0.2, 0, 7); g.fill(); g.beginPath(); g.ellipse(w * 0.56, h * 0.84, w * 0.1, h * 0.04, -0.2, 0, 7); g.fill();
};

export function build(E) {
  const { S, T, THREE } = E;
  const ladyTex = canvasTex(THREE, 384, 576, drawLady);
  const mkPainting = (pos) => {
    const g = E.group(null, pos);
    E.box(1.2, 1.7, 0.08, E.mat("#b8862e"), [0, -0.85, 0], { parent: g });
    E.plane(1.0, 1.5, E.flat("#ffffff", { map: ladyTex }), [0, 0, 0.05], { parent: g, noShadow: true });
    return g;
  };
  // ---- Louvre galerisi (x = GX) ----
  S.room({ x: GX, w: 12, d: 8, h: 9, wall: T.wallpaper("#8a3a34", "#7a3230", "stripe"), floor: T.planks("#a8743f"), floorRep: 0.4, window: false, door: false });
  E.ground(T.planks("#a8743f"), 30, 0.4, [GX, -0.015, 0]);
  R.ml = mkPainting([GX, 2.5, -3.86]);
  R.hooks = E.group(null, [GX, 0, -3.9]);
  for (const [x, y] of [[-0.45, 3.35], [0.45, 3.35], [-0.45, 1.65], [0.45, 1.65]]) E.box(0.08, 0.08, 0.12, E.mat("#2b2633"), [x, y, 0], { parent: R.hooks });
  S.frame(GX - 3.8, 2.6, -3.95, { w: 1.6, h: 1.2, kind: "landscape" }); S.frame(GX + 3.8, 2.6, -3.95, { w: 1.4, h: 1.8, kind: "portrait" });
  S.rug(GX, 0.5, 6, 3, "#3f5f8a");
  R.famous = E.label(T.sign("DÜNYANIN EN ÜNLÜ TABLOSU", { bg: "#2b2633", fg: "#ffd86a", border: "#ffd86a", size: 90 }), 4.2, 0.6, [GX, 4.25, -3.85]);
  // ---- Paris sokağı / Louvre dışı (x = OX) ----
  E.ground(T.grass("#86b860"), 200, 0.2, [OX, -0.02, 0]);
  S.street({ x: OX, len: 120, width: 8, z: 2 });
  R.louvre = S.building(OX, -8, { w: 26, d: 8, floors: 3, fh: 3.6, wall: "#eadfc4", roof: "#5a6b8a", win: "#7fb2d8", cols: 9, chimney: false });
  E.label(T.sign("LOUVRE MÜZESİ", { bg: "#2b2633", fg: "#ffd86a", border: "#ffd86a", size: 130 }), 7, 1.1, [OX, 8.2, -3.95]);
  R.closedSign = E.label(T.sign("BUGÜN KAPALI", { bg: "#b8262e", fg: "#ffffff", border: "#ffffff", size: 140, sub: "PAZARTESİ", subSize: 70 }), 2.6, 1.0, [OX + 3, 3.3, -3.9]);
  S.door(OX + 3, -3.98, { col: "#5a3a22" });
  for (const x of [-12, 12]) { S.tree(OX + x, -2.6, { s: 1 }); S.lamp(OX + x + 2.5, -2.4); }
  S.row(OX - 60, OX - 15, -10, { seed: 4 }); S.row(OX + 15, OX + 60, -10, { seed: 7 });
  S.clouds({ n: 6, z: -120, y: 45 });
  // ---- Peruca'nın odası (x = RX) ----
  S.room({ x: RX, w: 7, d: 6, h: 6, wall: T.wallpaper("#6a7a5a", "#5e6e50", "stripe"), floor: T.planks("#9a6a3a"), floorRep: 0.4, window: true, door: false });
  S.hangLamp(RX, 3.6, -0.8, { col: "#c9a24a", i: 7 });
  R.trunk = E.group(null, [RX + 0.6, 0, -0.9]);
  E.box(1.8, 0.8, 1.0, E.mat("#7a4a2a", { map: T.planks("#7a4a2a", 4) }), [0, 0, 0], { parent: R.trunk });
  R.lid = E.box(1.8, 0.12, 1.0, E.mat("#5a3420"), [0, 0.8, 0], { parent: R.trunk });
  R.ml2 = E.group(null, [RX + 0.6, 0.86, -0.9]); R.ml2.rotation.x = -Math.PI / 2;
  E.box(1.0, 1.4, 0.05, E.mat("#b8862e"), [0, -0.7, 0], { parent: R.ml2 }); E.plane(0.84, 1.24, E.flat("#ffffff", { map: ladyTex }), [0, 0, 0.04], { parent: R.ml2, noShadow: true });
  R.cal = E.label(T.sign("1911", { bg: "#f4efe4", fg: "#b8262e", border: "#2b2633", size: 200 }), 1.2, 0.7, [RX - 1.4, 2.4, -2.95]);
  R.cal2 = E.label(T.sign("1913", { bg: "#f4efe4", fg: "#b8262e", border: "#2b2633", size: 200 }), 1.2, 0.7, [RX - 1.4, 2.4, -2.94]);
  // ---- karakol (x = PX) ----
  S.room({ x: PX, w: 8, d: 6, h: 6, wall: T.wallpaper("#5a6a6a", "#4e5d5d", "stripe"), floor: T.tiles("#d9d2c0", "#8a8478", 10), floorRep: 0.25, window: false, door: true });
  S.desk(PX + 0.4, -1.8, { col: "#5a3a22" }); S.hangLamp(PX, 3.6, -1.2, { col: "#2f4a3a", i: 9 });
  E.label(T.sign("POLİS", { bg: "#22305a", fg: "#ffffff", border: "#e8c45a", size: 150 }), 2.6, 0.85, [PX, 2.6, -2.93]);
  // ---- Floransa'da antikacı (x = FX_) ----
  S.room({ x: FX_, w: 9, d: 6, h: 6, wall: T.wallpaper("#c98a4a", "#b97a3a", "diamond"), floor: T.tiles("#e9dcc0", "#a88a68", 8), floorRep: 0.3, window: true, door: false });
  E.ground(T.tiles("#e9dcc0", "#a88a68", 8), 30, 0.3, [FX_, -0.015, 0]);
  S.counter(FX_ - 0.2, -1.6, { w: 4.4 }); S.shelf(FX_ - 3.3, -2.6, { seed: 6 }); S.frame(FX_ + 2.8, 2.5, -2.95, { w: 1.2, h: 0.9 });
  E.label(T.sign("ANTİKACI · FLORANSA", { bg: "#2b2633", fg: "#ffd86a", border: "#ffd86a", size: 110 }), 3.8, 0.6, [FX_, 3.3, -2.93]);
  R.ml3 = mkPainting([FX_ - 0.1, 2.15, -1.3]); R.ml3.scale.setScalar(0.75);
  // ---- gazete (x = NX) ----
  const btex = canvasTex(THREE, 512, 512, (bg) => { bg.fillStyle = "#ffcf4a"; bg.fillRect(0, 0, 512, 512); bg.fillStyle = "#ffb43a";
    for (let i = 0; i < 24; i++) { const a = (i / 24) * Math.PI * 2; bg.beginPath(); bg.moveTo(256, 256); bg.lineTo(256 + 600 * Math.cos(a), 256 + 600 * Math.sin(a)); bg.lineTo(256 + 600 * Math.cos(a + 0.13), 256 + 600 * Math.sin(a + 0.13)); bg.fill(); } });
  E.plane(30, 30, E.flat("#ffffff", { map: btex, fog: false }), [NX, 0, -6], { noink: true, noShadow: true });
  R.paper = E.plane(2.3, 3.07, E.flat("#ffffff", { map: T.newspaper("MONA LİSA\nÇALINDI!", { paper: "PARİS GAZETESİ", date: "AĞUSTOS 1911", col: "#b8262e" }), side: THREE.DoubleSide, fog: false }), [NX, 0, 0], { noShadow: true });
  R.closedWeek = E.label(T.sign("MÜZE 1 HAFTA KAPALI", { bg: "#b8262e", fg: "#ffffff", border: "#ffffff", size: 110 }), 2.4, 0.5, [NX, -1.25, 0.3], { lit: false });
  // ---- karakterler ----
  E.actor("per", { skin: "#e9c3a0", shirt: "#f4f1ea", apron: "#ffffff", hat: "cap", hatCol: "#4a4a55", moustache: "#2a1d16", seed: 7, build: "adult" });
  E.actor("guard", { shirt: "#22305a", pants: "#1d2238", hat: "police", buttons: "#e8c45a", moustache: "#5a4a3a", seed: 12, build: "stout", skin: "#f6dcc0" });
  E.actor("painter", { shirt: "#c2843a", hat: "beret", hatCol: "#b8262e", beard: "#6a4a32", seed: 31, skin: "#f6dcc0" });
  E.actor("pic", { shirt: "#f4f1ea", jacket: "#2f4a7a", hair: "short", hairCol: "#2a1d16", seed: 51, skin: "#e9c3a0", build: "stout" });
  E.actor("dealer", { shirt: "#f4f1ea", jacket: "#5a4a3a", tie: "#2f5f8a", glasses: true, moustache: "#4a3322", hair: "part", hairCol: "#6a6a6a", seed: 44, skin: "#f6dcc0" });
  E.actor("cop", { shirt: "#22305a", pants: "#1d2238", hat: "police", buttons: "#e8c45a", moustache: "#3a2a20", seed: 41, skin: "#e9c3a0" });
  E.actor("cop2", { shirt: "#22305a", pants: "#1d2238", hat: "police", buttons: "#e8c45a", seed: 43, skin: "#f6dcc0", build: "stout" });
  const sh = ["#3f6fb5", "#8c3b4a", "#5d7a3a", "#b5653f", "#7b5ac9", "#c2843a", "#2f7a7a", "#b8466a"];
  for (let i = 0; i < 8; i++) E.actor("c" + i, { shirt: sh[i], dress: i % 3 === 1 ? sh[(i + 3) % 8] : null, jacket: i % 4 === 0 ? "#4a4a55" : null, hair: i % 2 ? "long" : "short", hairCol: ["#2a1d16", "#6a4a2a", "#c9a24a"][i % 3], hat: i % 4 === 2 ? "bowler" : null, seed: 60 + i, skin: ["#f6dcc0", "#e9c3a0", "#d9a98a"][i % 3], build: i === 5 ? "kid" : "adult" });
}

export function frame(f, E) {
  const X = E.X, sh = shotAt(f), t = sh.t, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  let cam, light = "interior", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  const pulse = (f0, n = 6) => Math.max(0, 1 - Math.abs(f - f0) / n);
  // varsayılanlar
  R.ml.visible = true; R.ml.position.set(GX, 2.5, -3.86); R.ml.rotation.set(0, 0, 0); R.ml.scale.setScalar(1);
  R.famous.visible = false; R.cal2.visible = false; R.cal.visible = true; R.lid.visible = true; R.ml2.visible = false; R.ml3.visible = false;

  switch (sh.name) {
    case "hook": {
      const gone = f >= 66;
      R.ml.visible = !gone;
      A.push({ id: "guard", pos: [GX + 1.1, 0, -1.6], st: st(12, { face: gone ? "shock" : "neutral", arms: gone ? "up" : "hip", look: -0.5 }) });
      if (gone) FX.push({ kind: "puff", pos: [GX, 2.6, -3.5], size: 2.2, t: (f - 66) / 20 }, { kind: "exclaim", pos: [GX + 1.1, 2.7, -1.6], size: 0.8, t: (f - 70) / 30 });
      cam = E.camAt(f, [{ f: 0, pos: [GX + 0.6, 2.0, 5.5], look: [GX + 0.3, 2.0, -3], fov: 50 }, { f: 131, pos: [GX + 0.4, 2.0, 3.6], look: [GX + 0.3, 2.0, -3], fov: 48 }]);
      flash = pulse(66, 5) * 0.7; dof = { focus: [GX, 2, -2], amount: 3 };
      break;
    }
    case "paris": {
      light = "day";
      for (let i = 0; i < 4; i++) A.push({ id: "c" + i, pos: [OX - 6 + i * 3.4 + X.keyed(f, [[131, 0], [206, 2]]) * (i % 2 ? 1 : -1), 0, 1 + (i % 2) * 2], st: st(60 + i, { legs: "walk", phase: t / 22 + i, face: "happy", arms: "hang" }) });
      cam = E.camAt(f, [{ f: 131, pos: [OX - 4, 3.5, 16], look: [OX, 5, -6], fov: 58 }, { f: 206, pos: [OX - 1, 3.0, 14], look: [OX, 5, -6], fov: 56 }]);
      focusPt = [OX, 0, -2];
      break;
    }
    case "closed": {
      light = "day";
      A.push({ id: "c4", pos: [OX + 1.6, 0, -2.6], st: st(64, { face: "sad", arms: "shrug", look: 0.5 }) });
      cam = E.camAt(f, [{ f: 202, pos: [OX + 2.4, 2.0, 3.4], look: [OX + 2.6, 1.8, -3.5], fov: 48 }, { f: 328, pos: [OX + 2.6, 2.0, 2.4], look: [OX + 2.7, 1.9, -3.5], fov: 46 }]);
      if (f >= 260) FX.push({ kind: "question", pos: [OX + 1.6, 2.7, -2.6], size: 0.7, t: (f - 260) / 30 });
      dof = { focus: [OX + 2.5, 1.8, -3.3], amount: 4 }; focusPt = [OX + 2, 0, -3];
      break;
    }
    case "lift": {
      const k = X.span(f, 360, 420);
      R.ml.position.set(GX - 0.1, 2.5 - k * 0.85, -3.86 + k * 1.9);
      A.push({ id: "per", pos: [GX - 0.1 + 1.0 * (1 - k) * 0, 0, -3.0 + k * 1.2], st: st(7, { face: f < 400 ? "determined" : "sly", arms: "up", look: 0.2 }) });
      A[0].pos[0] = GX + 0.9;
      FX.push({ kind: "sweat", pos: [GX + 1.3, 2.6, -2.6], size: 0.5, t: t / 30 });
      cam = E.camAt(f, [{ f: 324, pos: [GX + 2.2, 1.9, 3.0], look: [GX + 0.3, 2.0, -2.8], fov: 48 }, { f: 459, pos: [GX + 1.6, 1.8, 2.2], look: [GX + 0.3, 1.8, -2.4], fov: 46 }]);
      dof = { focus: [GX + 0.4, 1.8, -2.4], amount: 4 };
      break;
    }
    case "name": {
      R.ml.position.set(GX - 0.35, 1.65, -1.55); R.ml.scale.setScalar(0.8);
      A.push({ id: "per", pos: [GX + 0.35, 0, -1.8], st: st(7, { face: "sly", arms: "hold", look: 0.3 }) });
      cam = E.camAt(f, [{ f: 455, pos: [GX + 0.5, 1.7, 1.4], look: [GX + 0.1, 1.6, -1.8], fov: 44 }, { f: 515, pos: [GX + 0.4, 1.7, 1.0], look: [GX + 0.1, 1.65, -1.8], fov: 42 }]);
      dof = { focus: [GX + 0.2, 1.6, -1.8], amount: 7 };
      overlay = nameCard("Vincenzo Peruggia", "Louvre'da çalışan bir işçi");
      break;
    }
    case "out": {
      light = "day";
      R.ml.visible = false;
      const x = X.keyed(f, [[511, OX + 3], [640, OX - 5]]);
      A.push({ id: "per", pos: [x, 0, -2.4], flip: true, st: st(7, { legs: "walk", phase: t / 16, face: "smug", arms: "hold", look: -0.4, blush: true }) });
      if (f >= 560) FX.push({ kind: "lines", pos: [x + 0.8, 1.3, -2.3], size: 0.7, t: (f - 560) / 30 });
      cam = E.camAt(f, [{ f: 511, pos: [OX + 2.5, 1.9, 5.5], look: [OX + 2.4, 1.6, -2.5], fov: 48 }, { f: 651, pos: [OX - 4.2, 1.9, 5.0], look: [OX - 4.2, 1.6, -2.5], fov: 48 }]);
      dof = { focus: [x, 1.5, -2.4], amount: 4 }; focusPt = [x, 0, -2.4];
      break;
    }
    case "notice": {
      R.ml.visible = false;
      const shock = f >= 700;
      A.push({ id: "painter", pos: [GX - 1.0, 0, -1.6], st: st(31, { face: shock ? "shock" : "happy", arms: shock ? "up" : "hold", look: 0.5, prop: shock ? null : { kind: "pen", hand: "r" } }) });
      if (shock) FX.push({ kind: "exclaim", pos: [GX - 1.0, 2.7, -1.6], size: 0.9, t: (f - 700) / 30 }, { kind: "question", pos: [GX, 2.6, -3.6], size: 1.0, t: (f - 700) / 30 });
      cam = E.camAt(f, [{ f: 647, pos: [GX - 0.6, 1.9, 3.6], look: [GX - 0.4, 2.0, -3], fov: 50 }, { f: 785, pos: [GX - 0.5, 1.9, 2.8], look: [GX - 0.4, 2.1, -3], fov: 48 }]);
      flash = pulse(700, 5) * 0.4; dof = { focus: [GX - 0.6, 1.8, -2.2], amount: 3 };
      break;
    }
    case "news": {
      light = "day";
      R.paper.rotation.set(0, 0, Math.sin(t / 20) * 0.04); R.paper.scale.setScalar(0.85 + X.span(f, 781, 810) * 0.05);
      R.closedWeek.visible = f >= 805;
      cam = E.camAt(f, [{ f: 781, pos: [NX, 0, 6.4], look: [NX, 0, 0], fov: 40 }, { f: 850, pos: [NX, 0, 5.8], look: [NX, 0, 0], fov: 40 }]);
      if (f >= 805) FX.push({ kind: "exclaim", pos: [NX + 1.2, 1.3, 0.4], size: 0.7, t: (f - 805) / 30 });
      flash = pulse(805, 4) * 0.4;
      break;
    }
    case "crowd": {
      R.ml.visible = false;
      const P = [[-3.2, -1.6], [-1.9, -2.2], [-0.6, -1.4], [0.7, -2.1], [2.0, -1.5], [3.2, -2.2], [-2.5, -0.4], [1.4, -0.3]];
      P.forEach(([x, z], i) => A.push({ id: "c" + i, pos: [GX + x, 0, z], st: st(60 + i, { face: ["wow", "shock", "think", "wow", "sad", "wow", "shock", "think"][i], arms: ["hang", "point", "chin", "up", "hang", "point", "facepalm", "chin"][i], look: x > 0 ? -0.5 : 0.5 }) }));
      A.push({ id: "guard", pos: [GX + 4.6, 0, -2.8], st: st(12, { face: "nervous", arms: "hip", sweat: true }) });
      cam = E.camAt(f, [{ f: 846, pos: [GX + 3.0, 2.6, 5.0], look: [GX, 2.0, -3], fov: 58 }, { f: 989, pos: [GX - 2.5, 2.5, 4.6], look: [GX, 2.1, -3], fov: 58 }]);
      if (f >= 900) FX.push({ kind: "question", pos: [GX, 2.6, -3.6], size: 1.0, t: (f - 900) / 30 });
      dof = { focus: [GX, 1.6, -1.6], amount: 3 };
      break;
    }
    case "picasso": {
      A.push({ id: "pic", pos: [PX - 0.8, 0, -0.5], st: st(51, { face: f < 1030 ? "nervous" : "shock", arms: "shrug", look: 0.4, sweat: true }) });
      A.push({ id: "cop", pos: [PX + 0.6, 0, -1.1], st: st(41, { face: "determined", arms: "point", look: -0.5 }) });
      if (f >= 1020) FX.push({ kind: "question", pos: [PX + 0.6, 2.6, -1.1], size: 0.7, t: (f - 1020) / 30 });
      cam = E.camAt(f, [{ f: 985, pos: [PX, 1.8, 3.2], look: [PX - 0.1, 1.5, -0.8], fov: 56 }, { f: 1094, pos: [PX - 0.2, 1.75, 2.5], look: [PX - 0.2, 1.5, -0.8], fov: 52 }]);
      dof = { focus: [PX, 1.5, -0.8], amount: 5 };
      overlay = f >= 1010 ? nameCard("Pablo Picasso", "ressam · sonra serbest bırakıldı") : null;
      break;
    }
    case "trunk": {
      const open = f >= 1140 && f < 1215;
      R.lid.visible = !open; R.ml2.visible = open;
      R.cal.visible = f < 1180; R.cal2.visible = f >= 1180;
      A.push({ id: "per", pos: [RX - 0.9, 0, -0.6], st: st(7, { face: open ? "smug" : "sly", arms: open ? "present" : "hip", look: 0.5 }) });
      if (f >= 1180) FX.push({ kind: "sparkle", pos: [RX - 1.4, 2.4, -2.6], size: 1.0, t: (f - 1180) / 30 });
      if (open) FX.push({ kind: "sparkle", pos: [RX + 0.6, 1.4, -0.6], size: 0.8, t: (f - 1140) / 30 });
      cam = E.camAt(f, [{ f: 1090, pos: [RX - 0.2, 2.6, 3.4], look: [RX - 0.2, 1.1, -1], fov: 54 }, { f: 1250, pos: [RX - 0.1, 2.3, 2.6], look: [RX - 0.3, 1.2, -1], fov: 52 }]);
      flash = pulse(1180, 4) * 0.4; dof = { focus: [RX, 1, -0.8], amount: 4 };
      break;
    }
    case "florence": {
      R.ml3.visible = f >= 1300;
      A.push({ id: "per", pos: [FX_ - 0.9, 0, -0.6], st: st(7, { face: "grin", arms: f >= 1300 ? "present" : "hold", look: 0.5 }) });
      A.push({ id: "dealer", pos: [FX_ + 1.3, 0, -2.4], st: st(44, { face: f >= 1320 ? "shock" : "think", arms: f >= 1320 ? "hang" : "chin", look: -0.5 }) });
      if (f >= 1320) FX.push({ kind: "exclaim", pos: [FX_ + 1.3, 2.7, -2.4], size: 0.7, t: (f - 1320) / 30 });
      if (f >= 1300) FX.push({ kind: "money", pos: [FX_ - 0.9, 2.6, -0.6], size: 0.7, t: (f - 1300) / 30 });
      cam = E.camAt(f, [{ f: 1246, pos: [FX_, 1.9, 4.2], look: [FX_, 1.6, -1.2], fov: 54 }, { f: 1411, pos: [FX_ + 0.1, 1.8, 3.4], look: [FX_, 1.6, -1.2], fov: 52 }]);
      overlay = f < 1320 ? null : nameCard("Antikacı", "Floransa · Aralık 1913");
      dof = { focus: [FX_, 1.6, -1.2], amount: 4 };
      break;
    }
    case "police": {
      R.ml3.visible = true;
      const k = X.span(f, 1420, 1450);
      A.push({ id: "dealer", pos: [FX_ + 1.5, 0, -2.4], st: st(44, { face: "determined", arms: "point", look: -0.6, prop: null }) });
      A.push({ id: "per", pos: [FX_ - 0.4, 0, -0.6], st: st(7, { face: "scared", arms: "up", look: 0.6, sweat: true }) });
      A.push({ id: "cop", pos: [FX_ - 3.6 + k * 2.1, 0, 0.8], st: st(41, { face: "angry", arms: "point", look: 0.5, legs: k < 1 ? "walk" : "stand", phase: t / 10 }) });
      A.push({ id: "cop2", pos: [FX_ + 3.4 - k * 1.9, 0, 0.8], st: st(43, { face: "determined", arms: "hip", look: -0.5, legs: k < 1 ? "walk" : "stand", phase: t / 10 }) });
      FX.push({ kind: "sweat", pos: [FX_ - 0.4, 2.6, -0.6], size: 0.6, t: t / 30 });
      cam = E.camAt(f, [{ f: 1407, pos: [FX_, 2.2, 7.0], look: [FX_, 1.5, -0.8], fov: 64 }, { f: 1493, pos: [FX_, 2.2, 6.6], look: [FX_, 1.5, -0.8], fov: 62 }]);
      dof = { focus: [FX_, 1.5, -1], amount: 3 };
      break;
    }
    case "back": {
      A.push({ id: "guard", pos: [GX + 1.4, 0, -1.6], st: st(12, { face: "think", arms: "chin", look: -0.5 }) });
      FX.push({ kind: "question", pos: [GX + 1.4, 2.7, -1.6], size: 0.8, t: t / 30 });
      cam = E.camAt(f, [{ f: 1489, pos: [GX + 0.6, 2.0, 4.2], look: [GX + 0.4, 2.1, -3], fov: 50 }, { f: 1538, pos: [GX + 0.5, 2.0, 3.6], look: [GX + 0.4, 2.1, -3], fov: 48 }]);
      flash = pulse(1489, 5) * 0.6; dof = { focus: [GX, 2, -3], amount: 3 };
      break;
    }
    case "final": {
      R.famous.visible = f >= 1570;
      const P = [[-3.0, -1.2], [-1.8, -1.9], [1.8, -1.9], [3.0, -1.2], [-0.9, -0.6], [0.9, -0.6]];
      P.forEach(([x, z], i) => A.push({ id: "c" + i, pos: [GX + x, 0, z], st: st(60 + i, { face: ["wow", "happy", "grin", "wow", "laugh", "happy"][i], arms: i % 2 ? "cheer" : "up", look: x > 0 ? -0.4 : 0.4, bob: 8 * Math.abs(Math.sin(f / 6 + i)) }) }));
      if (f >= 1570) FX.push({ kind: "sparkle", pos: [GX, 2.5, -3.5], size: 2.4, t: (f - 1570) / 30 }, { kind: "stars", pos: [GX, 4.0, -3.4], size: 1.2, t: (f - 1570) / 30 });
      cam = E.camAt(f, [{ f: 1534, pos: [GX, 2.2, 5.6], look: [GX, 2.4, -3], fov: 56 }, { f: 1658, pos: [GX, 2.6, 4.2], look: [GX, 2.7, -3], fov: 52 }]);
      flash = pulse(1570, 5) * 0.6; dof = { focus: [GX, 2, -2], amount: 2 };
      break;
    }
  }
  return { cam, light, dof, actors: A, fx: FX, flash, overlay, focusPt };
}
