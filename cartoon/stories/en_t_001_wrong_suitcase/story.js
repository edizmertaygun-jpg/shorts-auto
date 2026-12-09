// en_t_001_wrong_suitcase — @ai.batuhan English A/B cartoon series (fiction). Built by cartoon/en_kit/build.py; edit the parts there and rebuild.
export const meta = { fps: 30, frames: 1316, anchors: [14, 61, 99, 238, 302, 410, 474, 556, 607, 692, 727, 744, 791, 910, 991, 1062, 1146, 1190] };
const SH = [[0, "hook"], [2, "claim"], [3, "grab"], [4, "tag"], [5, "ring"], [6, "answer"], [7, "caller"], [10, "click"], [11, "speaker"], [13, "look"], [14, "choice"]];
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

// ---------- series T: THE WRONG SUITCASE (thriller) ----------
const AIR = { sun: "#f2f6ff", sunI: 0.75, az: -20, el: 60, sky: "#cfd8e8", ground: "#3a4050", hemiI: 0.8, amb: 0.22, top: "#1a2030", bot: "#1a2030", fog: "#1a2030", fogNear: 18, fogFar: 60, card: "#f2f2f2", sat: 0.95, warm: -0.02, con: 1.1, vig: 0.45 };
const TENSE = { ...AIR, sunI: 0.4, hemiI: 0.5, amb: 0.14, card: "#c9cede", vig: 0.6, warm: -0.05 };
const GATE = { ...AIR, sun: "#9fb0e0", sunI: 0.3, hemiI: 0.45, amb: 0.12, sky: "#3a4a7a", top: "#05070f", bot: "#05070f", fog: "#05070f", fogNear: 8, fogFar: 30, card: "#aab4d0", vig: 0.62 };
const BX = 0, GX = 100, DX = 200, NX = 300, SX = 400, PX = 500;   // baggage, gate, desk, phone, screen, pass
const CASE = "#1c1f26";

