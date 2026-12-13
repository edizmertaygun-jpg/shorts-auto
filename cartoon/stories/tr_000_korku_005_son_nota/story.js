// Eksi Üç, 5. bölüm — FİNAL (oy okunamadı; müzik kutusu çalındı) — A/B oylamalı korku dizisi (kurgu), cizgi-short, Türkçe sesli
export const meta = { fps: 30, frames: 1826, anchors: [14, 191, 454, 606, 667, 761, 926, 1053, 1187, 1326, 1472, 1597, 1668] };

const SHOTS = [[0, "hook"], [187, "recap"], [450, "train"], [602, "door"], [663, "salon"], [757, "twin"], [922, "fade"], [1049, "lift"], [1183, "mbox"], [1322, "ca"], [1468, "cb"], [1593, "cq"], [1664, "cv"]];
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
const OX = 0, KX = 100, NX = 300, RX = 400, EX = 500; // çocukluk odası, eksi üç koridoru, yakın çekim, salon, asansör
const LIFT = { sun: "#e6f2dc", sunI: 0.7, az: -20, el: 60, sky: "#cfe0c8", ground: "#3a4038", hemiI: 0.75, amb: 0.2, top: "#20281f", bot: "#20281f", fog: "#1a201a", fogNear: 20, fogFar: 80, card: "#dfe8d6", sat: 0.95, warm: -0.02, con: 1.12, vig: 0.55 };
const WARM = { ...LIFT, sun: "#ffd9a8", sunI: 0.3, sky: "#c8a07a", ground: "#3a2a20", hemiI: 0.5, amb: 0.14, top: "#140e0a", bot: "#140e0a", fog: "#140e0a", fogNear: 8, fogFar: 30, card: "#e6c9a4", vig: 0.62 };
const DARK = { ...LIFT, sunI: 0.12, sky: "#7a8fb0", ground: "#141824", hemiI: 0.42, amb: 0.12, top: "#05070c", bot: "#05070c", fog: "#05070c", fogNear: 6, fogFar: 30, card: "#8e9cbc", vig: 0.6 };
// A / B seçim kartları
const card = (k0, letter, txt, y, col) => (g, w) => {
  const k = w / 1080, s = k0, x = 70 * k, W = 940 * k, H = 170 * k; if (s <= 0) return;
  g.save(); g.translate(w / 2, (y + 85) * k); g.scale(s, s); g.translate(-w / 2, -(y + 85) * k);
  g.fillStyle = col; g.strokeStyle = "#0c0a10"; g.lineWidth = 10 * k; g.beginPath(); g.roundRect(x, y * k, W, H, 34 * k); g.fill(); g.stroke();
  g.fillStyle = "#ffffff"; g.beginPath(); g.arc(x + 92 * k, (y + 85) * k, 60 * k, 0, 7); g.fill(); g.stroke();
  g.textBaseline = "middle"; g.textAlign = "center"; g.fillStyle = col; g.font = `900 ${88 * k}px ${ff}`; g.fillText(letter, x + 92 * k, (y + 90) * k);
  g.textAlign = "left"; g.font = `900 ${74 * k}px ${ff}`; g.lineJoin = "round"; g.lineWidth = 12 * k; g.strokeText(txt, x + 185 * k, (y + 90) * k); g.fillStyle = "#ffffff"; g.fillText(txt, x + 185 * k, (y + 90) * k); g.restore();
};
const both = (...a) => (g, w, h, s) => a.forEach((x) => x && x(g, w, h, s));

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

const SF = (n) => SHOTS.find((s) => s[1] === n)[0];
const choiceOverlay = (f, X, A, B) => {
  const a = X.smooth(X.span(f, SF("ca") + 2, SF("ca") + 12)), b = X.smooth(X.span(f, SF("cb") + 2, SF("cb") + 12)), q = f >= SF("cq");
  return both(q ? title(f >= SF("cv") ? "YORUMLARA A YA DA B YAZ!" : "SEN OLSAN? A MI B Mİ?", 190, f >= SF("cv") ? 66 : 80, "#ffd86a") : null, card(a, "A", A, 240, "#b8262e"), card(b, "B", B, 430, "#2a5fa8"));
};

