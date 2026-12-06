// Ya mahalle bakkalı herkesin borç defterini yaksaydı? — "Ya … olsaydı?" serisi, cizgi-short, Türkçe sesli
export const meta = { fps: 30, frames: 1896, anchors: [14, 132, 232, 345, 455, 571, 695, 838, 978, 1038, 1078, 1234, 1308, 1442, 1550, 1624, 1788] };

const SHOTS = [[0, "hook"], [128, "corner"], [228, "debts"], [341, "book"], [451, "student"], [567, "never"], [691, "closing"], [834, "gather"], [974, "holds"],
  [1034, "silent"], [1074, "burn"], [1230, "confused"], [1304, "envelopes"], [1438, "anon"], [1546, "tears"], [1620, "library"], [1784, "ask"]];
const shotAt = (f) => { let i = 0; while (i < SHOTS.length - 1 && f >= SHOTS[i + 1][0]) i++; return { i, name: SHOTS[i][1], f0: SHOTS[i][0], t: f - SHOTS[i][0] }; };

const MX = 0, IX = 100, NX = 400; // mahalle köşesi, dükkân içi, defter yakın çekim
let R = {};

const ff = () => `CizgiFont, Nunito, sans-serif`;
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
function canvasTex(THREE, w, h, draw) {
  const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export function build(E) {
  const { S, T, THREE } = E;
  // ---- mahalle köşesi (x = MX) ----
  E.ground(T.grass("#86b860"), 200, 0.2, [MX, -0.02, 0]);
  S.street({ x: MX, len: 100, width: 7, z: 3.2 });
  E.box(40, 0.2, 9, E.mat("#d8ccb4", { map: T.stone("#d8ccb4") }), [MX, -0.1, -3.5]);
  R.shop = S.building(MX, -7, { w: 9, d: 6, floors: 2, fh: 3.2, wall: "#f1e3c6", roof: "#c4553f", cols: 3, awning: "#2f7a4a", door: true });
  E.label(T.sign("HASAN BAKKAL", { bg: "#2f7a4a", fg: "#ffffff", border: "#ffd86a", size: 140 }), 4.2, 0.8, [MX, 3.7, -3.95]);
  R.closeSign = E.label(T.sign("BAKKAL\nKAPANIYOR", { bg: "#f4efe4", fg: "#b8262e", border: "#2b2633", size: 120 }), 1.4, 0.9, [MX + 2.4, 1.6, -3.92]);
  S.row(MX - 45, MX - 6, -7, { seed: 3, d: 6 }); S.row(MX + 6, MX + 45, -7, { seed: 8, d: 6 });
  for (const x of [-7, 7]) { S.tree(MX + x, -2.6, { s: 0.9 }); S.lamp(MX + x + 1.5, -2.4, { on: true }); }
  for (let i = 0; i < 3; i++) S.crate(MX - 3.2 + i * 0.95, -3.4, 0.7);
  // kova + ateş
  R.bucket = E.group(null, [MX, 0, -1.4]);
  E.cyl(0.38, 0.3, 0.6, E.mat("#9aa4ae", { map: T.metal("#9aa4ae") }), [0, 0, 0], { parent: R.bucket, seg: 16 });
  R.fire = E.group(R.bucket, [0, 0.55, 0]);
  R.flames = [["#ff6a2a", 0.32, 0.9], ["#ffb43a", 0.22, 0.7], ["#ffe680", 0.12, 0.45]].map(([c, r, h], i) => E.cone(r, h, E.mat(c, { emissive: c, glow: 1.6 }), [0, 0, 0], { parent: R.fire, seg: 10 }));
  R.fireLight = new THREE.PointLight(0xffa050, 0, 8); R.fireLight.position.set(0, 1.2, 0); R.bucket.add(R.fireLight);
  R.ledger = E.box(0.36, 0.06, 0.5, E.mat("#8a3a3a"), [MX - 0.1, 1.2, -1.2]);
  // zarf yığını
  R.env = E.group(null, [MX, 0.1, -2.9]); R.env.scale.setScalar(1.6);
  for (let i = 0; i < 26; i++) { const e = E.box(0.36, 0.03, 0.24, E.mat(i % 4 ? "#f4efe4" : "#e9dcc0"), [((i * 37) % 11 - 5) * 0.09, 0.03 + Math.floor(i / 7) * 0.035, ((i * 17) % 7 - 3) * 0.08], { parent: R.env }); e.rotation.y = (i * 0.7) % 1.6; }
  S.clouds({ n: 6, z: -120, y: 40 });
  // ---- dükkân içi (x = IX) ----
  E.ground(T.tiles("#e9dcc0", "#b9a888", 6), 30, 0.25, [IX, -0.015, 0]);
  S.room({ x: IX, w: 8, d: 6, h: 6, wall: T.wallpaper("#efe3c4", "#e4d6b2", "stripe"), floor: T.tiles("#e9dcc0", "#b9a888", 6), floorRep: 0.3, window: true, door: false });
  S.counter(IX + 0.8, -1.4, { w: 3.0 });
  R.grocery = E.group(null, [IX, 0, 0]);
  for (let s = 0; s < 3; s++) { E.box(3.4, 0.06, 0.5, E.mat("#8a5a36"), [-1.6, 0.8 + s * 0.6, -2.7], { parent: R.grocery }); for (let i = 0; i < 10; i++) E.box(0.22, 0.32, 0.22, E.mat(["#e8a33c", "#b8262e", "#3f6fb5", "#5d7a3a", "#f4efe4"][(i + s) % 5]), [-3.1 + i * 0.32, 0.86 + s * 0.6, -2.7], { parent: R.grocery }); }
  for (let i = 0; i < 4; i++) E.sphere(0.32, E.mat("#d9bf8f"), [-3 + i * 0.7, 0.3, -1.9], { parent: R.grocery, scale: [1, 1.1, 0.9] });
  E.cyl(0.18, 0.2, 0.3, E.mat("#c9a24a"), [IX + 1.6, 1.12, -1.3], { seg: 12 });
  R.ledger2 = E.box(0.4, 0.06, 0.55, E.mat("#8a3a3a"), [IX + 0.4, 1.17, -1.2]);
  R.library = E.group(null, [IX, 0, 0]);
  for (const x of [-2.6, -0.9, 2.6]) S.shelf(IX + x, -2.7, { seed: Math.round(x * 3 + 9), parent: R.library });
  R.libSign = E.label(T.sign("MAHALLE KÜTÜPHANESİ", { bg: "#2f7a4a", fg: "#ffffff", border: "#ffd86a", size: 100 }), 3.4, 0.6, [IX, 3.3, -2.93]);
  E.box(2.4, 0.08, 1.0, E.mat("#c79a5b"), [IX - 0.4, 0.6, -0.6], { parent: R.library });
  S.hangLamp(IX, 6, -1, { col: "#e9c87a", i: 8 });
  // ---- defter sayfası (x = NX) ----
  const btex = canvasTex(THREE, 512, 512, (bg) => { bg.fillStyle = "#cfe0c8"; bg.fillRect(0, 0, 512, 512); bg.fillStyle = "#bfd4b6"; for (let i = 0; i < 24; i++) { const a = (i / 24) * Math.PI * 2; bg.beginPath(); bg.moveTo(256, 256); bg.lineTo(256 + 600 * Math.cos(a), 256 + 600 * Math.sin(a)); bg.lineTo(256 + 600 * Math.cos(a + 0.13), 256 + 600 * Math.sin(a + 0.13)); bg.fill(); } });
  E.plane(30, 30, E.flat("#ffffff", { map: btex, fog: false }), [NX, 0, -6], { noink: true, noShadow: true });
  R.page = E.plane(2.2, 2.9, E.flat("#ffffff", { map: canvasTex(THREE, 660, 870, (g, w, h) => {
    g.fillStyle = "#f6efd8"; g.fillRect(0, 0, w, h); g.strokeStyle = "#9fc4e6"; g.lineWidth = 3; for (let y = 150; y < h; y += 70) { g.beginPath(); g.moveTo(30, y); g.lineTo(w - 30, y); g.stroke(); }
    g.strokeStyle = "#e07a7a"; g.beginPath(); g.moveTo(80, 0); g.lineTo(80, h); g.stroke();
    g.fillStyle = "#2b2633"; g.font = "900 64px CizgiFont, Nunito, sans-serif"; g.fillText("VERESİYE", 110, 100);
    g.font = "700 40px CizgiFont, Nunito, sans-serif"; g.fillStyle = "#2f3f8a";
    [["Ayşe Hanım", "1 süt"], ["Kemal Bey", "2 ekmek"], ["Fatma Teyze", "1 kutu mama"], ["Mehmet", "çay, şeker"], ["Öğrenci (sen)", "3 ekmek"], ["Zeynep", "1 defter"], ["Ali Usta", "yağ"], ["Selin", "1 süt"], ["Hüseyin", "un"], ["Elif", "2 yumurta"]]
      .forEach(([n, x], i) => { g.fillStyle = i === 4 ? "#b8262e" : "#2f3f8a"; g.fillText(n, 100, 140 + i * 70 + 50); g.fillText(x, 390, 140 + i * 70 + 50); });
  }), side: THREE.DoubleSide, fog: false }), [NX, 0, 0], { noShadow: true });
  // ---- karakterler ----
  E.actor("hasan", { shirt: "#f4f1ea", apron: "#3f6fb5", hair: "part", hairCol: "#d8d8d8", moustache: "#d8d8d8", glasses: true, hat: "cap", hatCol: "#5a4a3a", seed: 14, skin: "#f2d6b8", build: "stout" });
  E.actor("sen", { shirt: "#e8a33c", hair: "spiky", hairCol: "#2a1d16", seed: 4, skin: "#f2d6b8" });
  E.actor("genc", { shirt: "#e8a33c", hair: "spiky", hairCol: "#2a1d16", seed: 4, skin: "#f2d6b8", build: "kid" });
  const sh = ["#3f6fb5", "#8c3b4a", "#5d7a3a", "#b5653f", "#7b5ac9", "#c2843a", "#2f7a7a", "#b8466a"];
  for (let i = 0; i < 8; i++) E.actor("c" + i, { shirt: sh[i], dress: i % 3 === 1 ? sh[(i + 3) % 8] : null, jacket: i % 4 === 0 ? "#4a4a55" : null, hair: i % 2 ? "long" : i % 3 === 0 ? "bun" : "short", hairCol: ["#2a1d16", "#6a4a2a", "#9a9a9a"][i % 3], hat: i === 2 ? "cap" : null, moustache: i === 4 ? "#3a2a20" : null, seed: 60 + i, skin: ["#f6dcc0", "#e9c3a0", "#d9a98a"][i % 3], build: i === 6 ? "kid" : i === 3 ? "stout" : "adult" });
  for (let i = 0; i < 3; i++) E.actor("k" + i, { shirt: ["#e04848", "#3f8a4a", "#e8c45a"][i], hair: i === 1 ? "long" : "short", hairCol: "#2a1d16", build: "kid", seed: 90 + i, skin: ["#f6dcc0", "#e9c3a0", "#d9a98a"][i] });
}

export function frame(f, E) {
  const X = E.X, sh = shotAt(f), t = sh.t, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  let cam, light = "day", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  const pulse = (f0, n = 6) => Math.max(0, 1 - Math.abs(f - f0) / n);
  R.bucket.visible = false; R.fire.visible = false; R.fireLight.intensity = 0; R.ledger.visible = false; R.env.visible = false; R.closeSign.visible = false;
  R.grocery.visible = true; R.library.visible = false; R.libSign.visible = false; R.ledger2.visible = true;
  const fire = (k = 1) => { R.bucket.visible = R.fire.visible = true; R.fireLight.intensity = 3 * k; R.flames.forEach((m, i) => { m.scale.set(k, k * (0.8 + 0.3 * Math.sin(f / 2 + i * 2)), k); m.rotation.y = f / 10 + i; }); };
  const crowd = (face = "neutral", arms = "hang", n = 8) => {
    const P = [[-3.0, 0.2], [-2.0, 0.9], [-1.1, 0.4], [1.1, 0.4], [2.0, 0.9], [3.0, 0.2], [-0.6, 1.4], [0.7, 1.4]];
    for (let i = 0; i < n; i++) { const [x, z] = P[i]; A.push({ id: "c" + i, pos: [MX + x, 0, z], st: st(60 + i, { face: typeof face === "function" ? face(i) : face, arms: typeof arms === "function" ? arms(i) : arms, look: x > 0 ? -0.4 : 0.4 }) }); }
  };
  const hasan = (pos, o) => A.push({ id: "hasan", pos, st: st(14, o) });

  switch (sh.name) {
    case "hook": {
      light = "golden"; fire(1);
      hasan([MX + 0.9, 0, -1.6], { face: "happy", arms: "present", look: -0.5 });
      crowd("wow", (i) => (i % 2 ? "up" : "hang"), 6); A.splice(-4, 2);
      cam = E.camAt(f, [{ f: 0, pos: [MX + 0.4, 1.9, 6.4], look: [MX + 0.4, 1.2, -1.2], fov: 56 }, { f: 132, pos: [MX + 0.4, 1.8, 5.6], look: [MX + 0.4, 1.2, -1.2], fov: 54 }]);
      overlay = title("YA BAKKAL\nBORÇ DEFTERİNİ\nYAKSAYDI?", 250, 84, "#ffd86a");
      dof = { focus: [MX, 1, -1.2], amount: 3 };
      break;
    }
    case "corner": {
      for (let i = 0; i < 3; i++) A.push({ id: "c" + i, pos: [MX - 5 + i * 3.5 + X.keyed(f, [[128, 0], [232, 1.6]]) * (i % 2 ? -1 : 1), 0, 1.2 + i * 0.5], st: st(60 + i, { legs: "walk", phase: t / 20 + i, face: "happy", arms: "hang" }) });
      cam = E.camAt(f, [{ f: 128, pos: [MX - 3, 3.2, 14], look: [MX, 3, -4], fov: 54 }, { f: 232, pos: [MX - 1, 2.8, 11], look: [MX, 3, -4], fov: 52 }]);
      overlay = title("30 YILDIR KÖŞEDE", 330, 90, "#ffd86a");
      focusPt = [MX, 0, -2];
      break;
    }
    case "debts": {
      light = "interior";
      hasan([IX + 0.8, 0, -2.2], { face: "happy", arms: "hold", look: -0.4, prop: { kind: "pen", hand: "r" } });
      for (let i = 0; i < 3; i++) A.push({ id: "c" + i, pos: [IX - 1.6 + i * 0.9, 0, -0.2 + (i % 2) * 0.5], st: st(60 + i, { face: "happy", arms: i === 1 ? "hold" : "hang", look: 0.5, prop: i === 1 ? { kind: "bag", hand: "r" } : null }) });
      cam = E.camAt(f, [{ f: 228, pos: [IX - 0.2, 1.9, 3.6], look: [IX, 1.4, -1.2], fov: 56 }, { f: 345, pos: [IX - 0.2, 1.9, 3.0], look: [IX, 1.4, -1.2], fov: 54 }]);
      dof = { focus: [IX, 1.4, -1], amount: 3 };
      break;
    }
    case "book": {
      R.page.rotation.set(0, 0, Math.sin(t / 25) * 0.03); R.page.scale.setScalar(0.88 + X.span(f, 341, 451) * 0.06);
      cam = { pos: [NX, 0, 6.0], look: [NX, 0, 0], fov: 40 };
      break;
    }
    case "student": {
      light = "interior";
      hasan([IX + 0.8, 0, -2.2], { face: "happy", arms: "hold", look: -0.5, prop: { kind: "pen", hand: "r" } });
      A.push({ id: "genc", pos: [IX - 0.4, 0, -0.6], st: st(4, { face: "nervous", arms: "hold", look: 0.6, prop: { kind: "paper", hand: "r" }, blush: true }) });
      cam = E.camAt(f, [{ f: 451, pos: [IX + 0.2, 1.7, 3.0], look: [IX + 0.2, 1.3, -1.2], fov: 54 }, { f: 571, pos: [IX + 0.2, 1.7, 2.6], look: [IX + 0.2, 1.35, -1.2], fov: 52 }]);
      overlay = title("YILLAR ÖNCE", 330, 90, "#ffffff");
      light = ["interior", "golden", 0.5];
      dof = { focus: [IX + 0.2, 1.3, -1], amount: 4 };
      break;
    }
    case "never": {
      light = "interior";
      hasan([IX + 0.5, 0, -0.9], { face: "laugh", arms: "wave", phase: t / 10, look: 0.2 });
      FX.push({ kind: "hearts", pos: [IX + 0.5, 2.5, -0.9], size: 0.6, t: t / 30 });
      cam = E.camAt(f, [{ f: 567, pos: [IX + 0.6, 1.8, 2.8], look: [IX + 0.5, 1.45, -0.9], fov: 50 }, { f: 695, pos: [IX + 0.6, 1.8, 2.4], look: [IX + 0.5, 1.5, -0.9], fov: 48 }]);
      dof = { focus: [IX + 0.5, 1.6, -0.9], amount: 6 };
      break;
    }
    case "closing": {
      R.closeSign.visible = true;
      for (let i = 0; i < 2; i++) A.push({ id: "c" + (i + 3), pos: [MX + 1.6 + i * 1.4, 0, -2.4], st: st(63 + i, { face: "sad", arms: i ? "facepalm" : "hang", look: 0.3 }) });
      cam = E.camAt(f, [{ f: 691, pos: [MX + 2.6, 1.8, 2.0], look: [MX + 2.5, 1.5, -3.6], fov: 50 }, { f: 838, pos: [MX + 2.5, 1.75, 1.2], look: [MX + 2.4, 1.55, -3.6], fov: 48 }]);
      flash = pulse(700, 4) * 0.3; dof = { focus: [MX + 2.4, 1.5, -3.5], amount: 4 };
      break;
    }
    case "gather": {
      light = "golden";
      hasan([MX + 0.9, 0, -1.8], { face: "neutral", arms: "hold", look: 0.1 });
      const k = X.span(f, 834, 930);
      crowd("think", "hang", Math.round(3 + k * 5));
      cam = E.camAt(f, [{ f: 834, pos: [MX - 2, 3.6, 7.6], look: [MX, 1.2, -1], fov: 56 }, { f: 978, pos: [MX - 0.5, 3.0, 6.4], look: [MX, 1.2, -1], fov: 56 }]);
      focusPt = [MX, 0, -1];
      break;
    }
    case "holds": {
      light = "golden";
      hasan([MX + 0.2, 0, -1.6], { face: "determined", arms: "present", look: 0.1, prop: { kind: "scroll", hand: "r" } });
      cam = E.camAt(f, [{ f: 974, pos: [MX + 0.3, 1.8, 2.0], look: [MX + 0.2, 1.4, -1.6], fov: 50 }, { f: 1038, pos: [MX + 0.3, 1.8, 1.7], look: [MX + 0.2, 1.45, -1.6], fov: 48 }]);
      overlay = tag("HASAN AMCA");
      dof = { focus: [MX + 0.2, 1.6, -1.6], amount: 6 };
      break;
    }
    case "silent": {
      light = "golden";
      crowd("neutral", "hang", 8);
      cam = E.camAt(f, [{ f: 1034, pos: [MX, 1.8, 6.0], look: [MX, 1.4, 0.6], fov: 54 }, { f: 1078, pos: [MX, 1.8, 5.6], look: [MX, 1.4, 0.6], fov: 54 }]);
      focusPt = [MX, 0, 0.6];
      break;
    }
    case "burn": {
      light = ["golden", "night", 0.5];
      const thrown = f >= 1110, k = X.span(f, 1100, 1125);
      fire(thrown ? 1 : 0.15);
      if (!thrown) { R.ledger.visible = true; R.ledger.position.set(MX + 0.5 - k * 0.5, 1.4 - 0.2 * k, -1.3); }
      hasan([MX + 0.9, 0, -1.6], { face: thrown ? "laugh" : "determined", talk: E.talk(f), arms: thrown ? "cheer" : "present", look: -0.5 });
      if (thrown) FX.push({ kind: "sparkle", pos: [MX, 1.6, -1.2], size: 1.2, t: (f - 1110) / 30 });
      cam = E.camAt(f, [{ f: 1074, pos: [MX + 0.4, 1.8, 3.4], look: [MX + 0.4, 1.3, -1.3], fov: 52 }, { f: 1234, pos: [MX + 0.4, 1.7, 2.8], look: [MX + 0.4, 1.3, -1.3], fov: 50 }]);
      overlay = f >= 1150 ? tag("HASAN AMCA") : null;
      flash = pulse(1110, 4) * 0.6; dof = { focus: [MX + 0.4, 1.2, -1.3], amount: 4 };
      break;
    }
    case "confused": {
      light = ["golden", "night", 0.5]; fire(0.8);
      crowd((i) => ["shock", "wow", "think", "shock", "wow", "think", "wow", "shock"][i], (i) => ["facepalm", "hang", "chin", "up", "hang", "chin", "hang", "facepalm"][i], 8);
      FX.push({ kind: "question", pos: [MX - 1.1, 2.6, 0.4], size: 0.6, t: t / 30 }, { kind: "question", pos: [MX + 2.0, 2.6, 0.9], size: 0.6, t: t / 30 });
      cam = E.camAt(f, [{ f: 1230, pos: [MX - 0.3, 2.0, 6.0], look: [MX, 1.4, 0.4], fov: 56 }, { f: 1308, pos: [MX + 0.3, 2.0, 5.6], look: [MX, 1.4, 0.4], fov: 56 }]);
      focusPt = [MX, 0, 0.4];
      break;
    }
    case "envelopes": {
      R.env.visible = true;
      const open = f >= 1350;
      hasan([MX + 1.4, 0, -2.2], { face: open ? "wow" : "neutral", arms: open ? "up" : "hang", look: -0.5, prop: open ? null : { kind: "key", hand: "r" } });
      if (open) FX.push({ kind: "exclaim", pos: [MX + 1.4, 2.6, -2.2], size: 0.7, t: (f - 1350) / 30 });
      cam = E.camAt(f, [{ f: 1304, pos: [MX + 0.5, 1.9, 1.8], look: [MX + 0.5, 0.6, -3.0], fov: 54 }, { f: 1442, pos: [MX + 0.5, 1.8, 1.3], look: [MX + 0.5, 0.65, -3.0], fov: 52 }]);
      overlay = title("ERTESİ SABAH", 330, 90, "#ffd86a");
      flash = pulse(1350, 4) * 0.3; dof = { focus: [MX, 0.6, -3], amount: 4 };
      break;
    }
    case "anon": {
      light = ["night", "day", X.span(f, 1438, 1546)];
      R.env.visible = true;
      for (let i = 0; i < 3; i++) { const x = X.keyed(f, [[1438 + i * 25, MX - 5 - i], [1500 + i * 15, MX - 0.3 + i * 0.4]]);
        A.push({ id: "c" + (i + 4), pos: [x, 0, -2.2 + i * 0.5], st: st(64 + i, { legs: "walk", phase: t / 14 + i, face: "happy", arms: "hold", prop: { kind: "letter", hand: "r" }, look: 0.3 }) }); }
      cam = E.camAt(f, [{ f: 1438, pos: [MX - 1.2, 1.9, 4.2], look: [MX - 1, 1.2, -2.4], fov: 56 }, { f: 1550, pos: [MX - 0.4, 1.9, 3.8], look: [MX - 0.3, 1.2, -2.4], fov: 54 }]);
      overlay = title("İSİMSİZ ZARFLAR", 330, 90, "#ffffff");
      dof = { focus: [MX, 1, -2.4], amount: 3 };
      break;
    }
    case "tears": {
      R.env.visible = true;
      hasan([MX + 0.6, 0, -2.1], { face: "happy", arms: "hold", look: -0.3, sweat: true, prop: { kind: "letter", hand: "r" } });
      FX.push({ kind: "hearts", pos: [MX + 0.6, 2.5, -2.1], size: 0.7, t: t / 30 });
      cam = E.camAt(f, [{ f: 1546, pos: [MX + 0.7, 1.8, 0.8], look: [MX + 0.6, 1.4, -2.1], fov: 50 }, { f: 1624, pos: [MX + 0.7, 1.8, 0.5], look: [MX + 0.6, 1.45, -2.1], fov: 48 }]);
      dof = { focus: [MX + 0.6, 1.6, -2.1], amount: 6 };
      break;
    }
    case "library": {
      light = "interior";
      R.grocery.visible = false; R.library.visible = true; R.libSign.visible = true; R.ledger2.visible = false;
      hasan([IX + 1.6, 0, -1.0], { face: "laugh", arms: "present", look: -0.6 });
      for (let i = 0; i < 3; i++) A.push({ id: "k" + i, pos: [IX - 1.4 + i * 0.9, 0, -0.1 + (i % 2) * 0.3], st: st(90 + i, { face: ["laugh", "happy", "wow"][i], arms: i === 1 ? "cheer" : "hold", look: 0.4, prop: i === 1 ? null : { kind: "paper", hand: "r" } }) });
      FX.push({ kind: "stars", pos: [IX, 3.0, -1.6], size: 1.2, t: t / 30 });
      cam = E.camAt(f, [{ f: 1620, pos: [IX, 2.0, 4.2], look: [IX, 1.6, -1.4], fov: 56 }, { f: 1788, pos: [IX, 1.9, 3.6], look: [IX, 1.6, -1.4], fov: 54 }]);
      flash = pulse(1620, 4) * 0.4; dof = { focus: [IX, 1.4, -1], amount: 3 };
      break;
    }
    case "ask": {
      light = "interior"; R.grocery.visible = false; R.library.visible = true; R.libSign.visible = true; R.ledger2.visible = false;
      A.push({ id: "sen", pos: [IX - 0.2, 0, -0.2], st: st(4, { face: "smug", arms: "point", look: 0 }) });
      FX.push({ kind: "question", pos: [IX + 0.3, 2.5, -0.2], size: 0.6, t: t / 30 });
      cam = E.camAt(f, [{ f: 1784, pos: [IX - 0.1, 1.75, 2.9], look: [IX - 0.2, 1.4, -0.2], fov: 50 }, { f: 1896, pos: [IX - 0.1, 1.75, 2.5], look: [IX - 0.2, 1.5, -0.2], fov: 48 }]);
      overlay = title("SEN OLSAN BORCUNU\nGERİ GÖTÜRÜR MÜYDÜN?\nYORUMLARA YAZ!", 250, 74, "#ffd86a");
      dof = { focus: [IX - 0.2, 1.5, -0.2], amount: 6 };
      break;
    }
  }
  return { cam, light, dof, actors: A, fx: FX, flash, overlay, focusPt };
}
