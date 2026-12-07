// Ya bütün apartman bir gece karanlıkta kalsaydı? — "Ya … olsaydı?" serisi, cizgi-short, Türkçe sesli
export const meta = { fps: 30, frames: 2011, anchors: [14, 123, 210, 314, 448, 526, 612, 721, 838, 904, 982, 1096, 1223, 1306, 1400, 1522, 1626, 1808, 1916] };

const SHOTS = [[0, "hook"], [119, "years"], [206, "noname"], [310, "lift"], [444, "blackout"], [522, "nonet"], [608, "torch"], [717, "kid"], [834, "give"], [900, "doors"], [978, "treats"], [1092, "party"], [1219, "fusebox"], [1302, "lever"], [1396, "nermin"], [1518, "tenyears"], [1622, "wink"], [1804, "laugh"], [1912, "ask"]];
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

const BX = 0, HX = 100, LX = 200, MX = 300, EX = 400, FX0 = 500; // dış cephe, evin, kapılar, merdiven, asansör, sigorta kutusu

export function build(E) {
  const { S, T, THREE } = E;
  // ---- dış cephe ----
  E.ground(T.grass("#6f9a60"), 200, 0.2, [BX, -0.02, 0]); S.street({ x: BX, len: 100, width: 7, z: 4 });
  const apt = (win) => S.building(BX, -7, { w: 10, d: 7, floors: 4, fh: 3.1, wall: "#e8b98a", win, shutter: null, cols: 3, flatRoof: true, door: true });
  R.on = apt("#ffd24a"); R.off = apt("#26345e");
  for (let i = 0; i < 4; i++) for (let c = 0; c < 3; c++) if (i || c !== 1) { const x = -5 + (c + 0.5) * 3.333, y = i * 3.1 + 0.28 * 3.1; E.box(1.4, 1.5, 0.04, E.mat("#ffd86a", { emissive: "#ffc04a", glow: 1.2 }), [x, y, 3.52], { parent: R.on }); E.box(0.08, 1.5, 0.05, E.mat("#5a4030"), [x, y, 3.54], { parent: R.on }); }
  S.row(BX - 40, BX - 5.6, -8, { seed: 3 }); S.row(BX + 5.6, BX + 40, -8, { seed: 9 });
  E.label(T.sign("HUZUR APARTMANI", { bg: "#2b2633", fg: "#ffd86a", border: "#ffd86a", size: 110, h: 180 }), 3.2, 0.55, [BX, 2.95, -3.42]);
  // ---- evin ----
  E.ground(T.planks("#8a6a4a"), 30, 0.4, [HX, -0.015, 0]);
  S.room({ x: HX, w: 7, d: 6, h: 6, wall: T.wallpaper("#a8c4c0", "#9cbab6", "stripe"), floor: T.planks("#8a6a4a"), floorRep: 0.4, window: false, door: false });
  E.box(1.9, 0.5, 0.5, E.mat("#6b4428"), [HX + 0.9, 0, -2.6]); E.box(1.6, 1.0, 0.1, E.mat("#22252c"), [HX + 0.9, 0.6, -2.6]);
  R.tv = E.plane(1.45, 0.85, E.flat("#ffffff", { map: T.painting("landscape") }), [HX + 0.9, 1.1, -2.54], { noShadow: true });
  S.shelf(HX - 1.5, -2.7, { seed: 8 }); S.frame(HX + 0.9, 2.5, -2.95, { w: 1.1, h: 0.8 });
  // ---- kat sahanlığı (kapılar) ----
  E.ground(T.tiles("#e9e4da", "#b9b4aa", 6), 30, 0.25, [LX, -0.015, 0]);
  S.room({ x: LX, w: 8, d: 6, h: 6, wall: T.wallpaper("#e4dcc4", "#dbd2b8", "stripe"), floor: T.tiles("#e9e4da", "#b9b4aa", 6), floorRep: 0.25, window: false, door: false });
  R.doors = [-1.35, 0.15, 1.65].map((x, i) => {
    E.box(1.2, 2.6, 0.06, E.mat("#6b4428"), [LX + x - 0.15, 0, -2.97]); const glow = E.box(1.0, 2.45, 0.04, E.mat("#ffcf8a", { emissive: "#ffa040", glow: 0.6 }), [LX + x - 0.15, 0, -2.93]);
    const g = E.group(null, [LX + x - 0.65, 0, -2.88]); E.box(1.0, 2.45, 0.06, E.mat(["#8a4a3a", "#3f6f6a", "#5a5a8a"][i]), [0.5, 0, 0], { parent: g }); E.sphere(0.06, E.mat("#e8c45a"), [0.85, 1.15, 0.08], { parent: g });
    E.label(T.sign(String(i + 5), { bg: "#f4efe4", fg: "#2b2633", border: "#2b2633", size: 260 }), 0.36, 0.2, [0.5, 1.95, 0.05], { parent: g }); return { g, glow };
  });
  // ---- merdiven ----
  E.ground(T.tiles("#e9e4da", "#b9b4aa", 6), 30, 0.25, [MX, -0.015, 0]);
  S.room({ x: MX, w: 5, d: 8, h: 8, wall: T.wallpaper("#e4dcc4", "#dbd2b8", "stripe"), floor: T.tiles("#e9e4da", "#b9b4aa", 6), floorRep: 0.25, window: false, door: false });
  for (let i = 0; i < 9; i++) E.box(3.4, 0.26 * (i + 1), 0.5, E.mat(i % 2 ? "#cfc6b4" : "#c4bba8"), [MX, 0, -0.2 - i * 0.5]);
  for (const x of [-1.75, 1.75]) for (let i = 0; i < 9; i++) E.cyl(0.03, 0.03, 0.9, E.mat("#3a2a20"), [MX + x * 0.97, 0.26 * (i + 1), -0.2 - i * 0.5], { seg: 6 });
  // ---- asansör ----
  E.ground(T.tiles("#9aa4ae", "#8a949e", 6), 20, 0.3, [EX, -0.015, 0]);
  S.room({ x: EX, w: 2.9, d: 2.6, h: 4.5, wall: T.metal("#b4bcc6"), floor: T.tiles("#9aa4ae", "#8a949e", 6), floorRep: 0.3, window: false, door: false });
  E.box(0.9, 0.36, 0.05, E.mat("#2b2633"), [EX, 2.75, -1.27]); R.lift = E.label(T.sign("▲ 3", { bg: "#2b2633", fg: "#ff6a4a", border: null, size: 260 }), 0.8, 0.3, [EX, 2.93, -1.23]);
  E.box(2.8, 0.07, 0.07, E.mat("#e9edf2"), [EX, 1.0, -1.2]);
  // ---- sigorta kutusu ----
  E.ground(T.tiles("#c9c4ba", "#a9a49a", 6), 30, 0.25, [FX0, -0.015, 0]);
  S.room({ x: FX0, w: 7, d: 6, h: 6, wall: T.brick("#b98a70"), floor: T.tiles("#c9c4ba", "#a9a49a", 6), floorRep: 0.25, window: false, door: false });
  E.box(1.5, 1.5, 0.16, E.mat("#8d97a6"), [FX0 + 0.5, 1.2, -2.9]); E.box(1.3, 1.1, 0.05, E.mat("#e9edf2"), [FX0 + 0.5, 1.28, -2.8]);
  E.label(T.sign("SİGORTA", { bg: "#ffd34d", fg: "#2b2633", border: "#2b2633", size: 180, h: 260 }), 0.9, 0.23, [FX0 + 0.5, 2.54, -2.79]);
  for (let i = 0; i < 5; i++) E.box(0.12, 0.22, 0.08, E.mat("#3f8a4a"), [FX0 + 0.06 + i * 0.22, 1.98, -2.76]);
  E.box(0.34, 0.46, 0.06, E.mat("#2b2633"), [FX0 + 0.5, 1.36, -2.76]); R.lever = E.box(0.14, 0.26, 0.16, E.mat("#e0393e"), [FX0 + 0.5, 1.36, -2.7]);
  E.label(T.sign("AÇIK", { bg: "#e9edf2", fg: "#3f8a4a", border: null, size: 260 }), 0.32, 0.12, [FX0 + 0.88, 1.74, -2.76]); E.label(T.sign("KAPALI", { bg: "#e9edf2", fg: "#d0262e", border: null, size: 260 }), 0.36, 0.13, [FX0 + 0.9, 1.44, -2.76]);
  // fener + ikramlar
  R.torch = E.group(null); E.cyl(0.1, 0.1, 0.2, E.mat("#ffe9a8", { emissive: "#ffcf6a", glow: 1.5 }), [0, 0, 0], { parent: R.torch, center: true, seg: 12 }); for (const y of [-0.13, 0.13]) E.cyl(0.12, 0.12, 0.05, E.mat("#c23b3b"), [0, y, 0], { parent: R.torch, center: true, seg: 12 });
  R.glow = new THREE.PointLight(0xffc870, 9, 9, 1.6); R.glow.position.set(0, 0.2, 0.5); R.torch.add(R.glow);
  R.tray = E.group(null); E.cyl(0.32, 0.3, 0.04, E.mat("#c9ccd0"), [0, 0, 0], { parent: R.tray }); for (const x of [-0.16, 0, 0.16]) { E.cyl(0.055, 0.045, 0.14, E.mat("#b8401e"), [x, 0.04, 0.06], { parent: R.tray, seg: 10 }); E.cyl(0.056, 0.056, 0.03, E.mat("#ffffff"), [x, 0.18, 0.06], { parent: R.tray, seg: 10 }); }
  R.borek = E.group(null); E.cyl(0.34, 0.3, 0.07, E.mat("#8d97a6"), [0, 0, 0], { parent: R.borek }); for (let i = 0; i < 5; i++) E.box(0.17, 0.12, 0.17, E.mat("#e0a040"), [-0.2 + (i % 3) * 0.2, 0.07, i > 2 ? -0.1 : 0.1], { parent: R.borek });
  R.saz = E.group(null); E.sphere(0.2, E.mat("#b9702e"), [0, 0, 0], { parent: R.saz, scale: [0.85, 1.25, 0.5] }); E.box(0.06, 0.95, 0.05, E.mat("#6b4428"), [0, 0.15, 0.02], { parent: R.saz }); E.box(0.1, 0.16, 0.06, E.mat("#3a2a20"), [0, 1.08, 0.02], { parent: R.saz }); E.sphere(0.05, E.mat("#2b2633"), [0, 0.02, 0.09], { parent: R.saz });
  // ---- karakterler ----
  E.actor("sen", { shirt: "#e8a33c", hair: "spiky", hairCol: "#2a1d16", seed: 4, skin: "#f2d6b8" });
  E.actor("ner", { shirt: "#3f8a8a", dress: "#2f5f6a", hair: "bun", hairCol: "#b4aeb6", glasses: true, seed: 33, skin: "#f6dcc0", build: "stout" });
  E.actor("can", { shirt: "#e04848", hair: "part", hairCol: "#6a4a2a", build: "kid", seed: 52, skin: "#f6dcc0" });
  const sh = ["#8c3b4a", "#5d7a3a", "#7b5ac9", "#3f6fb5"];
  for (let i = 0; i < 4; i++) E.actor("c" + i, { shirt: sh[i], dress: i === 0 ? "#6a2a3a" : null, jacket: i === 3 ? "#4a4a55" : null, hair: i % 2 ? "short" : "long", hairCol: ["#4a2f20", "#2a1d16", "#c98a3a", "#8a8a8a"][i], moustache: i === 1 ? "#2a1d16" : null, seed: 60 + i, skin: ["#f6dcc0", "#e9c3a0", "#f6dcc0", "#d9a98a"][i], build: i === 1 ? "stout" : "adult" });
}

