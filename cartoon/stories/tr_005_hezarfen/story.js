// Hezarfen Ahmed Çelebi'nin rivayet edilen uçuşu (Evliya Çelebi'ye göre, 17. yy) — cizgi-short, Türkçe sesli
export const meta = { fps: 30, frames: 1623, anchors: [14, 153, 222, 331, 493, 593, 698, 806, 941, 1032, 1208, 1299, 1429, 1511, 1571] };

const SHOTS = [[0, "hook"], [149, "name"], [218, "evliya"], [327, "okmeydani"], [489, "tower"], [589, "jump"], [694, "land"], [802, "sultan"], [937, "gold"],
  [1028, "fear"], [1204, "exile"], [1295, "expert"], [1425, "glider"], [1507, "legend"], [1567, "final"]];
const shotAt = (f) => { let i = 0; while (i < SHOTS.length - 1 && f >= SHOTS[i + 1][0]) i++; return { i, name: SHOTS[i][1], f0: SHOTS[i][0], t: f - SHOTS[i][0] }; };

const OK = 400, EV = -400, KO = 600, EX = -600; // Okmeydanı, Evliya'nın odası, köşk, uzman; İstanbul = merkez
const TOP = [-14, 20.6, -6], LAND = [26, 2.0, -4];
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
  const lines = txt.split("\n"); lines.forEach((l, i) => { g.lineWidth = 18 * k; g.strokeStyle = "#1d1622"; g.strokeText(l, w / 2, (y + i * size * 1.1) * k); g.fillStyle = col; g.fillText(l, w / 2, (y + i * size * 1.1) * k); }); g.restore();
};
const lerp3 = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
// süzülme yolu: k = 0..1, hafif kavis
const flight = (k) => { const p = lerp3(TOP, LAND, k); p[1] += Math.sin(k * Math.PI) * 4 - k * 0; return p; };

