// Ya yanlış numara seni her akşam arasaydı? — "Ya … olsaydı?" serisi, cizgi-short, Türkçe sesli
export const meta = { fps: 30, frames: 1922, anchors: [14, 118, 206, 366, 413, 525, 625, 695, 836, 952, 1072, 1171, 1276, 1383, 1484, 1597, 1729, 1814] };

const SHOTS = [[0, "hook"], [114, "city"], [202, "ring"], [362, "notemre"], [409, "happyvoice"], [521, "answer"], [621, "nextday"], [691, "soup"], [832, "months"], [948, "holiday"], [1068, "confess"], [1167, "know"], [1272, "nine"], [1379, "why"], [1480, "lonely"], [1593, "emre"], [1725, "plates"], [1810, "ask"]];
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

const HX = 0, NX = 100, KX = 200, CX = 300; // senin evin, Nezahat teyzenin evi, apartman kapısı, şehir

export function build(E) {
  const { S, T, THREE } = E;
  // ---- senin evin ----
  E.ground(T.planks("#8a6a4a"), 30, 0.4, [HX, -0.015, 0]);
  S.room({ x: HX, w: 7, d: 6, h: 6, wall: T.wallpaper("#7f93b8", "#778bb0", "stripe"), floor: T.planks("#8a6a4a"), floorRep: 0.4, window: true, night: true, door: false });
  E.box(2.6, 0.5, 0.95, E.mat("#4a5a7a"), [HX, 0, -1.5]); E.box(2.6, 1.15, 0.25, E.mat("#55688c"), [HX, 0, -2.0]);
  for (const x of [-1.35, 1.35]) E.box(0.25, 0.8, 0.95, E.mat("#55688c"), [HX + x, 0, -1.5]);
  S.crate(HX - 2.5, -2.1, 0.9); S.crate(HX - 2.4, -1.2, 0.7, 0.3);
  S.frame(HX - 1.2, 2.5, -2.95, { w: 1.0, h: 0.75 });
  R.lampH = S.hangLamp(HX, 5.0, -1, { col: "#e9c87a", i: 5 });
  // ---- Nezahat teyzenin evi ----
  E.ground(T.planks("#b9824f"), 30, 0.4, [NX, -0.015, 0]);
  S.room({ x: NX, w: 7.5, d: 6, h: 6, wall: T.wallpaper("#f3d9c0", "#ecccb0", "diamond"), floor: T.planks("#b9824f"), floorRep: 0.4, window: true, door: false });
  S.rug(NX, 0, 4.5, 3);
  R.sofa = E.group(null, [NX, 0, 0]);
  E.box(1.7, 0.5, 0.9, E.mat("#b8566a"), [0, 0, -1.6], { parent: R.sofa }); E.box(1.7, 1.25, 0.25, E.mat("#c9667a"), [0, 0, -2.1], { parent: R.sofa }); E.box(0.9, 0.5, 0.04, E.mat("#fdf6e6"), [0, 0.82, -1.95], { parent: R.sofa });
  S.frame(NX - 1.5, 2.5, -2.95, { w: 0.8, h: 0.9, kind: "portrait" }); S.shelf(NX - 2.9, -2.7, { seed: 6 });
  R.table = E.group(null, [NX, 0, 0]);
  S.table(0, -0.5, { w: 2.5, d: 1.1, h: 0.92, cloth: "#fdf6e6", parent: R.table });
  for (const x of [-0.8, 0, 0.8]) { E.cyl(0.27, 0.2, 0.05, E.mat("#ffffff"), [x, 0.93, -0.25], { parent: R.table }); E.cyl(0.18, 0.18, 0.02, E.mat("#e0763a"), [x, 0.975, -0.25], { parent: R.table }); }
  E.cyl(0.26, 0.22, 0.3, E.mat("#c23b3b"), [0.4, 0.93, -0.75], { parent: R.table });
  S.hangLamp(NX, 5.0, -1, { col: "#e9c87a", i: 5 });
  // ---- apartman kapısı ----
  E.ground(T.tiles("#e9e4da", "#b9b4aa", 6), 30, 0.25, [KX, -0.015, 0]);
  S.room({ x: KX, w: 7, d: 6, h: 6, wall: T.wallpaper("#dfe6cf", "#d5ddc3", "stripe"), floor: T.tiles("#e9e4da", "#b9b4aa", 6), floorRep: 0.25, window: false, door: false });
  E.box(1.7, 2.9, 0.1, E.mat("#8a5a36"), [KX + 0.5, 0, -2.95]); R.inside = E.box(1.4, 2.7, 0.06, E.mat("#ffd9a0", { emissive: "#ffb45a", glow: 0.5 }), [KX + 0.5, 0, -2.9]);
  R.door = E.group(null, [KX - 0.2, 0, -2.84]); E.box(1.4, 2.7, 0.08, E.mat("#a8683a", { map: T.wood("#a8683a") }), [0.7, 0, 0], { parent: R.door }); E.sphere(0.07, E.mat("#e8c45a"), [1.2, 1.2, 0.1], { parent: R.door });
  E.label(T.sign("NEZAHAT", { bg: "#e8c45a", fg: "#2b2633", border: "#2b2633", size: 170 }), 0.7, 0.26, [0.7, 2.1, 0.06], { parent: R.door });
  E.box(1.2, 0.04, 0.6, E.mat("#8c3b4a"), [KX + 0.5, 0, -2.2]); E.cyl(0.22, 0.17, 0.4, E.mat("#b5653f"), [KX + 2.1, 0, -2.5]); E.sphere(0.42, E.mat("#5f9e4a"), [KX + 2.1, 0.8, -2.5]);
  // çiçek
  R.flower = E.group(null); E.cone(0.16, 0.36, E.mat("#fff3d0"), [0, -0.2, 0], { parent: R.flower, rot: [Math.PI, 0, 0] });
  [[-0.12, 0.22], [0.12, 0.22], [0, 0.32], [0, 0.18]].forEach(([x, y], i) => E.sphere(0.1, E.mat(["#e04868", "#ffd34d", "#f48ab0", "#ffffff"][i]), [x, y, i * 0.02], { parent: R.flower, seg: 10 }));
  // ---- şehir ----
  E.ground(T.grass("#6f9a60"), 300, 0.2, [CX, -0.02, 0]);
  for (let i = 0; i < 16; i++) { const h = 5 + ((i * 7) % 6), x = CX - 34 + (i % 8) * 9.5 + (i > 7 ? 4 : 0), z = i > 7 ? -26 : -12; S.building(x, z, { w: 8, d: 7, floors: h, wall: ["#8f9fc4", "#a8b0c8", "#9a8fb4", "#b4a8b0"][i % 4], win: i === 4 ? "#6fa8d8" : "#4a5f9a", shutter: null, flatRoof: true, cols: 3, door: false }); }
  R.lit = E.box(1.3, 1.5, 0.1, E.mat("#ffe08a", { emissive: "#ffcf5a", glow: 1.5 }), [CX + 4, 7.4, -8.45]);
  // ---- karakterler ----
  E.actor("sen", { shirt: "#3f8a6a", hair: "spiky", hairCol: "#2a1d16", seed: 4, skin: "#f2d6b8" });
  E.actor("nez", { shirt: "#8c5a9a", dress: "#6a4a8a", hair: "bun", hairCol: "#a9a4ac", glasses: true, seed: 33, skin: "#f6dcc0", build: "stout" });
  E.actor("emre", { shirt: "#e8a33c", jacket: "#5a4a3a", hair: "short", hairCol: "#6a4a2a", seed: 41, skin: "#e9c3a0" });
}

