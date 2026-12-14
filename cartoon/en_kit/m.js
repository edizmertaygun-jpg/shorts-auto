// ---------- series M: THE PENNY DEAL (money) ----------
const DAY = { sun: "#fff0d0", sunI: 1.0, az: -35, el: 42, sky: "#9fd0f0", ground: "#5f8a3a", hemiI: 0.85, amb: 0.25, top: "#6fb6e8", bot: "#d8eef8", fog: "#cfe6f2", fogNear: 40, fogFar: 160, card: "#ffffff", sat: 1.05, warm: 0.04, con: 1.06, vig: 0.4 };
const GOLD = { ...DAY, sun: "#ffc890", sunI: 0.9, az: 60, el: 18, sky: "#f0b080", top: "#e8906a", bot: "#ffd8a8", fog: "#f0c8a0", card: "#ffe8d0", warm: 0.12, vig: 0.5 };
const DRAMA = { ...DAY, sunI: 0.45, hemiI: 0.45, amb: 0.14, top: "#2a3050", bot: "#4a5070", fog: "#3a4060", fogNear: 20, fogFar: 90, card: "#c8cde0", sat: 0.85, warm: -0.04, vig: 0.62 };
const PX = 0, EX = 300, NX = 400, KX = 500, BX = 600;   // park, envelopes, notebook, key, three briefcases
const money = (v) => v < 1 ? Math.round(v * 100) + "¢" : "$" + v.toLocaleString("en-US", { minimumFractionDigits: v % 1 ? 2 : 0, maximumFractionDigits: 2 });
const dayCard = (day, amount, col = "#7ae08a") => (g, w) => {
  const k = w / 1080; g.save(); g.fillStyle = "rgba(10,8,14,.78)"; g.beginPath(); g.roundRect(110 * k, 170 * k, 860 * k, 330 * k, 40 * k); g.fill();
  g.textAlign = "center"; g.fillStyle = "#ffffff"; g.font = `900 ${80 * k}px ${ff}`; g.fillText("DAY " + day, w / 2, 270 * k);
  const fs = fit(g, amount, 130, 800, k); g.font = `900 ${fs * k}px ${ff}`; g.lineJoin = "round"; g.lineWidth = 14 * k; g.strokeStyle = "#1d1622"; g.strokeText(amount, w / 2, 430 * k); g.fillStyle = col; g.fillText(amount, w / 2, 430 * k); g.restore();
};