export function build(E) {
  const { S, T, THREE } = E;
  // ---- İstanbul: Galata, Boğaz, Üsküdar (merkez) ----
  S.water({ size: 300, y: -0.3, col: "#3f8fd0" });
  const land = (x0, x1, z0, z1, col) => E.box(x1 - x0, 1.2, z1 - z0, E.mat(col, { map: T.grass(col) }), [(x0 + x1) / 2, -0.9, (z0 + z1) / 2]);
  land(-90, -8, -80, 14, "#7fae5f"); land(20, 110, -80, 14, "#86b860");
  S.row(-60, -20, -12, { seed: 3, d: 6 }); S.row(-52, -18, -24, { seed: 9, d: 6 });
  S.row(30, 70, -12, { seed: 5, d: 6 }); S.row(36, 76, -24, { seed: 12, d: 6 });
  const gt = E.group(null, [TOP[0], 0, TOP[2]]); R.galata = gt;
  const stone = E.mat("#d9c9a8", { map: T.stone("#d9c9a8") });
  E.cyl(2.4, 2.7, 19, stone, [0, 0, 0], { parent: gt, seg: 20 });
  E.cyl(2.9, 2.9, 0.4, E.mat("#8a6a46"), [0, 18.6, 0], { parent: gt, seg: 20 });
  E.cyl(2.3, 2.3, 2.0, E.mat("#efe3cc"), [0, 19, 0], { parent: gt, seg: 20 });
  E.cone(2.7, 5.5, E.mat("#4a5a7a"), [0, 21, 0], { parent: gt, seg: 20 });
  for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2; E.box(0.5, 1.2, 0.1, E.mat("#2b3a5a"), [Math.sin(a) * 2.42, 12 + (i % 2) * 3, Math.cos(a) * 2.42], { parent: gt, rot: [0, a, 0] }); }
  E.label(T.sign("GALATA KULESİ", { bg: "#2b2633", fg: "#ffd86a", border: "#ffd86a", size: 120 }), 4.4, 0.8, [TOP[0], 8, TOP[2] + 2.8]);
  E.label(T.sign("ÜSKÜDAR · DOĞANCILAR", { bg: "#2b2633", fg: "#ffd86a", border: "#ffd86a", size: 100 }), 5.6, 0.85, [LAND[0] + 3, 3.4, LAND[2] - 2.2]);
  E.box(1.0, 2.5, 0.3, E.mat("#8a6a46"), [LAND[0] + 3, 0.3, LAND[2] - 2.3]);
  for (const [x, z] of [[-30, -5], [-24, 8], [36, -4], [44, 6], [22, 8]]) S.tree(x, z, { type: "cypress", s: 1.6, col: "#3f7a4a" });
  // kubbeler (ufukta)
  for (const [x, z, r] of [[-40, -40, 6], [-28, -50, 8], [50, -45, 6]]) { E.cyl(r, r, 4, E.mat("#efe3cc"), [x, 0, z], { seg: 20 }); E.sphere(r, E.mat("#8a9ab0"), [x, 4, z], { seg: 20 }); E.cyl(0.6, 0.8, r * 3, E.mat("#efe3cc"), [x + r + 2, 0, z], { seg: 10 }); E.cone(0.9, 2.4, E.mat("#8a9ab0"), [x + r + 2, r * 3, z], { seg: 10 }); }
  S.hills({ z: -110, col: "#7fae5f" }); S.clouds({ n: 7, z: -130, y: 48 });
  R.ship = E.group(null, [10, 0, 30]);
  R.ship.add(S.boat(0, 0, { col: "#8a4a2a", s: 1.6 }));
  E.cyl(0.12, 0.12, 6, E.mat("#6b4428"), [0, 1.2, 0], { parent: R.ship, seg: 8 });
  E.plane(3.2, 3.4, E.mat("#f4efe4", { side: THREE.DoubleSide }), [0, 4.2, 0.1], { parent: R.ship });
  E.label(T.sign("CEZAYİR", { bg: "#b8262e", fg: "#ffffff", border: "#ffffff", size: 160 }), 2.2, 0.7, [0, 4.5, 0.2], { parent: R.ship });
  // ---- Okmeydanı (x = OK) ----
  E.ground(T.grass("#8cbf6a"), 200, 0.2, [OK, 0.01, 0]);
  S.signpost(OK + 3, -2.5, "OKMEYDANI", { bg: "#2b2633", fg: "#ffd86a", border: "#ffd86a", size: 130, w: 2.6 });
  for (const [x, z] of [[-8, -10], [-3, -14], [6, -12], [10, -8]]) S.tree(OK + x, z, { s: 1.2 });
  E.box(1.2, 1.6, 1.2, E.mat("#d9c9a8", { map: T.stone("#d9c9a8") }), [OK - 2.8, 0, -3.5]);
  S.hills({ z: -60, col: "#8cbf6a", seed: 3 });
  // ---- Evliya'nın odası (x = EV) ----
  E.ground(T.planks("#9a6a3a"), 30, 0.4, [EV, -0.015, 0]);
  S.room({ x: EV, w: 8, d: 6, h: 6, wall: T.wallpaper("#c9a46a", "#b9945a", "diamond"), floor: T.planks("#9a6a3a"), floorRep: 0.4, window: true, door: false });
  S.table(EV, -1.3, { w: 2.2, d: 1.0, col: "#6b4428", h: 0.7 }); S.rug(EV, -0.3, 5, 3, "#a8343e");
  E.box(0.7, 0.12, 0.5, E.mat("#8a3a3a"), [EV - 0.4, 0.7, -1.3]); E.box(0.6, 0.02, 0.45, E.mat("#f4efe4"), [EV + 0.4, 0.7, -1.3]);
  E.label(T.sign("SEYAHATNAME", { bg: "#2b2633", fg: "#ffd86a", border: "#ffd86a", size: 140 }), 3, 0.6, [EV, 3.0, -2.93]);
  S.hangLamp(EV, 6, -0.8, { col: "#c9a24a", i: 8 });
  // ---- köşk (x = KO) ----
  E.plane(300, 300, E.mat("#ffffff", { map: (() => { const t = T.water("#3f8fd0").clone(); t.needsUpdate = true; t.repeat.set(30, 30); return t; })() }), [KO, -0.3, 0], { rot: [-Math.PI / 2, 0, 0] });
  E.box(10, 0.5, 8, E.mat("#efe3cc", { map: T.marble("#efe3cc") }), [KO, -0.3, -1]);
  for (const [x, z] of [[-4, -4.5], [4, -4.5], [-4, 2.5], [4, 2.5]]) E.cyl(0.25, 0.25, 4.6, E.mat("#efe3cc"), [KO + x, 0.2, z], { seg: 12 });
  E.box(10, 0.5, 8, E.mat("#b8262e"), [KO, 4.8, -1]); E.cone(6.5, 2.4, E.mat("#4a5a7a"), [KO, 5.3, -1], { seg: 4, rot: [0, Math.PI / 4, 0] });
  E.box(9, 0.6, 0.15, E.mat("#c9a24a"), [KO, 0.2, -4.6]);
  E.label(T.sign("SARAYBURNU · SİNAN PAŞA KÖŞKÜ", { bg: "#2b2633", fg: "#ffd86a", border: "#ffd86a", size: 80 }), 5.4, 0.55, [KO, 4.1, 2.8]);
  for (const x of [-12, 12, -20, 22]) S.tree(KO + x, -10, { type: "cypress", s: 1.6, col: "#3f7a4a" });
  // ---- uzman (x = EX) ----
  E.ground(T.planks("#a8743f"), 30, 0.4, [EX, -0.015, 0]);
  S.room({ x: EX, w: 8, d: 6, h: 6, wall: T.wallpaper("#d9e3f0", "#c9d3e0", "stripe"), floor: T.planks("#a8743f"), floorRep: 0.4, window: false, door: false });
  E.box(4.4, 2.2, 0.1, E.mat("#2f4a3a"), [EX, 0.9, -2.9]);
  E.label(T.sign("KOL GÜCÜYLE\nUÇMAK?", { bg: "#2f4a3a", fg: "#ffffff", border: null, size: 150 }), 3.8, 1.6, [EX, 2.0, -2.82]);
  S.shelf(EX + 3, -2.7, { seed: 8 });
  // ---- karakterler ----
  const hz = { skin: "#e9c3a0", shirt: "#f4efe4", dress: "#2f6f8a", jacket: "#2f6f8a", hat: "turban", hatCol: "#f4efe4", hatBand: "#b8262e", beard: "#3a2a20", moustache: "#3a2a20", seed: 9, belt: "#c9a24a" };
  E.actor("hez", hz);
  E.actor("hezW", { ...hz, wings: true, wingCol: "#efe3cc", wingTip: "#8a6a46" }, { wide: 1.7 });
  E.actor("evl", { skin: "#f2d6b8", shirt: "#f4efe4", dress: "#5d7a3a", jacket: "#5d7a3a", hat: "turban", hatCol: "#ffffff", beard: "#8a8a8a", moustache: "#8a8a8a", seed: 21 });
  E.actor("mur", { skin: "#f2d6b8", shirt: "#f4efe4", dress: "#7a2a5a", jacket: "#7a2a5a", hat: "kavuk", hatCol: "#ffffff", hatBand: "#c9a24a", beard: "#1d1622", moustache: "#1d1622", seed: 33, build: "stout", belt: "#c9a24a" });
  E.actor("exp", { shirt: "#f4f1ea", jacket: "#3f5f8a", tie: "#b8262e", glasses: true, hair: "short", hairCol: "#6a4a2a", seed: 44, skin: "#f6dcc0" });
  const sh = ["#3f6fb5", "#8c3b4a", "#5d7a3a", "#b5653f"];
  for (let i = 0; i < 4; i++) E.actor("c" + i, { shirt: sh[i], dress: sh[(i + 1) % 4], hat: i % 2 ? "fez" : "turban", hatCol: i % 2 ? "#b8262e" : "#f4efe4", moustache: i % 2 ? "#2a1d16" : null, seed: 60 + i, skin: ["#f2d6b8", "#e9c3a0"][i % 2] });
}