export function build(E) {
  const { S, T, THREE } = E;
  // baggage claim
  S.room({ x: BX, w: 8, d: 6, h: 4.2, wall: T.plaster("#c9ccd4"), floor: T.tiles("#9aa0aa", "#8a909a", 8), floorRep: 0.3, window: false, door: false });
  E.box(7.6, 0.55, 1.3, E.mat("#5a606c", { map: T.metal("#6a707c") }), [BX, 0, -1.6]); E.box(7.6, 0.05, 1.1, E.mat("#23262c"), [BX, 0.55, -1.6]);
  R.cases = [-3, -1.6, 0.2, 1.7, 3.1].map((x, i) => E.box(0.75, 0.5, 0.32, E.mat(i === 2 ? CASE : ["#1c1f26", "#2a2e38", "#1c1f26", "#30343e", "#1c1f26"][i]), [BX + x, 0.6, -1.6]));
  E.label(T.sign("BAGGAGE CLAIM 3", { bg: "#1b2a4a", fg: "#ffffff", size: 140, border: null }), 2.6, 0.75, [BX, 3.7, -2.97], { lit: false });
  E.label(T.sign("23:00", { bg: "#111", fg: "#ff5a3c", size: 230, w: 600, border: null }), 0.9, 0.45, [BX + 2.6, 3.7, -2.97], { lit: false });
  // gate 9
  S.room({ x: GX, w: 9, d: 6, h: 4.2, wall: T.plaster("#3a4256"), floor: T.carpet("#2a3550", "#2a3550"), floorRep: 0.3, window: false, door: false });
  E.plane(6, 2.6, E.flat("#ffffff", { map: canvasTex(THREE, 900, 390, (c) => { c.fillStyle = "#0d1630"; c.fillRect(0, 0, 900, 390); c.fillStyle = "#e8eefc";
    for (let i = 0; i < 40; i++) c.fillRect((i * 97) % 900, (i * 53) % 200, 3, 3); c.fillStyle = "#5a6688"; c.fillRect(0, 300, 900, 90);
    c.fillStyle = "#c8d0e0"; c.beginPath(); c.ellipse(520, 270, 260, 34, 0, 0, 7); c.fill(); c.fillRect(470, 180, 70, 100); c.fillRect(380, 255, 240, 18); }) }), [GX + 0.6, 2.1, -2.96], { noShadow: true });
  E.label(T.sign("GATE 9", { bg: "#f2c230", fg: "#1d1622", size: 220, border: null, sub: "CLOSED", subSize: 70 }), 1.7, 0.64, [GX - 3, 3.2, -2.9], { lit: false });
  for (const z of [-0.6, 1.4]) for (let i = 0; i < 6; i++) { const x = GX - 3.4 + i * 0.75; E.box(0.66, 0.08, 0.6, E.mat("#59647e"), [x, 0.45, z]); E.box(0.66, 0.6, 0.08, E.mat("#59647e"), [x, 0.5, z - 0.3]); }
  // information desk
  S.room({ x: DX, w: 8, d: 6, h: 4.2, wall: T.plaster("#d8dde6"), floor: T.tiles("#a8aeb8", "#9aa0aa", 8), floorRep: 0.3, window: false, door: false });
  S.counter(DX, -0.6, { w: 3.4, col: "#3a5a8a", top: "#e9edf2" });
  E.label(T.sign("INFORMATION", { bg: "#2a5fa8", fg: "#ffffff", size: 150, border: null }), 2.6, 0.75, [DX, 3.7, -2.97], { lit: false });
  E.box(0.7, 0.5, 0.08, E.mat("#20232a"), [DX + 1.1, 1.1, -0.7]);
  R.desk = E.box(0.75, 0.5, 0.32, E.mat("#8a4a2a"), [DX - 1.1, 1.1, -0.55]); R.desk.visible = false;
  // close-ups
  for (const x of [NX, SX, PX]) E.plane(30, 30, E.flat("#0b0e16", { fog: false }), [x, 0, -4], { noink: true, noShadow: true });
  R.ph = {
    call: canvasTex(THREE, 700, 1080, (c) => { c.fillStyle = "#23262f"; c.fillRect(0, 0, 700, 1080); c.fillStyle = "#151a24"; c.fillRect(34, 34, 632, 1012);
      c.fillStyle = "#ffffff"; c.textAlign = "center"; c.font = `900 60px ${ff}`; c.fillText("UNKNOWN", 350, 300); c.fillText("CALLER", 350, 370);
      c.fillStyle = "#8a93a6"; c.font = `800 40px ${ff}`; c.fillText("calling...", 350, 440);
      c.fillStyle = "#2fbf5a"; c.beginPath(); c.arc(350, 820, 80, 0, 7); c.fill(); c.fillStyle = "#ffffff"; c.font = `900 64px ${ff}`; c.fillText("✆", 350, 842); }),
    tag: canvasTex(THREE, 700, 1080, (c) => { c.fillStyle = "#0b0e16"; c.fillRect(0, 0, 700, 1080); c.fillStyle = "#f2c230"; c.beginPath(); c.roundRect(90, 160, 520, 760, 40); c.fill();
      c.fillStyle = "#0b0e16"; c.beginPath(); c.arc(350, 240, 34, 0, 7); c.fill(); c.textAlign = "left"; c.fillStyle = "#1d1622"; c.font = `900 54px ${ff}`;
      c.fillText("NAME:", 140, 400); c.fillText("SEAT:", 140, 640); c.strokeStyle = "#1d1622"; c.lineWidth = 5; c.beginPath(); c.moveTo(140, 470); c.lineTo(560, 470); c.stroke();
      c.font = `900 150px ${ff}`; c.fillStyle = "#b8202a"; c.fillText("14C", 150, 800); }),
  };
  for (const k in R.ph) R.ph[k] = E.plane(1.75, 2.7, E.flat("#ffffff", { fog: false, map: R.ph[k] }), [NX, 0.2, 0], { noShadow: true });
  R.cctv = E.plane(2.9, 2.0, E.flat("#ffffff", { fog: false, map: canvasTex(THREE, 900, 620, (c) => {
    c.fillStyle = "#c8ccc4"; c.fillRect(0, 0, 900, 620); c.fillStyle = "#8a8f88"; c.fillRect(0, 470, 900, 150);
    c.fillStyle = "#6a4a32"; c.fillRect(330, 120, 240, 360); c.fillStyle = "#4a3222"; c.fillRect(350, 140, 200, 330); c.fillStyle = "#e8c45a"; c.beginPath(); c.arc(525, 310, 10, 0, 7); c.fill();
    c.fillStyle = "#e8e4d8"; c.fillRect(420, 70, 60, 36); c.fillStyle = "#1d1622"; c.font = `900 30px ${ff}`; c.textAlign = "center"; c.fillText("12", 450, 99);
    c.fillStyle = "#15161a"; c.beginPath(); c.arc(660, 250, 34, 0, 7); c.fill(); c.fillRect(625, 285, 70, 150); c.fillRect(630, 430, 25, 70); c.fillRect(665, 430, 25, 70); c.fillRect(600, 420, 120, 80);
    const g = c.createLinearGradient(0, 0, 0, 620); g.addColorStop(0, "rgba(0,40,0,.18)"); g.addColorStop(1, "rgba(0,0,0,.35)"); c.fillStyle = g; c.fillRect(0, 0, 900, 620);
    c.fillStyle = "#ff3a3a"; c.beginPath(); c.arc(50, 50, 16, 0, 7); c.fill(); c.fillStyle = "#ffffff"; c.textAlign = "left"; c.font = `900 40px ${ff}`; c.fillText("LIVE · YOUR FRONT DOOR", 80, 64);
  }) }), [SX, 0.2, 0], { noShadow: true });
  R.pass = E.plane(3.0, 1.35, E.flat("#ffffff", { fog: false, map: canvasTex(THREE, 1000, 450, (c) => {
    c.fillStyle = "#f6f3ea"; c.fillRect(0, 0, 1000, 450); c.fillStyle = "#b8202a"; c.fillRect(0, 0, 1000, 100); c.fillStyle = "#ffffff"; c.font = `900 56px ${ff}`; c.fillText("BOARDING PASS", 40, 70);
    c.fillStyle = "#7a8494"; c.font = `800 32px ${ff}`; c.fillText("PASSENGER", 40, 170); c.fillText("TO", 40, 290); c.fillText("DEPARTS", 620, 290);
    c.fillStyle = "#1d1622"; c.font = `900 64px ${ff}`; c.fillText("YOU", 40, 235); c.fillText("??????", 40, 360); c.fillText("23:20", 620, 360);
    for (let i = 0; i < 30; i++) c.fillRect(620 + i * 12, 130, i % 3 ? 4 : 8, 90);
  }) }), [PX, 0.2, 0], { noShadow: true });
  const me = { shirt: "#e8e0d0", jacket: "#2f6a5a", hair: "spiky", hairCol: "#2a1d16", skin: "#e8c39e", seed: 7, pants: "#2a2d3a" };
  E.actor("you", me);
  E.actor("woman", { shirt: "#f2e6d8", jacket: "#c0282e", hair: "long", hairCol: "#1a1210", skin: "#c98f66", seed: 3, pants: "#1d1622" });
  E.actor("grey", { shirt: "#ffffff", jacket: "#7f8796", tie: "#2a2d3a", hair: "short", hairCol: "#55504a", skin: "#f0d0b0", seed: 9, pants: "#6a7280", glasses: true });
  E.actor("agent", { shirt: "#ffffff", jacket: "#2a5fa8", hair: "bun", hairCol: "#5a3a22", skin: "#f2d6b8", seed: 2, pants: "#1d2a44" });
}

