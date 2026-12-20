// Gerilim dizisi: Gece Treni (9. bölüm, hikâyenin 3. bölümü; 8. bölümde oylar: A 0, B 1 — izleyici B'yi seçti: paketi açtın) — cizgi-short, Türkçe sesli, A/B oylamalı (kurgu)
export const meta = { fps: 30, style: "brick", frames: 1688, anchors: [14, 185, 401, 477, 590, 783, 906, 1077, 1226, 1330, 1459, 1530] };

const SHOTS = [[0, "hook"], [181, "recap"], [397, "voted"], [473, "dest"], [586, "back"], [779, "kond"], [902, "whisper"], [1073, "switch"], [1222, "ca"], [1326, "cb"], [1455, "cq"], [1526, "cv"]];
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


const NIGHT = { sun: "#9fb4ff", sunI: 0.65, az: 220, el: 40, sky: "#6a7cc0", ground: "#2a2a3e", hemiI: 0.95, amb: 0.2, top: "#081338", bot: "#22346a", fog: "#141c3a", fogNear: 25, fogFar: 120, card: "#e2e6f8", sat: 1.0, warm: -0.05, con: 1.12, vig: 0.5 };
const COMP = { ...NIGHT, sun: "#ffd9a8", sunI: 0.7, az: -30, el: 60, sky: "#c9b8a0", ground: "#3a2c24", hemiI: 0.85, amb: 0.22, fog: "#2a2230", card: "#ecdcc8", warm: 0.03 };
const KX = 0, SX = 200, PX = 300, NX = 400; // kompartıman, tren dışı, peron, yakın çekim
export function build(E) {
  const { S, T, THREE } = E;
  // ---- kompartıman ----
  E.ground(T.planks("#5a3a26"), 20, 0.35, [KX, -0.015, 0]);
  S.room({ x: KX, w: 3.0, d: 3.2, h: 2.6, wall: T.wallpaper("#8a4a3a", "#7a3e30", "stripe"), floor: T.planks("#5a3a26"), floorRep: 0.35, window: false, door: false, ceiling: true });
  const winTex = (station) => canvasTex(THREE, 1000, 560, (c) => { const g = c.createLinearGradient(0, 0, 0, 560); g.addColorStop(0, "#050a1a"); g.addColorStop(1, "#141c3a"); c.fillStyle = g; c.fillRect(0, 0, 1000, 560);
    if (!station) { c.strokeStyle = "#2a3a6a"; c.lineWidth = 6; for (let i = 0; i < 9; i++) { const y = 80 + i * 50; c.beginPath(); c.moveTo(0, y); c.lineTo(1000, y + 6); c.stroke(); } c.fillStyle = "#ffd070"; for (let i = 0; i < 4; i++) c.fillRect(120 + i * 230, 380, 60, 8); }
    else { c.fillStyle = "#3a3a44"; c.fillRect(0, 420, 1000, 140); c.fillStyle = "#ffd070"; c.beginPath(); c.arc(820, 140, 40, 0, 7); c.fill(); c.fillStyle = "#1d1622"; c.fillRect(812, 170, 16, 260);
      c.fillStyle = "#1d1622"; c.beginPath(); c.arc(420, 210, 46, 0, 7); c.fill(); c.fillRect(372, 250, 96, 180); c.fillStyle = "#f4efe4"; c.fillRect(330, 270, 180, 100); c.strokeStyle = "#1d1622"; c.lineWidth = 8; c.strokeRect(330, 270, 180, 100); c.fillStyle = "#c8242c"; c.font = `900 60px ${ff}`; c.textAlign = "center"; c.fillText("SEN", 420, 343); }
    c.strokeStyle = "#2b2f3a"; c.lineWidth = 26; c.strokeRect(13, 13, 974, 534); });
  R.winN = E.plane(1.9, 1.05, E.flat("#ffffff", { fog: false, map: winTex(false) }), [KX, 1.55, -1.57], { noShadow: true });
  R.winS = E.plane(1.9, 1.05, E.flat("#ffffff", { fog: false, map: winTex(true) }), [KX, 1.55, -1.565], { noShadow: true }); R.winS.visible = false;
  E.box(2.9, 0.45, 0.55, E.mat("#2a4a6a"), [KX, 0, -1.25]); E.box(2.9, 0.55, 0.12, E.mat("#244060"), [KX, 0.45, -1.5]);
  E.box(2.0, 0.05, 0.3, E.mat("#8a8f98"), [KX, 2.25, -1.42]);
  const lamp = new THREE.PointLight(0xffd8a0, 7, 7, 1.4); lamp.position.set(KX, 2.3, 0.2); E.scene.add(lamp);
  E.box(0.5, 0.04, 0.9, E.mat("#ffe9a8", { emissive: "#ffcf6a", glow: 1.4 }), [KX, 2.57, -0.2]);
  // ---- trenin dışı ----
  E.ground(T.stone("#2a2a32"), 80, 0.2, [SX, -0.02, 0]);
  for (const z of [-2.5, -1.3]) E.box(40, 0.08, 0.1, E.mat("#8a8f98"), [SX, 0, z]);
  for (let i = 0; i < 26; i++) E.box(0.25, 0.05, 1.8, E.mat("#4a3424"), [SX - 20 + i * 1.6, 0, -1.9]);
  R.train = E.group(null, [SX, 0, -1.9]);
  for (const cx of [-6.5, 6.5]) { E.box(12.6, 2.6, 2.4, E.mat("#2a3a6a"), [cx, 0.5, 0], { parent: R.train }); E.box(12.6, 0.25, 2.42, E.mat("#b8262e"), [cx, 1.3, 0], { parent: R.train });
    for (let i = 0; i < 6; i++) E.plane(1.3, 0.75, E.mat("#ffe2a0", { emissive: "#ffcf7a", glow: 1.5 }), [cx - 5 + i * 2, 2.1, 1.215], { parent: R.train, noShadow: true });
    for (const w of [-4.5, -3.3, 3.3, 4.5]) E.cyl(0.4, 0.4, 0.2, E.mat("#22252c"), [cx + w, 0.4, 1.15], { parent: R.train, center: true, rot: [Math.PI / 2, 0, 0], seg: 14 }); }
  E.box(40, 0.5, 3.5, E.mat("#5a5a64", { map: T.stone("#5a5a64") }), [SX, 0, 1.4]);
  S.lamp(SX - 3, 2.6, { on: true }); S.lamp(SX + 5, 2.6, { on: true });
  const sl = new THREE.PointLight(0xa8b8ff, 10, 25, 1.3); sl.position.set(SX, 5, 7); E.scene.add(sl);
  // ---- peron (pencereden) ----
  E.ground(T.stone("#4a4a54"), 40, 0.3, [PX, -0.015, 0]);
  E.box(12, 4, 0.4, E.mat("#6a5a4a", { map: T.planks("#6a5a4a", 6) }), [PX, 0, -3.2]);
  E.label(T.sign("İSTASYON", { bg: "#1d2a4a", fg: "#ffffff", border: "#0c0a10", size: 160 }), 2.6, 0.7, [PX + 2.4, 2.7, -2.95]);
  S.lamp(PX + 1.4, -1.2, { on: true });
  R.board = E.plane(0.8, 0.46, E.flat("#ffffff", { fog: false, map: canvasTex(THREE, 600, 350, (c) => { c.fillStyle = "#f4efe4"; c.fillRect(0, 0, 600, 350); c.strokeStyle = "#1d1622"; c.lineWidth = 18; c.strokeRect(9, 9, 582, 332); c.fillStyle = "#c8242c"; c.font = `900 170px ${ff}`; c.textAlign = "center"; c.fillText("SEN", 300, 240); }) }), [PX - 0.5, 0.88, -0.8], { noShadow: true });
  const pl = new THREE.PointLight(0xffd8a0, 8, 8, 1.3); pl.position.set(PX - 0.2, 2.8, 0.8); E.scene.add(pl);
  // ---- yakın çekim ----
  E.plane(30, 30, E.flat("#2a2438", { fog: false }), [NX, 0, -4], { noink: true, noShadow: true });
  R.ticket = E.plane(2.4, 1.2, E.flat("#ffffff", { fog: false, map: canvasTex(THREE, 1000, 500, (c) => {
    c.fillStyle = "#e8d8b0"; c.fillRect(0, 0, 1000, 500); c.fillStyle = "#5a4a3a"; c.fillRect(0, 0, 1000, 110); c.strokeStyle = "#1d1622"; c.lineWidth = 14; c.strokeRect(7, 7, 986, 486);
    c.fillStyle = "rgba(120,90,50,0.18)"; c.beginPath(); c.ellipse(820, 380, 160, 90, 0.3, 0, 7); c.fill();
    c.fillStyle = "#ffffff"; c.font = `900 66px ${ff}`; c.textAlign = "left"; c.fillText("TREN BİLETİ", 40, 80); c.font = `800 44px ${ff}`; c.textAlign = "right"; c.fillText("ON YIL ÖNCE", 960, 78); c.textAlign = "left";
    c.fillStyle = "#5a6070"; c.font = `800 42px ${ff}`; c.fillText("YOLCU", 60, 185); c.fillText("KOLTUK", 640, 185);
    c.fillStyle = "#1d1622"; c.font = `900 72px ${ff}`; c.fillText("SEN", 60, 265); c.fillStyle = "#c8242c"; c.font = `900 100px ${ff}`; c.fillText("13", 640, 280);
    c.setLineDash([16, 12]); c.strokeStyle = "#8a6a4a"; c.lineWidth = 6; c.beginPath(); c.moveTo(40, 330); c.lineTo(960, 330); c.stroke(); c.setLineDash([]);
    c.fillStyle = "#5a6070"; c.font = `800 42px ${ff}`; c.fillText("VARIŞ", 60, 400); c.fillStyle = "#1d1622"; c.font = `900 60px ${ff}`; c.fillText("SİSLİVADİ", 60, 465);
    c.save(); c.translate(760, 430); c.rotate(-0.2); c.strokeStyle = "#c8242c"; c.lineWidth = 9; c.strokeRect(-170, -50, 340, 95); c.fillStyle = "#c8242c"; c.font = `900 50px ${ff}`; c.textAlign = "center"; c.fillText("HARİTADA YOK", 0, 15); c.restore(); }) }), [NX, 0.45, 0], { noShadow: true, rot: [0, 0, -0.03] });
  R.back = E.plane(2.4, 1.2, E.flat("#ffffff", { fog: false, map: canvasTex(THREE, 1000, 500, (c) => {
    c.fillStyle = "#e8d8b0"; c.fillRect(0, 0, 1000, 500); c.strokeStyle = "#1d1622"; c.lineWidth = 14; c.strokeRect(7, 7, 986, 486);
    c.save(); c.translate(500, 150); c.rotate(-0.03); c.fillStyle = "#4a4a52"; c.font = `italic 900 76px ${ff}`; c.textAlign = "center"; c.fillText("Bu yolculuğu", 0, 0); c.fillText("yarıda bıraktın,", 0, 95); c.fillText("bu gece bitir.", 0, 190); c.restore(); }) }), [NX, 0.45, 0], { noShadow: true, rot: [0, 0, 0.02] });
  R.file = E.plane(2.0, 1.75, E.flat("#ffffff", { fog: false, map: canvasTex(THREE, 860, 750, (c) => {
    c.fillStyle = "#d9b26a"; c.beginPath(); c.moveTo(10, 60); c.lineTo(300, 60); c.lineTo(340, 10); c.lineTo(850, 10); c.lineTo(850, 740); c.lineTo(10, 740); c.fill(); c.strokeStyle = "#1d1622"; c.lineWidth = 12; c.stroke();
    c.save(); c.translate(430, 400); c.rotate(-0.06); c.fillStyle = "#f4f6fb"; c.fillRect(-200, -250, 400, 470); c.strokeRect(-200, -250, 400, 470); c.fillStyle = "#9ab8d8"; c.fillRect(-170, -220, 340, 340);
    c.fillStyle = "#c8242c"; c.beginPath(); c.ellipse(0, 120, 130, 90, 0, Math.PI, 0); c.fill(); c.fillStyle = "#f2d6b8"; c.beginPath(); c.arc(0, -40, 85, 0, 7); c.fill(); c.lineWidth = 7; c.stroke();
    c.fillStyle = "#2a1d16"; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(-75 + i * 30, -100); c.lineTo(-60 + i * 30, -160); c.lineTo(-45 + i * 30, -100); c.fill(); } c.beginPath(); c.arc(-30, -40, 9, 0, 7); c.arc(30, -40, 9, 0, 7); c.fill();
    c.fillStyle = "#1d1622"; c.font = `900 60px ${ff}`; c.textAlign = "center"; c.fillText("23:50", 0, 185); c.restore(); }) }), [NX, 0.45, 0], { noShadow: true });
  // ---- karakterler ----
  E.actor("sen", { shirt: "#3f8a8a", jacket: "#3a4a6a", hair: "spiky", hairCol: "#2a1d16", seed: 4, skin: "#f2d6b8" });
  E.actor("kadin", { shirt: "#6a4a8a", jacket: "#3a2a4a", hair: "bun", hairCol: "#d8d8de", hat: "beret", hatCol: "#4a2a3a", glasses: true, seed: 61, skin: "#f0d2b6" });
  E.actor("kond", { shirt: "#e9f1fa", jacket: "#1d2a4a", hat: "cap", hatCol: "#1d2a4a", hair: "short", hairCol: "#3a3a3a", moustache: "#2a2a2a", seed: 23, skin: "#e9c3a0" });
  E.actor("adam", { shirt: "#2b2633", jacket: "#4a3a30", hat: "fedora", hatCol: "#2b2633", hair: "short", hairCol: "#3a3a3a", seed: 31, skin: "#e9c3a0" });
  E.actor("kadin2", { shirt: "#6a4a8a", jacket: "#3a2a4a", hair: "bun", hairCol: "#d8d8de", glasses: true, seed: 61, skin: "#f0d2b6" });
  // ---- koltuğun altındaki mühürlü paket ----
  R.pkg = E.group(null, [KX - 0.55, 0, -0.82]); E.box(0.42, 0.22, 0.3, E.mat("#b8895a"), [0, 0, 0], { parent: R.pkg });
  E.box(0.43, 0.03, 0.06, E.mat("#8a2a2a"), [0, 0.2, 0], { parent: R.pkg }); E.sphere(0.05, E.mat("#a8222a"), [0, 0.23, 0], { parent: R.pkg, seg: 10 });
  R.pkgDoc = E.plane(2.3, 1.75, E.flat("#ffffff", { fog: false, map: canvasTex(THREE, 900, 690, (c) => {
    c.fillStyle = "#2a2438"; c.fillRect(0, 0, 900, 690); c.save(); c.translate(450, 360); c.rotate(-0.04);
    c.fillStyle = "#c89a68"; c.strokeStyle = "#1d1622"; c.lineWidth = 12; c.beginPath(); c.roundRect(-380, -250, 760, 500, 20); c.fill(); c.stroke();
    c.strokeStyle = "#8a6a44"; c.lineWidth = 16; c.beginPath(); c.moveTo(-380, 0); c.lineTo(380, 0); c.moveTo(0, -250); c.lineTo(0, 250); c.stroke();
    c.fillStyle = "#f4efe4"; c.fillRect(-330, -200, 300, 150); c.strokeStyle = "#1d1622"; c.lineWidth = 6; c.strokeRect(-330, -200, 300, 150); c.fillStyle = "#c8242c"; c.font = `900 96px ${ff}`; c.textAlign = "center"; c.fillText("SEN", -180, -95);
    c.fillStyle = "#a8222a"; c.beginPath(); for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2, r = i % 2 ? 78 : 92; c.lineTo(Math.cos(a) * r, Math.sin(a) * r); } c.closePath(); c.fill(); c.strokeStyle = "#5a1014"; c.lineWidth = 6; c.stroke();
    c.fillStyle = "#d8444a"; c.beginPath(); c.arc(0, 0, 50, 0, 7); c.fill(); c.fillStyle = "#5a1014"; c.font = `900 52px ${ff}`; c.fillText("M", 0, 18); c.restore(); }) }), [NX, 0.45, 0], { noShadow: true });
}

