// en_h_006a_grabbed_page — @ai.batuhan English A/B cartoon series (fiction). Built by cartoon/en_kit/build.py; edit the parts there and rebuild.
export const meta = { fps: 30, frames: 1352, anchors: [14, 94, 145, 275, 359, 423, 498, 558, 614, 669, 734, 798, 882, 953, 1009, 1131, 1244, 1288], style: "hd2d" };
const SH = [[0, "hook"], [1, "scream"], [2, "recap"], [3, "warm"], [5, "plead"], [6, "gone"], [7, "hands"], [8, "dawn"], [9, "home"], [11, "review"], [13, "choice"]];
// ---------- shared helpers (@ai.batuhan English A/B series) ----------
const ff = `CizgiFont, Nunito, sans-serif`;
const S0 = (i) => (i ? meta.anchors[i] - 4 : 0);                       // nominal frame where sentence i starts
const SHOTS = SH.map(([i, n]) => [S0(i), n]);
const shotAt = (f) => { let i = 0; while (i < SHOTS.length - 1 && f >= SHOTS[i + 1][0]) i++; const f0 = SHOTS[i][0], f1 = i < SHOTS.length - 1 ? SHOTS[i + 1][0] : meta.frames; return { name: SHOTS[i][1], f0, f1, t: f - f0, d: f1 - f0 }; };
let R = {};
const fit = (g, txt, size, maxW, k, weight = 900) => { let s = size; g.font = `${weight} ${s * k}px ${ff}`; while (g.measureText(txt).width > maxW * k && s > 24) { s -= 2; g.font = `${weight} ${s * k}px ${ff}`; } return s; };
const tag = (name, y = 1150) => (g, w) => {
  const k = w / 1080; g.save(); g.font = `900 ${34 * k}px ${ff}`; const tw = g.measureText(name).width + 50 * k, x = w / 2 - tw / 2, yy = y * k;
  g.fillStyle = "#e9f1fa"; g.strokeStyle = "#1d1622"; g.lineWidth = 5 * k; g.beginPath(); g.roundRect(x, yy, tw, 52 * k, 14 * k); g.fill(); g.stroke();
  g.fillStyle = "#1d1622"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(name, w / 2, yy + 27 * k); g.restore();
};
const title = (txt, y = 300, size = 84, col = "#ffffff") => (g, w) => {
  const k = w / 1080; g.save(); g.textAlign = "center"; g.lineJoin = "round"; const L = txt.split("\n"); let s = size;
  for (const l of L) s = Math.min(s, fit(g, l, size, 960, k)); g.font = `900 ${s * k}px ${ff}`;
  const mw = Math.max(...L.map((l) => g.measureText(l).width)), top = (y - s * 0.95) * k, hh = (L.length * s * 1.12 + s * 0.35) * k;
  g.fillStyle = "rgba(10,8,14,.72)"; g.beginPath(); g.roundRect(w / 2 - mw / 2 - 36 * k, top, mw + 72 * k, hh, 30 * k); g.fill();
  L.forEach((l, i) => { const yy = (y + i * s * 1.12) * k; g.lineWidth = 16 * k; g.strokeStyle = "#1d1622"; g.strokeText(l, w / 2, yy); g.fillStyle = col; g.fillText(l, w / 2, yy); }); g.restore();
};
// A / B choice cards
const card = (k0, letter, txt, y, col) => (g, w) => {
  const k = w / 1080, s = k0, x = 70 * k, W = 940 * k, H = 170 * k; if (s <= 0) return;
  g.save(); g.translate(w / 2, (y + 85) * k); g.scale(s, s); g.translate(-w / 2, -(y + 85) * k);
  g.fillStyle = col; g.strokeStyle = "#0c0a10"; g.lineWidth = 10 * k; g.beginPath(); g.roundRect(x, y * k, W, H, 34 * k); g.fill(); g.stroke();
  g.fillStyle = "#ffffff"; g.beginPath(); g.arc(x + 92 * k, (y + 85) * k, 60 * k, 0, 7); g.fill(); g.stroke();
  g.textBaseline = "middle"; g.textAlign = "center"; g.fillStyle = col; g.font = `900 ${88 * k}px ${ff}`; g.fillText(letter, x + 92 * k, (y + 90) * k);
  g.textAlign = "left"; const fs = fit(g, txt, 70, 700, k); g.font = `900 ${fs * k}px ${ff}`; g.lineJoin = "round"; g.lineWidth = 12 * k;
  g.strokeText(txt, x + 185 * k, (y + 90) * k); g.fillStyle = "#ffffff"; g.fillText(txt, x + 185 * k, (y + 90) * k); g.restore();
};
// small "episode" badge, top-left
const badge = (txt) => (g, w) => { const k = w / 1080; g.save(); g.font = `900 ${30 * k}px ${ff}`; const tw = g.measureText(txt).width + 40 * k;
  g.fillStyle = "rgba(10,8,14,.72)"; g.beginPath(); g.roundRect(40 * k, 60 * k, tw, 54 * k, 27 * k); g.fill(); g.fillStyle = "#ffd86a"; g.textBaseline = "middle"; g.fillText(txt, 60 * k, 88 * k); g.restore(); };