export function build(E) {
  const { S, T, THREE } = E;
  // ---- çocukluk odası ----
  E.ground(T.planks("#6a4a32"), 40, 0.35, [OX, -0.02, 0]);
  S.room({ x: OX, w: 6, d: 6, h: 3.4, wall: T.wallpaper("#6a8ab0", "#5f7ea4", "stripe"), floor: T.planks("#6a4a32"), floorRep: 0.35, window: false, door: false, ceiling: true });
  S.rug(OX + 0.3, -0.6, 2.6, 1.8, "#3a6a5a");
  // yatak (sol duvar)
  const bed = E.group(null, [OX - 2.0, 0, -1.3]);
  E.box(1.3, 0.45, 2.3, E.mat("#7a4a2a"), [0, 0, 0], { parent: bed }); E.box(1.2, 0.2, 2.2, E.mat("#f4efe4"), [0, 0.45, 0], { parent: bed });
  E.box(1.24, 0.1, 1.5, E.mat("#c8424a"), [0, 0.63, 0.35], { parent: bed }); E.box(0.8, 0.18, 0.45, E.mat("#ffffff"), [0, 0.65, -0.82], { parent: bed });
  E.box(1.3, 1.1, 0.1, E.mat("#7a4a2a"), [0, 0, -1.15], { parent: bed });
  R.ubox = E.group(null, [OX - 1.75, 0, -1.2]); E.box(0.55, 0.3, 0.45, E.mat("#b88a4a", { map: T.wood("#b88a4a") }), [0, 0, 0], { parent: R.ubox });
  R.uglow = new THREE.PointLight(0xffc070, 0, 2.5, 1.5); R.uglow.position.set(OX - 1.3, 0.35, -0.9); E.scene.add(R.uglow);
  // posterler (arka duvar)
  const poster = (draw) => canvasTex(THREE, 400, 560, (c) => { c.fillStyle = "#f4efe4"; c.fillRect(0, 0, 400, 560); c.lineWidth = 10; c.strokeStyle = "#1d1622"; c.strokeRect(5, 5, 390, 550); draw(c); });
  E.plane(0.9, 1.26, E.flat("#ffffff", { map: poster((c) => { c.fillStyle = "#1b2a5a"; c.fillRect(20, 20, 360, 520); c.fillStyle = "#ffd86a"; for (let i = 0; i < 14; i++) { c.beginPath(); c.arc(40 + (i * 97) % 330, 50 + (i * 61) % 470, 6, 0, 7); c.fill(); } c.fillStyle = "#e0303a"; c.beginPath(); c.moveTo(200, 120); c.lineTo(250, 330); c.lineTo(150, 330); c.closePath(); c.fill(); c.stroke(); c.fillStyle = "#ffffff"; c.beginPath(); c.arc(200, 250, 26, 0, 7); c.fill(); c.stroke(); c.fillStyle = "#ff9a3a"; c.beginPath(); c.moveTo(165, 330); c.lineTo(200, 440); c.lineTo(235, 330); c.fill(); }) }), [OX - 0.6, 2.0, -2.97], { noShadow: true, rot: [0, 0, 0.04] });
  E.plane(0.9, 1.26, E.flat("#ffffff", { map: poster((c) => { c.fillStyle = "#9ad0e8"; c.fillRect(20, 20, 360, 520); c.fillStyle = "#3f8a4a"; c.fillRect(20, 380, 360, 160); c.fillStyle = "#f2b33c"; c.beginPath(); c.arc(290, 110, 50, 0, 7); c.fill(); c.fillStyle = "#7a5a3a"; c.beginPath(); c.ellipse(190, 330, 110, 60, 0, 0, 7); c.fill(); c.stroke(); c.beginPath(); c.ellipse(290, 260, 40, 34, 0, 0, 7); c.fill(); c.stroke(); for (const x of [110, 160, 220, 270]) { c.fillRect(x, 370, 22, 70); c.strokeRect(x, 370, 22, 70); } }) }), [OX + 0.6, 2.05, -2.97], { noShadow: true, rot: [0, 0, -0.05] });
  // pencere (sağ arka) ve kapı (sağ duvar)
  S.window(OX + 1.9, 1.0, -2.96, { w: 1.2, h: 1.3, night: true });
  R.door = E.group(null, [OX + 2.95, 0, 0.3 - 0.58]); R.door.rotation.y = -Math.PI / 2;
  E.box(1.15, 2.45, 0.07, E.mat("#7a2420"), [0.58, 0, 0], { parent: R.door }); E.sphere(0.07, E.mat("#e8c45a"), [1.0, 1.15, 0.07], { parent: R.door });
  E.plane(1.2, 2.5, E.flat("#05070c", { fog: false }), [OX + 2.985, 1.25, 0.3], { rot: [0, -Math.PI / 2, 0], noink: true, noShadow: true }); for (const z of [-0.33, 0.93]) E.box(0.08, 2.6, 0.1, E.mat("#f4efe4"), [OX + 2.96, 0, z]); E.box(0.08, 0.1, 1.36, E.mat("#f4efe4"), [OX + 2.96, 2.55, 0.3]);
  E.label(T.sign("15", { bg: "#e8c45a", fg: "#1d1622", border: "#1d1622", size: 300 }), 0.5, 0.24, [OX + 2.92, 2.75, 0.3], { rot: [0, -Math.PI / 2, 0] });
  // oyuncak tren
  R.train = E.group(null, [OX + 0.6, 0, -0.4]);
  for (let i = 0; i < 3; i++) { const x = -i * 0.42; E.box(0.36, 0.22, 0.22, E.mat(i ? "#2a5fa8" : "#c8242c"), [x, 0.06, 0], { parent: R.train }); for (const s of [-1, 1]) E.cyl(0.06, 0.06, 0.04, E.mat("#1d1622"), [x + s * 0.1, 0.06, 0.12], { parent: R.train, center: true, rot: [Math.PI / 2, 0, 0], seg: 10 }); }
  E.box(0.14, 0.18, 0.14, E.mat("#c8242c"), [0.08, 0.28, 0], { parent: R.train }); E.cyl(0.04, 0.05, 0.14, E.mat("#1d1622"), [0.1, 0.46, 0], { parent: R.train, seg: 8 });
  S.shelf(OX - 0.2, -2.75, { seed: 5 });
  E.cyl(0.03, 0.05, 0.9, E.mat("#2b2f3a"), [OX + 1.0, 0, -2.4], { seg: 8 }); E.sphere(0.18, E.mat("#ffe2a8", { emissive: "#ffb860", glow: 1.6 }), [OX + 1.0, 1.0, -2.4]);
  const rl = new THREE.PointLight(0xffb868, 12, 7, 1.4); rl.position.set(OX + 0.8, 1.6, -1.6); E.scene.add(rl);
  // ---- eksi üç koridoru (önceki bölüm) ----
  E.ground(T.tiles("#4a4f58", "#3c414a", 6), 60, 0.3, [KX, -0.03, 0]);
  S.room({ x: KX, z: -8, w: 3.4, d: 18, h: 3.6, wall: T.plaster("#6a7078"), floor: T.tiles("#59606a", "#474d57", 6), floorRep: 0.3, window: false, door: false, ceiling: true });
  const sign15 = () => T.sign("15", { bg: "#e8c45a", fg: "#1d1622", border: "#1d1622", size: 300 });
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const z = -3.6 - i * 3.0, g = S.door(KX + s * 1.64, z, { rotY: -s * Math.PI / 2, col: "#7a2420" }); E.label(sign15(), 0.5, 0.24, [0, 2.85, 0.1], { parent: g }); }
  E.box(0.04, 0.05, 1.05, E.mat("#ffd090", { emissive: "#ffb050", glow: 3 }), [KX - 1.58, 0, -9.6]);
  const sl = new THREE.PointLight(0xffb060, 7, 3.5, 1.5); sl.position.set(KX - 1.2, 0.4, -9.6); E.scene.add(sl);
  for (const z of [-2.5, -8.5]) { E.sphere(0.1, E.mat("#e8eef0", { emissive: "#c8d8e0", glow: 1 }), [KX, 3.5, z]); const l = new THREE.PointLight(0xc8d8ff, 5, 7, 1.5); l.position.set(KX, 3.0, z); E.scene.add(l); }
  // ---- yakın çekim ----
  E.plane(30, 30, E.flat("#0b0e16", { fog: false }), [NX, 0, -4], { noink: true, noShadow: true });
  R.mbox = E.group(null, [NX, -0.9, 0]);
  E.box(1.6, 0.7, 1.0, E.mat("#8a3a5a", { map: T.wood("#8a3a5a") }), [0, 0, 0], { parent: R.mbox }); E.box(1.5, 0.05, 0.9, E.mat("#d9c7a0"), [0, 0.68, 0], { parent: R.mbox });
  R.lid = E.group(R.mbox, [0, 0.7, -0.5]); E.box(1.6, 0.12, 1.0, E.mat("#8a3a5a", { map: T.wood("#8a3a5a") }), [0, 0, 0.5], { parent: R.lid, center: true });
  R.spin = E.group(R.mbox, [0, 0.7, 0]); E.cyl(0.2, 0.22, 0.12, E.mat("#e8c45a"), [0, 0, 0], { parent: R.spin, seg: 16 }); E.cone(0.14, 0.42, E.mat("#f4b8c8"), [0, 0.12, 0], { parent: R.spin, seg: 12 }); E.sphere(0.09, E.mat("#f2d6b8"), [0, 0.62, 0], { parent: R.spin });
  R.mglow = new THREE.PointLight(0xffc070, 6, 4, 1.5); R.mglow.position.set(NX, 0.6, 1.2); E.scene.add(R.mglow);
  R.paper = E.plane(2.2, 1.5, E.flat("#ffffff", { fog: false, map: canvasTex(THREE, 900, 620, (c) => {
    c.fillStyle = "#e8d9a8"; c.fillRect(0, 0, 900, 620); c.fillStyle = "#d4c08a"; for (let i = 0; i < 6; i++) c.fillRect(0, 110 + i * 90, 900, 4);
    c.strokeStyle = "#8a6a3a"; c.lineWidth = 14; c.strokeRect(7, 7, 886, 606); c.fillStyle = "#2a3a8a"; c.textAlign = "center";
    c.save(); c.translate(450, 260); c.rotate(-0.05); c.font = `900 110px ${ff}`; c.fillText("Beni burada", 0, 0); c.fillStyle = "#b8202a"; c.fillText("unuttun.", 20, 150); c.restore();
  }) }), [NX, 0.1, 0.5], { noShadow: true, rot: [0, 0, 0.03] });
  R.view = E.plane(2.8, 2.8, E.flat("#ffffff", { fog: false, map: canvasTex(THREE, 900, 900, (c) => {
    c.fillStyle = "#0a1230"; c.fillRect(0, 0, 900, 900); c.fillStyle = "#e8eef8"; c.beginPath(); c.arc(720, 150, 50, 0, 7); c.fill();
    c.fillStyle = "#2a3048"; c.fillRect(220, 200, 460, 700); c.strokeStyle = "#0c0a10"; c.lineWidth = 10; c.strokeRect(220, 200, 460, 700);
    for (let r = 0; r < 6; r++) for (let k = 0; k < 3; k++) { const lit = r === 1 && k === 1; c.fillStyle = lit ? "#ffd070" : "#141a2e"; c.fillRect(260 + k * 140, 240 + r * 105, 100, 70); c.strokeRect(260 + k * 140, 240 + r * 105, 100, 70); }
    c.fillStyle = "#1d1622"; c.beginPath(); c.arc(450, 378, 16, 0, 7); c.fill(); c.fillRect(436, 390, 28, 30);
    c.strokeStyle = "#ffd86a"; c.lineWidth = 8; c.beginPath(); c.arc(450, 380, 85, 0, 7); c.stroke();
    c.strokeStyle = "#f4efe4"; c.lineWidth = 30; c.strokeRect(15, 15, 870, 870); c.beginPath(); c.moveTo(450, 0); c.lineTo(450, 900); c.stroke();
  }) }), [NX, 0.1, 0], { noShadow: true });
  // ---- asansör paneli yakın çekim ----
  R.panel = E.plane(1.6, 2.6, E.flat("#ffffff", { fog: false, map: canvasTex(THREE, 600, 975, (c) => {
    c.fillStyle = "#9aa6a4"; c.fillRect(0, 0, 600, 975); c.strokeStyle = "#1d1622"; c.lineWidth = 14; c.strokeRect(7, 7, 586, 961);
    const b = ["5", "4", "3", "2", "1", "0", "-1", "-2"]; c.textAlign = "center"; c.textBaseline = "middle";
    b.forEach((n, i) => { const x = 180 + (i % 2) * 240, y = 120 + Math.floor(i / 2) * 175; c.fillStyle = "#e9eef0"; c.beginPath(); c.arc(x, y, 70, 0, 7); c.fill(); c.lineWidth = 8; c.stroke(); c.fillStyle = "#1d1622"; c.font = `900 70px ${ff}`; c.fillText(n, x, y + 4); });
    c.setLineDash([18, 14]); c.strokeStyle = "#b8202a"; c.lineWidth = 8; c.beginPath(); c.arc(300, 845, 70, 0, 7); c.stroke(); c.setLineDash([]);
    c.fillStyle = "#b8202a"; c.font = `900 60px ${ff}`; c.fillText("?", 300, 850);
  }) }), [NX, 0.1, 0], { noShadow: true });
  // ---- salon ----
  E.ground(T.planks("#6a4a32"), 40, 0.35, [RX, -0.02, 0]);
  S.room({ x: RX, z: -1, w: 6, d: 7, h: 3.4, wall: T.wallpaper("#8a6a58", "#7a5a4a"), floor: T.planks("#6a4a32"), floorRep: 0.35, window: false, door: false, ceiling: true });
  S.rug(RX, -1, 3.2, 2.4, "#6a2a2e");
  const arm = E.group(null, [RX, 0, -2.6]), ac = E.mat("#3f5a4a");
  E.box(1.5, 0.5, 1.0, ac, [0, 0.15, 0], { parent: arm }); E.box(1.5, 1.2, 0.25, ac, [0, 0.15, -0.45], { parent: arm });
  for (const s of [-1, 1]) E.box(0.22, 0.8, 1.0, ac, [s * 0.75, 0.15, 0], { parent: arm });
  S.frame(RX - 1.8, 2.2, -4.42, { w: 1.0, h: 0.75 }); S.shelf(RX + 2.2, -4.2, { seed: 7 });
  E.cyl(0.04, 0.06, 1.5, E.mat("#2b2f3a"), [RX - 1.3, 0, -2.8], { seg: 8 }); E.cone(0.32, 0.4, E.mat("#ffe2a8", { emissive: "#ffb860", glow: 1.4 }), [RX - 1.3, 1.5, -2.8], { seg: 14 });
  const sl2 = new THREE.PointLight(0xffb868, 16, 8, 1.4); sl2.position.set(RX - 1.1, 1.8, -2.2); E.scene.add(sl2);
  // ---- asansör içi ----
  E.ground(T.tiles("#6f7a78", "#5f6a68", 6), 20, 0.3, [EX, -0.015, 0]);
  S.room({ x: EX, w: 2.9, d: 2.6, h: 4.5, wall: T.metal("#8f9c98"), floor: T.tiles("#6f7a78", "#5f6a68", 6), floorRep: 0.3, window: false, door: false });
  E.box(2.8, 0.07, 0.07, E.mat("#c9d2d0"), [EX, 1.0, -1.2]);
  E.box(0.5, 0.9, 0.05, E.mat("#9aa6a4"), [EX + 0.95, 1.35, -1.27]);
  for (let i = 0; i < 8; i++) E.sphere(0.06, E.mat("#e9eef0"), [EX + 0.85 + (i % 2) * 0.2, 1.7 - Math.floor(i / 2) * 0.2, -1.23], { seg: 10 });
  E.box(0.72, 0.5, 0.05, E.mat("#15181a"), [EX - 0.85, 2.15, -1.27]);
  E.label(T.sign("5", { bg: "#15181a", fg: "#ff4a38", border: null, size: 330, w: 620 }), 0.66, 0.41, [EX - 0.85, 2.4, -1.23], { lit: false });
  const me = { shirt: "#e8a33c", hair: "spiky", hairCol: "#2a1d16", seed: 4, skin: "#f2d6b8", jacket: "#3f5a7a" };
  E.actor("sen", me); E.actor("ikiz", me);
}

