// Ya otobüste yer verdiğin amca yeni patronun çıksaydı? — "Ya … olsaydı?" serisi, cizgi-short, Türkçe sesli
export const meta = { fps: 30, frames: 1968, anchors: [14, 143, 226, 333, 444, 570, 669, 768, 855, 992, 1066, 1196, 1331, 1384, 1514, 1575, 1623, 1700, 1833, 1886] };

const SHOTS = [[0, "hook"], [139, "today"], [222, "shirt"], [329, "bus"], [440, "board"], [566, "phones"], [665, "stand"], [764, "thanks"], [851, "traffic"],
  [988, "run"], [1062, "secretary"], [1192, "door"], [1327, "heart"], [1380, "file"], [1510, "nine"], [1571, "saw"], [1619, "only"], [1696, "people"], [1829, "monday"], [1882, "ask"]];
const shotAt = (f) => { let i = 0; while (i < SHOTS.length - 1 && f >= SHOTS[i + 1][0]) i++; return { i, name: SHOTS[i][1], f0: SHOTS[i][0], t: f - SHOTS[i][0] }; };

const BX = 0, TX = 100, HX = -100, OX = 200, SX = 300; // otobüs içi, trafik, ev, patron odası, sekreter
let R = {};

const ff = (k) => `CizgiFont, Nunito, sans-serif`;
const tag = (name) => (g, w, h) => {
  const k = w / 1080; g.save(); g.font = `900 ${34 * k}px ${ff()}`; const tw = g.measureText(name).width + 50 * k, x = w / 2 - tw / 2, y = 1150 * k;
  g.fillStyle = "#e9f1fa"; g.strokeStyle = "#1d1622"; g.lineWidth = 5 * k; g.beginPath(); g.roundRect(x, y, tw, 52 * k, 14 * k); g.fill(); g.stroke();
  g.fillStyle = "#1d1622"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(name, w / 2, y + 27 * k); g.restore();
};
const title = (txt, y = 300, size = 84, col = "#ffffff") => (g, w, h) => {
  const k = w / 1080; g.save(); g.font = `900 ${size * k}px ${ff()}`; g.textAlign = "center"; g.lineJoin = "round";
  txt.split("\n").forEach((l, i) => { const yy = (y + i * size * 1.12) * k; g.lineWidth = 16 * k; g.strokeStyle = "#1d1622"; g.strokeText(l, w / 2, yy); g.fillStyle = col; g.fillText(l, w / 2, yy); }); g.restore();
};
const both = (...fs) => (g, w, h, s) => fs.forEach((x) => x && x(g, w, h, s));