export function frame(f, E) {
  const X = E.X, sh = shotAt(f), t = sh.t, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  let cam, light = "day", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  const pulse = (f0, n = 6) => Math.max(0, 1 - Math.abs(f - f0) / n);
  const flyer = (p, o = {}) => A.push({ id: "hezW", pos: p, roll: o.roll ?? -0.25, blob: false, st: st(9, { face: o.face || "grin", arms: o.arms || "hold", flap: o.flap ?? 20 + 25 * Math.sin(f / 3), legs: "stand" }) });
  R.ship.position.set(10, 0, 30);

  switch (sh.name) {
    case "hook": {
      light = "golden";
      const k = X.span(f, 0, 149) * 0.55 + 0.15, p = flight(k);
      flyer(p, { flap: 10 + 6 * Math.sin(f / 6), face: "laugh" });
      cam = E.camAt(f, [{ f: 0, pos: [p[0] - 2, p[1] + 1.0, p[2] + 9], look: p, fov: 56 }], { creep: 0.3 });
      cam.look = [p[0] + 0.3, p[1] + 0.6, p[2]];
      focusPt = [p[0], 0, p[2]];
      break;
    }
    case "name": {
      A.push({ id: "hez", pos: [OK, 0, 0], st: st(9, { face: "smug", arms: "hip", look: 0.2 }) });
      cam = E.camAt(f, [{ f: 149, pos: [OK + 0.4, 1.7, 3.4], look: [OK, 1.4, 0], fov: 46 }, { f: 222, pos: [OK + 0.3, 1.7, 3.0], look: [OK, 1.4, 0], fov: 44 }]);
      overlay = nameCard("Hezarfen Ahmed Çelebi", "17. yüzyıl · İstanbul");
      dof = { focus: [OK, 1.6, 0], amount: 7 };
      break;
    }
    case "evliya": {
      light = "interior";
      A.push({ id: "evl", pos: [EV - 0.2, 0, -0.5], st: st(21, { face: "talk", talk: E.talk(f), arms: "hold", look: 0.3, prop: { kind: "pen", hand: "r" } }) });
      if (f >= 260) FX.push({ kind: "idea", pos: [EV + 0.7, 2.4, -0.4], size: 0.6, t: (f - 260) / 30 });
      cam = E.camAt(f, [{ f: 218, pos: [EV + 0.3, 1.8, 3.0], look: [EV, 1.5, -0.8], fov: 50 }, { f: 331, pos: [EV + 0.2, 1.75, 2.4], look: [EV, 1.55, -0.8], fov: 48 }]);
      overlay = f >= 240 ? nameCard("Evliya Çelebi", "gezgin · Seyahatname'nin yazarı") : null;
      dof = { focus: [EV, 1.5, -0.6], amount: 5 };
      break;
    }
    case "okmeydani": {
      const hop = Math.max(0, Math.sin(t / 14)) * 1.1;
      A.push({ id: "hezW", pos: [OK - 0.2 + t * 0.006, hop, -0.4], blob: hop < 0.1, roll: hop > 0.3 ? -0.15 : 0, st: st(9, { face: hop > 0.3 ? "laugh" : "determined", arms: "hold", flap: 20 + 35 * Math.sin(f / 3), legs: "stand" }) });
      FX.push({ kind: "lines", pos: [OK - 1.8, 1.6, -0.2], size: 0.8, t: t / 30 });
      if (hop < 0.1) FX.push({ kind: "dust", pos: [OK, 0.2, -0.2], size: 0.7, t: (t % 40) / 30 });
      for (let i = 0; i < 2; i++) A.push({ id: "c" + i, pos: [OK + 2.4 + i * 0.9, 0, -1.6 - i * 0.5], st: st(60 + i, { face: "wow", arms: i ? "point" : "up", look: -0.5 }) });
      cam = E.camAt(f, [{ f: 327, pos: [OK + 0.4, 2.0, 6.4], look: [OK + 0.6, 1.7, -0.6], fov: 54 }, { f: 493, pos: [OK + 0.8, 2.0, 5.6], look: [OK + 0.9, 1.8, -0.6], fov: 52 }]);
      overlay = bigText("defalarca deneme", 330, "#ffffff", 90);
      dof = { focus: [OK, 1.5, -0.4], amount: 3 }; focusPt = [OK, 0, 0];
      break;
    }
    case "tower": {
      const p = [TOP[0] + 1.6, TOP[1] - 1.5, TOP[2] + 2.2];
      A.push({ id: "hezW", pos: p, blob: false, st: st(9, { face: "determined", arms: "hold", flap: 15, legs: "stand" }) });
      cam = E.camAt(f, [{ f: 489, pos: [TOP[0] + 6, 4, TOP[2] + 16], look: [TOP[0], 15, TOP[2]], fov: 56 }, { f: 593, pos: [TOP[0] + 5, 17, TOP[2] + 9], look: [p[0], p[1] + 1, p[2]], fov: 46 }]);
      FX.push({ kind: "lines", pos: [p[0] + 1.5, p[1] + 1.4, p[2]], size: 0.8, t: t / 30 });
      focusPt = [TOP[0], 15, TOP[2]];
      break;
    }
    case "jump": {
      light = "day";
      const k = X.span(f, 600, 694) * 0.45, p = flight(k);
      if (f < 600) { p[0] = TOP[0] + 1.6; p[1] = TOP[1] - 1.5; p[2] = TOP[2] + 2.2; }
      flyer(p, { face: f < 610 ? "scared" : "laugh", flap: 10 + 30 * Math.sin(f / 2.5), roll: -0.3 });
      FX.push({ kind: "lines", pos: [p[0] - 1.6, p[1] + 1, p[2]], size: 1.0, t: t / 30 });
      cam = { pos: [p[0] - 3, p[1] + 1.2, p[2] + 7.5], look: [p[0] + 0.2, p[1] + 0.8, p[2]], fov: 52 };
      focusPt = [p[0], 0, p[2]];
      break;
    }
    case "land": {
      const k = 0.45 + X.span(f, 694, 760) * 0.55, p = flight(k), down = f >= 760;
      if (down) { p[0] = LAND[0]; p[1] = LAND[1] - 1.4; p[2] = LAND[2]; }
      if (down) A.push({ id: "hezW", pos: [LAND[0], 0.3, LAND[2]], st: st(9, { face: "laugh", arms: "cheer", flap: 5, legs: "stand" }) });
      else flyer(p, { face: "grin", flap: 8 + 10 * Math.sin(f / 4), roll: -0.2 });
      if (down) FX.push({ kind: "dust", pos: [LAND[0], 0.5, LAND[2] + 0.3], size: 1.2, t: (f - 760) / 30 }, { kind: "stars", pos: [LAND[0], 3.0, LAND[2]], size: 0.9, t: (f - 760) / 30 });
      cam = down ? E.camAt(f, [{ f: 760, pos: [LAND[0] + 0.8, 2.2, LAND[2] + 7.5], look: [LAND[0] + 1.2, 1.8, LAND[2]], fov: 50 }]) : { pos: [p[0] - 2, p[1] + 1.4, p[2] + 9], look: [p[0] + 0.2, p[1] + 0.6, p[2]], fov: 54 };
      flash = pulse(760, 4) * 0.4; focusPt = [p[0], 0, p[2]];
      break;
    }
    case "sultan": {
      A.push({ id: "mur", pos: [KO - 0.4, 0, -1.6], st: st(33, { face: f < 860 ? "wow" : "shock", arms: f < 860 ? "hang" : "point", look: -0.3 }) });
      if (f >= 860) FX.push({ kind: "exclaim", pos: [KO - 0.4, 2.9, -1.6], size: 0.8, t: (f - 860) / 30 });
      cam = E.camAt(f, [{ f: 802, pos: [KO + 1.0, 1.7, 3.6], look: [KO - 0.3, 1.3, -1.6], fov: 50 }, { f: 941, pos: [KO + 0.8, 1.6, 3.0], look: [KO - 0.3, 1.3, -1.6], fov: 48 }]);
      overlay = f >= 830 ? nameCard("IV. Murad", "Osmanlı padişahı") : null;
      dof = { focus: [KO - 0.4, 1.7, -1.6], amount: 5 };
      break;
    }
    case "gold": {
      const give = f >= 970;
      A.push({ id: "mur", pos: [KO - 1.0, 0, -1.8], st: st(33, { face: "happy", arms: give ? "present" : "hold", look: 0.5, prop: give ? null : { kind: "bag", hand: "r" } }) });
      A.push({ id: "hez", pos: [KO + 0.9, 0, -1.4], st: st(9, { face: give ? "laugh" : "wow", arms: give ? "cheer" : "reach", look: -0.5, prop: give ? { kind: "bag", hand: "r" } : null }) });
      if (give) FX.push({ kind: "money", pos: [KO, 2.6, -1.6], size: 0.9, t: (f - 970) / 30 });
      cam = E.camAt(f, [{ f: 937, pos: [KO, 1.9, 3.8], look: [KO, 1.3, -1.6], fov: 54 }, { f: 1032, pos: [KO, 1.85, 3.4], look: [KO, 1.3, -1.6], fov: 54 }]);
      overlay = f >= 990 ? bigText("1 KESE ALTIN", 360) : null;
      dof = { focus: [KO, 1.5, -1.6], amount: 4 };
      break;
    }
    case "fear": {
      const k = f >= 1110;
      A.push({ id: "mur", pos: [KO - 0.7, 0, -1.8], st: st(33, { face: k ? "angry" : "think", arms: k ? "point" : "chin", talk: E.talk(f), look: 0.5 }) });
      A.push({ id: "hez", pos: [KO + 0.9, 0, -1.4], st: st(9, { face: k ? "scared" : "nervous", arms: k ? "shrug" : "hold", look: -0.5, sweat: k, prop: { kind: "bag", hand: "r" } }) });
      if (k) FX.push({ kind: "anger", pos: [KO - 0.7, 2.9, -1.8], size: 0.7, t: (f - 1110) / 30 }, { kind: "sweat", pos: [KO + 0.9, 2.6, -1.4], size: 0.6, t: (f - 1110) / 30 });
      cam = E.camAt(f, [{ f: 1028, pos: [KO + 0.1, 1.8, 3.8], look: [KO + 0.1, 1.3, -1.6], fov: 54 }, { f: 1208, pos: [KO + 0.1, 1.75, 3.0], look: [KO + 0.1, 1.35, -1.7], fov: 54 }]);
      dof = { focus: [KO, 1.6, -1.6], amount: 5 };
      break;
    }
    case "exile": {
      light = "golden";
      const x = X.keyed(f, [[1204, 10], [1299, -6]]);
      R.ship.position.set(x, Math.sin(f / 10) * 0.1, 30); R.ship.rotation.set(0, 0, Math.sin(f / 14) * 0.03);
      A.push({ id: "hez", pos: [x + 1.2, 1.1, 30.6], blob: false, st: st(9, { face: "sad", arms: "hang", look: 0.3 }) });
      cam = E.camAt(f, [{ f: 1204, pos: [x + 2, 2.6, 39], look: [x + 0.5, 2.6, 30], fov: 50 }], { creep: 0.2 });
      cam.pos = [x + 2, 2.6, 39]; cam.look = [x + 0.5, 2.8, 30];
      overlay = nameCard("Cezayir'e sürgün", "Evliya Çelebi'nin anlatımına göre");
      focusPt = [x, 0, 30];
      break;
    }
    case "expert": {
      light = "interior";
      A.push({ id: "exp", pos: [EX + 0.9, 0, -0.8], st: st(44, { face: f < 1350 ? "think" : "determined", arms: f < 1350 ? "chin" : "point", look: -0.5 }) });
      if (f >= 1350) FX.push({ kind: "cross", pos: [EX - 0.9, 3.4, -2.6], size: 0.9, t: (f - 1350) / 30 });
      cam = E.camAt(f, [{ f: 1295, pos: [EX + 0.4, 1.9, 4.0], look: [EX + 0.2, 1.8, -1.6], fov: 54 }, { f: 1429, pos: [EX + 0.4, 1.9, 3.4], look: [EX + 0.2, 1.8, -1.6], fov: 52 }]);
      overlay = nameCard("Bazı uzmanlara göre", "kanat çırparak uçmak imkânsız");
      flash = pulse(1350, 4) * 0.3; dof = { focus: [EX, 1.8, -1.6], amount: 3 };
      break;
    }
    case "glider": {
      const k = 0.3 + X.span(f, 1425, 1511) * 0.3, p = flight(k);
      flyer(p, { face: "happy", flap: 2, roll: -0.12, arms: "hold" });
      FX.push({ kind: "lines", pos: [p[0] - 1.8, p[1] + 1, p[2]], size: 1.0, t: t / 30 });
      cam = { pos: [p[0] - 1.5, p[1] + 1.0, p[2] + 8], look: [p[0] + 0.2, p[1] + 0.5, p[2]], fov: 54 };
      overlay = bigText("PLANÖR GİBİ\nSÜZÜLMEK?", 300, "#ffffff", 100);
      focusPt = [p[0], 0, p[2]];
      break;
    }
    case "legend": {
      light = "golden";
      const k = 0.55 + X.span(f, 1507, 1571) * 0.15, p = flight(k);
      flyer(p, { face: "grin", flap: 12 + 18 * Math.sin(f / 3), roll: -0.2 });
      FX.push({ kind: "question", pos: [p[0] + 1.2, p[1] + 2.6, p[2]], size: 1.0, t: t / 30 });
      cam = { pos: [p[0] - 4, p[1] + 2, p[2] + 12], look: [p[0], p[1] - 0.5, p[2]], fov: 56 };
      focusPt = [p[0], 0, p[2]];
      break;
    }
    case "final": {
      A.push({ id: "hezW", pos: [OK, 0, 0], st: st(9, { face: "sly", arms: "point", look: 0, flap: 25 }) });
      cam = E.camAt(f, [{ f: 1567, pos: [OK + 0.2, 1.75, 3.6], look: [OK, 1.6, 0], fov: 50 }, { f: 1623, pos: [OK + 0.1, 1.75, 3.0], look: [OK, 1.65, 0], fov: 48 }]);
      if (f >= 1580) FX.push({ kind: "stars", pos: [OK, 2.9, 0], size: 0.8, t: (f - 1580) / 30 });
      overlay = bigText("SENCE?", 380);
      dof = { focus: [OK, 1.6, 0], amount: 6 };
      break;
    }
  }
  return { cam, light, dof, actors: A, fx: FX, flash, overlay, focusPt };
}
