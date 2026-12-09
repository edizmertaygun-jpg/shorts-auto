// Gerilim dizisi: Karışan Valiz (1. bölüm) — Gerilim dizisi, cizgi-short, Türkçe sesli, A/B oylamalı
export const meta = { fps: 30, frames: 1596, anchors: [14, 110, 206, 308, 463, 516, 627, 733, 850, 966, 1019, 1161, 1217, 1277, 1367, 1438] };

const SHOTS = [[0, "hook"], [106, "photos"], [202, "tired"], [304, "belt"], [459, "home"], [512, "file"], [623, "where"], [729, "ring"], [846, "msg"], [962, "bell"], [1015, "peep"], [1157, "smile"], [1213, "ca"], [1273, "cb"], [1363, "cq"], [1434, "cv"]];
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
const card = (k0, letter, txt, y, col) => (g, w) => {
  const k = w / 1080, s = k0, x = 70 * k, W = 940 * k, H = 170 * k; if (s <= 0) return;
  g.save(); g.translate(w / 2, (y + 85) * k); g.scale(s, s); g.translate(-w / 2, -(y + 85) * k);
  g.fillStyle = col; g.strokeStyle = "#0c0a10"; g.lineWidth = 10 * k; g.beginPath(); g.roundRect(x, y * k, W, H, 34 * k); g.fill(); g.stroke();
  g.fillStyle = "#ffffff"; g.beginPath(); g.arc(x + 92 * k, (y + 85) * k, 60 * k, 0, 7); g.fill(); g.stroke();
  g.textBaseline = "middle"; g.textAlign = "center"; g.fillStyle = col; g.font = `900 ${88 * k}px ${ff}`; g.fillText(letter, x + 92 * k, (y + 90) * k);
  g.textAlign = "left"; g.font = `900 ${74 * k}px ${ff}`; g.lineJoin = "round"; g.lineWidth = 12 * k; g.strokeText(txt, x + 185 * k, (y + 90) * k); g.fillStyle = "#ffffff"; g.fillText(txt, x + 185 * k, (y + 90) * k); g.restore();
};
const both = (...a) => (g, w, h, s) => a.forEach((x) => x && x(g, w, h, s));
const SF = (n) => SHOTS.find((s) => s[1] === n)[0];
// A/B finali: ca, cb, cq, cv çekimleri tek sahne gibi akar
const choiceOverlay = (f, X, A, B) => {
  const a = X.smooth(X.span(f, SF("ca") + 2, SF("ca") + 12)), b = X.smooth(X.span(f, SF("cb") + 2, SF("cb") + 12)), q = f >= SF("cq");
  return both(q ? title(f >= SF("cv") ? "YORUMLARA A YA DA B YAZ!" : "SEN OLSAN? A MI B Mİ?", 190, f >= SF("cv") ? 66 : 80, "#ffd86a") : null, card(a, "A", A, 240, "#b8262e"), card(b, "B", B, 430, "#2a5fa8"));
};
const screenTex = (THREE, draw) => canvasTex(THREE, 600, 1100, (c) => {
  c.fillStyle = "#1d1622"; c.beginPath(); c.roundRect(0, 0, 600, 1100, 70); c.fill(); c.fillStyle = "#f4f6fb"; c.beginPath(); c.roundRect(28, 70, 544, 960, 30); c.fill();
  c.fillStyle = "#1d1622"; c.beginPath(); c.roundRect(240, 26, 120, 22, 11); c.fill(); c.textAlign = "center"; draw(c);
});
const NIGHT = { sun: "#9fb4ff", sunI: 0.45, az: 220, el: 40, sky: "#5a6cb0", ground: "#1a1a2e", hemiI: 0.75, amb: 0.2, top: "#081338", bot: "#22346a", fog: "#141c3a", fogNear: 25, fogFar: 120, card: "#e2e6f8", sat: 1.0, warm: -0.05, con: 1.12, vig: 0.5 };
const ROOM = { ...NIGHT, sun: "#ffd9a8", sunI: 0.7, az: -30, el: 60, sky: "#c9b8a0", ground: "#3a2c24", hemiI: 0.85, amb: 0.22, fog: "#2a2230", card: "#ecdcc8", warm: 0.02 };
const AX = 0, HX = 100, DX = 200, PX = 300, NX = 400; // havalimanı, ev, kapı içi, dürbün görüntüsü, yakın çekim
function suitcase(E, col, pos, s = 1) {
  const g = E.group(null, pos); g.scale.setScalar(s);
  E.box(0.6, 0.62, 0.3, E.mat(col), [0, 0.06, 0], { parent: g }); for (const x of [-0.15, 0.15]) E.box(0.05, 0.62, 0.32, E.mat("#8a1c22"), [x, 0.06, 0], { parent: g });
  E.box(0.05, 0.14, 0.05, E.mat("#2b2f3a"), [-0.1, 0.68, 0], { parent: g }); E.box(0.05, 0.14, 0.05, E.mat("#2b2f3a"), [0.1, 0.68, 0], { parent: g }); E.box(0.26, 0.05, 0.05, E.mat("#2b2f3a"), [0, 0.8, 0], { parent: g });
  for (const x of [-0.22, 0.22]) E.sphere(0.05, E.mat("#22252c"), [x, 0.04, 0.1], { parent: g, seg: 10 });
  E.box(0.14, 0.09, 0.02, E.mat("#f4efe4"), [0.12, 0.5, 0.16], { parent: g });
  return g;
}
const PEEP = (g, w, h) => { const k = w / 1080; g.save(); g.fillStyle = "#05040a"; g.beginPath(); g.rect(0, 0, w, h); g.moveTo(w / 2 + 430 * k, 760 * k); g.arc(w / 2, 760 * k, 430 * k, 0, Math.PI * 2); g.fill("evenodd"); g.strokeStyle = "#3a3448"; g.lineWidth = 18 * k; g.beginPath(); g.arc(w / 2, 760 * k, 430 * k, 0, 7); g.stroke(); g.restore(); };
export function build(E) {
  const { S, T, THREE } = E;
  // ---- havalimanı ----
  E.ground(T.tiles("#c9ced8", "#b9bfcc", 6), 60, 0.25, [AX, -0.02, 0]);
  S.room({ x: AX, w: 14, d: 8, h: 7, wall: T.wallpaper("#d8dee8", "#ccd4e0", "stripe"), floor: T.tiles("#c9ced8", "#b9bfcc", 6), floorRep: 0.25, window: false, door: false });
  E.label(T.sign("BAGAJ  3", { bg: "#f2c23a", fg: "#1d1622", border: "#1d1622", size: 170 }), 2.0, 0.6, [AX + 4.2, 3.0, -3.93]);
  E.box(14, 0.55, 1.3, E.mat("#6b7280"), [AX, 0, -2.4]); E.box(14, 0.06, 1.1, E.mat("#2b2f3a"), [AX, 0.55, -2.4]);
  R.bags = [["#c8242c", 0], ["#3f6fb5", 1], ["#c8242c", 2], ["#5d7a3a", 3], ["#e8a33c", 4]].map(([c, i]) => suitcase(E, c, [AX, 0.6, -2.4]));
  R.mine = suitcase(E, "#c8242c", [AX, 0, 0]);
  // ---- ev ----
  E.ground(T.planks("#7a5a3e"), 30, 0.4, [HX, -0.015, 0]);
  S.room({ x: HX, w: 7, d: 6, h: 6, wall: T.wallpaper("#b8a8c4", "#ad9cba", "stripe"), floor: T.planks("#7a5a3e"), floorRep: 0.4, window: false, door: false });
  S.window(HX + 1.4, 1.3, -2.96, { w: 1.3, h: 1.3, night: true }); S.shelf(HX - 1.8, -2.7, { seed: 3 }); S.rug(HX, -1.0, 3.2, 2.2, "#5a3a6a");
  R.open = E.group(null, [HX + 0.25, 0, -0.75]); E.box(0.9, 0.18, 0.62, E.mat("#c8242c"), [0, 0, 0], { parent: R.open }); E.box(0.8, 0.04, 0.52, E.mat("#2b2233"), [0, 0.15, 0], { parent: R.open }); E.box(0.9, 0.62, 0.12, E.mat("#c8242c"), [0, 0.12, -0.36], { parent: R.open });
  E.box(0.36, 0.03, 0.26, E.mat("#e8c45a"), [-0.15, 0.18, 0.02], { parent: R.open }); R.lit = E.box(0.14, 0.02, 0.24, E.mat("#8fd0ff", { emissive: "#6fc0ff", glow: 1 }), [0.22, 0.18, 0.05], { parent: R.open });
  // ---- kapı içi ----
  E.ground(T.planks("#6b4e36"), 30, 0.4, [DX, -0.015, 0]);
  S.room({ x: DX, w: 7, d: 6, h: 6, wall: T.wallpaper("#b8a8c4", "#ad9cba", "stripe"), floor: T.planks("#6b4e36"), floorRep: 0.4, window: false, door: false });
  S.door(DX, -2.96, { col: "#4a3a5a" }); E.cyl(0.05, 0.05, 0.06, E.mat("#e8c45a"), [DX, 1.75, -2.85], { center: true, rot: [Math.PI / 2, 0, 0] });
  // ---- dürbün: apartman koridoru ----
  E.ground(T.tiles("#8a8070", "#7a7062", 6), 30, 0.25, [PX, -0.015, 0]);
  S.room({ x: PX, w: 6, d: 8, h: 5, wall: T.wallpaper("#8f9a7a", "#86916f", "stripe"), floor: T.tiles("#8a8070", "#7a7062", 6), floorRep: 0.25, window: false, door: false, sideWalls: false });
  S.door(PX - 2.2, -3.96, { col: "#5a3a2a" });
  R.his = suitcase(E, "#c8242c", [PX + 0.62, 0, -1.4]);
  // ---- yakın çekim ----
  E.plane(30, 30, E.flat("#2a2438", { fog: false }), [NX, 0, -4], { noink: true, noShadow: true });
  R.file = E.plane(2.5, 1.6, E.flat("#d9b77a", { fog: false }), [NX, -0.05, -0.05], { noShadow: true });
  const photo = (bg, label, pose) => E.plane(1.0, 1.25, E.flat("#ffffff", { fog: false, map: canvasTex(THREE, 400, 500, (c) => {
    c.fillStyle = "#fbf8ef"; c.fillRect(0, 0, 400, 500); c.fillStyle = bg; c.fillRect(24, 24, 352, 360); c.lineWidth = 8; c.strokeStyle = "#1d1622"; c.lineCap = "round";
    const el = (x, y, a, b, col) => { c.beginPath(); c.ellipse(x, y, a, b, 0, 0, 7); c.fillStyle = col; c.fill(); c.stroke(); };
    c.save(); c.beginPath(); c.rect(24, 24, 352, 360); c.clip(); pose(c); el(200, 400, 105, 95, "#3f8a8a"); el(200, 220, 80, 84, "#f2d6b8");
    c.beginPath(); c.moveTo(118, 200); for (let i = 0; i <= 8; i++) c.lineTo(118 + i * 20.5, i % 2 ? 110 : 150); c.lineTo(282, 200); c.closePath(); c.fillStyle = "#2a1d16"; c.fill(); c.stroke();
    c.beginPath(); c.arc(172, 230, 7, 0, 7); c.arc(228, 230, 7, 0, 7); c.fillStyle = "#1d1622"; c.fill(); c.beginPath(); c.moveTo(186, 268); c.lineTo(214, 268); c.stroke(); c.restore();
    c.strokeStyle = "#c8242c"; c.lineWidth = 10; c.beginPath(); c.ellipse(200, 210, 120, 130, 0, 0, 7); c.stroke();
    c.fillStyle = "#1d1622"; c.textAlign = "center"; c.font = `900 56px ${ff}`; c.fillText(label, 200, 455);
  }) }), [NX, 0, 0], { noShadow: true });
  R.photos = [photo("#cfe0ec", "MARKET", (c) => { for (let i = 0; i < 4; i++) { c.fillStyle = ["#e8a33c", "#6fb46a", "#e04848", "#8fc0e0"][i]; c.fillRect(30 + i * 90, 40, 70, 120); } }), photo("#e9dcc4", "İŞ", (c) => { c.fillStyle = "#8a5a36"; c.fillRect(24, 300, 352, 90); }), photo("#bcd8ff", "UÇAK", (c) => { for (let i = 0; i < 3; i++) { c.fillStyle = "#ffffff"; c.beginPath(); c.ellipse(80 + i * 120, 90, 50, 70, 0, 0, 7); c.fill(); c.stroke(); } })];
  R.ph = E.plane(1.3, 2.38, E.flat("#ffffff", { map: screenTex(THREE, (c) => { c.fillStyle = "#5a6070"; c.font = `800 40px ${ff}`; c.fillText("BİLİNMEYEN NUMARA", 300, 180); c.fillStyle = "#1d1622"; c.font = `900 120px ${ff}`; c.fillText("?", 300, 330); c.fillStyle = "#e9edf5"; c.beginPath(); c.roundRect(60, 420, 480, 250, 40); c.fill(); c.fillStyle = "#c8242c"; c.font = `900 66px ${ff}`; c.fillText("VALİZİMİ", 300, 520); c.fillText("GERİ GETİR.", 300, 610); }), fog: false, transparent: true }), [NX, 0.15, 0], { noShadow: true, noink: true });
  // ---- karakterler ----
  E.actor("sen", { shirt: "#3f8a8a", hair: "spiky", hairCol: "#2a1d16", seed: 4, skin: "#f2d6b8" });
  E.actor("adam", { shirt: "#2b2633", jacket: "#4a3a30", hat: "fedora", hatCol: "#2b2633", hair: "short", hairCol: "#3a3a3a", moustache: "#2a2a2a", seed: 23, skin: "#e9c3a0" });
}