export function frame(f, E) {
  const X = E.X, sh = shotAt(f), { t, d, f0, f1 } = sh, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const C = (p0, l0, v0, p1, l1, v1) => E.camAt(f, [{ f: f0, pos: p0, look: l0, fov: v0 }, { f: f1, pos: p1 || p0, look: l1 || l0, fov: v1 || v0 }], { creep: 0.04 });
  const put = (id, seed, pos, o) => A.push({ id, pos, st: st(seed, o) });
  let cam, light = COMP, flash = 0, overlay = null;
  R.ticket.visible = R.file.visible = R.pkgDoc.visible = R.back.visible = false; R.winS.visible = false; R.winN.visible = true; R.pkg.visible = false;
  const sway = 0.015 * Math.sin(f / 9);
  const tk = sh.name === "switch" ? X.smooth(X.span(t, 0, d)) : 0;
  R.train.position.x = SX - 6 * tk; R.train.position.z = -1.9 + 2.2 * tk * tk; R.train.rotation.y = -0.35 * tk;
  const sen = (o, pos = [KX - 0.55, 0, -0.3]) => put("sen", 4, pos, { look: 0.5, tilt: sway * 20, ...o });
  const kadin = (o, pos = [KX + 0.75, 0.15, -1.15]) => put("kadin2", 61, pos, { legs: "sit", look: -0.4, ...o });
  const kond = (o, pos = [KX - 0.95, 0, 0.35]) => put("kond", 23, pos, { look: 0.4, ...o });
  const docCam = () => C([NX, 0.1, 7.6], [NX, 0.05, 0], 34, [NX, 0.1, 7.0]);
  const wide = () => C([KX, 1.8, 3.6], [KX, 1.2, -0.8], 56, null, null, 53);
  const TIX = { kind: "letter", hand: "r" };

  switch (sh.name) {
    case "hook": if (t < 70) { kadin({ face: "nervous", arms: "hang" }); sen({ face: "think", arms: "holdR", prop: TIX }); cam = wide(); overlay = title("PAKETİ\nAÇTIN…", 170, 100, "#ffffff"); }
      else { R.ticket.visible = true; cam = docCam(); overlay = title("ON YIL ÖNCEKİ\nBİLET!", 175, 92, "#ff5a4a"); } break;
    case "recap": if (t < 110) { light = NIGHT; cam = C([SX + 3, 2.2, 9], [SX, 1.6, -1.9], 48, [SX + 1.5, 2.0, 8.0], null, 46); overlay = title("ÖNCEKİ BÖLÜM:\nGECE TRENİ", 170, 92, "#ffd86a"); }
      else { R.pkgDoc.visible = true; cam = docCam(); overlay = title("ADINA MÜHÜRLÜ\nBİR PAKET", 175, 84, "#ffffff"); } break;
    case "voted": kadin({ face: "nervous", arms: "hang" }); sen({ face: "determined", arms: "holdR", prop: TIX, look: 0.3 }); cam = C([KX - 0.3, 1.7, 2.6], [KX - 0.4, 1.3, -0.4], 48, null, null, 45); overlay = title("SİZ B DEDİNİZ!", 175, 100, "#6aa8ff"); break;
    case "dest": R.ticket.visible = true; cam = docCam(); overlay = title("HARİTADA\nOLMAYAN İSTASYON", 175, 80, "#ff5a4a"); break;
    case "back": R.back.visible = true; cam = docCam(); overlay = title("ARKASINDA\nBİR NOT", 175, 96, "#ffd86a"); break;
    case "kond": { const k = X.smooth(X.span(t, 0, 40)); kadin({ face: "scared", arms: "hang", look: -0.8 }); sen({ face: "nervous", arms: "holdR", prop: TIX, look: -0.6 }, [KX + 0.05, 0, -0.4]); kond({ face: t > 45 ? "shock" : "neutral", arms: "hang", legs: k < 1 ? "walk" : undefined, phase: t / 8 }, [KX - 1.6 + 0.6 * k, 0, 0.35]);
      cam = C([KX + 0.2, 1.8, 3.8], [KX - 0.4, 1.2, -0.3], 56, null, null, 53); overlay = title("KONDÜKTÖR\nBEMBEYAZ!", 170, 96, "#ffffff"); } break;
    case "whisper": kond({ face: "talk", talk: E.talk(f), arms: "whisper", look: 0.5 }); cam = C([KX - 0.7, 1.75, 2.9], [KX - 0.9, 1.4, 0.35], 48, null, null, 45); overlay = both(tag("KONDÜKTÖR"), title(t < 80 ? "BU BİLETİ\nBEN KESTİM" : "O GECE\nHİÇ GELMEDİN!", 175, 92, t < 80 ? "#ffffff" : "#ff5a4a")); break;
    case "switch": light = NIGHT; cam = C([SX + 4, 3.2, 11], [SX - 2, 1.0, -1.5], 50, null, [SX - 5, 1.0, 0], 46); overlay = title("ESKİ BİR HATTA\nSAPIYOR!", 170, 90, "#ff5a4a"); break;
    case "ca": case "cb": case "cq": case "cv": kadin({ face: "nervous", arms: "hang", look: -0.3 }); kond({ face: "nervous", arms: "hang", look: 0.5 }, [KX - 0.75, 0, 0.1]); sen({ face: f >= SF("cq") ? "nervous" : "think", arms: "holdR", prop: TIX, look: f >= SF("cb") ? 0.6 : -0.5 }, [KX + 0.02, 0, -0.35]); cam = C([KX, 1.85, 4.0], [KX - 0.05, 1.4, -0.5], 56); overlay = choiceOverlay(f, X, "MAKİNİSTE GİT", "OTUR VE BEKLE"); break;
  }
  const dof = { focus: A.length ? [cam.look[0], 1.4, Math.max(...A.map((a) => a.pos[2]))] : cam.look, amount: A.length ? 3 : 0, range: 2 };
  { const o0 = overlay, cta = followCTA(f, meta.anchors[meta.anchors.length - 1], "YENİ BÖLÜM YARIN 20:00"); overlay = (g, w, h, x) => { if (o0) o0(g, w, h, x); cta(g, w, h, x); }; }
  return { cam, light, dof, actors: A, fx: FX, flash, overlay, focusPt: cam.look };
}
