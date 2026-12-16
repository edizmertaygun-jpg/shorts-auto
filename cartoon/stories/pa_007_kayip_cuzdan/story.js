// Para dizisi: Kayıp Cüzdan (7. bölüm, yeni hikâyenin 1. bölümü; 6. bölüme oy gelmedi, A seçildi: kayıp cüzdan) — cizgi-short, Türkçe sesli, A/B oylamalı (kurgu)
export const meta = { fps: 30, frames: 1910, anchors: [14, 144, 368, 518, 630, 797, 941, 1093, 1253, 1424, 1535, 1682, 1752] };

const SHOTS = [[0, "hook"], [140, "recap"], [364, "id"], [514, "money"], [626, "note"], [793, "photo"], [937, "call"], [1089, "woman"], [1249, "mirror"], [1420, "ca"], [1531, "cb"], [1678, "cq"], [1748, "cv"]];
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


const BUS = { sun: "#e8f0ff", sunI: 0.75, az: -30, el: 65, sky: "#d8e4f0", ground: "#3a3a44", hemiI: 0.9, amb: 0.26, top: "#0a1230", bot: "#0a1230", fog: "#1a2240", fogNear: 20, fogFar: 80, card: "#e2e8f4", sat: 1.0, warm: -0.03, con: 1.1, vig: 0.45 };
const BX = 0, NX = 400; // otobüsün içi, yakın çekim
export function build(E) {
  const { S, T, THREE } = E;
  // ---- gece otobüsü ----
  E.ground(T.tiles("#4a4e58", "#42464f", 6), 30, 0.3, [BX, -0.015, 0]);
  S.room({ x: BX, w: 2.8, d: 9, h: 2.6, wall: T.plaster("#c9ced6"), floor: T.tiles("#4a4e58", "#42464f", 6), floorRep: 0.3, window: false, door: false, ceiling: true });
  const night = (seed) => canvasTex(THREE, 900, 360, (c) => { const g = c.createLinearGradient(0, 0, 0, 360); g.addColorStop(0, "#081338"); g.addColorStop(1, "#1c2a55"); c.fillStyle = g; c.fillRect(0, 0, 900, 360);
    for (let i = 0; i < 9; i++) { const x = (i * 131 + seed * 47) % 900, h = 90 + ((i * 53 + seed) % 120); c.fillStyle = "#121a34"; c.fillRect(x, 360 - h, 95, h); c.fillStyle = "#ffd070"; for (let j = 0; j < 5; j++) if ((i + j + seed) % 3) c.fillRect(x + 12 + (j % 3) * 26, 360 - h + 16 + Math.floor(j / 3) * 34, 14, 18); }
    c.strokeStyle = "#2b2f3a"; c.lineWidth = 18; c.strokeRect(9, 9, 882, 342); });
  for (const s of [-1, 1]) for (const z of [-2.6, -0.4, 1.8]) E.plane(2.0, 0.85, E.flat("#ffffff", { fog: false, map: night(Math.round(z * 3 + s * 7 + 20)) }), [BX + s * 1.38, 1.65, z], { rot: [0, -s * Math.PI / 2, 0], noShadow: true });
  // ön cam
  E.plane(2.4, 1.0, E.flat("#ffffff", { fog: false, map: canvasTex(THREE, 900, 380, (c) => { const g = c.createLinearGradient(0, 0, 0, 380); g.addColorStop(0, "#081338"); g.addColorStop(1, "#22346a"); c.fillStyle = g; c.fillRect(0, 0, 900, 380);
    c.fillStyle = "#1a1e28"; c.beginPath(); c.moveTo(0, 380); c.lineTo(400, 220); c.lineTo(500, 220); c.lineTo(900, 380); c.fill(); c.fillStyle = "#ffd86a"; for (let i = 0; i < 4; i++) c.fillRect(445, 240 + i * 36, 10, 18 + i * 6);
    c.strokeStyle = "#2b2f3a"; c.lineWidth = 18; c.strokeRect(9, 9, 882, 362); }) }), [BX, 1.6, -4.47], { noShadow: true });
  // koltuklar
  const seat = (x, z) => { E.box(0.85, 0.48, 0.5, E.mat("#2a5fa8"), [x, 0, z]); E.box(0.85, 0.7, 0.1, E.mat("#244f8c"), [x, 0.48, z + 0.22]); E.box(0.85, 0.06, 0.12, E.mat("#c8242c"), [x, 1.12, z + 0.22]); };
  for (const z of [-2.4, -1.3, 0.9, 2.0]) { seat(BX - 0.9, z); seat(BX + 0.9, z); }
  for (const z of [-3.0, 0.3]) E.cyl(0.035, 0.035, 2.6, E.mat("#e8c45a"), [BX + 0.45, 0, z], { seg: 8 });
  E.plane(2.8, 2.6, E.mat("#c9ced6"), [BX, 1.3, 4.49], { rot: [0, Math.PI, 0] });
  // şoför bölmesi ve dikiz aynası
  E.box(0.9, 1.0, 0.1, E.mat("#2b2f3a"), [BX - 0.9, 0, -3.5]);
  E.box(0.5, 0.18, 0.05, E.mat("#9fb4d0"), [BX, 2.25, -4.3]); E.box(0.56, 0.24, 0.04, E.mat("#2b2f3a"), [BX, 2.24, -4.33]);
  for (const z of [-2.5, 0, 2.5]) { E.box(0.5, 0.04, 0.9, E.mat("#ffffff", { emissive: "#eef4ff", glow: 1.2 }), [BX, 2.56, z]); const l = new THREE.PointLight(0xe8f0ff, 5, 6, 1.5); l.position.set(BX, 2.3, z); E.scene.add(l); }
  // cüzdan (arka koltukta)
  R.wallet = E.box(0.24, 0.04, 0.17, E.mat("#7a4a2a"), [BX + 0.9, 0.5, 2.0]);
  // ---- yakın çekim ----
  E.plane(30, 30, E.flat("#2a2438", { fog: false }), [NX, 0, -4], { noink: true, noShadow: true });
  const old = (c, x, y, s) => { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = "#3a4a6a"; c.beginPath(); c.ellipse(0, 150, 120, 80, 0, Math.PI, 0); c.fill(); c.fillStyle = "#ecc8a8"; c.strokeStyle = "#1d1622"; c.lineWidth = 7; c.beginPath(); c.arc(0, 0, 80, 0, 7); c.fill(); c.stroke();
    c.fillStyle = "#e8e8ee"; c.beginPath(); c.arc(-70, -10, 22, 0, 7); c.arc(70, -10, 22, 0, 7); c.fill(); c.fillStyle = "#1d1622"; c.beginPath(); c.arc(-26, -6, 8, 0, 7); c.arc(26, -6, 8, 0, 7); c.fill();
    c.strokeStyle = "#1d1622"; c.lineWidth = 6; c.strokeRect(-46, -24, 38, 34); c.strokeRect(8, -24, 38, 34); c.fillStyle = "#d8d8de"; c.fillRect(-36, 26, 72, 14); c.restore(); };
  R.idc = E.plane(2.4, 1.5, E.flat("#ffffff", { fog: false, map: canvasTex(THREE, 960, 600, (c) => {
    c.fillStyle = "#e8f0f8"; c.beginPath(); c.roundRect(6, 6, 948, 588, 40); c.fill(); c.strokeStyle = "#1d1622"; c.lineWidth = 12; c.stroke(); c.fillStyle = "#2a7a8a"; c.fillRect(6, 40, 948, 80);
    c.fillStyle = "#ffffff"; c.font = `900 50px ${ff}`; c.textAlign = "center"; c.fillText("KİMLİK KARTI", 480, 98);
    c.fillStyle = "#c9d4e2"; c.fillRect(60, 160, 260, 320); old(c, 190, 300, 1.15);
    c.textAlign = "left"; c.fillStyle = "#5a6070"; c.font = `800 38px ${ff}`; c.fillText("ADI SOYADI", 370, 210); c.fillStyle = "#1d1622"; c.font = `900 62px ${ff}`; c.fillText("NURİ", 370, 280); c.fillText("DEMİRTAŞ", 370, 350);
    c.fillStyle = "#5a6070"; c.font = `800 38px ${ff}`; c.fillText("DOĞUM", 370, 420); c.fillStyle = "#1d1622"; c.font = `900 50px ${ff}`; c.fillText("1944", 370, 475); }) }), [NX, 0.45, 0], { noShadow: true, rot: [0, 0, -0.03] });
  R.money = E.plane(2.04, 1.7, E.flat("#ffffff", { fog: false, map: canvasTex(THREE, 900, 750, (c) => {
    c.fillStyle = "#6a3e22"; c.beginPath(); c.roundRect(10, 10, 880, 730, 50); c.fill(); c.strokeStyle = "#1d1622"; c.lineWidth = 12; c.stroke(); c.fillStyle = "#7a4a2a"; c.fillRect(40, 380, 820, 330);
    for (let i = 0; i < 6; i++) { c.save(); c.translate(450 + (i - 2.5) * 14, 250 + i * 8); c.rotate(-0.08 + i * 0.03); c.fillStyle = "#8ac89a"; c.strokeStyle = "#2a5a3a"; c.lineWidth = 6; c.fillRect(-300, -110, 600, 220); c.strokeRect(-300, -110, 600, 220);
      c.fillStyle = "#2a5a3a"; c.font = `900 90px ${ff}`; c.textAlign = "center"; c.fillText("200 ₺", 0, 32); c.restore(); }
    c.save(); c.translate(450, 560); c.rotate(0.05); c.fillStyle = "#f4efe4"; c.fillRect(-220, -110, 440, 220); c.strokeStyle = "#1d1622"; c.lineWidth = 6; c.strokeRect(-220, -110, 440, 220); c.fillStyle = "#c8242c"; c.font = `900 56px ${ff}`; c.textAlign = "center"; c.fillText("NOT", 0, 20); c.restore(); }) }), [NX, 0.45, 0], { noShadow: true });
  R.note = E.plane(2.4, 1.7, E.flat("#ffffff", { fog: false, map: canvasTex(THREE, 900, 640, (c) => {
    c.fillStyle = "#f4efe4"; c.fillRect(0, 0, 900, 640); c.fillStyle = "#e0d8c4"; c.fillRect(0, 316, 900, 8); c.strokeStyle = "#1d1622"; c.lineWidth = 12; c.strokeRect(6, 6, 888, 628);
    c.save(); c.translate(450, 0); c.rotate(-0.03); c.fillStyle = "#2a3a8a"; c.textAlign = "center"; c.font = `italic 900 64px ${ff}`; c.fillText("Bunu bulan", 0, 140); c.fillText("dürüst biriyse,", 0, 240); c.fillText("bana kendisi", 0, 380); c.fillText("getirsin.", 0, 480); c.restore(); }) }), [NX, 0.45, 0], { noShadow: true, rot: [0, 0, 0.02] });
  const photo = (back) => E.plane(1.45, 1.75, E.flat("#ffffff", { fog: false, map: canvasTex(THREE, 760, 920, (c) => {
    c.fillStyle = "#f4f6fb"; c.fillRect(0, 0, 760, 920); c.strokeStyle = "#1d1622"; c.lineWidth = 12; c.strokeRect(6, 6, 748, 908);
    if (!back) { c.fillStyle = "#9ab8d8"; c.fillRect(50, 50, 660, 660); c.fillStyle = "#c8242c"; c.beginPath(); c.ellipse(380, 720, 230, 160, 0, Math.PI, 0); c.fill(); c.fillStyle = "#f2d6b8"; c.beginPath(); c.arc(380, 420, 140, 0, 7); c.fill(); c.lineWidth = 9; c.stroke();
      c.fillStyle = "#2a1d16"; for (let i = 0; i < 7; i++) { c.beginPath(); c.moveTo(260 + i * 40, 320); c.lineTo(280 + i * 40, 230); c.lineTo(300 + i * 40, 320); c.fill(); } c.beginPath(); c.arc(330, 420, 14, 0, 7); c.arc(430, 420, 14, 0, 7); c.fill(); c.lineWidth = 8; c.beginPath(); c.arc(380, 470, 30, 0.3, Math.PI - 0.3); c.stroke();
      c.fillStyle = "#1d1622"; c.font = `800 46px ${ff}`; c.textAlign = "center"; c.fillText("·  ·  ·", 380, 820); }
    else { c.textAlign = "center"; c.fillStyle = "#5a6070"; c.font = `800 52px ${ff}`; c.fillText("Arkasında:", 380, 220); c.save(); c.translate(380, 480); c.rotate(-0.05); c.fillStyle = "#2a3a8a"; c.font = `italic 900 92px ${ff}`; c.fillText("Otobüs", 0, -40); c.fillStyle = "#c8242c"; c.font = `italic 900 140px ${ff}`; c.fillText("21:40", 0, 120); c.restore(); } }) }), [NX, 0.45, 0], { noShadow: true, rot: [0, 0, back ? 0.03 : -0.03] });
  R.ph0 = photo(false); R.ph1 = photo(true);
  R.call = E.plane(1.3, 2.38, E.flat("#ffffff", { map: screenTex(THREE, (c) => { c.fillStyle = "#2e9a4e"; c.beginPath(); c.arc(300, 330, 110, 0, 7); c.fill(); c.fillStyle = "#ffffff"; c.font = `900 110px ${ff}`; c.fillText("☎", 300, 370);
    c.fillStyle = "#1d1622"; c.font = `900 54px ${ff}`; c.fillText("Kartvizit", 300, 540); c.fillStyle = "#5a6070"; c.font = `800 40px ${ff}`; c.fillText("Aranıyor…", 300, 620); c.fillStyle = "#c8242c"; c.beginPath(); c.arc(300, 880, 70, 0, 7); c.fill(); }), fog: false, transparent: true }), [NX, 0.15, 0], { noShadow: true, noink: true });
  R.mir = E.plane(2.8, 1.2, E.flat("#ffffff", { fog: false, map: canvasTex(THREE, 1000, 430, (c) => {
    c.fillStyle = "#2b2f3a"; c.beginPath(); c.roundRect(0, 0, 1000, 430, 60); c.fill(); c.fillStyle = "#8aa0c0"; c.beginPath(); c.roundRect(30, 30, 940, 370, 40); c.fill();
    c.fillStyle = "#e9c3a0"; c.fillRect(30, 90, 940, 310); c.fillStyle = "#3a3a3a"; c.fillRect(30, 30, 940, 70); c.fillStyle = "#4a4a4a"; c.fillRect(230, 140, 160, 22); c.fillRect(610, 140, 160, 22);
    c.strokeStyle = "#1d1622"; c.lineWidth = 16; c.lineCap = "round"; for (const x of [310, 690]) { c.beginPath(); c.arc(x, 260, 60, Math.PI * 1.15, Math.PI * 1.85); c.stroke(); }
    c.lineWidth = 6; for (const x of [310, 690]) { c.beginPath(); c.moveTo(x + 70, 300); c.lineTo(x + 100, 320); c.stroke(); } }) }), [NX, 0.45, 0], { noShadow: true });
  // ---- karakterler ----
  E.actor("sen", { shirt: "#e8a33c", hair: "spiky", hairCol: "#2a1d16", seed: 4, skin: "#f2d6b8", jacket: "#c8242c" });
  E.actor("sofor", { shirt: "#e9f1fa", jacket: "#2a4a6a", hat: "cap", hatCol: "#2a4a6a", hair: "short", hairCol: "#3a3a3a", moustache: "#3a3a3a", seed: 27, skin: "#e9c3a0" });
}