export function frame(f, E) {
  const X = E.X, sh = shotAt(f), { t, d, f0, f1 } = sh, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const C = (p0, l0, v0, p1, l1, v1) => E.camAt(f, [{ f: f0, pos: p0, look: l0, fov: v0 }, { f: f1, pos: p1 || p0, look: l1 || l0, fov: v1 || v0 }], { creep: 0.04 });
  const put = (id, seed, pos, o) => A.push({ id, pos, st: st(seed, o) });
  const pulse = (k, n = 6) => Math.max(0, 1 - Math.abs(f - k) / n);
  const shake = 2.5 * Math.sin(f * 1.7), close = (z = 7.3) => C([NX, -0.42, z], [NX, -0.47, 0], 36, [NX, -0.42, z - 0.5]);
  let cam, light = ROOM, flash = 0, overlay = null;
  R.photos.forEach((m) => (m.visible = false)); R.file.visible = R.ph.visible = false; R.mine.position.set(AX, -5, 0); R.lit.visible = false;
  R.bags.forEach((b, i) => { b.position.x = AX - 6.5 + ((i * 2.9 + f * 0.012) % 14); });
  const fan = (n) => { R.file.visible = true; R.photos.forEach((m, i) => { if (i < n) { m.visible = true; m.position.set(NX + (i - 1) * 0.74, -0.05 + (i === 1 ? 0.1 : 0), 0.02 * i); m.rotation.z = (1 - i) * 0.1; m.scale.setScalar(0.82); } }); };
  const homeSen = (o) => put("sen", 4, [HX - 0.75, 0, -1.4], { look: 0.5, ...o }), homeCam = () => C([HX - 0.3, 1.7, 3.0], [HX - 0.3, 1.0, -1.1], 52, null, null, 50);

  switch (sh.name) {
    case "hook": light = "interior"; put("sen", 4, [AX - 0.35, 0, -0.6], { face: "shock", arms: "holdR", look: 0.4 }); R.mine.position.set(AX + 0.35, 0, -0.45); cam = C([AX, 1.6, 3.2], [AX, 1.2, -0.8], 52, [AX, 1.6, 2.8]); overlay = title("BU VALİZ\nSENİN DEĞİL!", 180, 104, "#ff5a4a"); break;
    case "photos": fan(3); cam = close(); overlay = title("HEPSİNDE SEN VARSIN!", 175, 84, "#ffd86a"); break;
    case "tired": light = "interior"; put("sen", 4, [AX, 0, -0.6], { face: t % 70 < 40 ? "sleep" : "sad", arms: "hang", look: 0, headTilt: 6 }); cam = C([AX, 1.7, 3.0], [AX, 1.3, -0.8], 50, null, null, 48); overlay = title("GECE 02:00", 220, 104); break;
    case "belt": { light = "interior"; const g = t > 100; put("sen", 4, [AX - 0.3, 0, -1.25], { face: g ? "happy" : "think", arms: g ? "holdR" : "reach", look: 0.3 }); if (g) R.mine.position.set(AX + 0.15, 0, -1.05); cam = C([AX, 1.9, 2.8], [AX, 0.9, -1.8], 52, null, null, 50); overlay = t < 100 ? title("AYNI RENK İKİ VALİZ", 220, 82, "#ffffff") : null; break; }
    case "home": homeSen({ face: "think", arms: "present" }); cam = homeCam(); break;
    case "file": homeSen({ face: "shock", arms: "up", sweat: true }); FX.push({ kind: "exclaim", pos: [HX - 0.05, 2.3, -1.4], size: 0.5, t: 0 }); cam = homeCam(); break;
    case "where": fan(1 + Math.min(2, Math.floor(t / 34))); cam = close(); flash = (pulse(f0 + 34, 3) + pulse(f0 + 68, 3)) * 0.12; break;
    case "ring": R.lit.visible = Math.floor(f / 6) % 2 === 0; homeSen({ face: "scared", arms: "shrug", tilt: shake }); cam = homeCam(); overlay = title("DIRRR!", 230, 120); break;
    case "msg": R.ph.visible = true; cam = close(); break;
    case "bell": light = ROOM; put("sen", 4, [DX + 0.85, 0, -1.6], { face: "scared", arms: "hang", look: -0.7, tilt: shake }); cam = C([DX + 0.35, 1.75, 2.8], [DX + 0.35, 1.45, -2], 52); overlay = title("DİNG DONG!", 230, 110, "#ffd86a"); break;
    case "peep": case "smile": { const s = sh.name === "smile"; light = ["night", "interior", 0.75]; put("adam", 23, [PX, 0, -1.5], { face: s ? "smug" : "neutral", arms: "hang", look: 0, bob: 0, tilt: 0 });
      cam = s ? C([PX + 0.05, 1.4, 1.0], [PX + 0.05, 1.3, -1.5], 44, [PX + 0.05, 1.4, 0.7]) : C([PX + 0.3, 1.3, 1.6], [PX + 0.3, 0.95, -1.5], 64); overlay = both(PEEP, s ? null : title("KAPIDA SENİN VALİZİN", 170, 76, "#ffd86a")); break; }
    case "ca": case "cb": case "cq": case "cv": put("sen", 4, [DX + 0.1, 0, -1.2], { face: f >= SF("cq") ? "scared" : "think", arms: f >= SF("cq") ? "shrug" : "chin", look: f >= SF("cb") ? -0.5 : 0.5 }); cam = C([DX, 1.85, 4.0], [DX, 1.45, -1.2], 52); overlay = choiceOverlay(f, X, "TELEFONU AÇ", "POLİSİ ARA"); break;
  }
  const dof = { focus: A.length ? [cam.look[0], 1.4, Math.max(...A.map((a) => a.pos[2]))] : cam.look, amount: A.length && !sh.name.startsWith("pe") && sh.name !== "smile" ? 3 : 0, range: 2 };
  return { cam, light, dof, actors: A, fx: FX, flash, overlay, focusPt: cam.look };
}