export function build(E) {
  const { S, T, THREE } = E;
  // ---- otobüs içi (x = BX) ----
  E.ground(T.tiles("#9aa4ae", "#7a848e", 6), 40, 0.3, [BX, -0.015, 0]);
  S.room({ x: BX, w: 14, d: 3.4, h: 3.0, wall: T.wallpaper("#d9e3ea", "#cfd9e0", "stripe"), floor: T.tiles("#9aa4ae", "#7a848e", 6), floorRep: 0.3, window: false, door: false, ceiling: false });
  for (let i = 0; i < 5; i++) { const x = BX - 5.6 + i * 2.8; E.plane(2.0, 1.0, E.flat("#ffffff", { map: T.painting("landscape") }), [x, 1.8, -1.68], { noShadow: true }); E.box(2.2, 0.1, 0.08, E.mat("#5a5f6a"), [x, 1.25, -1.66]); }
  for (let i = 0; i < 6; i++) { const x = BX - 6 + i * 2.4; E.box(0.9, 0.5, 0.8, E.mat("#2f6f8a"), [x, 0, -1.2]); E.box(0.9, 0.8, 0.12, E.mat("#2f6f8a"), [x, 0.5, -1.62]); }
  E.cyl(0.04, 0.04, 14, E.mat("#c9ccd0"), [BX, 2.55, 0.4], { rot: [0, 0, Math.PI / 2], seg: 8 });
  E.box(14, 0.4, 3.4, E.mat("#d9e3ea"), [BX, 3.0, 0]);
  R.cane = E.cyl(0.035, 0.035, 0.95, E.mat("#6b4428"), [0, 0, 0], { seg: 8 });
  // ---- trafik (x = TX) ----
  E.ground(T.grass("#86b860"), 200, 0.2, [TX, -0.02, 0]);
  S.street({ x: TX, len: 120, width: 9, z: 0 });
  S.row(TX - 50, TX + 50, -10, { seed: 4 });
  const cols = ["#c23b3b", "#3f6fb5", "#e8a33c", "#5d7a3a", "#7b5ac9", "#f4efe4", "#2b2633"];
  for (let i = 0; i < 7; i++) S.car(TX - 15 + i * 5, i % 2 ? -1.6 : 1.8, { col: cols[i] });
  R.bus = E.group(null, [TX + 2, 0, -1.6]);
  E.box(9, 3, 2.6, E.mat("#3f7aa8"), [0, 0.4, 0], { parent: R.bus }); for (let i = 0; i < 4; i++) E.box(1.6, 1.0, 0.06, E.mat("#bfe6ff"), [-3.2 + i * 2.1, 2.0, 1.31], { parent: R.bus });
  for (const x of [-3, 3]) E.cyl(0.5, 0.5, 0.3, E.mat("#2b2633"), [x, 0.5, 1.3], { parent: R.bus, rot: [Math.PI / 2, 0, 0] });
  E.label(T.sign("34", { bg: "#2b2633", fg: "#ffd86a", border: null, size: 200 }), 0.8, 0.4, [-3.8, 2.9, 1.32], { parent: R.bus });
  S.clouds({ n: 6, z: -120, y: 40 });
  // ---- ev (x = HX) ----
  E.ground(T.planks("#a8743f"), 30, 0.4, [HX, -0.015, 0]);
  S.room({ x: HX, w: 7, d: 6, h: 6, wall: T.wallpaper("#5a6a9a", "#52628e", "stripe"), floor: T.planks("#a8743f"), floorRep: 0.4, window: true, door: false });
  E.box(2.2, 0.5, 1.4, E.mat("#f4efe4"), [HX - 2, 0, -2.0]); E.box(2.2, 0.25, 1.4, E.mat("#c9a24a"), [HX - 2, 0.5, -2.0]);
  E.label(T.sign("İŞ GÖRÜŞMESİ\n09:00", { bg: "#f4efe4", fg: "#b8262e", border: "#2b2633", size: 110 }), 1.4, 0.8, [HX - 0.8, 2.4, -2.95]);
  E.box(0.9, 1.7, 0.08, E.mat("#c9a24a"), [HX + 2.4, 0.3, -2.9]); E.plane(0.75, 1.5, E.mat("#cfe6f4"), [HX + 2.4, 1.15, -2.85]);
  S.hangLamp(HX, 6, -1, { col: "#e9c87a", i: 8 });
  // ---- patron odası (x = OX) ----
  E.ground(T.planks("#7a4a2a"), 30, 0.4, [OX, -0.015, 0]);
  S.room({ x: OX, w: 8, d: 6, h: 6, wall: T.wallpaper("#2f4a5a", "#29424f", "stripe"), floor: T.planks("#7a4a2a"), floorRep: 0.4, window: true, door: false });
  S.desk(OX, -1.4, { col: "#4a2f20" }); S.shelf(OX - 2.8, -2.7, { seed: 2 }); S.frame(OX + 1.8, 2.6, -2.95, { w: 1.2, h: 0.9 });
  E.box(0.5, 0.04, 0.35, E.mat("#e8a33c"), [OX - 0.3, 0.95, -1.2]);
  E.cyl(0.3, 0.25, 0.5, E.mat("#8a5a36"), [OX + 2.9, 0, -2.3]); E.sphere(0.6, E.mat("#5f9e4a"), [OX + 2.9, 1.0, -2.3]);
  E.label(T.sign("GENEL MÜDÜR", { bg: "#2b2633", fg: "#ffd86a", border: "#ffd86a", size: 130 }), 1.4, 0.3, [OX, 1.05, -0.86]);
  // ---- sekreter / koridor (x = SX) ----
  E.ground(T.tiles("#e9e4da", "#b9b4aa", 6), 30, 0.25, [SX, -0.015, 0]);
  S.room({ x: SX, w: 8, d: 6, h: 6, wall: T.wallpaper("#e9dcc0", "#ddd0b4", "stripe"), floor: T.tiles("#e9e4da", "#b9b4aa", 6), floorRep: 0.25, window: false, door: false });
  S.counter(SX + 1.2, -1.4, { w: 2.6, col: "#5a6a7a", top: "#f4efe4" });
  R.door = E.group(null, [SX - 2.0, 0, -2.95]); E.box(1.3, 2.6, 0.1, E.mat("#8a5a36", { map: T.wood("#8a5a36") }), [0.65, 0, 0], { parent: R.door });
  E.box(1.5, 2.8, 0.06, E.mat("#2b2633"), [SX - 1.35, 0, -2.99]);
  E.label(T.sign("GENEL MÜDÜR", { bg: "#2b2633", fg: "#ffd86a", border: "#ffd86a", size: 120 }), 1.3, 0.3, [SX - 1.35, 2.95, -2.94]);
  E.box(2.4, 0.5, 0.6, E.mat("#3f6fb5"), [SX - 2.6, 0, -0.4]);
  // ---- karakterler ----
  E.actor("sen", { shirt: "#f4f4f4", jacket: "#2f5f8a", tie: "#b8262e", hair: "spiky", hairCol: "#2a1d16", seed: 4, skin: "#f2d6b8" });
  E.actor("amca", { shirt: "#f4f1ea", jacket: "#6a5a4a", hair: "part", hairCol: "#d8d8d8", moustache: "#d8d8d8", glasses: true, seed: 12, skin: "#f2d6b8", build: "stout" });
  E.actor("sek", { shirt: "#b8466a", dress: "#2b2633", hair: "bun", hairCol: "#6a4a2a", glasses: true, seed: 22, skin: "#f6dcc0" });
  const sh = ["#3f6fb5", "#8c3b4a", "#5d7a3a", "#b5653f", "#7b5ac9", "#c2843a", "#2f7a7a"];
  for (let i = 0; i < 7; i++) E.actor("c" + i, { shirt: sh[i], dress: i % 3 === 1 ? sh[(i + 2) % 7] : null, jacket: i % 3 === 0 ? "#4a4a55" : null, hair: i % 2 ? "long" : "short", hairCol: ["#2a1d16", "#6a4a2a", "#c9a24a"][i % 3], hat: i === 4 ? "cap" : null, seed: 60 + i, skin: ["#f6dcc0", "#e9c3a0", "#d9a98a"][i % 3] });
}