export function frame(f, E) {
  const X = E.X, sh = shotAt(f), { t, d, f0, f1 } = sh, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const C = (p0, l0, v0, p1, l1, v1) => E.camAt(f, [{ f: f0, pos: p0, look: l0, fov: v0 }, { f: f1, pos: p1 || p0, look: l1 || l0, fov: v1 || v0 }], { creep: 0.04 });
  const put = (id, seed, pos, o, tint) => A.push({ id, pos, tint, st: st(seed, o) });
  const shake = 1.5 * Math.sin(t * 1.4), BAG = { kind: "briefcase", hand: "r" };
  const ROOMW = [WARM, DARK, 0.25], HALL = [LIFT, DARK, 0.55];
  let cam, light = ROOMW, flash = 0, overlay = null;
  R.door.rotation.y = -Math.PI / 2; R.mbox.visible = R.paper.visible = R.view.visible = R.panel.visible = false; R.ubox.position.z = -0.7; R.uglow.intensity = 3; R.mglow.intensity = 0; R.lid.rotation.x = -1.6; R.spin.rotation.y = f / 8; R.train.position.x = OX + 0.6;
  const roomSen = (o, pos = [OX - 0.6, 0, -0.9]) => put("sen", 4, pos, o);
  const boxCam = () => C([NX, 0.9, 5.2], [NX, -0.1, 0], 36, [NX, 0.8, 4.6]);
  const showBox = (glow = 6) => { R.mbox.visible = true; R.mglow.intensity = glow; };
  const twin = (o, tint = "#b8a8a0") => put("ikiz", 9, [RX, 0, -1.5], { ...o }, tint);
  const lift = () => C([EX, 1.85, 3.5], [EX, 1.32, -0.5], 50, null, null, 46);

  switch (sh.name) {
    case "hook": if (t < 95) { showBox(4 + 3 * Math.sin(t / 6)); R.spin.rotation.y = 0.6 * Math.min(t, 70) / 8; cam = boxCam(); overlay = title("SON NOTA…", 200, 104, "#ffd86a"); }
      else { roomSen({ face: "scared", arms: "hang", look: 0.4, tilt: shake * 0.5 }, [OX + 0.2, 0, -0.6]); cam = C([OX + 0.2, 1.85, 3.6], [OX + 0.2, 1.4, -0.6], 50, null, null, 47); overlay = title("ODA NEFESİNİ\nTUTTU", 170, 96, "#ff5a4a"); } break;
    case "recap": if (t < 130) { light = HALL; cam = C([KX + 0.2, 1.75, 0.6], [KX - 0.1, 1.5, -15], 48, [KX + 0.1, 1.75, -1.6], null, 46); overlay = title("ÖNCEKİ BÖLÜM:\nEKSİ ÜÇÜNCÜ KAT", 180, 84, "#ffffff"); }
      else { showBox(); cam = boxCam(); overlay = title("MÜZİK KUTUSUNU\nKURDUN", 180, 88, "#6aa8ff"); } break;
    case "train": { const k = X.smooth(X.span(t, 10, d)); R.train.position.x = OX + 0.6 + k * 1.6; roomSen({ face: "scared", arms: "hang", look: 0.7 }, [OX - 0.8, 0, -1.2]); cam = C([OX - 0.2, 1.6, 3.2], [OX + 0.8, 0.7, -0.6], 50, [OX + 0.3, 1.5, 2.8], [OX + 1.4, 0.6, -0.4], 48); overlay = title("TREN KAPIYA\nGİDİYOR", 180, 92, "#ffd86a"); break; }
    case "door": R.train.position.x = OX + 2.2; R.door.rotation.y = -Math.PI / 2 - 1.2 * X.smooth(X.span(t, 5, 45)); roomSen({ face: "shock", arms: "hang", look: 0.9 }, [OX + 0.6, 0, 0.5]); cam = C([OX - 0.4, 1.8, 3.9], [OX + 1.6, 1.3, -0.2], 54); overlay = title("KAPI AÇILIYOR", 200, 96, "#ffffff"); break;
    case "salon": light = WARM; twin({ legs: "sit", arms: "hang", face: "neutral", look: 0 }); A[0].pos = [RX, 0, -1.85]; cam = C([RX + 0.3, 1.9, 3.4], [RX, 0.9, -2.2], 48, [RX + 0.1, 1.85, 2.8], null, 46); overlay = title("KENDİ SALONUN!", 200, 96, "#ffd86a"); break;
    case "twin": { light = WARM; const up = t > 25; twin(up ? { face: t > 60 ? "talk" : "happy", talk: t > 60 ? E.talk(f) : 0, arms: "hang", look: 0 } : { legs: "sit", arms: "hang", face: "happy" }); if (!up) A[0].pos = [RX, 0, -1.85]; cam = C([RX, 1.8, 2.6], [RX, 1.35, -1.5], 46, null, null, 42); overlay = both(tag("ÖTEKİ SEN"), t > 70 ? title("SONUNDA\nHATIRLADIN", 180, 92, "#ffd86a") : null); break; }
    case "fade": if (t < 60) { light = [WARM, DARK, 0.4 * X.span(t, 0, 60)]; twin({ face: "happy", arms: "wave", look: 0, blink: 1 }, "#8890b0"); cam = C([RX, 1.8, 2.6], [RX, 1.35, -1.5], 42, [RX, 1.8, 2.2], null, 40); }
      else { showBox(10 + 4 * Math.sin(t / 4)); R.lid.rotation.x = -1.6 * (1 - X.smooth(X.span(t, 70, 115))); cam = boxCam(); overlay = title("KUTUNUN İÇİNDE\nKAYBOLDU", 180, 88, "#ffffff"); } break;
    case "lift": if (t < 60) { light = LIFT; put("sen", 4, [EX, 0, -0.3], { face: "neutral", arms: "holdR", prop: BAG, look: 0.6 }); cam = lift(); overlay = title("SABAH", 220, 110, "#ffffff"); }
      else { light = LIFT; R.panel.visible = true; R.panel.scale.setScalar(0.7); cam = C([NX, -0.3, 6.8], [NX, -0.3, 0], 34, [NX, -0.3, 6.4]); overlay = title("EKSİ ÜÇ\nDÜĞMESİ YOK!", 175, 96, "#ff5a4a"); } break;
    case "mbox": if (t < 65) { light = [LIFT, DARK, 0.3 + 0.15 * Math.sin(t / 7)]; put("sen", 4, [EX, 0, -0.3], { face: "scared", arms: "holdR", prop: BAG, look: -0.6, tilt: shake }); cam = lift(); overlay = title("ÇANTADAN\nBİR MELODİ…", 175, 92, "#ffd86a"); }
      else { showBox(6 + 2 * Math.sin(t / 5)); cam = boxCam(); overlay = title("KENDİ KENDİNE\nÇALIYOR!", 175, 92, "#ff5a4a"); } break;
    case "ca": case "cb": case "cq": case "cv": light = [LIFT, DARK, 0.25]; put("sen", 4, [EX, 0, -0.3], { face: f >= SF("cq") ? "scared" : "think", arms: f >= SF("cq") ? "shrug" : "chin", look: f >= SF("cb") ? 0.6 : -0.6 }); cam = C([EX, 1.85, 3.6], [EX, 1.4, -0.5], 50); overlay = choiceOverlay(f, X, "DENİZ FENERİ", "ESKİ OKUL"); break;
  }
  const dof = { focus: A.length ? A[0].pos.map((v, i) => (i === 1 ? 1.4 : v)) : cam.look, amount: 4, range: A.length ? 0.9 : 2 };
  { const o0 = overlay, cta = followCTA(f, meta.anchors[meta.anchors.length - 1], "YENİ BÖLÜM YARIN 15:00"); overlay = (g, w, h, x) => { if (o0) o0(g, w, h, x); cta(g, w, h, x); }; }
  return { cam, light, dof, actors: A, fx: FX, flash, overlay, focusPt: cam.look };
}
