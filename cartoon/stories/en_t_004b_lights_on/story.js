// en_t_004b_lights_on — @ai.batuhan English A/B cartoon series (fiction). Built by cartoon/en_kit/build.py; edit the parts there and rebuild.
export const meta = { fps: 30, frames: 1403, anchors: [14, 64, 150, 361, 470, 536, 609, 694, 800, 869, 941, 984, 1068, 1122, 1148, 1207, 1295, 1339], style: "hd2d" };
const SH = [[0, "sprint"], [1, "slam2"], [2, "recap"], [3, "gate"], [4, "rollback"], [6, "lights"], [7, "clap"], [8, "speak"], [11, "ring"], [12, "seat"], [14, "choice"]];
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
const AX = 600, EX = 700;   // plane cabin, close-ups (photo, badge)
const WX = 800;   // part 4 close-ups (plane window, tarmac)
const GATEON = { ...AIR, sunI: 0.6, hemiI: 0.75, amb: 0.2, card: "#e8ecf4", vig: 0.45 };
const CABIN = { ...AIR, sun: "#c8d4ff", sunI: 0.45, hemiI: 0.6, amb: 0.16, sky: "#6a7aa0", top: "#0a0e1a", bot: "#0a0e1a", fog: "#0a0e1a", fogNear: 10, fogFar: 34, card: "#b8c2dc", vig: 0.55 };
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
  // plane cabin (camera at the back, looking down the aisle to the cockpit)
  S.room({ x: AX, w: 4.6, d: 12, h: 3, wall: T.plaster("#cfd3dc"), floor: T.carpet("#2a3550", "#24304a"), floorRep: 0.4, window: false, door: false });
  for (const sx of [-1, 1]) for (let i = 0; i < 7; i++) { const z = -3.9 + i * 1.3; E.plane(0.34, 0.46, E.flat("#1b2a5a"), [AX + sx * 2.28, 1.55, z], { rot: [0, -sx * Math.PI / 2, 0], noShadow: true }); }
  for (const sx of [-1, 1]) E.box(1.3, 0.5, 11.4, E.mat("#e4e6ec"), [AX + sx * 1.65, 2.3, 0]);
  R.seats = []; for (let r = 0; r < 7; r++) { const z = -3.9 + r * 1.3; for (const x of [-1.65, -1.05, 1.05, 1.65]) { const c = r === 3 && x === 1.05 ? "#8a3a3a" : "#2f4f8a";
    E.box(0.56, 0.12, 0.55, E.mat(c), [AX + x, 0.42, z]); E.box(0.56, 0.8, 0.12, E.mat(c), [AX + x, 0.42, z + 0.3]); E.box(0.4, 0.16, 0.13, E.mat("#e8ecf2"), [AX + x, 1.06, z + 0.31]); } }
  E.label(T.sign("14C", { bg: "#f2c230", fg: "#1d1622", size: 200, border: null }), 0.4, 0.2, [AX + 1.05, 0.82, 0.37], { lit: false });
  R.env = E.box(0.36, 0.03, 0.26, E.mat("#f2c230"), [AX + 1.05, 0.55, 0.05]);
  E.plane(1.1, 2.4, E.flat("#ffe9b0"), [AX, 1.2, -5.97], { noShadow: true });
  R.ckL = new THREE.PointLight(0xffe0a0, 0, 7, 1.4); R.ckL.position.set(AX, 1.8, -5.2); E.scene.add(R.ckL);
  R.ck = E.group(null, [AX - 0.55, 0, -5.94]); E.box(1.1, 2.4, 0.06, E.mat("#9aa0aa", { map: T.metal("#9aa0aa") }), [0.55, 0, 0], { parent: R.ck }); E.sphere(0.05, E.mat("#e8c45a"), [0.95, 1.15, 0.06], { parent: R.ck });
  for (let i = 0; i < 12; i++) E.sphere(0.035, E.flat("#7ad0ff"), [AX + (i % 2 ? 0.62 : -0.62), 0.03, 5 - (i >> 1) * 1.8], { seg: 8 });
  // close-ups: photo, back of photo, security badge
  E.plane(30, 30, E.flat("#0b0e16", { fog: false }), [EX, 0, -4], { noink: true, noShadow: true });
  R.cu = {
    env: canvasTex(THREE, 900, 700, (c) => { c.fillStyle = "#6a2a2a"; c.fillRect(0, 0, 900, 700); c.fillStyle = "#8a3a3a"; c.beginPath(); c.roundRect(40, 40, 820, 620, 60); c.fill();
      c.strokeStyle = "#5a2222"; c.lineWidth = 6; for (const x of [300, 600]) { c.beginPath(); c.moveTo(x, 60); c.lineTo(x, 640); c.stroke(); }
      c.save(); c.translate(450, 360); c.rotate(-0.08); c.fillStyle = "#f2c230"; c.fillRect(-300, -190, 600, 380); c.strokeStyle = "#b8901a"; c.lineWidth = 8; c.beginPath(); c.moveTo(-300, -190); c.lineTo(0, 30); c.lineTo(300, -190); c.stroke();
      c.fillStyle = "#1d1622"; c.textAlign = "center"; c.font = `900 110px ${ff}`; c.fillText("14C", 0, 140); c.restore(); }),
    photo: canvasTex(THREE, 900, 700, (c) => { c.fillStyle = "#f6f3ea"; c.fillRect(0, 0, 900, 700); c.fillStyle = "#c9ccd4"; c.fillRect(50, 50, 800, 500); c.fillStyle = "#5a606c"; c.fillRect(50, 400, 800, 70);
      c.fillStyle = "#1c1f26"; for (const x of [120, 300, 640]) c.fillRect(x, 360, 110, 50); c.fillStyle = "#1b2a4a"; c.fillRect(300, 80, 300, 60); c.fillStyle = "#fff"; c.font = `900 30px ${ff}`; c.textAlign = "center"; c.fillText("BAGGAGE CLAIM 3", 450, 120);
      c.fillStyle = "#e8c39e"; c.beginPath(); c.arc(470, 250, 42, 0, 7); c.fill(); c.fillStyle = "#2a1d16"; c.fillRect(428, 205, 84, 22); c.fillStyle = "#2f6a5a"; c.fillRect(420, 292, 100, 150); c.fillStyle = "#1c1f26"; c.fillRect(530, 380, 90, 70);
      c.strokeStyle = "#ff3a3a"; c.lineWidth = 8; c.beginPath(); c.arc(470, 300, 120, 0, 7); c.stroke(); c.fillStyle = "#ff3a3a"; c.font = `900 44px ${ff}`; c.textAlign = "left"; c.fillText("23:04", 660, 530); }),
    back: canvasTex(THREE, 900, 700, (c) => { c.fillStyle = "#efe9d8"; c.fillRect(0, 0, 900, 700); c.fillStyle = "#b8202a"; c.textAlign = "center"; c.font = `italic 900 150px ${ff}`; c.fillText("Finally.", 450, 400); }),
    badge: canvasTex(THREE, 900, 600, (c) => { c.fillStyle = "#2a5fa8"; c.fillRect(0, 0, 900, 600); c.fillStyle = "#ffffff"; c.fillRect(30, 140, 840, 430); c.fillStyle = "#fff"; c.textAlign = "center"; c.font = `900 70px ${ff}`; c.fillText("AIRPORT SECURITY", 450, 100);
      c.fillStyle = "#c9ced8"; c.fillRect(70, 180, 260, 340); c.fillStyle = "#f0d0b0"; c.beginPath(); c.arc(200, 300, 70, 0, 7); c.fill(); c.fillStyle = "#7f8796"; c.fillRect(110, 380, 180, 140); c.fillStyle = "#55504a"; c.fillRect(135, 225, 130, 30);
      c.textAlign = "left"; c.fillStyle = "#7a8494"; c.font = `800 38px ${ff}`; c.fillText("OFFICER", 380, 250); c.fillText("ID", 380, 390); c.fillStyle = "#1d1622"; c.font = `900 64px ${ff}`; c.fillText("GREY", 380, 320); c.fillText("0914", 380, 460); }),
  };
  for (const k in R.cu) R.cu[k] = E.plane(k === "badge" ? 3.0 : 2.6, 2.0, E.flat("#ffffff", { fog: false, map: R.cu[k] }), [EX, 0.2, 0], { noShadow: true });
  R.ph.home = E.plane(1.75, 2.7, E.flat("#ffffff", { fog: false, map: canvasTex(THREE, 700, 1080, (c) => { c.fillStyle = "#23262f"; c.fillRect(0, 0, 700, 1080); c.fillStyle = "#151a24"; c.fillRect(34, 34, 632, 1012);
    c.fillStyle = "#ffffff"; c.textAlign = "center"; c.font = `900 110px ${ff}`; c.fillText("HOME", 350, 340); c.fillStyle = "#8a93a6"; c.font = `800 40px ${ff}`; c.fillText("calling...", 350, 420);
    c.fillStyle = "#2fbf5a"; c.beginPath(); c.arc(220, 640, 80, 0, 7); c.fill(); c.fillStyle = "#e0403a"; c.beginPath(); c.arc(480, 640, 80, 0, 7); c.fill(); }) }), [NX, 0.2, 0], { noShadow: true });
  // part 4: plane window close-ups, tarmac view with a moving jet, courier badge, suitcase phone
  E.plane(30, 30, E.flat("#0b0e16", { fog: false }), [WX, 0, -4], { noink: true, noShadow: true });
  const oval = (c, inner) => { c.fillStyle = "#d8dce4"; c.fillRect(0, 0, 700, 900); c.save(); c.beginPath(); c.roundRect(110, 110, 480, 680, 240); c.clip(); inner(c); c.restore();
    c.strokeStyle = "#9aa0aa"; c.lineWidth = 26; c.beginPath(); c.roundRect(110, 110, 480, 680, 240); c.stroke(); };
  const gateView = (c) => { c.fillStyle = "#0d1630"; c.fillRect(0, 0, 700, 900); c.fillStyle = "#3a4256"; c.fillRect(0, 420, 700, 480); c.fillStyle = "#f2c230"; c.fillRect(190, 300, 320, 130);
    c.fillStyle = "#1d1622"; c.textAlign = "center"; c.font = `900 84px ${ff}`; c.fillText("GATE 9", 350, 395); c.fillStyle = "#59647e"; for (let i = 0; i < 4; i++) c.fillRect(150 + i * 110, 600, 90, 70); };
  R.win = {
    gate: canvasTex(THREE, 700, 900, (c) => oval(c, gateView)),
    glitch: canvasTex(THREE, 700, 900, (c) => oval(c, (c) => { gateView(c); for (let i = 0; i < 14; i++) { c.fillStyle = i % 2 ? "rgba(122,208,255,.55)" : "rgba(255,90,74,.45)"; c.fillRect(0, 120 + i * 52, 700, 10 + (i * 7) % 18); } })),
    tarmac: canvasTex(THREE, 1000, 700, (c) => { c.fillStyle = "#070b18"; c.fillRect(0, 0, 1000, 700); c.fillStyle = "#e8eefc"; for (let i = 0; i < 50; i++) c.fillRect((i * 137) % 1000, (i * 61) % 260, 3, 3);
      c.fillStyle = "#2a3044"; c.fillRect(0, 430, 1000, 270); c.fillStyle = "#f2c230"; for (let i = 0; i < 8; i++) c.fillRect(40 + i * 130, 600, 70, 10);
      c.fillStyle = "#3a4256"; c.fillRect(560, 160, 420, 280); c.fillStyle = "#ffe9a0"; c.fillRect(600, 230, 340, 210); c.fillStyle = "#1d1622"; c.font = `900 50px ${ff}`; c.textAlign = "center"; c.fillText("HANGAR 2", 770, 210);
      c.strokeStyle = "#9aa0aa"; c.lineWidth = 18; c.strokeRect(9, 9, 982, 682); }),
  };
  for (const k in R.win) R.win[k] = E.plane(k === "tarmac" ? 3.2 : 1.6, k === "tarmac" ? 2.24 : 2.06, E.flat("#ffffff", { fog: false, map: R.win[k] }), [WX, 0.2, 0], { noShadow: true });
  R.jet = E.plane(1.5, 0.6, E.flat("#ffffff", { fog: false, transparent: true, map: canvasTex(THREE, 600, 240, (c) => { c.fillStyle = "#c8d0e0"; c.beginPath(); c.ellipse(300, 150, 260, 42, 0, 0, 7); c.fill();
    c.fillRect(90, 60, 60, 100); c.fillStyle = "#a8b0c0"; c.beginPath(); c.moveTo(250, 160); c.lineTo(420, 160); c.lineTo(330, 225); c.fill(); c.fillStyle = "#1d2a44"; for (let i = 0; i < 9; i++) c.fillRect(200 + i * 30, 135, 14, 12); c.fillStyle = "#ffe9a0"; c.beginPath(); c.arc(548, 150, 10, 0, 7); c.fill(); }) }), [WX, 0, 0.05], { noShadow: true });
  R.cu.courier = E.plane(3.0, 2.0, E.flat("#ffffff", { fog: false, map: canvasTex(THREE, 900, 600, (c) => { c.fillStyle = "#0b0e16"; c.fillRect(0, 0, 900, 600);
    const g = c.createLinearGradient(0, 80, 0, 520); g.addColorStop(0, "#eef2f8"); g.addColorStop(1, "#9aa4b4"); c.fillStyle = g; c.beginPath(); c.roundRect(110, 80, 680, 440, 50); c.fill();
    c.strokeStyle = "#5a6474"; c.lineWidth = 10; c.stroke(); c.fillStyle = "#1d2a44"; c.textAlign = "center"; c.font = `900 84px ${ff}`; c.fillText("COURIER", 450, 220);
    c.fillStyle = "#b8202a"; c.font = `900 120px ${ff}`; c.fillText("YOU", 450, 360); c.fillStyle = "#1d2a44"; c.font = `800 46px ${ff}`; c.fillText("LEVEL ONE · 14C", 450, 455); }) }), [EX, 0.2, 0], { noShadow: true });
  R.ph.seat = E.plane(1.75, 2.7, E.flat("#ffffff", { fog: false, map: canvasTex(THREE, 700, 1080, (c) => { c.fillStyle = "#23262f"; c.fillRect(0, 0, 700, 1080); c.fillStyle = "#151a24"; c.fillRect(34, 34, 632, 1012);
    c.fillStyle = "#ffffff"; c.textAlign = "center"; c.font = `900 80px ${ff}`; c.fillText("SEAT 14C", 350, 330); c.fillStyle = "#8a93a6"; c.font = `800 40px ${ff}`; c.fillText("calling...", 350, 410);
    c.fillStyle = "#2fbf5a"; c.beginPath(); c.arc(220, 640, 80, 0, 7); c.fill(); c.fillStyle = "#e0403a"; c.beginPath(); c.arc(480, 640, 80, 0, 7); c.fill(); }) }), [NX, 0.2, 0], { noShadow: true });
  // red coat left on a gate seat
  R.coat = E.group(null, [GX + 0.35, 0, 1.4]); E.box(0.62, 0.12, 0.55, E.mat("#e0343a"), [0, 0.53, 0.02], { parent: R.coat }); E.box(0.62, 0.55, 0.08, E.mat("#a8222a"), [0, 0.6, -0.26], { parent: R.coat });
  for (const x of [-0.22, 0.22]) E.box(0.14, 0.5, 0.12, E.mat("#e0343a"), [x, 0.12, 0.3], { parent: R.coat }); E.box(0.5, 0.1, 0.16, E.mat("#8a1a20"), [0, 1.12, -0.24], { parent: R.coat }); E.box(0.16, 0.05, 0.24, E.mat("#7ad0ff", { emissive: "#7ad0ff", glow: 2 }), [0.12, 0.66, 0.08], { parent: R.coat, rot: [0, 0.4, 0] });
  const me = { shirt: "#e8e0d0", jacket: "#2f6a5a", hair: "spiky", hairCol: "#2a1d16", skin: "#e8c39e", seed: 7, pants: "#2a2d3a" };
  E.actor("you", me);
  E.actor("woman", { shirt: "#f2e6d8", jacket: "#c0282e", hair: "long", hairCol: "#1a1210", skin: "#c98f66", seed: 3, pants: "#1d1622" });
  E.actor("grey", { shirt: "#ffffff", jacket: "#7f8796", tie: "#2a2d3a", hair: "short", hairCol: "#55504a", skin: "#f0d0b0", seed: 9, pants: "#6a7280", glasses: true });
  E.actor("pilot", { shirt: "#ffffff", jacket: "#7f8796", tie: "#2a2d3a", hair: "short", hairCol: "#55504a", skin: "#f0d0b0", seed: 9, pants: "#6a7280", glasses: true, hat: "cap", hatCol: "#1d2a44" });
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
  for (const k in R.cu) R.cu[k].visible = false; R.coat.visible = false; R.ck.rotation.y = 0; R.ckL.intensity = 0; for (const k in R.win) R.win[k].visible = false; R.jet.visible = false;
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

