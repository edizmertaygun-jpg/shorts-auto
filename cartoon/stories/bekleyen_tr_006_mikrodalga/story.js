// Mikrodalga fırının şans eseri doğuşu (Percy Spencer, 1945) — cizgi-short, Türkçe sesli
export const meta = { fps: 30, frames: 1709, anchors: [14, 160, 224, 379, 500, 692, 766, 836, 896, 1013, 1126, 1247, 1388, 1467, 1600] };

const SHOTS = [[0, "hook"], [156, "factory"], [220, "engineer"], [375, "school"], [496, "melt"], [688, "calm"], [762, "corn"], [832, "pop"], [892, "egg"],
  [1009, "patent"], [1122, "first"], [1243, "size"], [1384, "how"], [1463, "y1967"], [1596, "today"]];
const shotAt = (f) => { let i = 0; while (i < SHOTS.length - 1 && f >= SHOTS[i + 1][0]) i++; return { i, name: SHOTS[i][1], f0: SHOTS[i][0], t: f - SHOTS[i][0] }; };

const LX = 0, OX = 100, SX = 200, KX = -100, NX = 400; // laboratuvar, fabrika, salon, mutfak, yakın çekim
let R = {};

const nameCard = (title, sub) => (g, w, h) => {
  const k = w / 1080, x = 70 * k, y = 1390 * k, pw = Math.max(430, 40 + title.length * 34) * k;
  g.save(); g.fillStyle = "rgba(20,14,24,.88)"; g.beginPath(); g.roundRect(x, y, pw, 112 * k, 22 * k); g.fill();
  g.fillStyle = "#ffcf4a"; g.fillRect(x, y, 10 * k, 112 * k);
  g.font = `900 ${46 * k}px CizgiFont, Nunito, sans-serif`; g.fillStyle = "#fff"; g.textBaseline = "middle"; g.fillText(title, x + 34 * k, y + 40 * k);
  g.font = `700 ${30 * k}px CizgiFont, Nunito, sans-serif`; g.fillStyle = "#ffcf4a"; g.fillText(sub, x + 34 * k, y + 82 * k); g.restore();
};
const bigText = (txt, y = 400, col = "#ffcf4a", size = 110) => (g, w, h) => {
  const k = w / 1080; g.save(); g.font = `900 ${size * k}px CizgiFont, Nunito, sans-serif`; g.textAlign = "center"; g.lineJoin = "round";
  txt.split("\n").forEach((l, i) => { g.lineWidth = 18 * k; g.strokeStyle = "#1d1622"; g.strokeText(l, w / 2, (y + i * size * 1.1) * k); g.fillStyle = col; g.fillText(l, w / 2, (y + i * size * 1.1) * k); }); g.restore();
};
function canvasTex(THREE, w, h, draw) {
  const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
const rnd = (i) => { const x = Math.sin(i * 127.1 + 31.7) * 43758.5453; return x - Math.floor(x); };

function microwave(E, T, pos, s = 1, col = "#e9e4da") {
  const g = E.group(null, pos); g.scale.setScalar(s);
  E.box(0.9, 0.5, 0.55, E.mat(col), [0, 0, 0], { parent: g });
  E.box(0.56, 0.36, 0.02, E.mat("#2b3a4a"), [-0.12, 0.07, 0.28], { parent: g });
  E.box(0.2, 0.36, 0.02, E.mat("#9aa4ae"), [0.31, 0.07, 0.28], { parent: g });
  for (let i = 0; i < 3; i++) E.sphere(0.025, E.mat("#2b2633"), [0.31, 0.32 - i * 0.08, 0.3], { parent: g });
  const light = E.box(0.5, 0.3, 0.01, E.mat("#ffd86a", { emissive: "#ffb43a", glow: 1.3 }), [-0.12, 0.1, 0.29], { parent: g });
  g.userData.light = light; return g;
}

export function build(E) {
  const { S, T, THREE } = E;
  // ---- laboratuvar (x = LX) ----
  E.ground(T.tiles("#d9d2c0", "#8a8478", 10), 30, 0.25, [LX, -0.015, 0]);
  S.room({ x: LX, w: 9, d: 7, h: 7, wall: T.wallpaper("#8a9aaa", "#7e8e9e", "stripe"), floor: T.tiles("#d9d2c0", "#8a8478", 10), floorRep: 0.25, window: true, door: false });
  S.table(LX + 0.6, -1.6, { w: 3.2, d: 1.1, col: "#5a5f6a" });
  R.tube = E.group(null, [LX + 1.4, 0.96, -1.7]);
  E.box(0.9, 0.7, 0.6, E.mat("#9aa4ae", { map: T.metal("#9aa4ae") }), [0, 0, 0], { parent: R.tube });
  for (let i = 0; i < 5; i++) E.box(1.0, 0.04, 0.66, E.mat("#6a7480"), [0, 0.12 + i * 0.12, 0], { parent: R.tube });
  R.glow = E.sphere(0.12, E.mat("#ff9a6a", { emissive: "#ff6a3a", glow: 1.6 }), [0, 0.82, 0], { parent: R.tube });
  E.label(T.sign("RADAR TÜPÜ", { bg: "#2b2633", fg: "#ffd86a", border: "#ffd86a", size: 140 }), 1.6, 0.45, [LX + 1.4, 2.6, -3.45]);
  S.shelf(LX - 3.2, -3.2, { seed: 4 });
  for (let i = 0; i < 3; i++) E.box(0.6, 0.9, 0.5, E.mat("#7a8490"), [LX - 1.6 + i * 0.7, 0, -3.1]);
  S.hangLamp(LX, 7, -1.2, { col: "#3f8a6a", i: 8 });
  // mısır ve yumurta
  R.corn = []; for (let i = 0; i < 12; i++) R.corn.push(E.sphere(0.035, E.mat("#f2c23a"), [0, 0, 0], { seg: 8 }));
  R.egg = E.sphere(0.07, E.mat("#f4ead8"), [LX + 0.7, 1.03, -1.4], { scale: [0.8, 1, 0.8] });
  R.bowl = E.cyl(0.16, 0.12, 0.08, E.mat("#b8262e"), [LX + 0.6, 0.96, -1.35], { seg: 16 });
  // ---- fabrika dışı (x = OX) ----
  E.ground(T.grass("#86b860"), 200, 0.2, [OX, -0.02, 0]);
  S.street({ x: OX, len: 120, width: 8, z: 2 });
  S.building(OX, -8, { w: 22, d: 8, floors: 3, fh: 3.4, wall: "#c98a6a", roof: "#4a4a5a", cols: 7, brick: true, flatRoof: true });
  E.label(T.sign("RADAR FABRİKASI", { bg: "#2b2633", fg: "#ffd86a", border: "#ffd86a", size: 120 }), 7, 1.1, [OX, 7.6, -3.95]);
  E.cyl(0.6, 0.7, 6, E.mat("#8a6a5a", { map: T.brick("#8a6a5a") }), [OX + 8, 10, -9], { seg: 12 });
  for (const x of [-7, 7]) S.lamp(OX + x, -2.4);
  S.row(OX + 15, OX + 60, -10, { seed: 6 }); S.row(OX - 60, OX - 15, -10, { seed: 9 }); S.clouds({ n: 6, z: -120, y: 40 });
  // ---- Radarange salonu (x = SX) ----
  E.ground(T.tiles("#e9e4da", "#b9b4aa", 6), 30, 0.25, [SX, -0.015, 0]);
  S.room({ x: SX, w: 9, d: 7, h: 7, wall: T.wallpaper("#d9c79a", "#c9b78a", "stripe"), floor: T.tiles("#e9e4da", "#b9b4aa", 6), floorRep: 0.25, window: false, door: false });
  R.big = E.group(null, [SX, 0, -1.8]);
  E.box(1.1, 1.8, 0.85, E.mat("#b8bec6", { map: T.metal("#b8bec6") }), [0, 0, 0], { parent: R.big });
  E.box(0.7, 0.45, 0.02, E.mat("#2b3a4a"), [-0.1, 1.15, 0.43], { parent: R.big });
  for (let i = 0; i < 4; i++) E.sphere(0.04, E.mat(["#b8262e", "#2b2633", "#2b2633", "#3f8a4a"][i]), [0.4, 1.4 - i * 0.12, 0.44], { parent: R.big });
  E.box(0.9, 0.04, 0.02, E.mat("#5a5f6a"), [0, 0.6, 0.43], { parent: R.big });
  E.label(T.sign("RADARANGE · 1947", { bg: "#2b2633", fg: "#ffd86a", border: "#ffd86a", size: 120 }), 3.2, 0.55, [SX, 3.1, -3.45]);
  R.ruler = E.group(null, [SX - 0.75, 0, -1.4]);
  E.box(0.06, 1.8, 0.06, E.mat("#b8262e"), [0, 0, 0], { parent: R.ruler }); E.box(0.3, 0.05, 0.06, E.mat("#b8262e"), [0, 1.78, 0], { parent: R.ruler }); E.box(0.3, 0.05, 0.06, E.mat("#b8262e"), [0, 0.0, 0], { parent: R.ruler });
  R.hLbl = E.label(T.sign("1,8 m", { bg: "#b8262e", fg: "#ffffff", border: "#ffffff", size: 190 }), 0.8, 0.32, [SX - 1.25, 1.9, -1.35]);
  R.wLbl = E.label(T.sign("340 kg", { bg: "#2b2633", fg: "#ffd86a", border: "#ffd86a", size: 180 }), 0.9, 0.34, [SX - 1.25, 1.45, -1.33]);
  S.hangLamp(SX, 7, -1.2, { col: "#c9a24a", i: 8 });
  // ---- mutfak (x = KX) ----
  E.ground(T.tiles("#f3d9d9", "#d9a8a8", 6), 30, 0.25, [KX, -0.015, 0]);
  S.room({ x: KX, w: 9, d: 7, h: 7, wall: T.wallpaper("#bfe0d0", "#afd0c0", "stripe"), floor: T.tiles("#f3d9d9", "#d9a8a8", 6), floorRep: 0.3, window: true, door: false });
  S.counter(KX, -2.6, { w: 6, col: "#e8a33c", top: "#f4efe4" });
  R.mw = microwave(E, T, [KX - 0.2, 1.18, -2.6], 1);
  E.box(1.0, 1.0, 0.6, E.mat("#f4efe4"), [KX + 3.4, 0, -3.0]); E.box(0.8, 1.9, 0.7, E.mat("#9fd6f0"), [KX - 3.6, 0, -3.0]);
  R.y67 = E.label(T.sign("1967", { bg: "#f4efe4", fg: "#b8262e", border: "#2b2633", size: 200 }), 1.1, 0.55, [KX + 1.8, 2.6, -3.45]);
  R.today = E.label(T.sign("BUGÜN", { bg: "#2f7a4a", fg: "#ffffff", border: "#ffd86a", size: 170 }), 1.4, 0.55, [KX + 1.8, 2.6, -3.44]);
  S.hangLamp(KX, 7, -1.0, { col: "#e8a33c", i: 8 });
  // ---- yakın çekim (x = NX) ----
  const btex = canvasTex(THREE, 512, 512, (bg) => { bg.fillStyle = "#ffcf4a"; bg.fillRect(0, 0, 512, 512); bg.fillStyle = "#ffb43a";
    for (let i = 0; i < 24; i++) { const a = (i / 24) * Math.PI * 2; bg.beginPath(); bg.moveTo(256, 256); bg.lineTo(256 + 600 * Math.cos(a), 256 + 600 * Math.sin(a)); bg.lineTo(256 + 600 * Math.cos(a + 0.13), 256 + 600 * Math.sin(a + 0.13)); bg.fill(); } });
  E.plane(30, 30, E.flat("#ffffff", { map: btex, fog: false }), [NX, 0, -6], { noink: true, noShadow: true });
  R.choc = E.group(null, [NX, 0.3, 0]); R.choc.scale.setScalar(0.55);
  R.chocBar = E.box(1.6, 0.7, 0.18, E.mat("#6a3a22"), [0, -0.35, 0], { parent: R.choc });
  for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) E.box(0.34, 0.26, 0.06, E.mat("#7a4a2a"), [-0.57 + i * 0.38, -0.14 - j * 0.32 + 0.0, 0.1], { parent: R.chocBar });
  R.wrap = E.box(0.9, 0.78, 0.22, E.mat("#b8262e"), [0.45, -0.39, 0], { parent: R.choc });
  R.drips = []; for (let i = 0; i < 5; i++) R.drips.push(E.sphere(0.09, E.mat("#6a3a22"), [-0.7 + i * 0.25, -0.4, 0.05], { parent: R.choc, scale: [1, 1.6, 1] }));
  R.paper = E.plane(2.3, 3.07, E.flat("#ffffff", { map: T.newspaper("PATENT\nBAŞVURUSU", { paper: "BELGE", date: "8 EKİM 1945", col: "#2f5f8a", pic: false }), side: THREE.DoubleSide, fog: false }), [NX, 0, 0.3], { noShadow: true });
  R.stamp = E.label(T.sign("BAŞVURU YAPILDI", { bg: "#ffffff", fg: "#b8262e", border: "#b8262e", size: 100 }), 1.8, 0.45, [NX + 0.1, 0.15, 0.4], { lit: false }); R.stamp.rotation.z = 0.15;
  // ---- karakterler ----
  E.actor("spe", { shirt: "#f4f4f4", jacket: "#5a6a7a", tie: "#b8262e", hair: "part", hairCol: "#8a7a6a", glasses: true, seed: 6, skin: "#f6dcc0" });
  E.actor("kid", { shirt: "#e8a33c", hair: "short", hairCol: "#2a1d16", build: "kid", seed: 71, skin: "#e9c3a0" });
  E.actor("mom", { shirt: "#3f6fb5", dress: "#3f6fb5", hair: "bun", hairCol: "#6a4a2a", seed: 72, skin: "#f6dcc0" });
  E.actor("dad", { shirt: "#f4f1ea", jacket: "#5d7a3a", hair: "short", hairCol: "#3a2a20", moustache: "#3a2a20", seed: 73, skin: "#f6dcc0" });
  const sh = ["#3f6fb5", "#8c3b4a", "#5d7a3a", "#b5653f"];
  for (let i = 0; i < 4; i++) E.actor("c" + i, { shirt: sh[i], jacket: i % 2 ? "#4a4a55" : null, hat: i === 0 ? "fedora" : null, hair: i % 2 ? "long" : "short", hairCol: "#2a1d16", seed: 60 + i, skin: ["#f6dcc0", "#e9c3a0"][i % 2] });
}