const both = (...a) => (g, w, h, s) => a.forEach((x) => x && x(g, w, h, s));
function canvasTex(THREE, w, h, draw) {
  const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
// phone screen with one message bubble
const phoneTex = (THREE, head, headCol, time, lines, txtCol = "#1d1622", photo = null) => canvasTex(THREE, 700, 1080, (c) => {
  c.fillStyle = "#23262f"; c.fillRect(0, 0, 700, 1080); c.fillStyle = "#dfe8f4"; c.fillRect(34, 34, 632, 1012);
  c.fillStyle = headCol; c.fillRect(34, 34, 632, 170); c.fillStyle = "#ffffff"; c.textAlign = "center"; c.font = `900 56px ${ff}`; c.fillText(head, 350, 140);
  c.fillStyle = "#7a8494"; c.font = `800 42px ${ff}`; c.fillText(time, 350, 280);
  let y = 330; if (photo) { photo(c, 120, y, 460, 300); y += 330; }
  const n = lines.length, H = 70 + n * 78;
  c.fillStyle = "#ffffff"; c.strokeStyle = "#1d1622"; c.lineWidth = 8; c.beginPath(); c.roundRect(64, y, 572, H, 40); c.fill(); c.stroke();
  c.fillStyle = txtCol; lines.forEach((l, i) => { let s = 60; c.font = `900 ${s}px ${ff}`; while (c.measureText(l).width > 520 && s > 30) { s -= 2; c.font = `900 ${s}px ${ff}`; } c.fillText(l, 350, y + 92 + i * 78); });
});
const COMMENT = "COMMENT A OR B!";

// ---------- series H: THE THIRD DOOR (horror) ----------
const IN = { sun: "#ffd9a8", sunI: 0.45, az: -30, el: 55, sky: "#9a8a76", ground: "#2a1e16", hemiI: 0.6, amb: 0.18, top: "#120c08", bot: "#120c08", fog: "#120c08", fogNear: 10, fogFar: 34, card: "#e2d2bb", sat: 0.92, warm: 0.04, con: 1.12, vig: 0.55 };
const DIM = { ...IN, sunI: 0.14, hemiI: 0.36, amb: 0.1, card: "#9a8e80", fogNear: 5, fogFar: 22, vig: 0.62 };
const NIGHT = { sun: "#a8b8ff", sunI: 0.7, az: 30, el: 40, sky: "#4a5a90", ground: "#18241c", hemiI: 0.85, amb: 0.26, top: "#03050c", bot: "#0a1020", fog: "#05080f", fogNear: 12, fogFar: 55, card: "#a6b0cc", sat: 0.85, warm: -0.05, con: 1.12, vig: 0.6 };
const CX = 0, MX = 40, OX = 100, NX = 300, GX = 400, BX = 500, PX = 600, LX = 700;   // cabin, mirror cabin, outside, phone, gps, guest book, old pages, last page
const WALL = "#7a5536";
const TX = 800;   // torn / written page close-ups
const BLACK = { ...DIM, sunI: 0.03, hemiI: 0.1, amb: 0.04, card: "#4a443e", vig: 0.75 };
const DAWN = { ...NIGHT, sun: "#ffc890", sunI: 0.95, az: -40, el: 18, sky: "#d89a80", ground: "#2a3020", hemiI: 0.95, amb: 0.3, top: "#3a3458", bot: "#f0a070", fog: "#8a6a70", card: "#d8c0b0", sat: 0.95, warm: 0.08, vig: 0.5 };

function cabin(E, S, T, x, mir) {
  const m = mir ? -1 : 1;
  S.room({ x, w: 6.4, d: 5, h: 3.4, wall: T.planks(WALL, 9), floor: T.planks("#4e3522", 6), floorRep: 0.4, window: false, door: false });
  const fd = S.door(x - 1.5 * m, -2.48, { col: "#4a2e1a" }); if (!mir) R.fd = fd; S.door(x, -2.48, { col: "#4a2e1a" });
  const d3 = E.group(null, [x + 1.5 * m, 0, -2.46]);
  E.box(1.24, 2.56, 0.04, E.mat("#3a2414"), [0, 0, 0], { parent: d3 });
  E.box(1.1, 2.45, 0.07, E.mat("#ffffff", { map: T.planks(WALL, 3) }), [0, 0, 0.02], { parent: d3 });
  E.sphere(0.06, E.mat("#c9a24a"), [0.42 * m, 1.15, 0.1], { parent: d3 });
  E.label(T.sign("DO NOT OPEN\nAFTER MIDNIGHT", { bg: "#fbf3dc", fg: "#8a1a1a", size: 120, w: 800, h: 520, border: null }), 0.56, 0.36, [0, 1.62, 0.07], { parent: d3 });
  // couch + table + lamp
  E.box(2.3, 0.45, 0.9, E.mat("#6a3434"), [x - 1.5 * m, 0, -0.5]); E.box(2.3, 0.6, 0.22, E.mat("#5a2c2c"), [x - 1.5 * m, 0.45, -0.9]);
  E.box(0.9, 0.5, 0.6, E.mat("#3e2a1a", { map: T.wood("#3e2a1a") }), [x + 1.0 * m, 0, 0.3]);
  E.box(0.34, 0.05, 0.44, E.mat("#e8dcc0"), [x + 1.0 * m, 0.5, 0.3]);
  E.cyl(0.05, 0.08, 1.5, E.mat("#2a1d14"), [x - 2.6 * m, 0, -1.6]); E.cone(0.32, 0.36, E.mat("#e8c890", { emissive: "#ffb060", glow: 1.2 }), [x - 2.6 * m, 1.5, -1.6]);
  const L = new E.THREE.PointLight(0xffb060, 9, 9, 1.4); L.position.set(x - 2.4 * m, 1.9, -1.2); E.scene.add(L);
  return d3;
}

export function build(E) {
  const { S, T, THREE } = E; E.THREE = THREE;
  R.d3 = cabin(E, S, T, CX, false); R.m3 = cabin(E, S, T, MX, true);
  // outside
  E.ground(T.grass("#24331f"), 140, 0.25, [OX, -0.02, 0]);
  S.building(OX, -7, { w: 7, d: 6, floors: 1, fh: 3.4, wall: WALL, roof: "#3a2a22", win: "#ffcf7a", shutter: "#3a2414", cols: 3 });
  for (const [x, z, s] of [[-7, -4, 1.7], [-9, -10, 2], [7, -5, 1.8], [9.5, -11, 2.1], [-5, -16, 2.2], [5, -17, 2], [-12, -2, 1.6], [12, -1, 1.7], [0, -20, 2.3]]) S.tree(OX + x, z, { type: "pine", col: "#1d3626", s });
  R.car = S.car(OX - 2.6, 0.2, { col: "#3a5a7a", rot: 0.25 });
  for (const z of [-0.55, 0.55]) E.sphere(0.14, E.mat("#fff6d0", { emissive: "#ffe9a0", glow: 2.5 }), [1.82, 0.62, z], { parent: R.car, seg: 12 });
  R.out3 = E.group(null, [OX + 2.2, 0, -3.96]);
  E.box(1.3, 2.6, 0.06, E.mat("#2a1810"), [0, 0, 0], { parent: R.out3 });
  E.box(1.1, 2.4, 0.05, E.mat("#ffe2a0", { emissive: "#ffb050", glow: 2 }), [0, 0, 0.03], { parent: R.out3 });
  R.outL = new THREE.PointLight(0xffb050, 0, 8, 1.4); R.outL.position.set(OX + 2.2, 1.4, -2.8); E.scene.add(R.outL);
  // phone screens
  E.plane(30, 30, E.flat("#0b0e16", { fog: false }), [NX, 0, -4], { noink: true, noShadow: true });
  const door = (c, x, y, w, h) => { c.fillStyle = "#7a5536"; c.fillRect(x, y, w, h); c.fillStyle = "#3a2414"; c.fillRect(x + w * 0.32, y + 30, w * 0.36, h - 30); c.fillStyle = "#fbf3dc"; c.fillRect(x + w * 0.42, y + 90, w * 0.16, 50); };
  R.ph = {
    photo: phoneTex(THREE, "CABIN HOST", "#3f5a7a", "00:02", ["Third door??"], "#1d1622", door),
    host1: phoneTex(THREE, "CABIN HOST", "#3f5a7a", "00:02", ["What door?", "That cabin", "only has two."]),
    host2: phoneTex(THREE, "CABIN HOST", "#3f5a7a", "00:04", ["I'm at home,", "3 hours away.", "It isn't me."], "#b8202a"),
    self: phoneTex(THREE, "MY NUMBER", "#5a3a6a", "00:31", ["Don't open it.", "The real you", "is outside."], "#b8202a"),
    listing: phoneTex(THREE, "CABIN LISTING", "#3f5a7a", "NEW REVIEW", ["Lovely stay,", "don't trust", "the voice."], "#b8202a", (c, x, y, w, h) => { c.fillStyle = "#7a5536"; c.fillRect(x, y, w, h); for (let i = 0; i < 3; i++) { const dx = x + 22 + i * (w - 44) / 3, dw = (w - 44) / 3 - 22; c.fillStyle = "#3a2414"; c.fillRect(dx + 11, y + 40, dw, h - 40); }
      c.fillStyle = "#fbf3dc"; c.fillRect(x + w - 22 - (w - 44) / 6 - 30, y + 100, 60, 40); }),
    photo3: phoneTex(THREE, "CABIN LISTING", "#3f5a7a", "PHOTOS", ["3 doors?"], "#1d1622", (c, x, y, w, h) => { c.fillStyle = "#7a5536"; c.fillRect(x, y, w, h); for (let i = 0; i < 3; i++) { const dx = x + 22 + i * (w - 44) / 3, dw = (w - 44) / 3 - 22; c.fillStyle = "#3a2414"; c.fillRect(dx + 11, y + 40, dw, h - 40); }
      c.fillStyle = "#fbf3dc"; c.fillRect(x + w - 22 - (w - 44) / 6 - 30, y + 100, 60, 40); }),
    ride: phoneTex(THREE, "MY NUMBER", "#5a3a6a", "06:12", ["Thanks for", "the ride."], "#b8202a"),
  };
  for (const k in R.ph) R.ph[k] = E.plane(1.75, 2.7, E.flat("#ffffff", { fog: false, map: R.ph[k] }), [NX, 0.2, 0], { noShadow: true });
  // GPS screen
  E.plane(30, 30, E.flat("#0b0e16", { fog: false }), [GX, 0, -4], { noink: true, noShadow: true });
  R.gps = E.plane(2.9, 1.9, E.flat("#ffffff", { fog: false, map: canvasTex(THREE, 900, 590, (c) => {
    c.fillStyle = "#1b2a24"; c.fillRect(0, 0, 900, 590); c.strokeStyle = "#2f4a3c"; c.lineWidth = 6; for (let i = 0; i < 9; i++) { c.beginPath(); c.moveTo(0, i * 70); c.lineTo(900, i * 70 + 120); c.stroke(); }
    c.strokeStyle = "#4ac0ff"; c.lineWidth = 22; c.lineCap = "round"; c.beginPath(); c.moveTo(450, 560); c.bezierCurveTo(300, 420, 620, 340, 450, 230); c.stroke();
    c.fillStyle = "#ff4a38"; c.beginPath(); c.arc(450, 220, 26, 0, 7); c.fill();
    c.fillStyle = "rgba(0,0,0,.75)"; c.fillRect(0, 0, 900, 150); c.fillStyle = "#ffffff"; c.textAlign = "center"; c.font = `900 58px ${ff}`; c.fillText("ROUTE TO: THE CABIN", 450, 70);
    c.fillStyle = "#ffd86a"; c.font = `900 44px ${ff}`; c.fillText("ARRIVING IN 0 MIN", 450, 128);
  }) }), [GX, 0.2, 0], { noShadow: true });
  // guest book
  E.plane(30, 30, E.flat("#140e0a", { fog: false }), [BX, 0, -4], { noink: true, noShadow: true });
  R.book = E.plane(2.6, 2.0, E.flat("#ffffff", { fog: false, map: canvasTex(THREE, 900, 700, (c) => {
    c.fillStyle = "#f3e8cf"; c.fillRect(0, 0, 900, 700); c.strokeStyle = "#c9b48a"; c.lineWidth = 3; for (let i = 0; i < 9; i++) { c.beginPath(); c.moveTo(40, 150 + i * 62); c.lineTo(860, 150 + i * 62); c.stroke(); }
    c.fillStyle = "#3a2a1a"; c.textAlign = "center"; c.font = `900 64px ${ff}`; c.fillText("GUEST BOOK", 450, 90); c.textAlign = "left";
    c.font = `italic 700 40px ${ff}`; c.fillStyle = "#4a5a7a"; ["Lovely stay! - J.", "Great view. - The Parks", "Heating broken? - M."].forEach((l, i) => c.fillText(l, 60, 140 + i * 62));
    c.fillStyle = "#3a2a1a"; c.font = `800 38px ${ff}`; c.fillText("TONIGHT", 60, 390);
    c.fillStyle = "#b8202a"; c.font = `italic 900 62px ${ff}`; c.fillText("Don't trust the voice.", 60, 470);
  }) }), [BX, 0.2, 0], { noShadow: true });
  // guest book: old pages + last page
  const paper = (c, head) => { c.fillStyle = "#f3e8cf"; c.fillRect(0, 0, 900, 700); c.strokeStyle = "#c9b48a"; c.lineWidth = 3; for (let i = 0; i < 9; i++) { c.beginPath(); c.moveTo(40, 150 + i * 62); c.lineTo(860, 150 + i * 62); c.stroke(); }
    c.fillStyle = "#3a2a1a"; c.textAlign = "center"; c.font = `900 64px ${ff}`; c.fillText(head, 450, 90); c.textAlign = "left"; };
  E.plane(30, 30, E.flat("#140e0a", { fog: false }), [PX, 0, -4], { noink: true, noShadow: true });
  E.plane(2.6, 2.0, E.flat("#ffffff", { fog: false, map: canvasTex(THREE, 900, 700, (c) => { paper(c, "GUEST BOOK");
    [["1987", "R."], ["1994", "Ana"], ["2003", "T.K."], ["2011", "Lou"], ["2019", "M.B."], ["2024", "Sam"]].forEach(([y, n], i) => {
      c.fillStyle = "#3a2a1a"; c.font = `800 38px ${ff}`; c.fillText(y, 60, 140 + i * 93); c.fillStyle = "#b8202a"; c.font = `italic 800 44px ${ff}`; c.fillText("Don't trust the voice.", 200, 140 + i * 93);
      c.fillStyle = "#4a5a7a"; c.font = `italic 700 36px ${ff}`; c.fillText("- " + n, 720, 140 + i * 93); }); }) }), [PX, 0.2, 0], { noShadow: true });
  E.plane(30, 30, E.flat("#140e0a", { fog: false }), [LX, 0, -4], { noink: true, noShadow: true });
  E.plane(2.6, 2.0, E.flat("#ffffff", { fog: false, map: canvasTex(THREE, 900, 700, (c) => { paper(c, "LAST PAGE");
    c.fillStyle = "#3a2a1a"; c.font = `800 44px ${ff}`; c.fillText("TOMORROW", 60, 220);
    c.fillStyle = "#b8202a"; c.font = `italic 900 60px ${ff}`; c.fillText("Every guest who stays", 60, 360); c.fillText("becomes the voice.", 60, 450); }) }), [LX, 0.2, 0], { noShadow: true });
  // tomorrow's page close-ups (torn edge, handwriting)
  const page = (c, glow) => { if (glow) { const g = c.createRadialGradient(450, 350, 80, 450, 350, 520); g.addColorStop(0, "#ffd27a"); g.addColorStop(1, "#7a2a10"); c.fillStyle = g; } else c.fillStyle = "#140e0a"; c.fillRect(0, 0, 900, 700);
    c.fillStyle = "#f3e8cf"; c.beginPath(); c.moveTo(70, 40); c.lineTo(830, 40); c.lineTo(830, 660); for (let i = 0; i <= 24; i++) c.lineTo(830 - i * 31.7, 660 - (i % 2 ? 18 : 0)); c.closePath(); c.fill();
    c.strokeStyle = "#c9b48a"; c.lineWidth = 3; for (let i = 0; i < 8; i++) { c.beginPath(); c.moveTo(100, 160 + i * 60); c.lineTo(800, 160 + i * 60); c.stroke(); }
    c.fillStyle = "#3a2a1a"; c.textAlign = "center"; c.font = `900 60px ${ff}`; c.fillText("TOMORROW", 450, 110); c.textAlign = "left"; };
  const ink = (c, l, y, col, sz = 62) => { c.fillStyle = col; c.font = `italic 900 ${sz}px ${ff}`; c.fillText(l, 110, y); };
  E.plane(30, 30, E.flat("#140e0a", { fog: false }), [TX, 0, -4], { noink: true, noShadow: true });
  R.pg = {
    warm: canvasTex(THREE, 900, 700, (c) => page(c, true)),
    cancel: canvasTex(THREE, 900, 700, (c) => { page(c, true); ink(c, "Tomorrow is", 330, "#b8202a", 84); ink(c, "cancelled.", 450, "#b8202a", 84); }),
    mine: canvasTex(THREE, 900, 700, (c) => { page(c); ink(c, "Nobody becomes", 280, "#2f4f9a"); ink(c, "the voice.", 360, "#2f4f9a"); }),
    blank: canvasTex(THREE, 900, 700, (c) => page(c)),
    holds: canvasTex(THREE, 900, 700, (c) => { page(c, true); ink(c, "The one who", 330, "#b8202a", 84); ink(c, "holds me leaves.", 450, "#b8202a", 84); }),
    reply: canvasTex(THREE, 900, 700, (c) => { page(c); ink(c, "Nobody becomes", 280, "#9aa6c4"); ink(c, "the voice.", 360, "#9aa6c4"); ink(c, "Then open the door.", 500, "#b8202a", 70); }),
  };
  for (const k in R.pg) R.pg[k] = E.plane(2.6, 2.0, E.flat("#ffffff", { fog: false, map: R.pg[k] }), [TX, 0.2, 0], { noShadow: true });
  const me = { shirt: "#e8e0d0", jacket: "#9a3428", hair: "short", hairCol: "#3a2a1d", skin: "#f0cfae", seed: 5, pants: "#2f3a52" };
  E.actor("you", me); E.actor("double", { ...me, skin: "#3a3440", hairCol: "#0c0a10" }); E.actor("twin", me);
}

export function frame(f, E) {
  const X = E.X, sh = shotAt(f), { t, d, f0, f1 } = sh, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const C = (p0, l0, v0, p1, l1, v1) => E.camAt(f, [{ f: f0, pos: p0, look: l0, fov: v0 }, { f: f1, pos: p1 || p0, look: l1 || l0, fov: v1 || v0 }], { creep: 0.04 });
  const put = (id, seed, pos, o, tint) => A.push({ id, pos, tint, st: st(seed, o) });
  const on = (i, n = 10) => X.smooth(X.span(f, meta.anchors[i] - 2, meta.anchors[i] + n));
  const flick = (a = 0.4) => [IN, DIM, a * (0.5 + 0.5 * Math.sin(t / 5) * Math.sin(t / 13))];
  const shake = 1.5 * Math.sin(t * 1.4);
  for (const k in R.ph) R.ph[k].visible = false;
  for (const k in R.pg) R.pg[k].visible = false; R.m3.rotation.y = 0; R.m3.position.x = MX - 1.5;
  R.d3.position.x = CX + 1.5; R.d3.rotation.y = 0; R.m3.position.x = MX - 1.5; R.fd.position.x = CX - 1.5; R.out3.visible = false; R.outL.intensity = 0;
  const K = { X, t, d, f, f0, f1, A, FX, st, C, put, on, flick, shake, E };
  const r = EP(sh.name, K) || {}, cam = r.cam;
  const dof = { focus: A.length ? A[0].pos.map((v, i) => (i === 1 ? 1.4 : v)) : cam.look, amount: 4, range: A.length ? 0.9 : 2 };
  return { cam, light: r.light || IN, dof, actors: A, fx: FX, flash: r.flash || 0, overlay: both(badge(EPNAME), r.overlay), focusPt: cam.look };
}
// camera presets
const camRoom = (K, x = CX, v = 50) => K.C([x, 1.9, 7], [x, 1.4, -1], v, [x, 1.88, 6.4], null, v - 2);
const camDoor = (K, x = CX + 1.5, z0 = 1.6, z1 = 0.6) => K.C([x - 0.2, 1.7, z0], [x, 1.45, -2.5], 44, [x - 0.1, 1.7, z1], null, 42);
const camOut = (K, z0 = 17, z1 = 14) => K.C([OX - 1.5, 3.2, z0], [OX, 2.2, -5], 46, [OX - 1, 3, z1], null, 45);
const camPhone = (K, key) => { R.ph[key].visible = true; R.ph[key].rotation.z = K.t < 14 ? 0.03 * Math.sin(K.t * 2) : 0; return K.C([NX, 0, 6.2], [NX, -0.1, 0], 34, null, null, 31); };
const choice = (K, a, b, iA, iB, iQ) => both(K.f >= meta.anchors[iQ] - 4 ? title(COMMENT, 190, 84, "#ffd86a") : null, card(K.on(iA), "A", a, 250, "#b8262e"), card(K.on(iB), "B", b, 440, "#2a5fa8"));

const EPNAME = "THE THIRD DOOR · FINALE";
function EP(n, K) {
  const { t, f, X, put, C, flick, shake, FX } = K, s = (i) => f >= meta.anchors[i] - 4;
  const PG = { kind: "paper", hand: "r" }, FD = [CX - 0.15, 0, -1.4], P = [CX + 0.5, 0, 0.6];
  const grey = (k) => { const a = [0xff, 0xff, 0xff], b = [0x8a, 0x84, 0x96]; return "#" + a.map((v, i) => Math.round(v + (b[i] - v) * k).toString(16).padStart(2, "0")).join(""); };
  const twin = (o = {}, tint) => put("twin", 7, FD, { face: "shock", arms: "reach", look: 0.6, ...o }, tint);
  const me = (o = {}, k = 0, p = P) => put("you", 5, p, { face: "determined", arms: "holdR", prop: PG, look: -0.5, ...o }, k ? grey(k) : undefined);
  if (!R.car0) R.car0 = R.car.position.clone(); R.car.position.copy(R.car0);
  switch (n) {
    case "hook": { const u = X.smooth(X.span(t, 0, 14));
      twin({ face: u < 1 ? "sly" : "shock", arms: u < 1 ? "holdR" : "reach", prop: u < 0.6 ? PG : null });
      me({ arms: u < 0.6 ? "reach" : "holdR", prop: u < 0.6 ? null : PG, face: "determined" }, 0.75, [CX + 0.9 - 0.4 * u, 0, 0.9 - 0.3 * u]);
      return { light: flick(0.4), cam: C([CX + 0.4, 1.9, 6.6], [CX + 0.4, 1.35, -0.6], 46, [CX + 0.4, 1.85, 5.8], null, 44), overlay: title(u < 0.6 ? "GRAB IT!" : "GOT IT!", 250, 116, "#ffd86a") }; }
    case "scream": twin({ face: "shock", talk: K.E.talk(f), arms: "up", tilt: shake });
      return { light: flick(0.6), flash: t < 4 ? 0.4 : 0, cam: C([CX - 0.15, 1.7, 3.8], [CX - 0.15, 1.3, -1.6], 40, [CX - 0.15, 1.68, 3.0], null, 37), overlay: title("IT SCREAMS\nIN YOUR VOICE", 250, 96, "#ff5a4a") };
    case "recap": me({ face: "scared", arms: "hang", prop: null }, 0.6, [CX + 0.8, 0, 0.9]); twin({ face: "sly", arms: "holdR", prop: PG });
      return { light: DIM, cam: C([CX + 0.3, 1.95, 8.4], [CX + 0.3, 1.4, -1], 50, [CX + 0.3, 1.9, 7.6], null, 48), overlay: title("THE OTHER YOU", 250, 104, "#ffd86a") };
    case "warm": { const k = s(4) ? "holds" : "warm"; R.pg[k].visible = true; R.pg[k].rotation.z = 0.03 * Math.sin(t / 9);
      if (s(4)) FX.push({ kind: "sparkle", pos: [TX + 0.9, 0.9, 0.4], size: 0.5, t: t / 30 });
      return { cam: K.C([TX, 0, 9.4], [TX, 0, 0], 34, [TX, 0, 8.4], null, 33), overlay: s(4) ? null : title("NEW WORDS...", 250, 100, "#ffd86a") }; }
    case "plead": twin({ face: "talk", talk: K.E.talk(f), arms: "point" }, grey(0.3));
      return { light: flick(0.3), cam: C([CX - 0.15, 1.7, 3.8], [CX - 0.15, 1.3, -1.6], 40, [CX - 0.15, 1.68, 3.2], null, 38),
        overlay: both(tag("THE OTHER YOU"), title("“KEEP IT SAFE,\nOR IT STARTS\nAGAIN.”", 250, 90, "#ff5a4a")) };
    case "gone": { const u = X.smooth(X.span(t, 4, 26));
      if (u < 0.9) twin({ face: "sad", arms: "reach", look: 0.2 }, grey(0.3 + 0.7 * u));
      FX.push({ kind: "puff", pos: [FD[0], 1.4, FD[2] + 0.3], size: 1.2, t: Math.min(1, t / 34) });
      return { light: flick(0.4), cam: C([CX - 0.1, 1.8, 4.6], [CX - 0.1, 1.3, -1.6], 42, [CX - 0.1, 1.78, 4.0], null, 40), overlay: title("SMOKE.", 250, 116) }; }
    case "hands": { const k = 0.75 * (1 - X.smooth(X.span(t, 4, 34)));
      me({ face: k < 0.2 ? "grin" : "nervous", arms: "reach", prop: null, look: 0 }, k, [CX + 0.4, 0, 1.0]);
      return { light: IN, cam: C([CX + 0.4, 1.7, 5.4], [CX + 0.4, 1.2, 1.0], 40, [CX + 0.4, 1.68, 4.8], null, 38), overlay: title("PINK AGAIN", 250, 110, "#9ae6a0") }; }
    case "dawn": { const u = X.smooth(X.span(t, 0, K.d)); R.car.position.x = R.car0.x + 9 * u * Math.cos(0.25); R.car.position.z = R.car0.z - 9 * u * Math.sin(0.25);
      if (t % 10 < 8) FX.push({ kind: "puff", pos: [R.car.position.x - 2, 0.5, R.car.position.z + 0.4], size: 0.7, t: (t % 10) / 10 });
      return { light: DAWN, cam: camOut(K, 18, 16), overlay: title("SUNRISE.", 250, 112, "#ffd86a") }; }
    case "home": camPhone(K, "photo3"); return { cam: K.C([NX, -0.45, 6.2], [NX, -0.5, 0], 34, null, null, 31), overlay: s(10) ? title("THREE DOORS", 250, 104, "#ff5a4a") : title("THE LISTING", 250, 104) };
    case "review": camPhone(K, "listing"); return { cam: K.C([NX, -0.45, 6.2], [NX, -0.5, 0], 34, null, null, 31), overlay: s(12) ? null : title("A NEW REVIEW", 250, 100, "#ffd86a") };
    case "choice": R.out3.visible = true; R.outL.intensity = 6 + Math.sin(t / 5);
      return { light: [NIGHT, IN, 0.15], cam: camOut(K, 13, 12), overlay: both(s(14) ? null : title("PICK THE\nNEXT STORY", 250, 100, "#ffd86a"), choice(K, "THE MISSING FLOOR", "THE LIGHTHOUSE RADIO", 14, 15, 16)) };
  }
}
