// en_h_008b_pressed_12 — @ai.batuhan English A/B cartoon series (fiction). Built by cartoon/en_kit/build.py; edit the parts there and rebuild.
export const meta = { fps: 30, frames: 1431, anchors: [14, 85, 128, 280, 344, 374, 458, 571, 657, 732, 808, 868, 931, 966, 1069, 1150, 1221, 1323, 1367], style: "hd2d" };
const SH = [[0, "press2"], [1, "stuck"], [2, "recap"], [3, "warn2"], [5, "crack"], [6, "lightsout"], [7, "ring"], [8, "call"], [9, "fall"], [10, "lobbyopen"], [12, "who"], [15, "choice"]];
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

// ---- new stories (part 7 = story 2 part 1): THE MISSING FLOOR (hotel) / THE LIGHTHOUSE RADIO ----
const HX = 900, EVX = 940, HWX = 980, HOX = 1050, KX = 1500, LHX = 1200, WRX = 1300, RNX = 1400;
const HOTEL = { ...IN, sun: "#ffd0b0", sunI: 0.5, hemiI: 0.65, amb: 0.2, card: "#e8d4c4", warm: 0.06, vig: 0.5 };
const REDHALL = { ...IN, sun: "#ff9a8a", sunI: 0.35, hemiI: 0.5, amb: 0.16, top: "#1a0808", bot: "#1a0808", fog: "#1a0808", fogNear: 6, fogFar: 22, card: "#d8a8a0", warm: 0.1, vig: 0.6 };
const SEA = { ...NIGHT, sunI: 0.8, hemiI: 0.9, amb: 0.3, fogNear: 30, fogFar: 120 };
const KEEP = { ...IN, sun: "#c8d4ff", sunI: 0.4, hemiI: 0.6, amb: 0.18, sky: "#6a7aa0", top: "#0a0e1a", bot: "#0a0e1a", fog: "#0a0e1a", card: "#c0c8dc", warm: -0.02, vig: 0.55 };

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
  // ===== hotel: lobby, elevator, red hallway, exterior, close-ups =====
  S.room({ x: HX, w: 8, d: 6, h: 3.6, wall: T.wallpaper("#2f4a3c", "#294234"), floor: T.tiles("#d8cfbf", "#a89a82", 8), floorRep: 0.3, window: false, door: false });
  S.counter(HX, -0.9, { w: 3.6, col: "#5a3420", top: "#e9e2d2" });
  E.label(T.sign("NIGHT DESK", { bg: "#1d1622", fg: "#e9c25a", size: 150, border: null }), 2.4, 0.6, [HX, 3.25, -2.97], { lit: false });
  E.box(1.6, 1.0, 0.08, E.mat("#6a4428", { map: T.wood("#6a4428") }), [HX + 2.6, 1.5, -2.95]);
  for (let i = 0; i < 12; i++) E.sphere(0.04, E.mat("#e8c45a"), [HX + 2.0 + (i % 6) * 0.24, 1.65 + Math.floor(i / 6) * -0.38 + 0.25, -2.88], { seg: 8 });
  S.hangLamp(HX - 1.2, 3.4, -0.4, { col: "#2f4a3c", i: 5 }); S.hangLamp(HX + 1.2, 3.4, -0.4, { col: "#2f4a3c", i: 5 });
  // elevator interior
  S.room({ x: EVX, w: 2.8, d: 2.6, h: 3.0, wall: T.metal("#9aa0aa"), floor: T.tiles("#3a3a42", "#2c2c34", 4), floorRep: 0.5, window: false, door: false });
  E.box(2.8, 0.08, 0.1, E.mat("#c9a24a"), [EVX, 1.0, -1.25]);
  R.ev = { panel: null, disp: [] };
  E.box(0.42, 0.9, 0.04, E.mat("#2a2d34"), [EVX + 1.0, 1.2, -1.27]);
  R.ev.b13 = E.sphere(0.035, E.mat("#ff3a2a", { emissive: "#ff3a2a", glow: 2 }), [EVX + 1.0, 1.95, -1.24], { seg: 10 });
  for (let i = 0; i < 12; i++) E.sphere(0.03, E.mat("#e8e4d8"), [EVX + 0.92 + (i % 2) * 0.16, 1.32 + Math.floor(i / 2) * 0.11, -1.24], { seg: 8 });
  const dsp = (n) => canvasTex(THREE, 400, 220, (c) => { c.fillStyle = "#120808"; c.fillRect(0, 0, 400, 220); c.fillStyle = n === 13 ? "#ff3a2a" : "#ffb04a"; c.font = `900 150px ${ff}`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(String(n), 200, 118); });
  for (let n = 1; n <= 13; n++) { const m = E.plane(0.7, 0.38, E.flat("#ffffff", { map: dsp(n) }), [EVX, 2.55, -1.27], { noShadow: true }); m.visible = false; R.ev.disp.push(m); }
  E.box(0.34, 0.5, 0.06, E.mat("#b8262e"), [EVX - 0.9, 1.0, -1.26]); R.ephone = E.box(0.12, 0.38, 0.06, E.mat("#1d1622"), [EVX - 0.9, 1.06, -1.2]);   // emergency phone
  R.evL = new THREE.PointLight(0xfff0d8, 6, 6, 1.6); R.evL.position.set(EVX, 2.7, 0); E.scene.add(R.evL);
  // red hallway (camera at the elevator end, +z, looking down to room 1313 at the far wall)
  S.room({ x: HWX, w: 3.4, d: 14, h: 3.0, wall: T.wallpaper("#8a1e22", "#7a181c"), floor: T.carpet("#5a1418", "#c9a24a"), floorRep: 0.3, window: false, door: false });
  for (const sx of [-1, 1]) for (let i = 0; i < 4; i++) { const z = -5 + i * 2.6, x = HWX + sx * 1.69;
    E.plane(1.05, 2.35, E.flat("#08040a"), [x - sx * 0.005, 1.18, z], { rot: [0, -sx * Math.PI / 2, 0], noShadow: true });
    E.box(0.06, 2.35, 1.0, E.mat("#4a2414", { map: T.wood("#4a2414") }), [x - sx * 0.32, 0, z + 0.95], { rot: [0, sx * 0.7, 0] });
    E.label(T.sign(String(1301 + i * 2 + (sx > 0 ? 1 : 0)), { bg: "#e9c25a", fg: "#1d1622", size: 180, border: null }), 0.34, 0.14, [x - sx * 0.01, 2.55, z], { rot: [0, -sx * Math.PI / 2, 0], lit: false }); }
  R.d1313 = S.door(HWX, -6.96, { col: "#3a1410" });
  E.plane(1.08, 2.4, E.flat("#ff6a3a"), [0, 1.225, 0.045], { parent: R.d1313, noShadow: true });   // glow behind the panel (seen when it cracks open)
  R.evBack = E.plane(1.5, 2.7, E.flat("#d8d0c0"), [HWX, 1.35, 6.2], { rot: [0, Math.PI, 0], noShadow: true }); R.evBack.visible = false;   // lit elevator car behind the hall doors
  E.label(T.sign("1313", { bg: "#e9c25a", fg: "#1d1622", size: 200, border: null }), 0.6, 0.24, [HWX, 2.85, -6.9], { lit: false });
  R.under = E.box(1.0, 0.03, 0.08, E.mat("#ffe0a0", { emissive: "#ffd070", glow: 3 }), [HWX, 0.0, -6.85]);
  for (const z of [-4.5, -0.5, 3]) S.hangLamp(HWX, 3.0, z, { col: "#5a1418", i: 3.5 });
  R.ed = [-1, 1].map((sx) => E.box(0.72, 2.6, 0.06, E.mat("#b8bec8", { map: T.metal("#b8bec8") }), [HWX + sx * 0.36, 0, 5.2]));
  E.box(1.9, 0.3, 0.1, E.mat("#7a808a"), [HWX, 2.6, 5.2]); for (const sx of [-1, 1]) E.box(0.3, 2.9, 0.1, E.mat("#7a808a"), [HWX + sx * 0.88, 0, 5.2]);
  // hotel exterior at night
  E.ground(T.cobble("#4a4a52"), 120, 0.25, [HOX, -0.02, 0]);
  S.building(HOX, -10, { w: 10, d: 8, floors: 12, fh: 2.6, wall: "#5a4a52", roof: "#2a2228", win: "#ffcf7a", shutter: "#3a2a30", cols: 4, chimney: false, flatRoof: true });
  E.label(T.sign("HOTEL", { bg: "#1d1622", fg: "#ff5a4a", size: 220, border: null }), 3.2, 1.0, [HOX, 31.7, -5.9], { lit: false });
  // close-ups: elevator panel, key cards
  E.plane(30, 30, E.flat("#0b0e16", { fog: false }), [KX, 0, -4], { noink: true, noShadow: true });
  const card = (num, glow) => canvasTex(THREE, 900, 600, (c) => { c.fillStyle = "#0b0e16"; c.fillRect(0, 0, 900, 600);
    if (glow) { const g = c.createRadialGradient(450, 300, 60, 450, 300, 480); g.addColorStop(0, "rgba(255,90,60,.8)"); g.addColorStop(1, "rgba(255,90,60,0)"); c.fillStyle = g; c.fillRect(0, 0, 900, 600); }
    c.fillStyle = glow ? "#2a0a0c" : "#1d2a44"; c.beginPath(); c.roundRect(130, 110, 640, 400, 40); c.fill(); c.strokeStyle = "#e9c25a"; c.lineWidth = 8; c.stroke();
    c.fillStyle = "#e9c25a"; c.fillRect(170, 170, 110, 80); c.fillStyle = "#ffffff"; c.font = `800 46px ${ff}`; c.textAlign = "left"; c.fillText("ROOM KEY", 320, 225);
    c.fillStyle = glow ? "#ff5a4a" : "#ffffff"; c.font = `900 150px ${ff}`; c.textAlign = "center"; c.fillText(num, 450, 430); });
  R.kc = {
    k1208: card("1208", false), k1313: card("1313", true),
    clock: canvasTex(THREE, 800, 800, (c) => { c.fillStyle = "#1a0808"; c.fillRect(0, 0, 800, 800); c.fillStyle = "#5a1418"; c.beginPath(); c.arc(400, 400, 360, 0, 7); c.fill();
      c.fillStyle = "#f2e6cc"; c.beginPath(); c.arc(400, 400, 320, 0, 7); c.fill(); c.strokeStyle = "#c9a24a"; c.lineWidth = 16; c.stroke();
      c.fillStyle = "#1d1622"; c.font = `900 70px ${ff}`; c.textAlign = "center"; c.textBaseline = "middle"; for (let i = 1; i <= 12; i++) { const a = i * Math.PI / 6; c.fillText(String(i), 400 + Math.sin(a) * 250, 404 - Math.cos(a) * 250); }
      c.fillStyle = "#8a1e22"; c.font = `900 40px ${ff}`; c.fillText("HOTEL", 400, 540);
      c.strokeStyle = "#1d1622"; c.lineWidth = 26; c.lineCap = "round"; c.beginPath(); c.moveTo(400, 400); c.lineTo(400 + Math.sin(Math.PI / 6) * 150, 400 - Math.cos(Math.PI / 6) * 150); c.stroke(); }),
    panel: canvasTex(THREE, 600, 900, (c) => { c.fillStyle = "#3a3d44"; c.fillRect(0, 0, 600, 900); c.fillStyle = "#2a2d34"; c.beginPath(); c.roundRect(60, 40, 480, 820, 30); c.fill();
      for (let i = 0; i < 12; i++) { const x = 200 + (i % 2) * 200, y = 760 - Math.floor(i / 2) * 105; c.fillStyle = "#d8d4c8"; c.beginPath(); c.arc(x, y, 42, 0, 7); c.fill(); c.fillStyle = "#1d1622"; c.font = `900 40px ${ff}`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(String(i + 1), x, y + 2); }
      const g = c.createRadialGradient(300, 125, 10, 300, 125, 110); g.addColorStop(0, "rgba(255,60,40,.9)"); g.addColorStop(1, "rgba(255,60,40,0)"); c.fillStyle = g; c.fillRect(150, 20, 300, 210);
      c.fillStyle = "#ff3a2a"; c.beginPath(); c.arc(300, 125, 52, 0, 7); c.fill(); c.fillStyle = "#ffffff"; c.font = `900 50px ${ff}`; c.fillText("13", 300, 128); }),
  };
  for (const k in R.kc) R.kc[k] = E.plane(k === "panel" ? 1.4 : k === "clock" ? 2.4 : 3.0, k === "panel" ? 2.1 : k === "clock" ? 2.4 : 2.0, E.flat("#ffffff", { fog: false, map: R.kc[k] }), [KX, 0.2, 0], { noShadow: true });
  R.hand = E.group(null, [KX, 0.2, 0.02]); E.plane(0.07, 0.9, E.flat("#b8202a", { fog: false }), [0, 0.38, 0], { parent: R.hand, noShadow: true }); R.hand.visible = false;   // clock minute hand
  // ===== lighthouse: exterior on a rock, keeper's lamp room, close-ups =====
  const wt = T.water("#16304a").clone(); wt.needsUpdate = true; wt.repeat.set(30, 30);
  E.plane(240, 240, E.mat("#ffffff", { map: wt }), [LHX, -0.3, 0], { rot: [-Math.PI / 2, 0, 0] }).castShadow = false;
  E.sphere(4.2, E.mat("#4a4a50", { map: T.stone("#5a5a60") }), [LHX, -1.6, -8], { scale: [1.3, 0.6, 1.0] });
  for (let i = 0; i < 6; i++) E.cyl(1.25 - i * 0.04, 1.29 - i * 0.04, 1.5, E.mat(i % 2 ? "#b8262e" : "#f2efe6"), [LHX, 0.6 + i * 1.5, -8], { seg: 24 });
  E.cyl(1.55, 1.55, 0.15, E.mat("#2a2d34"), [LHX, 9.6, -8], { seg: 24 });
  R.lamp = E.cyl(0.85, 0.85, 1.2, E.mat("#ffe9a0", { emissive: "#ffd070", glow: 2.5 }), [LHX, 9.75, -8], { seg: 20 });
  E.cone(1.0, 0.8, E.mat("#2a2d34"), [LHX, 10.95, -8], { seg: 20 });
  R.beam = E.group(null, [LHX, 10.35, -8]);
  E.cone(1.6, 22, E.flat("#fff2b0", { transparent: true, opacity: 0.22, side: THREE.DoubleSide }), [0, -11, 0], { parent: R.beam, rot: [0, 0, 0], seg: 20 }).rotation.set(0, 0, 0);
  R.beam.children[0].position.set(11, 0, 0); R.beam.children[0].rotation.set(0, 0, Math.PI / 2);
  R.lhL = new THREE.PointLight(0xffd070, 20, 20, 1.5); R.lhL.position.set(LHX, 10, -6.5); E.scene.add(R.lhL);
  // lamp room (inside the top of the tower)
  S.room({ x: WRX, w: 6, d: 4.6, h: 3.2, wall: T.plaster("#cfcabb"), floor: T.planks("#5a4632", 6), floorRep: 0.4, window: false, door: false });
  for (const wx of [-1.4, 1.2]) { E.box(1.3, 1.3, 0.08, E.mat("#2a2d34"), [WRX + wx, 1.2, -2.27]); E.plane(1.1, 1.1, E.flat("#101c34"), [WRX + wx, 1.85, -2.22], { noShadow: true }); }
  R.lhd = S.door(WRX - 2.99, 0.2, { col: "#3a4a5a", rotY: Math.PI / 2 });
  E.label(T.sign("STAIRS", { bg: "#fbf3dc", fg: "#1d1622", size: 150, border: null }), 0.6, 0.22, [WRX - 2.94, 2.75, 0.2], { rot: [0, Math.PI / 2, 0], lit: false });
  S.desk(WRX + 1.2, -1.3, { col: "#4a3622" });
  R.radio = E.box(0.7, 0.4, 0.4, E.mat("#2f3a2a"), [WRX + 0.85, 0.95, -1.35]);
  E.box(0.5, 0.12, 0.02, E.mat("#9ae6a0", { emissive: "#9ae6a0", glow: 2 }), [WRX + 0.85, 1.25, -1.14]);
  R.radioLed = E.sphere(0.04, E.mat("#ff3a2a", { emissive: "#ff3a2a", glow: 3 }), [WRX + 1.1, 1.08, -1.14], { seg: 8 });
  E.box(0.32, 0.02, 0.42, E.mat("#f3e8cf"), [WRX + 1.55, 0.95, -1.2]);
  E.label(T.sign("3:07", { bg: "#f2efe6", fg: "#b8202a", size: 230, border: "#1d1622" }), 0.7, 0.3, [WRX - 0.1, 1.75, -2.27], { lit: false });
  E.sphere(0.45, E.mat("#fff2c0", { emissive: "#ffd070", glow: 1.6 }), [WRX - 1.6, 2.2, -1.4]);
  R.wrL = new THREE.PointLight(0xffd8a0, 6, 8, 1.6); R.wrL.position.set(WRX - 1.4, 2.4, -0.8); E.scene.add(R.wrL);
  // close-ups: note, clock, radio, spiral stairs
  E.plane(30, 30, E.flat("#0b0e16", { fog: false }), [RNX, 0, -4], { noink: true, noShadow: true });
  R.lh = {
    note: canvasTex(THREE, 900, 700, (c) => { c.fillStyle = "#140e0a"; c.fillRect(0, 0, 900, 700); c.save(); c.translate(450, 350); c.rotate(-0.04); c.fillStyle = "#f3e8cf"; c.fillRect(-360, -260, 720, 520);
      c.strokeStyle = "#c9b48a"; c.lineWidth = 3; for (let i = 0; i < 7; i++) { c.beginPath(); c.moveTo(-320, -150 + i * 64); c.lineTo(320, -150 + i * 64); c.stroke(); }
      c.fillStyle = "#3a2a1a"; c.font = `900 54px ${ff}`; c.textAlign = "center"; c.fillText("TO THE NEXT KEEPER", 0, -185);
      c.fillStyle = "#b8202a"; c.font = `italic 900 70px ${ff}`; c.fillText("Never answer the", 0, -20); c.fillText("radio after 3 AM.", 0, 70); c.restore(); }),
    clock: canvasTex(THREE, 800, 800, (c) => { c.fillStyle = "#0b0e16"; c.fillRect(0, 0, 800, 800); c.fillStyle = "#f2efe6"; c.beginPath(); c.arc(400, 400, 330, 0, 7); c.fill(); c.strokeStyle = "#1d1622"; c.lineWidth = 20; c.stroke();
      c.fillStyle = "#1d1622"; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; c.fillRect(400 + Math.sin(a) * 280 - 8, 400 - Math.cos(a) * 280 - 22, 16, 44); }
      const hand = (a, l, w, col) => { c.strokeStyle = col; c.lineWidth = w; c.lineCap = "round"; c.beginPath(); c.moveTo(400, 400); c.lineTo(400 + Math.sin(a) * l, 400 - Math.cos(a) * l); c.stroke(); };
      hand((3 + 7 / 60) * Math.PI / 6, 170, 26, "#1d1622"); hand(7 * Math.PI / 30, 250, 16, "#1d1622"); c.fillStyle = "#b8202a"; c.beginPath(); c.arc(400, 400, 22, 0, 7); c.fill(); }),
    radio: canvasTex(THREE, 900, 620, (c) => { c.fillStyle = "#0b0e16"; c.fillRect(0, 0, 900, 620); c.fillStyle = "#2f3a2a"; c.beginPath(); c.roundRect(80, 90, 740, 440, 40); c.fill(); c.strokeStyle = "#1a2216"; c.lineWidth = 10; c.stroke();
      c.fillStyle = "#1a2216"; for (let y = 0; y < 7; y++) for (let x = 0; x < 9; x++) { c.beginPath(); c.arc(160 + x * 34, 190 + y * 40, 10, 0, 7); c.fill(); }
      c.fillStyle = "#0e1a10"; c.fillRect(500, 170, 270, 110); c.fillStyle = "#9ae6a0"; c.font = `900 64px ${ff}`; c.textAlign = "center"; c.fillText("CH 16", 635, 248);
      c.fillStyle = "#c9ced8"; for (const x of [560, 710]) { c.beginPath(); c.arc(x, 400, 50, 0, 7); c.fill(); } c.fillStyle = "#ff3a2a"; c.beginPath(); c.arc(635, 330, 16, 0, 7); c.fill(); }),
    stairs: canvasTex(THREE, 800, 900, (c) => { c.fillStyle = "#05070c"; c.fillRect(0, 0, 800, 900);
      for (let i = 0; i < 9; i++) { const r = 380 - i * 40; c.fillStyle = i % 2 ? "#5a5f6a" : "#4a4e58"; c.beginPath(); c.ellipse(400, 470 + i * 8, r, r * 0.9, 0, 0, 7); c.fill();
        c.strokeStyle = "#2a2d34"; c.lineWidth = 4; for (let k = 0; k < 10; k++) { const a = k * 0.63 + i * 0.3; c.beginPath(); c.moveTo(400 + Math.cos(a) * (r - 40), 470 + i * 8 + Math.sin(a) * (r - 40) * 0.9); c.lineTo(400 + Math.cos(a) * r, 470 + i * 8 + Math.sin(a) * r * 0.9); c.stroke(); } }
      c.fillStyle = "#020306"; c.beginPath(); c.ellipse(400, 545, 40, 36, 0, 0, 7); c.fill(); c.strokeStyle = "#8a8f98"; c.lineWidth = 6; c.beginPath(); c.ellipse(400, 470, 380, 342, 0, 0, 7); c.stroke(); }),
  };
  for (const k in R.lh) R.lh[k] = E.plane(k === "clock" ? 2.2 : k === "stairs" ? 2.0 : 2.6, k === "clock" ? 2.2 : k === "stairs" ? 2.25 : 1.9, E.flat("#ffffff", { fog: false, map: R.lh[k] }), [RNX, 0.2, 0], { noShadow: true });
  E.actor("clerk", { shirt: "#ffffff", jacket: "#5a1418", tie: "#1d1622", hair: "part", hairCol: "#1a1210", skin: "#e0b48e", seed: 11, pants: "#1d1622" });
  const me = { shirt: "#e8e0d0", jacket: "#9a3428", hair: "short", hairCol: "#3a2a1d", skin: "#f0cfae", seed: 5, pants: "#2f3a52" };
  E.actor("you", me); E.actor("double", { ...me, skin: "#3a3440", hairCol: "#0c0a10" }); E.actor("twin", me);
  E.actor("guest", { shirt: "#dfe6ee", jacket: "#3a5a7a", hair: "part", hairCol: "#6a4a2a", skin: "#d8a880", seed: 21, pants: "#3a3a42" });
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
  for (const k in R.kc) R.kc[k].visible = false; for (const k in R.lh) R.lh[k].visible = false; R.ev.disp.forEach((m) => (m.visible = false)); R.ed[0].position.x = HWX - 0.36; R.ed[1].position.x = HWX + 0.36; R.beam.rotation.y = f / 40; R.lhd.position.x = WRX - 2.99; R.radioLed.visible = true;
  R.hand.visible = false; R.evBack.visible = false; { const p = R.d1313.children[1]; p.rotation.y = 0; p.position.set(0, 1.225, 0.05); } R.d1313.children[2].visible = true; R.ephone.rotation.z = 0;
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