export function frame(f, E) {
  const X = E.X, sh = shotAt(f), { t, d, f0, f1 } = sh, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const C = (p0, l0, v0, p1, l1, v1) => E.camAt(f, [{ f: f0, pos: p0, look: l0, fov: v0 }, { f: f1, pos: p1 || p0, look: l1 || l0, fov: v1 || v0 }]);
  const put = (id, seed, pos, o, tint) => A.push({ id, pos, tint, st: st(seed, o) });
  const pulse = (k, n = 6) => Math.max(0, 1 - Math.abs(f - k) / n);
  const WARM = "#ffe2b8", PH = { kind: "phone", hand: "r" }, DARK = ["night", "dramatic", 0.35];
  let cam, light = "interior", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null;
  R.torch.visible = R.tray.visible = R.borek.visible = R.saz.visible = false; R.tv.visible = true; R.on.visible = true; R.off.visible = false; R.lever.position.y = 1.43;
  R.doors.forEach((o) => { o.g.rotation.y = 0; o.glow.visible = false; });
  const torch = (p) => { R.torch.visible = true; R.torch.position.set(p[0], p[1] + 0.06, p[2] + 0.08); };
  const black = (k) => { R.on.visible = f < k; R.off.visible = f >= k; };
  // merdivende oturanlar: basamak i -> y, z
  const step = (i, x) => [MX + x, 0.26 * (i + 1) - 0.33, -0.2 - i * 0.5 + 0.5];
  const party = (o = {}) => {
    put("c1", 61, step(5, -0.75), { legs: "sit", face: "laugh", arms: [[40, 70 + 14 * Math.sin(t / 3)], [60, 90]], look: 0.2 }, WARM); put("c2", 62, step(5, 0.7), { legs: "sit", face: "grin", arms: "cheer", phase: t / 30 }, WARM);
    put("ner", 33, step(3, 0.05), { legs: "sit", face: "laugh", arms: "hang", blush: true }, WARM);
    put("c0", 60, step(1, -0.95), { legs: "sit", face: "happy", arms: "hang", look: 0.4 }, WARM); put("c3", 63, step(1, 0.95), { legs: "sit", face: "laugh", arms: "holdR", prop: { kind: "cup", hand: "r", col: "#d0602e" }, look: -0.4 }, WARM);
    put("can", 52, step(0, 0.0), { legs: "sit", face: "grin", arms: "hang" }, WARM); torch([MX + 0.55, 0.36, 0.3]);
  };
  const S1 = [MX - 0.5, 0, 0.7], S2 = [MX + 0.5, 0, 0.8];
  const F1 = [FX0 - 0.55, 0, -1.5], F2 = [FX0 + 0.55, 0, -1.3];

  switch (sh.name) {
    case "hook": {
      light = "night"; black(62);
      cam = C([BX + 1, 3, 19], [BX, 7.6, -5], 54, [BX, 3.2, 16.5], [BX, 7.8, -5], 54); flash = pulse(62, 3) * 0.25;
      overlay = title("YA BÜTÜN APARTMAN\nBİR GECE KARANLIKTA\nKALSAYDI?", 250, 80, "#ffd86a");
      break;
    }
    case "years": {
      light = "day"; black(0); put("sen", 4, [BX - 1.6 + (t / d) * 1.2, 0.2, -0.8], { legs: "walk", phase: t / 18, face: "neutral", look: 0.4, prop: { kind: "briefcase", hand: "r" } });
      cam = C([BX - 0.6, 1.9, 4.4], [BX - 0.6, 1.7, -2], 54, [BX - 0.2, 1.9, 4.0], [BX - 0.3, 1.7, -2], 54);
      overlay = title("3 YILDIR AYNI BİNA", 250, 86, "#ffffff");
      break;
    }
    case "noname": {
      put("sen", 4, [LX - 0.45, 0, -1.3], { face: "think", arms: "think", look: 0.6 }); put("c3", 63, [LX + 0.6, 0, -2.0], { face: "neutral", arms: "hang", look: 0.8 });
      FX.push({ kind: "question", pos: [LX + 0.6, 2.5, -1.9], size: 0.6, t: 0 });
      cam = C([LX, 1.8, 2.8], [LX, 1.45, -1.6], 52, null, null, 49); overlay = title("ADI NE ACABA?", 290, 90, "#ffd86a");
      break;
    }
    case "lift": {
      put("c1", 61, [EX - 0.45, 0, -0.75], { face: "neutral", arms: "holdR", prop: PH, look: 0.5 }); put("c2", 62, [EX + 0.5, 0, -0.8], { face: "neutral", arms: "holdR", prop: PH, look: 0.5 }); put("sen", 4, [EX + 0.02, 0, -0.1], { face: t > 80 ? "sad" : "neutral", arms: "holdR", prop: PH, look: t > 80 ? 0 : 0.5 });
      cam = C([EX, 1.8, 3.8], [EX, 1.45, -0.6], 50, null, null, 47); 
      break;
    }
    case "blackout": {
      const off = t > 36; light = off ? "night" : "interior"; R.tv.visible = !off;
      put("sen", 4, [HX - 0.3, 0, -0.9], { face: off ? "shock" : "happy", arms: off ? "up" : "holdR", prop: off ? null : PH, look: 0.2 });
      if (off) FX.push({ kind: "exclaim", pos: [HX + 0.45, 2.2, -0.9], size: 0.5, t: 0 });
      cam = C([HX - 0.1, 1.8, 2.6], [HX - 0.05, 1.45, -0.9], 50, null, null, 48); flash = pulse(f0 + 36, 3) * 0.6;
      break;
    }
    case "nonet": {
      light = "night"; R.tv.visible = false;
      put("sen", 4, [HX - 0.3, 0, -0.9], { face: "sad", arms: t > 42 ? "holdR" : "shrug", prop: t > 42 ? PH : null, look: 0.4 });
      cam = C([HX + 0.3, 1.8, 2.6], [HX + 0.1, 1.45, -1.1], 50, null, null, 48); overlay = title(t > 42 ? "İNTERNET YOK" : "TELEVİZYON YOK", 310, 88, "#ffffff");
      break;
    }
    case "torch": {
      light = DARK; const P = [MX - 0.1, 0, 2.0 - X.span(t, 0, 80) * 0.9]; put("sen", 4, P, { legs: t < 80 ? "walk" : "stand", phase: t / 20, face: "nervous", arms: [REST, [40, 80]], look: 0.4 }, WARM); torch(handAt(P, [40, 80], 1));
      cam = C([MX, 1.8, 5.4], [MX, 1.5, 0], 52, [MX, 1.8, 4.8], [MX, 1.5, 0], 52);
      break;
    }
    case "kid": {
      light = DARK; const P = [MX, -0.07 + 0.26, 0.2]; put("can", 52, P, { legs: "sit", face: t > 52 ? "talk" : "sad", talk: E.talk(f), arms: t > 52 ? "hang" : "facepalm", sweat: true }, "#d4d0f0");
      R.torch.visible = true; R.torch.position.set(MX + 1.2, 0.5, 1.0);
      cam = C([MX + 0.1, 1.4, 3.0], [MX, 0.75, 0.1], 48, null, null, 44); overlay = t > 52 ? tag("KÜÇÜK CAN") : null;
      break;
    }
    case "give": {
      light = DARK; const g = t > 28; put("sen", 4, S1, { face: "happy", arms: [REST, [45, 25]], look: 0.5 }, WARM); put("can", 52, S2, { face: g ? "wow" : "sad", arms: [g ? [50, 70] : REST, REST], look: -0.4 }, WARM);
      torch(g ? handAt(S2, [50, 70], -1, "kid") : handAt(S1, [45, 25], 1));
      cam = C([MX, 1.7, 4.4], [MX, 1.25, 0.7], 52, null, null, 50);
      break;
    }
    case "doors": {
      light = DARK; R.torch.visible = true; R.torch.position.set(LX + 0.1, 0.12, -0.6);
      ["c0", "c1", "c2"].forEach((id, i) => { const k = X.span(t, 4 + i * 16, 20 + i * 16), o = R.doors[i]; o.g.rotation.y = -1.7 * X.smooth(k); o.glow.visible = k > 0; if (k > 0.5) put(id, 60 + i, [LX - 1.35 + i * 1.5, 0, -2.3], { face: ["wow", "think", "happy"][i], arms: i === 2 ? "wave" : "hang", phase: t / 40, look: 0.4 - i * 0.4 }, WARM); });
      cam = C([LX + 0.05, 1.9, 5.9], [LX + 0.05, 1.5, -2.4], 56, [LX + 0.05, 1.9, 5.5]);
      break;
    }
    case "treats": {
      light = DARK; R.torch.visible = true; R.torch.position.set(LX + 0.7, 0.3, -0.3); const k = t < 44 ? 0 : t < 74 ? 1 : 2, P = [LX, 0, -1.5];
      put(["c0", "c2", "c1"][k], [60, 62, 61][k], P, { face: ["happy", "grin", "laugh"][k], arms: k === 2 ? [[40, 75 + 12 * Math.sin(t / 2)], [70, 80]] : [[14, 70], [14, 70]] }, WARM);
      const o = [R.tray, R.borek, R.saz][k]; o.visible = true; o.position.set(LX + (k === 2 ? -0.12 : 0), k === 2 ? 0.8 : 0.92, -1.25); o.rotation.z = k === 2 ? -0.95 : 0; o.rotation.x = k === 2 ? 0 : 0.35;
      cam = C([LX, 1.8, 1.9], [LX, 1.35, -1.5], 49, null, null, 47); overlay = title(["ÇAY", "BÖREK", "SAZ"][k], 310, 110, "#ffd86a");
      break;
    }
    case "party": {
      light = ["dramatic", "golden", 0.35]; party(); FX.push({ kind: "hearts", pos: [MX + 0.05, 3.55, -1.9], size: 0.8, t: (t % 60) / 60 });
      cam = C([MX, 2.5, 5.8], [MX, 1.6, -1], 52, [MX, 2.4, 5.2], [MX, 1.6, -1], 52); overlay = title("MERHABA KOMŞU!", 240, 92, "#ffd86a");
      break;
    }
    case "fusebox": {
      put("sen", 4, [FX0 - 0.42, 0, -2.0], { face: "think", arms: "chin", look: 0.8 });
      R.lever.position.y = 1.43; cam = C([FX0, 1.8, 2.4], [FX0 + 0.05, 1.5, -2.4], 50, [FX0 + 0.1, 1.8, 1.8], [FX0 + 0.1, 1.55, -2.4], 50); overlay = title("ERTESİ SABAH", 310, 90, "#ffffff");
      break;
    }
    case "lever": {
      if (t < 48) { cam = C([FX0 + 0.5, 1.8, 0.2], [FX0 + 0.55, 1.42, -2.8], 46, [FX0 + 0.5, 1.75, -0.6], [FX0 + 0.55, 1.42, -2.8], 46); }
      else { put("sen", 4, [FX0 - 0.3, 0, -1.6], { face: "shock", arms: "point", look: 0.5 }); cam = C([FX0 - 0.1, 1.8, 1.8], [FX0 - 0.05, 1.45, -1.6], 50); flash = pulse(f0 + 48, 3) * 0.4; }
      break;
    }
    case "nermin": {
      put("sen", 4, F1, { face: "shock", arms: "hang", look: 0.6 }); put("ner", 33, F2, { face: t > 68 ? "talk" : "nervous", talk: E.talk(f), arms: "hold", look: -0.5, blush: true });
      cam = C([FX0, 1.8, 2.7], [FX0, 1.4, -1.4], 52, null, null, 50); overlay = t > 68 ? tag("NERMİN TEYZE") : null;
      break;
    }
    case "tenyears": {
      put("ner", 33, F2, { face: t % 60 < 45 ? "talk" : "sad", talk: E.talk(f), arms: "hang", look: -0.3 });
      cam = C([FX0 + 0.5, 1.8, 1.7], [FX0 + 0.55, 1.45, -1.3], 48, null, null, 44); overlay = tag("NERMİN TEYZE");
      break;
    }
    case "wink": {
      put("ner", 33, F2, { face: t > 120 ? "wow" : "sad", arms: "hang", look: -0.5 }); put("sen", 4, F1, { face: t < 42 ? "sad" : t < 88 ? "smug" : "talk", talk: E.talk(f), arms: t < 42 ? "hang" : "count", look: 0.5 });
      cam = C([FX0, 1.8, 2.7], [FX0, 1.4, -1.4], 52, null, null, 49); overlay = t > 88 ? tag("SEN") : null;
      break;
    }
    case "laugh": {
      put("ner", 33, F2, { face: "laugh", arms: "cheer", look: -0.2, blush: true, tilt: 4 * Math.sin(t / 3) }); put("sen", 4, F1, { face: "laugh", arms: "hang", look: 0.4 });
      FX.push({ kind: "hearts", pos: [FX0, 2.65, -1.3], size: 0.65, t: t / 80 });
      cam = C([FX0 + 0.1, 1.8, 2.9], [FX0 + 0.1, 1.45, -1.4], 52, null, null, 50);
      break;
    }
    case "ask": {
      const P = [LX, 0, -1.2]; put("sen", 4, P, { face: "smug", arms: "whisper", look: 0 });
      cam = C([LX, 1.85, 2.6], [LX, 1.55, -1.2], 51, null, null, 49);
      overlay = title("SEN OLSAN\nBU SIRRI\nSAKLAR MIYDIN?\nYORUMLARA YAZ!", 220, 76, "#ffd86a");
      break;
    }
  }
  return { cam, light, dof, actors: A, fx: FX, flash, overlay, focusPt: cam.look };
}