export function frame(f, E) {
  const X = E.X, sh = shotAt(f), { t, d, f0, f1 } = sh, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const C = (p0, l0, v0, p1, l1, v1) => E.camAt(f, [{ f: f0, pos: p0, look: l0, fov: v0 }, { f: f1, pos: p1 || p0, look: l1 || l0, fov: v1 || v0 }], { creep: 0.04 });
  const put = (id, seed, pos, o, tint) => A.push({ id, pos, tint, st: st(seed, o) });
  const on = (i, n = 10) => X.smooth(X.span(f, meta.anchors[i] - 2, meta.anchors[i] + n));
  const shake = 1.2 * Math.sin(t * 1.4);
  for (const k in R.ph) R.ph[k].visible = false;
  R.cases.forEach((m, i) => { m.position.x = BX - 3.6 + ((i * 1.5 + f / 90) % 7.2); });
  const K = { X, t, d, f, f0, f1, A, FX, st, C, put, on, shake, E };
  const r = EP(sh.name, K) || {}, cam = r.cam;
  const dof = { focus: A.length ? A[0].pos.map((v, i) => (i === 1 ? 1.4 : v)) : cam.look, amount: 4, range: A.length ? 0.9 : 2 };
  return { cam, light: r.light || AIR, dof, actors: A, fx: FX, flash: r.flash || 0, overlay: both(badge(EPNAME), r.overlay), focusPt: cam.look };
}
const BAG = { kind: "briefcase", hand: "r" };
const camWide = (K, x, v = 50) => K.C([x, 1.95, 7.6], [x, 1.4, -1], v, [x, 1.9, 6.8], null, v - 2);
const camPh = (K, key) => { R.ph[key].visible = true; R.ph[key].rotation.z = K.t < 14 ? 0.03 * Math.sin(K.t * 2) : 0; return K.C([NX, 0, 6.2], [NX, -0.1, 0], 34, null, null, 31); };
const choice = (K, a, b, iA, iB, iQ) => both(K.f >= meta.anchors[iQ] - 4 ? title(COMMENT, 190, 84, "#ffd86a") : null, card(K.on(iA), "A", a, 250, "#b8262e"), card(K.on(iB), "B", b, 440, "#2a5fa8"));