const EPNAME = "THE MISSING FLOOR · PART 2";
function EP(n, K) {
  const { t, d, f, X, put, C, flick, shake, FX } = K, s = (i) => f >= meta.anchors[i] - 4, P = [HX + 0.5, 0, 0.7], Q = [HX - 0.2, 0, -1.6], V = [EVX - 0.2, 0, 0.1];
  const me = (o = {}, p = P) => put("you", 5, p, { face: "neutral", arms: "hang", look: -0.4, ...o });
  const clerk = (o = {}) => put("clerk", 11, Q, { face: "neutral", arms: "hang", look: 0.4, ...o });
  const disp = (k) => { R.ev.disp[Math.max(0, Math.min(12, k - 1))].visible = true; };
  const hall = [REDHALL, HOTEL, 0.15], open = (j = 0) => { R.ed[0].position.x = HWX - 1.1 + j; R.ed[1].position.x = HWX + 1.1 - j; };
  const crack = (a) => { const p = R.d1313.children[1]; p.rotation.y = -a; p.position.set(-0.55 + 0.55 * Math.cos(a), 1.225, 0.05 + 0.55 * Math.sin(a)); R.d1313.children[2].visible = a < 0.05; };
  switch (n) {
    case "press2": disp(13); me({ face: "scared", arms: (t >> 3) % 2 ? "point" : "hang", tilt: shake * 0.6, look: 0.7 }, V);
      return { light: flick(0.3), cam: C([EVX, 1.8, 4.4], [EVX, 1.5, -1], 46, [EVX, 1.78, 3.8], null, 44), overlay: title("PRESS 12!", 250, 116, "#ffd86a") };
    case "stuck": open(0.12 * Math.abs(Math.sin(t / 3)));
      return { light: hall, cam: C([HWX, 1.7, 7.6], [HWX, 1.5, -6], 46, [HWX, 1.7, 7.3], null, 45), overlay: title("THEY WON'T\nCLOSE", 250, 104, "#ff5a4a") };
    case "recap": return { light: NIGHT, cam: K.C([HOX, 3, 26], [HOX, 14, -6], 50, [HOX, 3, 24], [HOX, 16, -6], 50), overlay: title("FLOOR 13?\nONLY 12 FLOORS", 250, 100, "#ffd86a") };
    case "warn2": clerk({ face: "talk", talk: s(4) ? 0 : K.E.talk(f), arms: "point", look: 0.2 }); me({ face: "nervous", arms: "holdR", prop: { kind: "key", hand: "r" }, look: -0.7 }, [HX + 0.75, 0, 1.5]);
      return { light: [HOTEL, DIM, 0.3], cam: C([HX + 0.15, 1.65, 6.0], [HX + 0.15, 1.2, -1.6], 42, [HX + 0.15, 1.62, 5.4], null, 40),
        overlay: s(4) ? title("STAY INSIDE.", 1560, 112, "#ff5a4a") : title("THE WARNING", 1560, 108, "#ffd86a") };
    case "crack": open(); crack(0.4 * X.smooth(X.span(t, 6, 36))); R.under.material.emissiveIntensity = 3 + Math.sin(t / 3);
      return { light: hall, cam: C([HWX, 1.6, 0], [HWX, 1.4, -7], 40, [HWX, 1.5, -2.6], null, 38), overlay: null };
    case "lightsout": open(); crack(0.4); { const u = X.smooth(X.span(t, 0, d - 6));
      return { light: [REDHALL, BLACK, 0.85 * u], cam: C([HWX, 1.7, 7.4], [HWX, 1.45, -6], 46, [HWX, 1.7, 6.8], null, 44), overlay: t < 8 ? null : title("COMING\nCLOSER", 250, 108, "#ff5a4a") }; }
    case "ring": disp(13); R.ephone.rotation.z = 0.12 * Math.sin(t * 2.2); me({ face: "shock", arms: "up", tilt: shake, look: -0.6 }, [EVX + 0.3, 0, 0.1]);
      if (t % 12 < 6) FX.push({ kind: "exclaim", pos: [EVX - 0.9, 1.75, -1.1], size: 0.4, t: t / 30 });
      return { light: flick(0.4), cam: C([EVX, 1.7, 4.2], [EVX - 0.2, 1.3, -1], 46, [EVX - 0.2, 1.65, 3.4], null, 44), overlay: title("RING! RING!", 250, 116, "#ffd86a") };
    case "call": disp(13); me({ face: "scared", arms: "whisper", prop: { kind: "phone", hand: "r" }, look: -0.3 }, [EVX - 0.5, 0, 0.0]);
      return { light: flick(0.3), cam: C([EVX - 0.3, 1.6, 3.0], [EVX - 0.5, 1.4, -1], 42, [EVX - 0.4, 1.6, 2.6], null, 40),
        overlay: both(tag("CLERK"), title("“DON'T STEP OUT,\nI'M BRINGING\nYOU DOWN.”", 250, 88, "#ffd86a")) };
    case "fall": disp(Math.max(1, 12 - Math.floor(12 * t / Math.max(1, d - 8))));
      return { light: HOTEL, cam: C([EVX, 2.4, 1.6], [EVX, 2.55, -1.27], 34, [EVX, 2.45, 1.0], null, 32), overlay: title("GOING DOWN", 250, 108, "#ffd86a") };
    case "lobbyopen": clerk({ face: s(11) ? "think" : "neutral", look: 0.3 }); me({ face: "nervous", arms: "hang", look: -0.5 }, [HX + 0.6, 0, 1.6]);
      return { light: HOTEL, cam: C([HX + 0.2, 1.9, 6.6], [HX + 0.2, 1.4, -1], 48, [HX + 0.2, 1.88, 5.4], null, 45), overlay: title("THE LOBBY", 250, 112, "#ffd86a") };
    case "who": clerk({ face: "talk", talk: K.E.talk(f), arms: s(14) ? "shrug" : "point", look: 0.2 }); me({ face: s(13) ? "shock" : "nervous", arms: "hang", look: -0.7 }, [HX + 0.75, 0, 1.5]);
      return { light: HOTEL, cam: C([HX + 0.15, 1.65, 6.0], [HX + 0.15, 1.2, -1.6], 42, [HX + 0.15, 1.62, 5.4], null, 40),
        overlay: both(tag("CLERK"), s(14) ? title("“I NEVER CALLED\nTHE ELEVATOR.”", 250, 88, "#ff5a4a") : s(13) ? title("“1208 WENT UP\n5 MINUTES AGO.”", 250, 88, "#ffd86a") : title("“WHO ARE YOU?”", 250, 100, "#ffd86a")) };
    case "choice": clerk({ face: "nervous", look: 0.3 }); me({ face: s(17) ? "scared" : "think", arms: s(17) ? "hang" : "chin", look: 0.2 }, [HX + 0.6, 0, 1.4]);
      return { light: HOTEL, cam: C([HX + 0.2, 1.9, 6.8], [HX + 0.2, 1.35, -1], 48), overlay: choice(K, "GO UP TO 1208", "CHECK THE CAMERA", 15, 16, 17) };
  }
}