export function frame(f, E) {
  const X = E.X, sh = shotAt(f), t = sh.t, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  let cam, light = "interior", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  const pulse = (f0, n = 6) => Math.max(0, 1 - Math.abs(f - f0) / n);
  R.cane.visible = false; R.door.rotation.y = 0;
  const amca = (pos, o, cane = false) => { A.push({ id: "amca", pos, st: st(12, o) }); if (cane) { R.cane.visible = true; R.cane.position.set(pos[0] + 0.42, 0, pos[2] + 0.08); } };
  // otobüste ayakta yolcular + oturanlar
  const busCrowd = (phones = true, skip = -1) => {
    const P = [[-3.4, -0.5, 0], [-2.2, -0.3, 0], [-1.2, -1.0, 1], [2.0, -0.4, 0], [2.6, -1.0, 1], [3.6, -0.3, 0], [-4.6, -1.0, 1]];
    P.forEach(([x, z, sit], i) => { if (i === skip) return; A.push({ id: "c" + i, pos: [BX + x, sit ? 0.15 : 0, z], st: st(60 + i, { legs: sit ? "sit" : "stand", face: phones ? "neutral" : "wow", arms: phones ? "hold" : "hang", look: -0.3, prop: phones ? { kind: "phone", hand: "r" } : null }) }); });
  };

  switch (sh.name) {
    case "hook": {
      amca([OX, 0, -2.0], { face: "smug", arms: "hold", look: 0 });
      A.push({ id: "sen", pos: [OX + 0.2, 0, 0.6], yaw: Math.PI, st: st(4, { face: "shock", arms: "hang" }) });
      cam = E.camAt(f, [{ f: 0, pos: [OX + 0.9, 1.9, 2.6], look: [OX, 1.5, -1.6], fov: 50 }, { f: 139, pos: [OX + 0.6, 1.8, 1.8], look: [OX, 1.55, -1.8], fov: 46 }]);
      A.pop();
      overlay = title("YA OTOBÜSTE\nYER VERDİĞİN AMCA\nPATRONUN ÇIKSAYDI?", 260, 78, "#ffd86a");
      dof = { focus: [OX, 1.5, -2], amount: 5 };
      break;
    }
    case "today": {
      A.push({ id: "sen", pos: [HX + 0.5, 0, -0.8], st: st(4, { face: "nervous", arms: "point", look: -0.5, sweat: true }) });
      cam = E.camAt(f, [{ f: 139, pos: [HX + 0.0, 1.8, 3.0], look: [HX - 0.1, 1.6, -1.6], fov: 52 }, { f: 226, pos: [HX + 0.0, 1.8, 2.6], look: [HX - 0.1, 1.7, -1.6], fov: 50 }]);
      dof = { focus: [HX + 0.5, 1.7, -1.2], amount: 4 };
      break;
    }
    case "shirt": {
      light = f < 270 ? ["night", "interior", X.span(f, 222, 270)] : "interior";
      A.push({ id: "sen", pos: [HX + 1.6, 0, -1.6], st: st(4, { face: f < 270 ? "sleep" : "determined", arms: f < 270 ? "hang" : "hold", look: 0.6 }) });
      if (f < 270) FX.push({ kind: "zzz", pos: [HX + 1.6, 2.6, -1.6], size: 0.6, t: t / 30 }); else FX.push({ kind: "sparkle", pos: [HX + 1.6, 1.5, -1.4], size: 0.7, t: (f - 270) / 30 });
      cam = E.camAt(f, [{ f: 222, pos: [HX + 1.0, 1.8, 2.2], look: [HX + 1.8, 1.5, -1.8], fov: 50 }, { f: 333, pos: [HX + 1.2, 1.8, 1.8], look: [HX + 1.9, 1.5, -1.8], fov: 48 }]);
      dof = { focus: [HX + 1.8, 1.5, -1.7], amount: 4 };
      break;
    }
    case "bus": {
      busCrowd(true);
      A.push({ id: "sen", pos: [BX + 0, 0.15, -1.0], st: st(4, { legs: "sit", face: "nervous", arms: "hold", look: 0.2 }) });
      cam = E.camAt(f, [{ f: 329, pos: [BX - 0.6, 1.7, 4.2], look: [BX, 1.3, -0.8], fov: 60 }, { f: 444, pos: [BX - 0.3, 1.7, 3.6], look: [BX, 1.3, -0.8], fov: 58 }], { creep: 0.25 });
      cam.roll = Math.sin(f / 9) * 0.01;
      dof = { focus: [BX, 1.3, -0.8], amount: 3 };
      break;
    }
    case "board": {
      busCrowd(true);
      A.push({ id: "sen", pos: [BX + 0, 0.15, -1.0], st: st(4, { legs: "sit", face: "neutral", arms: "hold", look: 0.6 }) });
      const x = X.keyed(f, [[440, BX + 5.8], [520, BX + 1.1]]);
      amca([x, 0, 0.5], { legs: f < 520 ? "walk" : "stand", phase: t / 20, face: "neutral", arms: "holdR", look: -0.5 }, true);
      cam = E.camAt(f, [{ f: 440, pos: [BX + 2.6, 1.7, 3.8], look: [BX + 2.6, 1.3, -0.6], fov: 56 }, { f: 570, pos: [BX + 0.8, 1.7, 3.2], look: [BX + 0.6, 1.3, -0.6], fov: 54 }]);
      dof = { focus: [x, 1.4, 0], amount: 3 };
      break;
    }
    case "phones": {
      busCrowd(true);
      A.push({ id: "sen", pos: [BX + 0, 0.15, -1.0], st: st(4, { legs: "sit", face: "think", arms: "hold", look: 0.6 }) });
      amca([BX + 1.1, 0, 0.5], { face: "sad", arms: "holdR", look: -0.5, sweat: true }, true);
      if (f >= 600) FX.push({ kind: "sweat", pos: [BX + 1.1, 2.4, 0], size: 0.5, t: (f - 600) / 30 });
      cam = E.camAt(f, [{ f: 566, pos: [BX - 1.4, 2.2, 4.6], look: [BX + 0.2, 1.2, -0.6], fov: 60 }, { f: 669, pos: [BX + 1.4, 2.2, 4.4], look: [BX + 0.4, 1.2, -0.6], fov: 60 }]);
      dof = { focus: [BX + 0.3, 1.3, -0.4], amount: 2 };
      break;
    }
    case "stand": {
      busCrowd(true);
      const up = f >= 720;
      A.push({ id: "sen", pos: [BX - (up ? 0.5 : 0), up ? 0 : 0.15, up ? -0.4 : -1.0], st: st(4, { legs: up ? "stand" : "sit", face: up ? "happy" : "nervous", arms: up ? "present" : "holdR", look: 0.6 }) });
      amca([BX + 0.9, 0, 0.4], { face: up ? "wow" : "sad", arms: "holdR", look: -0.5 }, true);
      if (f < 720) FX.push({ kind: "question", pos: [BX, 2.1, -1.0], size: 0.5, t: t / 30 });
      cam = E.camAt(f, [{ f: 665, pos: [BX + 0.3, 1.7, 3.6], look: [BX + 0.3, 1.3, -0.4], fov: 58 }, { f: 768, pos: [BX + 0.3, 1.7, 3.2], look: [BX + 0.3, 1.35, -0.4], fov: 56 }]);
      dof = { focus: [BX + 0.2, 1.4, -0.5], amount: 4 };
      break;
    }
    case "thanks": {
      amca([BX + 0.05, 0.15, -1.0], { legs: "sit", face: "happy", talk: E.talk(f), arms: "hold", look: 0.4 });
      A.push({ id: "sen", pos: [BX - 0.9, 0, -0.2], st: st(4, { face: "happy", arms: "hang", look: 0.6 }) });
      FX.push({ kind: "hearts", pos: [BX + 0.05, 1.9, -0.9], size: 0.6, t: t / 30 });
      cam = E.camAt(f, [{ f: 764, pos: [BX - 0.2, 1.6, 2.4], look: [BX - 0.3, 1.25, -0.6], fov: 50 }, { f: 855, pos: [BX - 0.2, 1.55, 2.0], look: [BX - 0.3, 1.25, -0.6], fov: 48 }]);
      overlay = f >= 790 ? tag("AMCA") : null;
      dof = { focus: [BX - 0.2, 1.3, -0.6], amount: 5 };
      break;
    }
    case "traffic": {
      light = "day";
      R.bus.position.x = TX + 2 + Math.sin(f / 30) * 0.05;
      FX.push({ kind: "anger", pos: [TX - 3, 2.2, 1.8], size: 0.8, t: (t % 45) / 30 });
      cam = E.camAt(f, [{ f: 851, pos: [TX - 6, 7, 18], look: [TX, 1, 0], fov: 54 }, { f: 992, pos: [TX - 3, 6, 16], look: [TX + 1, 1.2, 0], fov: 52 }]);
      overlay = title(f < 920 ? "09:05" : "09:15", 330, 140, f < 920 ? "#ffd86a" : "#ff6a5a");
      focusPt = [TX, 0, 0];
      break;
    }
    case "run": {
      const x = X.keyed(f, [[988, SX + 4.5], [1062, SX + 0.0]]);
      A.push({ id: "sen", pos: [x, 0, -0.2], flip: true, st: st(4, { legs: "run", phase: t / 8, face: "scared", arms: "hold", sweat: true, look: -0.5 }) });
      FX.push({ kind: "dust", pos: [x + 0.6, 0.2, -0.1], size: 0.6, t: t / 30 }, { kind: "sweat", pos: [x, 2.4, -0.2], size: 0.5, t: t / 30 });
      cam = E.camAt(f, [{ f: 988, pos: [SX + 2.6, 1.7, 4.0], look: [SX + 2.4, 1.3, -0.4], fov: 56 }, { f: 1066, pos: [SX + 0.4, 1.7, 3.6], look: [SX + 0.2, 1.3, -0.4], fov: 56 }]);
      dof = { focus: [x, 1.4, -0.2], amount: 3 };
      break;
    }
    case "secretary": {
      A.push({ id: "sek", pos: [SX + 1.7, 0, -2.1], st: st(22, { face: f < 1120 ? "neutral" : "sad", talk: E.talk(f), arms: f < 1120 ? "hold" : "cross", look: -0.6 }) });
      A.push({ id: "sen", pos: [SX + 0.4, 0, -0.2], st: st(4, { face: "nervous", arms: "hang", look: 0.5, sweat: true }) });
      cam = E.camAt(f, [{ f: 1062, pos: [SX + 0.8, 1.9, 3.8], look: [SX + 0.8, 1.4, -1.2], fov: 56 }, { f: 1196, pos: [SX + 0.8, 1.9, 3.3], look: [SX + 0.8, 1.45, -1.2], fov: 54 }]);
      overlay = f >= 1090 ? tag("SEKRETER") : null;
      dof = { focus: [SX + 1, 1.5, -1.2], amount: 4 };
      break;
    }
    case "door": {
      const k = X.span(f, 1200, 1240);
      R.door.rotation.y = -k * 1.6;
      A.push({ id: "sen", pos: [SX - 1.1, 0, 0.6], yaw: Math.PI * 0.85, st: st(4, { face: "nervous", arms: "hang" }) });
      if (f >= 1240) { A.pop(); amca([OX, 0, -2.0], { face: "smug", arms: "hold", look: 0 }); A.push({ id: "sen", pos: [OX - 0.9, 0, 0.0], st: st(4, { face: "shock", arms: "up", look: 0.6 }) });
        FX.push({ kind: "exclaim", pos: [OX - 0.9, 2.5, 0], size: 0.8, t: (f - 1240) / 30 }); }
      cam = f < 1240 ? E.camAt(f, [{ f: 1192, pos: [SX - 0.4, 1.8, 3.2], look: [SX - 1.3, 1.5, -2.6], fov: 52 }]) : E.camAt(f, [{ f: 1240, pos: [OX - 0.2, 1.8, 3.4], look: [OX - 0.3, 1.4, -1.2], fov: 54 }, { f: 1331, pos: [OX - 0.2, 1.8, 2.8], look: [OX - 0.3, 1.45, -1.2], fov: 52 }]);
      flash = pulse(1240, 5) * 0.7; dof = { focus: [OX, 1.5, -1.2], amount: 3 };
      break;
    }
    case "heart": {
      A.push({ id: "sen", pos: [OX - 0.6, 0, -0.2], st: st(4, { face: "scared", arms: "facepalm", look: 0.4, sweat: true, bob: 10 * Math.abs(Math.sin(f / 3)) }) });
      FX.push({ kind: "hearts", pos: [OX - 0.75, 1.7, 0.1], size: 0.4 + 0.15 * Math.abs(Math.sin(f / 3)), t: 0.3 });
      cam = E.camAt(f, [{ f: 1327, pos: [OX - 0.5, 1.75, 2.4], look: [OX - 0.6, 1.5, -0.2], fov: 48 }, { f: 1384, pos: [OX - 0.5, 1.75, 2.1], look: [OX - 0.6, 1.62, -0.2], fov: 44 }]);
      dof = { focus: [OX - 0.6, 1.6, -0.2], amount: 7 };
      break;
    }
    case "file": {
      amca([OX, 0, -2.0], { face: "talk", talk: E.talk(f), arms: f < 1420 ? "hold" : "present", look: 0.3 });
      cam = E.camAt(f, [{ f: 1380, pos: [OX + 0.3, 1.7, 1.2], look: [OX, 1.5, -2.0], fov: 46 }, { f: 1514, pos: [OX + 0.2, 1.7, 0.6], look: [OX, 1.55, -2.0], fov: 44 }]);
      overlay = both(tag("AMCA"), f >= 1420 ? title("10 ADAY", 330, 120, "#ffd86a") : null);
      dof = { focus: [OX, 1.5, -2], amount: 6 };
      break;
    }
    case "nine": case "saw": {
      busCrowd(sh.name === "nine", -1);
      A.forEach((a) => (a.st.face = sh.name === "saw" ? "nervous" : "neutral"));
      amca([BX + 1.1, 0, 0.5], { face: "think", arms: "holdR", look: -0.6 }, true);
      light = "dramatic";
      cam = E.camAt(f, [{ f: 1510, pos: [BX - 0.5, 2.3, 5.0], look: [BX, 1.3, -0.6], fov: 62 }, { f: 1623, pos: [BX + 0.5, 2.2, 4.4], look: [BX + 0.2, 1.3, -0.6], fov: 60 }]);
      overlay = sh.name === "nine" ? title("9 / 10", 330, 140, "#ff6a5a") : null;
      if (sh.name === "saw") FX.push({ kind: "exclaim", pos: [BX + 1.1, 2.4, 0], size: 0.6, t: t / 30 });
      flash = pulse(1510, 4) * 0.5;
      break;
    }
    case "only": {
      busCrowd(true);
      A.push({ id: "sen", pos: [BX - 0.2, 0, -0.2], st: st(4, { face: "happy", arms: "present", look: 0.6 }) });
      amca([BX + 0.8, 0, 0.3], { face: "happy", arms: "holdR", look: -0.5 }, true);
      FX.push({ kind: "sparkle", pos: [BX - 0.2, 1.6, -0.1], size: 1.0, t: t / 30 });
      light = ["dramatic", "interior", 0.5];
      cam = E.camAt(f, [{ f: 1619, pos: [BX + 0.3, 1.7, 3.4], look: [BX + 0.3, 1.35, -0.4], fov: 56 }, { f: 1700, pos: [BX + 0.3, 1.7, 3.0], look: [BX + 0.3, 1.4, -0.4], fov: 54 }]);
      overlay = title("1 / 10", 330, 140, "#7fe07f");
      flash = pulse(1619, 4) * 0.5; dof = { focus: [BX, 1.4, -0.4], amount: 4 };
      break;
    }
    case "people": {
      amca([OX, 0, -2.0], { face: "happy", talk: E.talk(f), arms: "present", look: 0.3 });
      A.push({ id: "sen", pos: [OX - 1.0, 0, -0.1], st: st(4, { face: "wow", arms: "hang", look: 0.6 }) });
      cam = E.camAt(f, [{ f: 1696, pos: [OX - 0.2, 1.8, 3.0], look: [OX - 0.3, 1.4, -1.2], fov: 54 }, { f: 1833, pos: [OX - 0.2, 1.75, 2.4], look: [OX - 0.3, 1.45, -1.2], fov: 52 }]);
      overlay = tag("AMCA");
      dof = { focus: [OX - 0.3, 1.5, -1.2], amount: 4 };
      break;
    }
    case "monday": {
      amca([OX - 0.1, 0, -1.0], { face: "laugh", arms: "reach", look: 0.6 });
      A.push({ id: "sen", pos: [OX - 1.0, 0, -0.4], st: st(4, { face: "laugh", arms: "reach", look: 0.6, bob: 6 * Math.abs(Math.sin(f / 5)) }) });
      FX.push({ kind: "stars", pos: [OX - 0.5, 2.6, -0.6], size: 1.1, t: t / 30 }, { kind: "check", pos: [OX + 0.8, 2.3, -1.0], size: 0.7, t: t / 30 });
      cam = E.camAt(f, [{ f: 1829, pos: [OX - 0.4, 1.8, 2.8], look: [OX - 0.5, 1.4, -0.8], fov: 54 }, { f: 1886, pos: [OX - 0.4, 1.8, 2.5], look: [OX - 0.5, 1.45, -0.8], fov: 52 }]);
      flash = pulse(1829, 4) * 0.5; dof = { focus: [OX - 0.5, 1.5, -0.6], amount: 4 };
      break;
    }
    case "ask": {
      A.push({ id: "sen", pos: [OX - 0.5, 0, -0.4], st: st(4, { face: "smug", arms: "point", look: 0 }) });
      cam = E.camAt(f, [{ f: 1882, pos: [OX - 0.4, 1.75, 2.4], look: [OX - 0.5, 1.45, -0.4], fov: 50 }, { f: 1968, pos: [OX - 0.4, 1.75, 2.0], look: [OX - 0.5, 1.5, -0.4], fov: 48 }]);
      overlay = title("SEN OLSAN\nYER VERİR MİYDİN?\nYORUMLARA YAZ!", 250, 80, "#ffd86a");
      FX.push({ kind: "question", pos: [OX - 0.1, 2.5, -0.4], size: 0.6, t: t / 30 });
      dof = { focus: [OX - 0.5, 1.5, -0.4], amount: 6 };
      break;
    }
  }
  return { cam, light, dof, actors: A, fx: FX, flash, overlay, focusPt };
}