export function build(E) {
  const { S, T, THREE } = E;
  E.ground(T.grass("#7fb35a"), 220, 0.25, [PX, -0.02, 0]);
  E.box(60, 0.03, 2.2, E.mat("#d9c9a4", { map: T.dirt("#d9c9a4") }), [PX, -0.01, 1.4]);
  S.bench(PX, -0.6); S.lamp(PX - 2.6, -1.2, {}); S.lamp(PX + 9, -1.2, {});
  for (const [x, z, s] of [[-6, -5, 1.4], [5, -6, 1.6], [-11, -9, 1.8], [11, -10, 1.7], [-3, -14, 2], [8, -16, 2], [-16, -4, 1.5], [16, -5, 1.5]]) S.tree(PX + x, z, { s });
  S.bush(PX - 1.8, -1.3, 0.8); S.bush(PX + 2.4, -1.4, 0.9); S.hills({ z: -70 }); S.clouds({ n: 7, y: 30, z: -110 });
  // cash stack (grows with the money)
  R.cash = []; for (let i = 0; i < 60; i++) { const col = i % 5, lay = Math.floor(i / 5); const b = E.box(0.5, 0.12, 0.26, E.mat("#5fae5a"), [PX + 1.35 + (col % 3) * 0.52 + (col > 2 ? 0.26 : 0), lay * 0.125, -0.15 + (col > 2 ? 0.3 : 0)]);
    E.box(0.1, 0.125, 0.27, E.mat("#e8e0b0"), [0, 0, 0], { parent: b }); R.cash.push(b); }
  R.coin = E.cyl(0.14, 0.14, 0.03, E.mat("#c8794a", { m: 0.6 }), [PX + 0.95, 0.52, -0.55]);
  // envelopes
  E.plane(30, 30, E.flat("#1a1410", { fog: false }), [EX, 0, -4], { noink: true, noShadow: true });
  const env = (txt, sub, col) => canvasTex(THREE, 600, 420, (c) => { c.fillStyle = col; c.fillRect(0, 0, 600, 420); c.strokeStyle = "rgba(0,0,0,.25)"; c.lineWidth = 6;
    c.beginPath(); c.moveTo(0, 0); c.lineTo(300, 210); c.lineTo(600, 0); c.stroke(); c.fillStyle = "#b8202a"; c.beginPath(); c.arc(300, 210, 44, 0, 7); c.fill();
    c.fillStyle = "#1d1622"; c.textAlign = "center"; c.font = `900 70px ${ff}`; c.fillText(txt, 300, 340); c.font = `800 40px ${ff}`; c.fillText(sub, 300, 395); });
  R.env1 = E.plane(1.3, 0.91, E.flat("#ffffff", { fog: false, map: env("$1,000,000", "TODAY", "#f2e6c8") }), [EX, 1.2, 0], { noShadow: true });
  R.env2 = E.plane(1.3, 0.91, E.flat("#ffffff", { fog: false, map: env("1¢", "×2 EVERY DAY", "#e8d8b0") }), [EX, 0.1, 0], { noShadow: true });
  // notebook
  E.plane(30, 30, E.flat("#1a1410", { fog: false }), [NX, 0, -4], { noink: true, noShadow: true });
  R.note = E.plane(2.4, 2.1, E.flat("#ffffff", { fog: false, map: canvasTex(THREE, 800, 700, (c) => { c.fillStyle = "#fbf6e6"; c.fillRect(0, 0, 800, 700); c.strokeStyle = "#cfe0f0"; c.lineWidth = 3;
    for (let i = 0; i < 10; i++) { c.beginPath(); c.moveTo(0, 120 + i * 60); c.lineTo(800, 120 + i * 60); c.stroke(); } c.strokeStyle = "#e8a0a0"; c.beginPath(); c.moveTo(90, 0); c.lineTo(90, 700); c.stroke();
    c.fillStyle = "#2a3a6a"; c.font = `italic 800 52px ${ff}`; [["Day 10", "$5.12"], ["Day 20", "$5,242.88"], ["Day 30", "$5,368,709.12"]].forEach(([a, b], i) => { c.fillStyle = i === 2 ? "#b8202a" : "#2a3a6a"; c.fillText(a, 120, 220 + i * 150); c.fillText(b, 350, 220 + i * 150); });
    c.strokeStyle = "#b8202a"; c.lineWidth = 6; c.beginPath(); c.ellipse(560, 505, 230, 55, 0, 0, 7); c.stroke(); }) }), [NX, 0.2, 0], { noShadow: true });
  // brass key
  E.plane(30, 30, E.flat("#3a1420", { fog: false }), [KX, 0, -4], { noink: true, noShadow: true });
  R.key = E.group(null, [KX, 0, 0]); const brass = E.mat("#d8a840", { m: 0.8, r: 0.3 });
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.35, 0.09, 12, 32), brass); ring.position.set(-0.75, 0, 0); R.key.add(ring);
  E.cyl(0.06, 0.06, 1.3, brass, [-0.0, 0, 0], { parent: R.key }).rotation.z = Math.PI / 2;
  for (const [x, h] of [[0.45, 0.25], [0.6, 0.18]]) E.box(0.08, h, 0.06, brass, [x, -h, 0], { parent: R.key });
  const KL = new THREE.PointLight(0xfff0c0, 6, 6, 1.4); KL.position.set(KX, 1, 2); E.scene.add(KL);
  // three briefcases (part 3) + penny mountain
  E.plane(30, 30, E.flat("#16131c", { fog: false }), [BX, 0, -4], { noink: true, noShadow: true });
  const caseTex = (num, open) => canvasTex(THREE, 520, 440, (c) => { c.clearRect(0, 0, 520, 440);
    c.fillStyle = "#1d1622"; c.beginPath(); c.roundRect(190, 10, 140, 70, 20); c.fill(); c.fillStyle = "#16131c"; c.beginPath(); c.roundRect(215, 32, 90, 40, 10); c.fill();
    c.fillStyle = open ? "#2a1a12" : "#8a5530"; c.strokeStyle = "#1d1622"; c.lineWidth = 12; c.beginPath(); c.roundRect(16, 70, 488, 350, 34); c.fill(); c.stroke();
    if (open) { c.fillStyle = "#4a3020"; c.fillRect(46, 100, 428, 290); c.fillStyle = "#ff5a4a"; c.textAlign = "center"; c.font = `900 96px ${ff}`; c.fillText("EMPTY", 260, 275); return; }
    c.fillStyle = "#d8a840"; c.fillRect(120, 70, 30, 350); c.fillRect(370, 70, 30, 350);
    c.fillStyle = "#fbf3dc"; c.beginPath(); c.arc(260, 245, 92, 0, 7); c.fill(); c.stroke(); c.fillStyle = "#1d1622"; c.textAlign = "center"; c.font = `900 150px ${ff}`; c.fillText(num, 260, 298); });
  R.cases = [1, 2, 3].map((n, i) => E.plane(1.05, 0.9, E.flat("#ffffff", { fog: false, map: caseTex(String(n)), transparent: true }), [BX - 1.2 + i * 1.2, 0, 0], { noShadow: true }));
  R.open3 = E.plane(1.05, 0.9, E.flat("#ffffff", { fog: false, map: caseTex("3", true), transparent: true }), [BX + 1.2, 0, 0], { noShadow: true });
  R.pile = E.group(null, [PX + 3.6, 0, -3.8]); const copper = E.mat("#c8794a", { m: 0.6, r: 0.4 });
  E.cone(3.0, 2.6, copper, [0, 0, 0], { parent: R.pile }); E.cone(1.6, 1.5, copper, [2.4, 0, 1.0], { parent: R.pile }); E.cone(1.4, 1.2, copper, [-2.3, 0, 0.9], { parent: R.pile });
  for (let i = 0; i < 18; i++) E.cyl(0.14, 0.14, 0.03, copper, [-3 + (i * 37 % 60) / 10, 0.01, 1.6 + (i * 13 % 9) / 10], { parent: R.pile });
  E.actor("you", { shirt: "#f2c84a", jacket: "#3a6ea8", hair: "part", hairCol: "#3a2414", skin: "#e8c39e", seed: 6, pants: "#2a3550" });
  E.actor("stranger", { shirt: "#ffffff", jacket: "#1d1f26", tie: "#b8202a", hat: "fedora", hatCol: "#1d1f26", hair: "short", hairCol: "#8a8a8a", moustache: true, skin: "#f0d0b0", seed: 8, pants: "#1d1f26" });
  E.actor("friend", { shirt: "#e8573a", hair: "spiky", hairCol: "#c8823a", skin: "#f2d6b8", seed: 4, pants: "#3a4a6a", cap: true });
}