export function frame(f, E) {
  const X = E.X, sh = shotAt(f), { t, d, f0, f1 } = sh, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const C = (p0, l0, v0, p1, l1, v1) => E.camAt(f, [{ f: f0, pos: p0, look: l0, fov: v0 }, { f: f1, pos: p1 || p0, look: l1 || l0, fov: v1 || v0 }], { creep: 0.04 });
  const put = (id, seed, pos, o) => A.push({ id, pos, st: st(seed, o) });
  let cam, light = BUS, flash = 0, overlay = null;
  ["idc", "money", "note", "ph0", "ph1", "call", "mir"].forEach((k) => (R[k].visible = false));
  R.wallet.visible = f < SF("id");
  const PH = { kind: "phone", hand: "r" }, EAR = [[10, 4], [52, 112]], WAL = { kind: "money", hand: "r" };
  const sen = (o, pos = [BX, 0, 0.5]) => put("sen", 4, pos, { look: 0, ...o });
  const docCam = () => C([NX, 0.1, 7.6], [NX, 0.05, 0], 34, [NX, 0.1, 7.0]);
  const phoneCam = () => C([NX, -0.05, 7.8], [NX, -0.1, 0], 36, [NX, -0.05, 7.3]);
  const aisle = () => C([BX, 1.8, 3.6], [BX, 1.35, 0.3], 48, null, null, 45);

  switch (sh.name) {
    case "hook": if (t < 60) { R.ph0.visible = true; cam = C([NX, 0.1, 9.0], [NX, 0.1, 0], 34, [NX, 0.1, 7.2]); overlay = title("CÜZDANDA…", 175, 100, "#ffffff"); }
      else { R.ph0.visible = true; cam = C([NX, 0.1, 7.2], [NX, 0.1, 0], 34, [NX, 0.1, 6.6]); overlay = title("SENİN\nFOTOĞRAFIN!", 170, 100, "#ff5a4a"); } break;
    case "recap": if (t < 110) { cam = C([BX, 1.9, 4.2], [BX, 1.3, -3.5], 52, [BX, 1.9, 3.6], null, 50); overlay = title("YENİ HİKÂYE:\nKAYIP CÜZDAN", 175, 88, "#ffd86a"); }
      else { cam = C([BX + 0.05, 1.5, 1.4], [BX + 0.9, 0.55, 2.0], 50, [BX + 0.15, 1.3, 1.5], null, 46); overlay = title("ARKA KOLTUKTA\nBİR CÜZDAN", 175, 86, "#ffffff"); } break;
    case "id": R.idc.visible = true; cam = docCam(); overlay = title("SAHİBİ YAŞLI\nBİR ADAM", 175, 90, "#ffd86a"); break;
    case "money": R.money.visible = true; cam = docCam(); overlay = title("YİRMİ BİN\nLİRA!", 175, 100, "#6ae08a"); break;
    case "note": R.note.visible = true; cam = docCam(); overlay = title("TİTREK BİR\nYAZI", 175, 96, "#ffffff"); break;
    case "photo": if (t < 60) { sen({ face: "shock", arms: "holdR", prop: WAL, look: 0 }); cam = aisle(); overlay = title("FOTOĞRAFI\nÇEVİRDİN", 175, 92, "#ffffff"); }
      else { R.ph1.visible = true; cam = docCam(); overlay = title("BUGÜNKÜ\nOTOBÜSÜN!", 175, 96, "#ff5a4a"); } break;
    case "call": if (t < 70) { R.call.visible = true; cam = phoneCam(); overlay = title("KARTVİZİTTEKİ\nNUMARA", 175, 84, "#ffffff"); }
      else { sen({ face: "nervous", arms: EAR, prop: PH, look: 0.2 }); cam = aisle(); overlay = title("GENÇ BİR\nKADIN AÇTI", 175, 92, "#ffd86a"); } break;
    case "woman": sen({ face: t > 60 ? "shock" : "think", arms: EAR, prop: PH, look: -0.2 }); cam = C([BX, 1.85, 3.9], [BX, 1.45, 0.5], 48, null, null, 45); overlay = both(tag("GENÇ KADIN (TELEFON)"), title(t < 80 ? "DEDEM\nHASTANEDE" : "CÜZDANI BİLEREK\nBIRAKTI", 175, t < 80 ? 96 : 80, "#ffd86a")); break;
    case "mirror": if (t < 70) { put("sofor", 27, [BX - 0.9, 0, -3.3], { face: "smirk", arms: "hang", look: 0.4 }); cam = C([BX - 0.2, 1.75, -0.6], [BX - 0.85, 1.35, -3.3], 44, null, null, 40); overlay = title("ŞOFÖR…", 175, 100, "#ffffff"); }
      else { R.mir.visible = true; cam = docCam(); overlay = title("AYNADAN\nGÜLÜMSÜYOR", 175, 92, "#ff5a4a"); } break;
    case "ca": case "cb": case "cq": case "cv": sen({ face: f >= SF("cq") ? "nervous" : "think", arms: f >= SF("cq") ? "holdR" : "chin", prop: f >= SF("cq") ? WAL : undefined, look: f >= SF("cb") ? -0.5 : 0.5 }, [BX, 0, 0.6]); cam = C([BX, 1.85, 4.2], [BX, 1.4, 0.4], 50); overlay = choiceOverlay(f, X, "KARAKOLA VER", "DEDESİNE GÖTÜR"); break;
  }
  const dof = { focus: A.length ? [cam.look[0], 1.4, Math.max(...A.map((a) => a.pos[2]))] : cam.look, amount: A.length ? 3 : 0, range: 2 };
  { const o0 = overlay, cta = followCTA(f, meta.anchors[meta.anchors.length - 1], "YENİ BÖLÜM YARIN 10:00"); overlay = (g, w, h, x) => { if (o0) o0(g, w, h, x); cta(g, w, h, x); }; }
  return { cam, light, dof, actors: A, fx: FX, flash, overlay, focusPt: cam.look };
}