const EPNAME = "THE WRONG SUITCASE · PART 1";
function EP(n, K) {
  const { t, f, put, C, shake, FX } = K, s = (i) => f >= meta.anchors[i] - 4, P = [BX - 0.4, 0, 1.2];
  switch (n) {
    case "hook": put("you", 7, P, { face: s(1) ? "shock" : "nervous", arms: "holdR", prop: BAG, look: 0.5, tilt: s(1) ? shake : 0 }); if (s(1)) FX.push({ kind: "lines", pos: [P[0] + 0.6, 0.9, P[2] + 0.1], size: 0.5, t: t / 30 });
      return { light: s(1) ? TENSE : AIR, cam: C([BX - 0.4, 1.95, 6.2], [BX - 0.4, 1.4, 0], 48, [BX - 0.4, 1.9, 5.2], null, 46), overlay: s(1) ? title("AND IT'S\nRINGING.", 250, 108, "#ff5a4a") : title("NOT YOUR\nSUITCASE", 250, 104) };
    case "claim": return { cam: camWide(K, BX), overlay: title("11 PM", 250, 120, "#ffd86a") };
    case "grab": put("you", 7, [BX + 0.6 - t / 50, 0, 0.2 + t / 60], { legs: "walk", phase: t / 16, face: "neutral", arms: "holdR", prop: BAG, look: -0.4 }); return { cam: camWide(K, BX) };
    case "tag": return { cam: camPh(K, "tag") };
    case "ring": put("you", 7, P, { face: "shock", arms: "holdR", prop: BAG, look: 0.6, tilt: shake }); FX.push({ kind: "exclaim", pos: [P[0] + 0.5, 2.5, P[2]], size: 0.4, t: 0 });
      return { light: TENSE, cam: C([P[0], 1.9, 5], [P[0], 1.4, 0], 46), overlay: title("RING. RING.", 250, 110, "#ff5a4a") };
    case "answer": return { light: TENSE, cam: camPh(K, "call") };
    case "caller": put("you", 7, P, { face: "scared", arms: "holdR", prop: { kind: "phone", hand: "r" }, look: 0.5 });
      return { light: TENSE, cam: C([P[0], 1.9, 4.6], [P[0], 1.5, 0], 42, [P[0], 1.9, 3.8], null, 40),
        overlay: both(tag("UNKNOWN CALLER"), title(s(9) ? "“TELL NO ONE.”" : s(8) ? "“GATE 9.\n20 MINUTES.”" : "“DON'T OPEN IT.”", 250, 96, "#ffd86a")) };
    case "click": put("you", 7, P, { face: "shock", arms: "holdR", prop: { kind: "phone", hand: "r" }, look: 0.5 }); return { light: TENSE, cam: C([P[0], 1.9, 4.2], [P[0], 1.6, 0], 40), overlay: title("CLICK.", 250, 120) };
    case "speaker": put("you", 7, P, { face: "scared", arms: "holdR", prop: BAG, look: -0.6 });
      return { cam: camWide(K, BX, 48), overlay: both(tag("AIRPORT SPEAKERS"), title("“PASSENGER 14C...”", 250, 92, "#ffd86a")) };
    case "look": put("you", 7, P, { face: "nervous", arms: "holdR", prop: BAG, look: -0.8, tilt: shake }); FX.push({ kind: "sweat", pos: [P[0] + 0.35, 2.15, P[2]], size: 0.35, t: t / 30 });
      return { light: TENSE, cam: C([P[0] - 0.4, 1.9, 4.4], [P[0], 1.5, 0], 42, [P[0] - 0.2, 1.9, 3.8], null, 40), overlay: title("WHO ELSE\nWANTS IT?", 250, 100, "#ff5a4a") };
    case "choice": put("you", 7, P, { face: s(16) ? "scared" : "think", arms: s(16) ? "shrug" : "chin", look: 0.5 });
      return { light: TENSE, cam: C([BX - 0.4, 1.95, 7.2], [BX - 0.4, 1.4, -1], 50), overlay: choice(K, "TAKE IT TO GATE 9", "GO TO THE DESK", 14, 15, 16) };
  }
}