export function frame(f, E) {
  const X = E.X, sh = shotAt(f), { t, d, f0, f1 } = sh, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const C = (p0, l0, v0, p1, l1, v1) => E.camAt(f, [{ f: f0, pos: p0, look: l0, fov: v0 }, { f: f1, pos: p1 || p0, look: l1 || l0, fov: v1 || v0 }], { creep: 0.04 });
  const put = (id, seed, pos, o, tint) => A.push({ id, pos, tint, st: st(seed, o) });
  const on = (i, n = 10) => X.smooth(X.span(f, meta.anchors[i] - 2, meta.anchors[i] + n));
  const cash = (n) => R.cash.forEach((b, i) => (b.visible = i < n));
  cash(0); R.coin.visible = false; R.env1.scale.setScalar(1); R.env2.scale.setScalar(1);
  R.pile.visible = false; R.open3.visible = false; R.cases.forEach((c) => { c.visible = true; c.scale.setScalar(1); c.position.y = 0; });
  const K = { X, t, d, f, f0, f1, A, FX, st, C, put, on, cash, E, shake: 1.2 * Math.sin(t * 1.4) };
  const r = EP(sh.name, K) || {}, cam = r.cam;
  const dof = { focus: A.length ? A[0].pos.map((v, i) => (i === 1 ? 1.4 : v)) : cam.look, amount: 3, range: A.length ? 1.2 : 2 };
  return { cam, light: r.light || DAY, dof, actors: A, fx: FX, flash: r.flash || 0, overlay: both(badge(EPNAME), r.overlay), focusPt: cam.look };
}
const YOU = [PX - 0.45, 0, -0.4], MAN = [PX + 0.5, 0, -0.4];
const camBench = (K, v = 46) => K.C([PX, 1.7, 6.4], [PX, 1.15, -0.4], v, [PX, 1.7, 5.6], null, v - 2);
const camEnv = (K, hi) => { if (hi === 1) R.env1.scale.setScalar(1.12 + 0.03 * Math.sin(K.t / 4)); if (hi === 2) R.env2.scale.setScalar(1.12 + 0.03 * Math.sin(K.t / 4)); return K.C([EX, 0, 6.8], [EX, 0.05, 0], 34, [EX, 0, 6.2], null, 33); };
const stack = (K, day) => K.cash(Math.min(60, Math.max(0, Math.round((day - 8) * 2.6))));
const choice = (K, a, b, iA, iB, iQ) => both(K.f >= meta.anchors[iQ] - 4 ? title(COMMENT, 190, 84, "#ffd86a") : null, card(K.on(iA), "A", a, 250, "#b8262e"), card(K.on(iB), "B", b, 440, "#2a5fa8"));
