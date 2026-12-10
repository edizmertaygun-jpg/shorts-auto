// Ya ikinci el paltonun cebinden bir zarf çıksaydı? — "Ya … olsaydı?" serisi, cizgi-short, Türkçe sesli
export const meta = { fps: 30, frames: 2100, anchors: [14, 127, 238, 343, 447, 542, 624, 706, 772, 896, 1039, 1096, 1187, 1350, 1493, 1592, 1709, 1794, 1907, 2005] };

const SHOTS = [[0, "hook"], [123, "cold"], [234, "buy"], [339, "touch"], [443, "money"], [538, "rent"], [620, "address"], [702, "sleepless"], [768, "knock"], [892, "seventh"], [1035, "puzzled"], [1092, "photos"], [1183, "young"], [1346, "repair"], [1489, "everyone"], [1588, "yours"], [1705, "job"], [1790, "leave"], [1903, "pocket"], [2001, "ask"]];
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
const SX = 0, DX = 100, HX = 200, YX = 300, NX = 400, OX = 500; // sokak, eskici, evin, terzi, yakın çekim, ofis
const BROWN = "#9a6238", NAVY = "#35588f";

// askıdaki palto: yerel y 0 = etek ucu, 1.45 = omuz
function coat(E, col, pos, o = {}) {
  const { THREE } = E, g = E.group(o.parent || null, pos), sh = new THREE.Shape();
  [[-0.46, 0], [0.46, 0], [0.36, 0.8], [0.4, 1.3], [0.14, 1.45], [-0.14, 1.45], [-0.4, 1.3], [-0.36, 0.8]].forEach(([x, y], i) => (i ? sh.lineTo(x, y) : sh.moveTo(x, y)));
  const m = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.12, bevelEnabled: false }), E.mat(col)); E.add(m, g);
  for (const s of [-1, 1]) {
    const a = E.box(0.2, 0.95, 0.14, E.mat(col), [s * 0.47, 0.86, 0.04], { parent: g, center: true }); a.rotation.z = s * 0.16;
    const l = E.box(0.13, 0.42, 0.03, E.mat("#5a3a24"), [s * 0.11, 1.24, 0.14], { parent: g, center: true }); l.rotation.z = -s * 0.35;
  }
  E.box(0.015, 1.02, 0.02, E.mat("#2b1d16"), [0, 0, 0.12], { parent: g });
  for (let i = 0; i < 3; i++) E.sphere(0.035, E.mat("#f2d27a"), [0.07, 0.92 - i * 0.22, 0.14], { parent: g, seg: 10 });
  g.env = E.group(g, [0.24, 0.42, 0.13]); E.box(0.24, 0.2, 0.02, E.mat("#fbf3dc"), [0, 0, 0], { parent: g.env }); E.box(0.07, 0.07, 0.03, E.mat("#c23b3b"), [0, 0.09, 0], { parent: g.env });
  for (const s of [-1, 1]) E.box(0.28, 0.2, 0.05, E.mat(o.pocket || "#7d4c2a"), [s * 0.24, 0.28, 0.13], { parent: g });
  if (o.hanger !== false) { E.cyl(0.015, 0.015, 0.26, E.mat("#8d97a6"), [0, 1.42, 0.06], { parent: g, seg: 6 }); }
  return g;
}

// Takip çağrısı: son cümlede alt-orta bölgede çıkan sarı rozet
const followCTA = (f, from, sub) => (g, w) => {
  if (f < from) return; const k = w / 1080, a = Math.min(1, (f - from) / 8), s = (0.8 + 0.2 * a) * (1 + 0.025 * Math.sin((f - from) / 5));
  const W = 760 * k, H = 150 * k, cx = w / 2, cy = 1470 * k, F = `CizgiFont, Nunito, sans-serif`;
  g.save(); g.globalAlpha = a; g.translate(cx, cy); g.scale(s, s);
  g.fillStyle = "#ffd86a"; g.strokeStyle = "#1d1622"; g.lineWidth = 9 * k; g.beginPath(); g.roundRect(-W / 2, -H / 2, W, H, 40 * k); g.fill(); g.stroke();
  const ix = -W / 2 + 85 * k; g.fillStyle = "#e0303a"; g.beginPath(); g.arc(ix, 0, 50 * k, 0, 7); g.fill(); g.stroke();
  g.fillStyle = "#ffffff"; g.fillRect(ix - 26 * k, -7 * k, 52 * k, 14 * k); g.fillRect(ix - 7 * k, -26 * k, 14 * k, 52 * k);
  g.fillStyle = "#1d1622"; g.textAlign = "center"; g.textBaseline = "middle"; const tx = 45 * k;
  g.font = `900 ${66 * k}px ${F}`; g.fillText("TAKİP ET", tx, -22 * k); g.font = `800 ${34 * k}px ${F}`; g.fillText(sub, tx, 38 * k); g.restore();
};