const EPNAME = "THE WRONG SUITCASE · PART 4";
function EP(n, K) {
  const { t, f, X, put, C, shake, FX } = K, s = (i) => f >= meta.anchors[i] - 4, P = [GX - 0.1, 0, 1.9], W = [GX - 1.15, 0, 1.45];
  const me = (o = {}, p = P) => put("you", 7, p, { face: "nervous", arms: "holdR", prop: BAG, look: -0.4, ...o });
  const woman = (o = {}) => put("woman", 3, W, { legs: "sit", face: "sly", arms: "hang", look: 0.5, ...o });
  const camGate = (v = 46) => C([GX - 0.6, 1.9, 6.6], [GX - 0.6, 1.25, 1.2], v, [GX - 0.6, 1.86, 5.9], null, v - 2);
  switch (n) {
    case "sprint": { const z = -2 + 6 * X.smooth(X.span(t, 0, 40)); me({ legs: "run", phase: t / 9, face: "scared", look: 0 }, [AX + 0.1, 0, z]);
      return { light: CABIN, cam: C([AX + 0.3, 1.9, 8.2], [AX, 1.3, -2], 46, [AX + 0.3, 1.9, 7.8], null, 45), overlay: title("RUN!", 250, 124, "#ff5a4a") }; }
    case "slam2": me({ face: "shock", arms: "holdR", tilt: shake * 1.5, look: -0.8 });
      return { light: GATE, flash: t < 4 ? 0.35 : 0, cam: camGate(44), overlay: title("ONE SECOND\nLATE", 250, 100, "#ffd86a") };
    case "recap": return { cam: K.C([PX, 0, 10], [PX, 0, 0], 34, [PX, 0, 9.2], null, 33), overlay: title("THE WRONG\nSUITCASE", 250, 100, "#ffd86a") };
    case "gate": me({ face: "nervous", look: -0.7 });
      return { light: GATE, cam: camGate(48), overlay: title("BACK AT\nGATE 9", 250, 104, "#ffd86a") };
    case "rollback": { R.win.tarmac.visible = true; R.jet.visible = true; const u = X.smooth(X.span(t, 6, K.d - 6));
      R.jet.position.set(WX - 0.9 + 1.75 * u, -0.38 + 0.22 * u, 0.05); R.jet.scale.setScalar(1.3 - 0.75 * u);
      return { cam: K.C([WX, 0, 10.8], [WX, 0, 0], 34, [WX, 0, 10.2], null, 33), overlay: s(5) ? title("IT ROLLS\nBACKWARD", 250, 100, "#ff5a4a") : title("NO TAKEOFF?", 250, 104) }; }
    case "lights": me({ face: "shock", arms: "up", prop: null, look: -0.5 }); woman({ face: "smug" });
      return { light: [GATE, GATEON, X.smooth(X.span(t, 0, 8))], flash: t < 5 ? 0.25 : 0, cam: C([GX - 0.6, 1.95, 7.2], [GX - 0.6, 1.25, 1], 50), overlay: title("LIGHTS ON", 250, 110, "#ffd86a") };
    case "clap": woman({ face: "happy", arms: t % 10 < 5 ? "hold" : "reach" }); me({ face: "shock", look: -0.8 });
      return { light: GATEON, cam: C([GX - 0.6, 1.9, 7.0], [GX - 0.6, 1.2, 1.2], 48, [GX - 0.6, 1.88, 6.6], null, 46), overlay: title("CLAP.\nCLAP.", 250, 112, "#ffd86a") };
    case "speak": woman({ face: s(10) ? "sly" : "talk", talk: K.E.talk(f), arms: s(10) ? "point" : "hang" }); me({ face: "nervous", look: -0.8 });
      return { light: GATEON, cam: C([GX - 0.75, 1.85, 6.8], [GX - 0.7, 1.15, 1.3], 46, [GX - 0.75, 1.82, 6.3], null, 44),
        overlay: both(tag("WOMAN IN RED"), title(s(10) ? "“NOW HE\nNEEDS YOU.”" : s(9) ? "“HE NEEDED THAT\nCASE ON THE PLANE.”" : "“NOBODY HAS\nEVER RUN.”", 250, 92, "#ffd86a")) };
    case "ring": me({ face: "scared", arms: "holdR", prop: { ...BAG, dx: t % 6 < 3 ? 4 : -4 }, look: -0.2, tilt: shake }); FX.push({ kind: "lines", pos: [P[0] + 0.5, 1.0, P[2] + 0.2], size: 0.5, t: t / 30 });
      return { light: GATEON, cam: C([GX - 0.1, 1.75, 5.8], [GX - 0.1, 1.15, 1.9], 40, [GX - 0.1, 1.72, 5.2], null, 38), overlay: title("RING.\nRING.", 250, 112, "#ff5a4a") };
    case "seat": return { light: GATEON, cam: camPh(K, "seat"), overlay: s(13) ? title("THAT'S YOU.", 250, 108, "#ff5a4a") : null };
    case "choice": woman({ face: "sly" }); me({ face: s(16) ? "scared" : "think", arms: s(16) ? "holdR" : "chin", prop: s(16) ? { kind: "phone", hand: "r" } : BAG, look: -0.5 });
      return { light: GATEON, cam: C([GX - 0.6, 1.95, 7.2], [GX - 0.6, 1.25, 1], 50), overlay: choice(K, "ANSWER THE PHONE", "GIVE IT TO POLICE", 14, 15, 16) };
  }
}