export function frame(f, E) {
  const X = E.X, sh = shotAt(f), { t, d, f0, f1 } = sh, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const C = (p0, l0, v0, p1, l1, v1) => E.camAt(f, [{ f: f0, pos: p0, look: l0, fov: v0 }, { f: f1, pos: p1 || p0, look: l1 || l0, fov: v1 || v0 }]);
  const put = (id, seed, pos, o) => A.push({ id, pos, st: st(seed, o) });
  const PH = { kind: "phone", hand: "r" };
  let cam, light = "interior", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null;
  R.flower.visible = false; R.table.visible = false; R.sofa.visible = true; R.door.rotation.y = 0;
  const open = (k = 1) => { R.door.rotation.y = -1.75 * k; };
  const flower = (pos, arm, side) => { R.flower.visible = true; R.flower.position.set(...handAt(pos, arm, side)); R.flower.position.z += 0.05; };
  const home = (o, dark = 0.45) => { light = ["interior", "night", dark]; put("sen", 4, [HX, 0.2, -1.0], { legs: "sit", ...o }); };
  const hers = (o) => put("nez", 33, [NX, 0.2, -1.1], { legs: "sit", ...o });
  const camH = (a = 2.4, b = 2.1) => C([HX + 0.1, 1.7, a], [HX, 1.25, -1], 50, [HX + 0.1, 1.7, b]);
  const camN = (a = 2.4, b = 2.1) => C([NX - 0.1, 1.7, a], [NX, 1.25, -1], 50, [NX - 0.1, 1.7, b]);
  const D1 = [KX - 0.5, 0, -1.1], D2 = [KX + 0.55, 0, -1.7]; // kapıda sen / Nezahat teyze

  switch (sh.name) {
    case "hook": {
      home({ face: "shock", arms: "holdR", look: 0.4, prop: PH });
      FX.push({ kind: "question", pos: [HX + 0.62, 1.85, -0.9], size: 0.45, t: t / 30 });
      cam = C([HX + 0.1, 1.7, 2.9], [HX, 1.3, -1], 50, [HX + 0.1, 1.7, 2.5]);
      overlay = title("YA YANLIŞ NUMARA\nSENİ HER AKŞAM\nARASAYDI?", 250, 86, "#ffd86a");
      break;
    }
    case "city": {
      light = "night";
      cam = C([CX + 2, 5, 18], [CX + 3, 7.2, -10], 54, [CX + 3.6, 6.8, 2], [CX + 4, 7.6, -10], 46);
      overlay = title("BÜYÜK ŞEHİR\nTEK BAŞINA", 300, 90, "#ffffff");
      break;
    }
    case "ring": {
      if (t < 66) { home({ face: t < 25 ? "neutral" : "wow", arms: "holdR", look: 0.6, prop: PH, tilt: t > 10 ? 2 * Math.sin(t * 1.6) : 0 }); cam = camH(); overlay = title("ZIRRR!", 400 + 8 * Math.sin(t), 120, "#ffd86a"); }
      else { hers({ face: "talk", talk: E.talk(f), arms: "whisper", prop: PH, look: -0.3 }); cam = camN(); overlay = tag("YAŞLI TEYZE"); }
      break;
    }
    case "notemre": {
      home({ face: "nervous", arms: "whisper", prop: PH, look: -0.4, sweat: true });
      cam = camH(1.9, 1.7);
      overlay = title("SEN EMRE DEĞİLSİN", 330, 84, "#ff8a7a");
      break;
    }
    case "happyvoice": {
      if (t < 62) { hers({ face: "laugh", arms: "whisper", prop: PH, look: -0.2, blush: true }); FX.push({ kind: "hearts", pos: [NX - 0.6, 2.1, -1.1], size: 0.6, t: t / 60 }); cam = camN(2.2, 1.9); }
      else { home({ face: "sad", arms: "whisper", prop: PH, look: -0.3 }); cam = camH(2.0, 1.7); }
      break;
    }
    case "answer": {
      home({ face: t > 55 ? "talk" : "think", talk: E.talk(f), arms: "whisper", prop: PH, look: -0.2 });
      cam = camH(2.0, 1.7); overlay = t > 55 ? tag("SEN") : null;
      break;
    }
    case "nextday": {
      home({ face: "happy", arms: "holdR", look: 0.5, prop: PH });
      FX.push({ kind: "exclaim", pos: [HX + 0.62, 1.85, -0.9], size: 0.45, t: t / 30 });
      cam = camH(); overlay = title("ERTESİ AKŞAM", 330, 90, "#ffd86a");
      break;
    }
    case "soup": {
      if (t < 68) { hers({ face: "talk", talk: E.talk(f), arms: [[70, 60 + 20 * Math.sin(t / 5)], [36, 150]], prop: PH }); cam = camN(); overlay = title("ÇORBA TARİFİ", 330, 90, "#ffd86a"); }
      else { home({ face: "laugh", arms: [[60, 60 + 15 * Math.sin(t / 5)], [36, 150]], prop: PH }, 0.25); cam = camH(); overlay = title("GÜNÜN NASILDI?", 330, 88, "#ffffff"); }
      break;
    }
    case "months": {
      home({ face: t < 34 ? "happy" : "sad", arms: t < 34 ? "whisper" : "facepalm", prop: t < 34 ? PH : null, look: 0 }, t < 34 ? 0.3 : 0.7);
      cam = camH(2.3, 1.7); overlay = title(t < 34 ? "AYLAR GEÇİYOR" : "BU BİR YALAN…", 330, 88, "#ffffff");
      break;
    }
    case "holiday": {
      const x = KX - 1.5 + X.span(t, 0, 55) * 0.85, P = [x, 0, -1.6];
      put("sen", 4, P, { legs: t < 55 ? "walk" : "stand", phase: t / 18, face: "nervous", arms: [HOLD, t > 65 ? [70, 55 + 12 * Math.sin(t / 2)] : REST], look: 0.6 }); flower(P, HOLD, -1);
      cam = C([KX - 0.2, 1.8, 2.9], [KX - 0.2, 1.45, -2], 52, null, null, 50);
      overlay = title("BAYRAM SABAHI", 330, 90, "#ffd86a");
      break;
    }
    case "confess": {
      open(); put("nez", 33, D2, { face: "neutral", arms: "hang", look: -0.6 });
      put("sen", 4, D1, { face: t > 34 ? "talk" : "nervous", talk: E.talk(f), arms: [HOLD, REST], look: 0.5, sweat: true }); flower(D1, HOLD, -1);
      cam = C([KX - 0.14, 1.8, 3.0], [KX - 0.14, 1.4, -1.4], 52, null, null, 51); overlay = t > 34 ? tag("SEN") : null;
      break;
    }
    case "know": {
      open(); put("nez", 33, D2, { face: t > 55 ? "talk" : "happy", talk: E.talk(f), arms: "hold", look: -0.4 });
      cam = C([KX + 0.4, 1.8, 1.4], [KX + 0.5, 1.5, -1.7], 48, null, null, 46); overlay = t > 55 ? tag("NEZAHAT TEYZE") : null;
      break;
    }
    case "nine": {
      open(); put("nez", 33, D2, { face: "talk", talk: E.talk(f), arms: "count", look: -0.4 });
      cam = C([KX + 0.4, 1.8, 1.4], [KX + 0.5, 1.42, -1.7], 50, null, null, 48);
      const big = title(t < 56 ? "TORUN: “NİNE”" : "SEN: “BABAANNE”", 330, 92, t < 56 ? "#ffffff" : "#ffd86a"), tg = tag("NEZAHAT TEYZE"); overlay = (g, w) => { big(g, w); tg(g, w); };
      break;
    }
    case "why": {
      open(); put("nez", 33, D2, { face: "happy", arms: "hang", look: -0.6 });
      put("sen", 4, D1, { face: t < 38 ? "shock" : "talk", talk: E.talk(f), arms: [HOLD, REST], look: 0.5 }); flower(D1, HOLD, -1);
      cam = C([KX - 0.14, 1.8, 3.0], [KX - 0.14, 1.4, -1.4], 52, null, null, 51); overlay = t > 38 ? tag("SEN") : null;
      break;
    }
    case "lonely": {
      open(); const a = [KX - 0.42, 0, -1.3], b = [KX + 0.48, 0, -1.4];
      put("nez", 33, b, { face: t > 36 ? "talk" : "happy", talk: E.talk(f), arms: [OUT, REST], look: -0.5 });
      put("sen", 4, a, { face: t > 70 ? "happy" : "sad", arms: [HOLD, [30, 40]], look: 0.5, blush: true }); flower(a, HOLD, -1);
      if (t > 60) FX.push({ kind: "hearts", pos: [KX, 2.65, -1.3], size: 0.6, t: (t - 60) / 60 });
      cam = C([KX - 0.12, 1.8, 2.9], [KX - 0.12, 1.45, -1.4], 52, null, null, 51); overlay = t > 36 ? tag("NEZAHAT TEYZE") : null;
      break;
    }
    case "emre": {
      open(); const x = KX + 0.5 - X.span(t, 5, 50) * 0.1;
      put("emre", 41, [x, 0, -2.4 + X.span(t, 5, 50) * 1.2], { legs: t < 50 ? "walk" : "stand", phase: t / 16, face: t > 56 ? "talk" : "grin", talk: E.talk(f), arms: t > 56 ? "reach" : "hang", look: -0.4 });
      if (t > 95) FX.push({ kind: "stars", pos: [KX + 0.4, 2.6, -1.3], size: 0.8, t: t / 30 });
      cam = C([KX + 0.3, 1.8, 2.2], [KX + 0.4, 1.45, -1.4], 50, null, null, 48); overlay = t > 56 ? tag("EMRE") : null;
      break;
    }
    case "plates": {
      R.table.visible = true; R.sofa.visible = false;
      put("nez", 33, [NX, 0, -1.5], { face: "laugh", arms: "hang" }); put("emre", 41, [NX + 0.85, 0, -1.4], { face: "grin", arms: "hang", look: -0.4 }); put("sen", 4, [NX - 0.85, 0, -1.4], { face: "happy", arms: "hang", look: 0.4, blush: true });
      cam = C([NX, 2.3, 3.6], [NX, 1.3, -0.9], 54, [NX, 2.2, 3.2], [NX, 1.3, -0.9], 54);
      overlay = title("ÜÇ TABAK", 330, 96, "#ffd86a");
      break;
    }
    case "ask": {
      R.table.visible = true; R.sofa.visible = false;
      put("sen", 4, [NX - 0.1, 0, 0.3], { face: "smug", arms: "holdR", prop: PH, look: 0 });
      cam = C([NX, 1.85, 3.7], [NX - 0.05, 1.5, 0.3], 50, null, null, 48);
      overlay = title("SEN OLSAN\nO TELEFONU\nKAPATIR MIYDIN?\nYORUMLARA YAZ!", 220, 76, "#ffd86a");
      break;
    }
  }
  return { cam, light, dof, actors: A, fx: FX, flash, overlay, focusPt: cam.look };
}