export function frame(f, E) {
  const X = E.X, sh = shotAt(f), t = sh.t, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  let cam, light = "interior", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  const pulse = (f0, n = 6) => Math.max(0, 1 - Math.abs(f - f0) / n);
  R.corn.forEach((c) => (c.visible = false)); R.egg.visible = false; R.bowl.visible = false;
  R.choc.visible = false; R.paper.visible = false; R.stamp.visible = false;
  R.y67.visible = false; R.today.visible = false; R.hLbl.visible = R.wLbl.visible = R.ruler.visible = false;
  R.glow.scale.setScalar(1 + 0.15 * Math.sin(f / 4));
  R.mw.userData.light.visible = false;
  const spe = (pos, o) => A.push({ id: "spe", pos, st: st(6, o) });

  switch (sh.name) {
    case "hook": {
      R.today.visible = true; R.mw.userData.light.visible = f < 90;
      A.push({ id: "kid", pos: [KX + 0.5, 0, -1.2], st: st(71, { face: f < 90 ? "wow" : "laugh", arms: f < 90 ? "hang" : "cheer", look: -0.6 }) });
      if (f >= 90) FX.push({ kind: "sparkle", pos: [KX - 0.2, 1.5, -2.2], size: 0.9, t: (f - 90) / 30 });
      cam = E.camAt(f, [{ f: 0, pos: [KX + 0.4, 1.6, 2.4], look: [KX + 0.1, 1.2, -2.0], fov: 50 }, { f: 156, pos: [KX + 0.3, 1.5, 1.6], look: [KX + 0.1, 1.2, -2.0], fov: 48 }]);
      overlay = bigText("BİR ÇİKOLATA\nHER ŞEYİ DEĞİŞTİRDİ", 330, "#ffffff", 90);
      flash = pulse(90, 4) * 0.4; dof = { focus: [KX, 1.2, -1.8], amount: 4 };
      break;
    }
    case "factory": {
      light = "day";
      for (let i = 0; i < 4; i++) A.push({ id: "c" + i, pos: [OX - 6 + i * 3.6 + X.keyed(f, [[156, 0], [224, 2]]) * (i % 2 ? 1 : -1), 0, 1 + (i % 2) * 2], st: st(60 + i, { legs: "walk", phase: t / 22 + i, face: "happy", arms: "hang" }) });
      cam = E.camAt(f, [{ f: 156, pos: [OX - 3, 3.2, 15], look: [OX, 4.6, -6], fov: 58 }, { f: 224, pos: [OX - 1, 3.0, 13], look: [OX, 4.6, -6], fov: 56 }]);
      overlay = bigText("1945", 330);
      focusPt = [OX, 0, 0];
      break;
    }
    case "engineer": {
      spe([LX + 0.2, 0, -0.6], { face: "happy", arms: "present", look: 0.5 });
      cam = E.camAt(f, [{ f: 220, pos: [LX + 0.8, 1.9, 3.2], look: [LX + 0.7, 1.4, -1.0], fov: 52 }, { f: 379, pos: [LX + 0.7, 1.8, 2.6], look: [LX + 0.6, 1.4, -1.0], fov: 50 }]);
      overlay = f >= 245 ? nameCard("Percy Spencer", "mühendis · radar parçaları") : null;
      dof = { focus: [LX + 0.5, 1.4, -0.8], amount: 4 };
      break;
    }
    case "school": {
      spe([LX - 0.2, 0, -0.4], { face: f < 430 ? "think" : "grin", arms: f < 430 ? "chin" : "hold", look: 0.2, prop: f < 430 ? null : { kind: "paper", hand: "r" } });
      FX.push({ kind: f < 430 ? "question" : "idea", pos: [LX - 0.2, 2.6, -0.4], size: 0.7, t: (f < 430 ? t : f - 430) / 30 });
      cam = E.camAt(f, [{ f: 375, pos: [LX, 1.8, 2.6], look: [LX - 0.2, 1.4, -0.4], fov: 48 }, { f: 500, pos: [LX, 1.75, 2.1], look: [LX - 0.2, 1.45, -0.4], fov: 46 }]);
      overlay = bigText("OKULU ERKEN BIRAKTI", 330, "#ffffff", 85);
      dof = { focus: [LX - 0.2, 1.5, -0.4], amount: 6 };
      break;
    }
    case "melt": {
      if (f < 570) {
        spe([LX + 0.6, 0, -0.9], { face: f < 540 ? "neutral" : "think", arms: f < 540 ? "hang" : "hip", look: 0.4 });
        cam = E.camAt(f, [{ f: 496, pos: [LX + 1.0, 1.8, 2.4], look: [LX + 1.0, 1.4, -1.2], fov: 50 }, { f: 570, pos: [LX + 0.9, 1.6, 1.8], look: [LX + 0.8, 1.2, -1.0], fov: 46 }]);
        FX.push({ kind: "lines", pos: [LX + 1.2, 1.4, -1.3], size: 0.6, t: t / 30 });
        dof = { focus: [LX + 0.6, 1.3, -0.9], amount: 5 };
      } else {
        light = "day"; R.choc.visible = true;
        const k = X.span(f, 580, 670);
        R.chocBar.scale.set(1, 1 - 0.45 * k, 1); R.chocBar.position.y = -0.35 - 0.0 * k; R.chocBar.rotation.z = Math.sin(f / 9) * 0.02 * k;
        R.drips.forEach((d, i) => { d.position.y = -0.75 - k * (0.2 + 0.5 * rnd(i)); d.visible = k > 0.1; });
        cam = E.camAt(f, [{ f: 570, pos: [NX, 0, 5.2], look: [NX, 0, 0], fov: 40 }, { f: 692, pos: [NX, 0, 4.6], look: [NX, 0, 0], fov: 40 }]);
        FX.push({ kind: "sweat", pos: [NX + 0.6, 0.6, 0.3], size: 0.4, t: (f - 570) / 30 });
        overlay = bigText("ANLATILANA GÖRE...", 330, "#ffffff", 80);
      }
      break;
    }
    case "calm": {
      spe([LX + 0.4, 0, -0.7], { face: f < 720 ? "shock" : "determined", arms: f < 720 ? "up" : "hip", look: 0.3 });
      if (f < 720) FX.push({ kind: "exclaim", pos: [LX + 0.4, 2.6, -0.7], size: 0.7, t: t / 30 });
      cam = E.camAt(f, [{ f: 688, pos: [LX + 0.6, 1.75, 2.0], look: [LX + 0.4, 1.55, -0.7], fov: 46 }, { f: 766, pos: [LX + 0.5, 1.75, 1.7], look: [LX + 0.4, 1.6, -0.7], fov: 44 }]);
      flash = pulse(688, 4) * 0.4; dof = { focus: [LX + 0.4, 1.6, -0.7], amount: 7 };
      break;
    }
    case "corn": {
      R.bowl.visible = f >= 800;
      spe([LX - 0.2, 0, -0.6], { face: "grin", arms: f < 800 ? "hold" : "present", look: 0.5, prop: f < 800 ? { kind: "bag", hand: "r" } : null });
      cam = E.camAt(f, [{ f: 762, pos: [LX + 0.5, 1.9, 2.6], look: [LX + 0.5, 1.3, -1.0], fov: 50 }, { f: 836, pos: [LX + 0.5, 1.8, 2.2], look: [LX + 0.5, 1.25, -1.0], fov: 48 }]);
      dof = { focus: [LX + 0.4, 1.3, -1.0], amount: 4 };
      break;
    }
    case "pop": {
      R.bowl.visible = true;
      R.corn.forEach((c, i) => { const t0 = 845 + i * 3, k = Math.max(0, f - t0) / 30, up = k > 0 ? Math.max(0, Math.sin(Math.min(k * 3, Math.PI))) * (0.3 + 0.4 * rnd(i)) : 0;
        c.visible = true; c.position.set(LX + 0.6 + (rnd(i + 3) - 0.5) * 0.22 + (k > 0 ? (rnd(i + 7) - 0.5) * k * 0.4 : 0), 1.02 + up, -1.35 + (rnd(i + 9) - 0.5) * 0.2);
        const s = k > 0 ? 1.9 : 1; c.scale.setScalar(s); c.material = k > 0 ? (R.white = R.white || E.mat("#fff8e8")) : c.material; });
      spe([LX - 0.1, 0, -0.4], { face: f < 850 ? "wow" : "laugh", arms: f < 850 ? "hang" : "cheer", look: 0.5 });
      if (f >= 845) FX.push({ kind: "burst", pos: [LX + 0.6, 1.4, -1.3], size: 0.6, t: ((f - 845) % 15) / 15 });
      cam = E.camAt(f, [{ f: 832, pos: [LX + 0.35, 1.7, 2.4], look: [LX + 0.3, 1.3, -1.0], fov: 54 }, { f: 896, pos: [LX + 0.35, 1.65, 2.1], look: [LX + 0.3, 1.3, -1.0], fov: 54 }]);
      dof = { focus: [LX + 0.3, 1.3, -1.0], amount: 5 };
      break;
    }
    case "egg": {
      const boom = f >= 965;
      R.egg.visible = !boom; R.egg.scale.set(0.8 + (f > 930 ? (f - 930) / 200 : 0), 1 + (f > 930 ? (f - 930) / 160 : 0), 0.8);
      spe([LX - 0.1, 0, -0.4], { face: boom ? "shock" : "think", arms: boom ? "up" : "chin", look: 0.5, sweat: boom });
      if (boom) FX.push({ kind: "puff", pos: [LX + 0.7, 1.2, -1.3], size: 0.9, t: (f - 965) / 20 }, { kind: "burst", pos: [LX + 0.7, 1.3, -1.2], size: 0.8, t: (f - 965) / 20 });
      if (f > 930 && !boom) FX.push({ kind: "exclaim", pos: [LX + 0.7, 1.5, -1.3], size: 0.4, t: (f - 930) / 30 });
      cam = E.camAt(f, [{ f: 892, pos: [LX + 0.35, 1.7, 2.4], look: [LX + 0.3, 1.3, -1.0], fov: 54 }, { f: 1013, pos: [LX + 0.35, 1.7, 2.1], look: [LX + 0.3, 1.3, -1.0], fov: 54 }]);
      flash = pulse(965, 4) * 0.6; dof = { focus: [LX + 0.3, 1.3, -1.0], amount: 5 };
      break;
    }
    case "patent": {
      light = "day"; R.paper.visible = true; R.stamp.visible = f >= 1060;
      R.paper.rotation.set(0, 0, Math.sin(t / 20) * 0.03);
      cam = E.camAt(f, [{ f: 1009, pos: [NX, 0, 6.4], look: [NX, 0, 0], fov: 40 }, { f: 1126, pos: [NX, 0, 5.8], look: [NX, 0, 0], fov: 40 }]);
      flash = pulse(1060, 4) * 0.4;
      break;
    }
    case "first": {
      const k = X.span(f, 1122, 1160);
      R.big.position.y = -2 * (1 - k);
      for (let i = 0; i < 3; i++) A.push({ id: "c" + i, pos: [SX - 2.2 + i * 2.2 + (i === 1 ? 0.6 : 0), 0, 0.2 + (i === 1 ? 0.4 : 0)], st: st(60 + i, { face: "wow", arms: i === 1 ? "point" : "up", look: i === 2 ? -0.5 : 0.5 }) });
      A.splice(1, 1);
      if (f >= 1160) FX.push({ kind: "sparkle", pos: [SX, 2.0, -1.4], size: 1.4, t: (f - 1160) / 30 });
      cam = E.camAt(f, [{ f: 1122, pos: [SX, 1.8, 5.2], look: [SX, 1.4, -1.6], fov: 54 }, { f: 1247, pos: [SX, 1.8, 4.4], look: [SX, 1.4, -1.6], fov: 52 }]);
      flash = pulse(1160, 4) * 0.4; dof = { focus: [SX, 1.2, -1.6], amount: 3 };
      break;
    }
    case "size": {
      R.ruler.visible = true; R.hLbl.visible = f >= 1260; R.wLbl.visible = f >= 1320;
      A.push({ id: "c1", pos: [SX + 1.1, 0, -1.0], st: st(61, { face: f < 1320 ? "wow" : "shock", arms: f < 1320 ? "point" : "facepalm", look: -0.6, sweat: f >= 1320 }) });
      if (f >= 1320) FX.push({ kind: "exclaim", pos: [SX + 1.1, 2.6, -1.0], size: 0.7, t: (f - 1320) / 30 });
      cam = E.camAt(f, [{ f: 1243, pos: [SX + 0.0, 1.6, 4.6], look: [SX + 0.0, 1.2, -1.6], fov: 54 }, { f: 1388, pos: [SX + 0.0, 1.5, 4.2], look: [SX + 0.0, 1.2, -1.6], fov: 54 }]);
      flash = pulse(1320, 4) * 0.3; dof = { focus: [SX, 1.2, -1.5], amount: 3 };
      break;
    }
    case "how": {
      A.push({ id: "c1", pos: [SX + 0.9, 0, -0.6], st: st(61, { face: "think", arms: "chin", look: -0.4 }) });
      FX.push({ kind: "question", pos: [SX + 0.9, 2.6, -0.6], size: 0.8, t: t / 30 });
      cam = E.camAt(f, [{ f: 1384, pos: [SX + 0.6, 1.7, 3.0], look: [SX + 0.4, 1.4, -1.0], fov: 52 }, { f: 1467, pos: [SX + 0.6, 1.7, 2.6], look: [SX + 0.4, 1.45, -1.0], fov: 50 }]);
      dof = { focus: [SX + 0.7, 1.5, -0.8], amount: 4 };
      break;
    }
    case "y1967": {
      R.y67.visible = true; R.mw.userData.light.visible = f >= 1510 && f < 1570;
      A.push({ id: "mom", pos: [KX - 0.9, 0, -1.2], st: st(72, { face: "happy", arms: "present", look: 0.5 }) });
      A.push({ id: "dad", pos: [KX + 0.9, 0, -1.1], st: st(73, { face: f >= 1570 ? "laugh" : "wow", arms: f >= 1570 ? "cheer" : "hang", look: -0.5 }) });
      if (f >= 1570) FX.push({ kind: "sparkle", pos: [KX - 0.2, 1.6, -2.2], size: 0.9, t: (f - 1570) / 30 });
      cam = E.camAt(f, [{ f: 1463, pos: [KX, 1.8, 4.2], look: [KX, 1.3, -1.8], fov: 56 }, { f: 1600, pos: [KX, 1.7, 3.8], look: [KX, 1.3, -1.8], fov: 52 }]);
      flash = pulse(1570, 4) * 0.3; dof = { focus: [KX, 1.3, -1.8], amount: 3 };
      break;
    }
    case "today": {
      R.today.visible = true; R.mw.userData.light.visible = f < 1630;
      A.push({ id: "kid", pos: [KX + 0.6, 0, -1.2], st: st(71, { face: f >= 1630 ? "laugh" : "wow", arms: f >= 1630 ? "cheer" : "hang", look: -0.6, bob: f >= 1630 ? 8 * Math.abs(Math.sin(f / 6)) : 0 }) });
      A.push({ id: "mom", pos: [KX - 1.3, 0, -1.3], st: st(72, { face: "happy", arms: "hold", look: 0.5, prop: { kind: "cup", hand: "r" } }) });
      if (f >= 1630) FX.push({ kind: "stars", pos: [KX - 0.2, 1.8, -2.2], size: 1.0, t: (f - 1630) / 30 }, { kind: "check", pos: [KX + 0.6, 2.4, -1.2], size: 0.7, t: (f - 1630) / 30 });
      cam = E.camAt(f, [{ f: 1596, pos: [KX + 0.2, 1.7, 2.6], look: [KX, 1.3, -1.8], fov: 52 }, { f: 1709, pos: [KX, 2.2, 4.4], look: [KX, 1.5, -1.8], fov: 56 }]);
      flash = pulse(1630, 4) * 0.4; dof = { focus: [KX, 1.3, -1.6], amount: 3 };
      break;
    }
  }
  return { cam, light, dof, actors: A, fx: FX, flash, overlay, focusPt };
}
