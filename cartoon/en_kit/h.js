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