export function build(E) {
  const { S, T, THREE } = E;
  // ---- sokak ----
  E.ground(T.plaster("#b9bcc4"), 120, 0.1, [SX, -0.02, 0]);
  E.box(60, 0.06, 5, E.mat("#8f949e"), [SX, -0.02, 3]);
  S.building(SX, -6, { w: 9, d: 6, floors: 3, fh: 3.2, wall: "#d9c3a0", roof: "#8a4a3a", cols: 3, door: true }); S.row(SX - 30, SX - 5, -6.5, { seed: 4, d: 6 }); S.row(SX + 5, SX + 30, -6.5, { seed: 7, d: 6 });
  S.lamp(SX + 1.7, -1.6, { on: true });
  R.gift = coat(E, "#b8863a", [SX, 0.68, 0.1], { pocket: "#8f6628" }); R.gift.scale.setScalar(0.58); R.gift.env.visible = false;
  // ---- eskici ----
  E.ground(T.planks("#9a7048"), 30, 0.4, [DX, -0.015, 0]);
  S.room({ x: DX, w: 7, d: 6, h: 6, wall: T.wallpaper("#d8c08e", "#cfb582", "stripe"), floor: T.planks("#9a7048"), floorRep: 0.4, window: false, door: false });
  R.eskSign = E.label(T.sign("ESKİCİ", { bg: "#7a3030", fg: "#ffe2a0", border: "#ffe2a0", size: 230 }), 2.0, 0.6, [DX, 3.25, -2.93]);
  E.cyl(0.03, 0.03, 4.6, E.mat("#6b7280"), [DX, 2.55, -2.45], { center: true, rot: [0, 0, Math.PI / 2] });
  ["#5d7a5a", "#8c3b4a", "#4a5a7a", "#7a6a8a"].forEach((c, i) => { const g = coat(E, c, [DX + [-2.1, -1.1, 1.1, 2.1][i], 0.92, -2.5], { pocket: "#3a3036" }); g.env.visible = false; });
  R.coat = coat(E, BROWN, [DX, 0.92, -2.45]); R.navy = coat(E, NAVY, [DX, 0.92, -2.45], { pocket: "#25406c" });
  // ---- evin ----
  E.ground(T.planks("#8a6a4a"), 30, 0.4, [HX, -0.015, 0]);
  S.room({ x: HX, w: 6, d: 6, h: 6, wall: T.wallpaper("#b9c4d0", "#b0bcc9", "stripe"), floor: T.planks("#8a6a4a"), floorRep: 0.4, window: false, door: false });
  S.window(HX + 1.0, 1.35, -2.96, { w: 1.2, h: 1.2, night: true }); S.shelf(HX - 1.5, -2.7, { seed: 5 });
  R.bill = E.label(T.sign("KİRA\n3 GÜN GECİKTİ", { bg: "#fff6e0", fg: "#c8242c", border: "#c8242c", size: 120 }), 1.5, 0.62, [HX + 0.25, 2.65, -2.6]);
  R.bed = E.group(null, [HX, 0, -1.2]); E.box(2.1, 0.45, 1.1, E.mat("#6b4428"), [0, 0, 0], { parent: R.bed }); E.box(2.1, 0.16, 1.1, E.mat("#e9edf2"), [0, 0.45, 0], { parent: R.bed }); E.box(0.12, 1.1, 1.1, E.mat("#6b4428"), [-1.08, 0, 0], { parent: R.bed });
  // ---- terzi ----
  E.ground(T.planks("#a87a4c"), 30, 0.4, [YX, -0.015, 0]);
  S.room({ x: YX, w: 7, d: 6, h: 6, wall: T.wallpaper("#e9cf9c", "#e2c68f", "stripe"), floor: T.planks("#a87a4c"), floorRep: 0.4, window: false, door: false });
  S.door(YX - 1.9, -2.96, { col: "#3f6f6a" });
  R.terSign = E.label(T.sign("TERZİ YUSUF", { bg: "#7a3030", fg: "#ffffff", border: "#ffe2a0", size: 150, h: 260 }), 1.5, 0.38, [YX - 1.75, 2.95, -2.9]);
  const HC = ["#2a1d16", "#8a4a2a", "#4a2f20", "#c98a3a", "#2a1d16", "#6a4a2a"], SC = ["#e04848", "#3f8a8a", "#e8a33c", "#7b5ac9", "#5d7a3a", "#3f6fb5"], SK = ["#f6dcc0", "#e9c3a0", "#f2d6b8", "#f6dcc0", "#d9a98a", "#f2d6b8"];
  R.photos = [0, 1, 2, 3, 4, 5].map((i) => {
    const g = E.group(null, [YX - 0.2 + (i % 3) * 0.72, i < 3 ? 2.95 : 2.1, -2.93]); E.box(0.6, 0.74, 0.05, E.mat("#7a4a2a"), [0, 0, 0], { parent: g, center: true });
    E.plane(0.5, 0.64, E.flat("#ffffff", { map: canvasTex(THREE, 250, 320, (c) => {
      c.fillStyle = ["#cfe0ec", "#f3e0c0", "#d6e6cc"][i % 3]; c.fillRect(0, 0, 250, 320); c.lineWidth = 7; c.strokeStyle = "#1d1622"; c.lineCap = "round";
      const el = (x, y, a, b, col, s = 1) => { c.beginPath(); c.ellipse(x, y, a, b, 0, 0, 7); c.fillStyle = col; c.fill(); if (s) c.stroke(); };
      if (i % 2) { c.beginPath(); c.roundRect(48, 70, 154, 170, 60); c.fillStyle = HC[i]; c.fill(); c.stroke(); }
      el(125, 320, 88, 80, SC[i]); el(125, 150, 66, 70, SK[i]);
      c.beginPath(); c.ellipse(125, 122, 70, 48, 0, Math.PI, 0); c.closePath(); c.fillStyle = HC[i]; c.fill(); c.stroke();
      c.beginPath(); c.arc(100, 156, 9, Math.PI, 0); c.stroke(); c.beginPath(); c.arc(150, 156, 9, Math.PI, 0); c.stroke(); c.beginPath(); c.arc(125, 174, 22, 0.3, Math.PI - 0.3); c.stroke();
    }) }), [0, 0, 0.04], { parent: g, noShadow: true }); return g;
  });
  // dikiş masası + makine
  R.sew = E.group(null, [YX, 0, 0]); S.table(0.1, -0.75, { w: 2.4, d: 0.8, h: 0.95, parent: R.sew });
  const mk = E.group(R.sew, [0.55, 0.95, -0.7]); E.box(0.6, 0.07, 0.26, E.mat("#2b2f3a"), [0, 0, 0], { parent: mk }); E.box(0.13, 0.36, 0.16, E.mat("#2b2f3a"), [0.2, 0.07, 0], { parent: mk }); E.box(0.54, 0.12, 0.16, E.mat("#2b2f3a"), [0, 0.38, 0], { parent: mk }); E.box(0.1, 0.2, 0.1, E.mat("#2b2f3a"), [-0.2, 0.2, 0], { parent: mk });
  R.wheel = E.group(mk, [0.31, 0.42, 0]); E.cyl(0.12, 0.12, 0.05, E.mat("#e8c45a"), [0, 0, 0], { parent: R.wheel, center: true, rot: [0, 0, Math.PI / 2] });
  R.fold = E.group(R.sew, [-0.35, 0.95, -0.6]); E.box(0.9, 0.12, 0.5, E.mat(BROWN), [0, 0, 0], { parent: R.fold }); E.box(0.36, 0.04, 0.26, E.mat("#7d4c2a"), [0.1, 0.12, 0.08], { parent: R.fold }); R.foldEnv = E.box(0.3, 0.03, 0.2, E.mat("#fbf3dc"), [0.1, 0.18, 0.0], { parent: R.fold });
  // ---- zarf yakın çekim ----
  E.plane(30, 30, E.flat("#e0c79a", { fog: false }), [NX, 0, -4], { noink: true, noShadow: true });
  const paper = (draw) => E.plane(2.0, 1.36, E.flat("#ffffff", { map: canvasTex(THREE, 1000, 680, draw), fog: false }), [NX, 0, 0], { noShadow: true });
  const edge = (c, col = "#fbf3dc") => { c.fillStyle = col; c.fillRect(0, 0, 1000, 680); c.strokeStyle = "#1d1622"; c.lineWidth = 18; c.strokeRect(9, 9, 982, 662); };
  const addr = (who) => (c) => { edge(c); c.textAlign = "center"; c.fillStyle = "#c23b3b"; c.font = `900 64px ${ff}`; c.fillText("ADRES", 500, 130); c.fillStyle = "#27407e"; c.font = `900 84px ${ff}`; who.forEach((l, i) => c.fillText(l, 500, 270 + i * 130)); c.strokeStyle = "#b9ab8a"; c.lineWidth = 6; who.forEach((l, i) => { c.beginPath(); c.moveTo(120, 300 + i * 130); c.lineTo(880, 300 + i * 130); c.stroke(); }); };
  R.addr1 = paper(addr(["Yusuf Usta", "Ihlamur Sokak", "No: 7"])); R.addr2 = paper(addr(["SENİN ADIN", "SENİN SOKAĞIN", "SENİN KAPIN"]));
  R.open = paper((c) => { edge(c); c.lineWidth = 12; c.beginPath(); c.moveTo(10, 10); c.lineTo(500, 390); c.lineTo(990, 10); c.stroke(); c.beginPath(); c.arc(500, 390, 56, 0, 7); c.fillStyle = "#c23b3b"; c.fill(); c.stroke(); });
  R.notes = [0, 1, 2, 3].map((i) => E.plane(1.45, 0.72, E.flat("#ffffff", { map: canvasTex(THREE, 760, 380, (c) => { c.fillStyle = ["#8cc98a", "#e8b48a", "#8cc98a", "#a9b8e8"][i]; c.fillRect(0, 0, 760, 380); c.strokeStyle = "#1d1622"; c.lineWidth = 14; c.strokeRect(7, 7, 746, 366); c.lineWidth = 8; c.beginPath(); c.arc(380, 190, 90, 0, 7); c.stroke(); c.strokeRect(50, 50, 660, 280); }), fog: false }), [NX, 0.6, -0.1 - i * 0.05], { noShadow: true }));
  // ---- ofis ----
  E.ground(T.tiles("#d6dbe2", "#c6ccd5", 6), 30, 0.25, [OX, -0.015, 0]);
  S.room({ x: OX, w: 7, d: 6, h: 6, wall: T.wallpaper("#cfe0d8", "#c6d9d0", "stripe"), floor: T.tiles("#d6dbe2", "#c6ccd5", 6), floorRep: 0.25, window: true, door: false });
  S.shelf(OX - 1.5, -2.7, { seed: 11 }); S.desk(OX, -0.6, { col: "#8a5a36" }); E.box(0.7, 0.45, 0.05, E.mat("#2b2f3a"), [OX - 0.6, 1.0, -0.6]);
  // ---- karakterler ----
  const me = { shirt: "#e8a33c", hair: "spiky", hairCol: "#2a1d16", seed: 4, skin: "#f2d6b8" };
  E.actor("sen", me); E.actor("senp", { ...me, jacket: BROWN }); E.actor("senb", { ...me, shirt: "#f4f1ea", jacket: NAVY, tie: "#c23b3b", hair: "part", moustache: "#2a1d16" });
  E.actor("usta", { shirt: "#f4f1ea", jacket: "#5a6b4a", hair: "part", hairCol: "#dcdcdc", moustache: "#dcdcdc", glasses: true, seed: 21, skin: "#f2d6b8" });
  E.actor("gusta", { shirt: "#7a8a6a", hair: "part", hairCol: "#3a2a20", glasses: true, seed: 22, skin: "#f2d6b8" });
  E.actor("yab", { shirt: "#8c3b4a", hat: "fedora", hatCol: "#4a3a30", hair: "short", hairCol: "#6a6a6a", moustache: "#6a6a6a", seed: 23, skin: "#e9c3a0", build: "stout" });
  E.actor("esk", { shirt: "#5d7a3a", apron: "#c98a3a", hair: "bun", hairCol: "#8a4a2a", seed: 31, skin: "#f6dcc0", build: "stout" });
}

export function frame(f, E) {
  const X = E.X, sh = shotAt(f), { t, d, f0, f1 } = sh, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const C = (p0, l0, v0, p1, l1, v1) => E.camAt(f, [{ f: f0, pos: p0, look: l0, fov: v0 }, { f: f1, pos: p1 || p0, look: l1 || l0, fov: v1 || v0 }], { creep: 0.04 });
  const put = (id, seed, pos, o, tint) => A.push({ id, pos, tint, st: st(seed, o) });
  const pulse = (k, n = 6) => Math.max(0, 1 - Math.abs(f - k) / n);
  const LET = { kind: "letter", hand: "r" }, shiver = 3 * Math.sin(t * 1.6);
  let cam, light = "interior", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null;
  R.coat.visible = true; R.navy.visible = false; R.eskSign.visible = sh.name !== "hook" && sh.name !== "ask"; R.terSign.visible = false; R.coat.env.position.y = 0.42; R.coat.env.visible = false; R.gift.visible = R.bill.visible = R.bed.visible = R.sew.visible = false;
  R.addr1.visible = R.addr2.visible = R.open.visible = false; R.notes.forEach((m) => (m.visible = false));
  const U = [YX + 0.55, 0, -1.4], M = [YX - 0.55, 0, -1.4];
  const duo = (u, m) => { put("usta", 21, U, { look: -0.5, ...u }); put("senp", 4, M, { look: 0.5, ...m }); };
  const two = () => C([YX, 1.8, 2.7], [YX, 1.4, -1.4], 52, null, null, 50);

  switch (sh.name) {
    case "hook": {
      const k = X.smooth(X.span(t, 45, 80)); R.coat.env.visible = true; R.coat.env.position.y = 0.28 + 0.14 * k;
      put("sen", 4, [DX - 0.62, 0, -1.6], { face: k > 0.4 ? "wow" : "think", arms: k > 0.4 ? "up" : "chin", look: 0.8 });
      if (k > 0.4) FX.push({ kind: "exclaim", pos: [DX + 0.72, 1.75, -2.0], size: 0.45, t: 0 });
      cam = C([DX, 1.8, 2.2], [DX, 1.65, -2], 52, [DX, 1.8, 1.9]); overlay = title("YA İKİNCİ EL\nPALTONUN CEBİNDEN\nZARF ÇIKSAYDI?", 250, 84, "#ffd86a"); flash = pulse(62, 3) * 0.2;
      break;
    }
    case "cold": {
      light = ["day", "night", 0.35]; put("sen", 4, [SX, 0, 0], { face: "scared", arms: "cross", look: 0.2, tilt: shiver });
      cam = C([SX, 1.8, 4.2], [SX, 1.5, 0], 50, null, null, 48); overlay = title("ŞEHİRDE İLK KIŞ", 300, 92, "#ffffff");
      break;
    }
    case "buy": {
      const g = t > 50; R.coat.visible = !g; put("esk", 31, [DX + 0.65, 0, -1.5], { face: "happy", arms: g ? "hang" : "present", look: -0.5 }); put(g ? "senp" : "sen", 4, [DX - 0.6, 0, -1.4], { face: g ? "grin" : "nervous", arms: g ? "hip" : "cross", look: 0.4, tilt: g ? 0 : shiver });
      if (g) FX.push({ kind: "sparkle", pos: [DX - 0.6, 1.2, -1.3], size: 1.1, t: (t - 50) / 60 });
      cam = C([DX, 1.8, 2.7], [DX, 1.5, -1.5], 52, null, null, 50);
      break;
    }
    case "touch": {
      light = ["interior", "golden", 0.4]; const g = t > 62; put("senp", 4, [HX, 0, -1.2], { face: g ? "shock" : "think", arms: g ? "holdR" : [[10, 4], [34, -62]], prop: g ? LET : null, look: g ? 0.5 : 0.3 });
      if (g) FX.push({ kind: "exclaim", pos: [HX + 0.72, 2.0, -1.2], size: 0.5, t: 0 });
      cam = C([HX, 1.8, 2.3], [HX, 1.45, -1.2], 50, null, null, 47);
      break;
    }
    case "money": {
      const k = X.smooth(X.span(t, 8, 34)); R.open.visible = true; R.open.position.y = -0.3; R.notes.forEach((m, i) => { m.visible = true; m.position.set(NX + (i - 1.5) * 0.1 * k, -0.35 + (0.62 + i * 0.1) * k, -0.1 - i * 0.05); m.rotation.z = (1.5 - i) * 0.12 * k; });
      cam = C([NX, 0, 6.2], [NX, -0.15, 0], 36, null, null, 35); overlay = title("1 AYLIK KİRA!", 270, 104, "#ffd86a"); flash = pulse(f0 + 12, 4) * 0.25;
      break;
    }
    case "rent": {
      light = ["interior", "golden", 0.4]; R.bill.visible = true; put("senp", 4, [HX, 0, -1.2], { face: t > 45 ? "nervous" : "sad", arms: "holdR", prop: LET, look: t > 45 ? 0.6 : -0.4, sweat: true });
      cam = C([HX, 1.8, 2.5], [HX, 1.6, -1.2], 52, null, null, 50);
      break;
    }
    case "address": {
      R.addr1.visible = true; R.addr1.position.y = 0.1; R.addr1.rotation.z = -0.03; cam = C([NX, 0, 6.2], [NX, -0.15, 0], 36, null, null, 33); overlay = title("ARKASINDA BİR ADRES", 330, 82, "#ffffff");
      break;
    }
    case "sleepless": {
      light = "night"; R.bed.visible = true; put("sen", 4, [HX, 0.35, -0.75], { legs: "sit", face: "sad", arms: "holdR", prop: LET, look: 0.6 }, "#b9c0ea");
      cam = C([HX, 1.7, 2.9], [HX, 1.25, -0.9], 50, null, null, 48); overlay = title("SAAT 04:00", 300, 96, "#ffffff");
      break;
    }
    case "knock": {
      const s = t > 66; R.terSign.visible = !s; put("senp", 4, [YX - (s ? 1.2 : 1.45), 0, -1.7], { face: s ? "talk" : "nervous", talk: E.talk(f), arms: s ? "holdR" : "wave", phase: t / 40, prop: s ? LET : null, look: 0.5 }); if (s) put("usta", 21, [YX - 0.1, 0, -1.7], { face: "think", arms: "hang", look: -0.6 });
      cam = s ? C([YX - 0.65, 1.8, 2.4], [YX - 0.65, 1.4, -1.7], 51) : C([YX - 1.6, 1.8, 2.4], [YX - 1.6, 1.6, -1.8], 50); overlay = s ? tag("SEN") : null;
      break;
    }
    case "seventh": {
      const s = t > 92; duo({ face: s ? "talk" : "happy", talk: E.talk(f), arms: "holdR", prop: LET }, { face: s ? "think" : "nervous", arms: "hang" });
      cam = two(); overlay = s ? tag("YUSUF USTA") : null;
      break;
    }
    case "puzzled": {
      put("senp", 4, M, { face: "think", arms: "think", look: 0.5 }); FX.push({ kind: "question", pos: [M[0] + 0.62, 2.25, -1.4], size: 0.5, t: 0 });
      cam = C([M[0], 1.8, 1.7], [M[0], 1.5, -1.4], 48, null, null, 46); overlay = title("YEDİNCİ Mİ?", 310, 96, "#ffd86a");
      break;
    }
    case "photos": {
      cam = C([YX + 0.52, 2.45, 2.6], [YX + 0.52, 2.2, -2.9], 44, [YX + 0.52, 2.45, 2.2]); overlay = title("6 GENÇ, 6 KIŞ", 290, 96, "#ffffff");
      break;
    }
    case "young": {
      if (t < 92) { const s = t > 42; put("usta", 21, U, { face: s ? "talk" : "neutral", talk: E.talk(f), arms: "present", look: -0.3 }); cam = C([U[0], 1.8, 1.6], [U[0], 1.45, -1.4], 48); overlay = tag("YUSUF USTA"); }
      else { light = "golden"; put("yab", 23, [SX + 0.78, 0, 0], { face: "happy", arms: "reach", look: -0.5 }, "#f0d8b0"); put("gusta", 22, [SX - 0.78, 0, 0], { face: "wow", arms: "reach", look: 0.5 }, "#f0d8b0"); R.gift.visible = true; cam = C([SX, 1.8, 4.7], [SX, 1.4, 0], 52); overlay = title("YILLAR ÖNCE", 290, 92, "#ffffff"); flash = pulse(f0 + 92, 4) * 0.4; }
      break;
    }
    case "repair": {
      R.sew.visible = true; const e = X.smooth(X.span(t, 88, 112)); R.wheel.rotation.x = t / 4; R.foldEnv.visible = t > 84; R.foldEnv.position.y = 0.42 - 0.24 * e;
      put("usta", 21, [YX - 0.1, 0.1, -1.5], { face: "happy", arms: t > 84 ? "present" : [[26, 60], [26, 60]], look: 0.2 });
      cam = C([YX + 0.1, 2.1, 2.6], [YX + 0.1, 1.3, -1.1], 51, null, null, 49); overlay = tag("YUSUF USTA");
      break;
    }
    case "everyone": {
      duo({ face: "laugh", arms: "cheer" }, { face: "wow", arms: "hang" }); FX.push({ kind: "stars", pos: [YX, 2.3, -1.3], size: 0.6, t: t / 120 });
      cam = two(); overlay = title("7 KIŞ, 7 DÜRÜST İNSAN", 215, 80, "#ffd86a");
      break;
    }
    case "yours": {
      const s = t > 76, g = t > 40; duo({ face: s ? "talk" : "happy", talk: E.talk(f), arms: g ? "hang" : [[62, 28], [10, 4]], prop: g ? null : { kind: "letter", hand: "l" } }, { face: g ? "happy" : "wow", arms: g ? "holdR" : "present", prop: g ? LET : null, blush: g });
      if (g) FX.push({ kind: "hearts", pos: [YX, 2.5, -1.4], size: 0.6, t: (t - 40) / 100 });
      cam = two(); overlay = s ? tag("YUSUF USTA") : null;
      break;
    }
    case "job": {
      put("senb", 4, [OX + 0.1, 0.1, -1.4], { face: "grin", arms: "hip", look: 0.1 }); cam = C([OX + 0.1, 1.85, 2.2], [OX + 0.1, 1.45, -1.3], 50, null, null, 48); overlay = title("YILLAR SONRA", 290, 96, "#ffffff");
      break;
    }
    case "leave": {
      R.coat.visible = false; const g = t > 48; R.navy.visible = g; R.navy.env.position.y = 0.42;
      put("esk", 31, [DX + 0.85, 0, -1.6], { face: g ? "wow" : "happy", arms: "hang", look: -0.5 }); put("senb", 4, [DX - 0.8, 0, -1.6], { face: "happy", arms: g ? "present" : "wave", phase: t / 60, look: 0.5 });
      cam = C([DX, 1.8, 3.5], [DX, 1.5, -1.7], 52, null, null, 50);
      break;
    }
    case "pocket": {
      if (t < 40) { R.coat.visible = false; R.navy.visible = true; R.navy.env.position.y = 0.5 - 0.1 * X.smooth(X.span(t, 4, 30)); cam = C([DX + 0.12, 1.7, -0.5], [DX + 0.12, 1.4, -2.4], 46); }
      else { R.addr2.visible = true; R.addr2.position.y = 0.1; R.addr2.rotation.z = 0.03; cam = C([NX, 0, 6.2], [NX, -0.15, 0], 36, null, null, 34); overlay = title("ŞİMDİ SIRA SENDE", 330, 92, "#ffd86a"); }
      break;
    }
    case "ask": {
      R.coat.visible = false; R.navy.visible = true; put("senb", 4, [DX - 0.1, 0, -1.2], { face: "smug", arms: "point", look: 0 });
      cam = C([DX, 1.85, 2.6], [DX, 1.6, -1.2], 51, null, null, 49); overlay = title("SEN OLSAN O CEBE\nNE KOYARDIN?\nYORUMLARA YAZ!", 230, 80, "#ffd86a");
      break;
    }
  }
  // alan derinliği arka planı yumuşatır; film grenini de azalttığı için MP4 küçük kalır (GitHub sınırı 100 MB)
  dof = { focus: A.length ? [cam.look[0], 1.4, Math.max(...A.map((a) => a.pos[2]))] : cam.look, amount: 4, range: A.length ? 0.9 : 1.5 };
  { const o0 = overlay, cta = followCTA(f, meta.anchors[meta.anchors.length - 1], "HER GÜN YENİ HİKÂYE"); overlay = (g, w, h, x) => { if (o0) o0(g, w, h, x); cta(g, w, h, x); }; }
  return { cam, light, dof, actors: A, fx: FX, flash, overlay, focusPt: cam.look };
}
