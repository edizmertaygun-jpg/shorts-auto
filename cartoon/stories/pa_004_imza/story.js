// Para dizisi: Yanlış Havale (4. bölüm; oy okunamadı, B seçildi: önce avukata danıştın) — cizgi-short, Türkçe sesli, A/B oylamalı (kurgu)
export const meta = { fps: 30, frames: 1748, anchors: [14, 166, 442, 547, 629, 711, 910, 1072, 1292, 1403, 1519, 1589] };

const SHOTS = [[0, "hook"], [162, "recap"], [438, "date"], [543, "thirty"], [625, "four"], [707, "lawyer"], [906, "mom"], [1068, "call"], [1288, "ca"], [1399, "cb"], [1515, "cq"], [1585, "cv"]];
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


const VX = 100, BX = 200, AX = 300, NX = 400, KX = 500; // kasa dairesi, banka, avukat, yakın çekim, mutfak (anı)
export function build(E) {
  const { S, T, THREE } = E;
  // ---- banka: müdür odası ----
  E.ground(T.tiles("#d6dbe2", "#c6ccd5", 6), 30, 0.25, [BX, -0.015, 0]);
  S.room({ x: BX, w: 7, d: 6, h: 6, wall: T.wallpaper("#cfd8e0", "#c3ced8", "stripe"), floor: T.tiles("#d6dbe2", "#c6ccd5", 6), floorRep: 0.25, window: true, door: false });
  S.frame(BX + 1.6, 2.3, -2.93, { w: 1.0, h: 0.75 }); S.shelf(BX - 2.4, -2.7, { seed: 9 });
  S.desk(BX + 0.4, -1.3, { col: "#5a3a26" });
  R.mon = E.group(null, [BX + 0.1, 0.95, -1.25]); R.mon.rotation.y = Math.PI; E.box(0.08, 0.3, 0.08, E.mat("#2b2f3a"), [0, 0, 0], { parent: R.mon }); E.box(0.9, 0.58, 0.06, E.mat("#2b2f3a"), [0, 0.3, 0], { parent: R.mon });
  R.file = E.group(null, [BX + 0.75, 0.95, -1.0]); E.box(0.55, 0.12, 0.4, E.mat("#d9b77a"), [0, 0, 0], { parent: R.file }); E.box(0.5, 0.02, 0.36, E.mat("#f4f1ea"), [0, 0.12, 0], { parent: R.file });
  // ---- kasa dairesi ----
  E.ground(T.tiles("#5a5a62", "#4a4a52", 6), 30, 0.25, [VX, -0.015, 0]);
  S.room({ x: VX, w: 7, d: 6, h: 5, wall: T.metal("#8a8f98"), floor: T.tiles("#5a5a62", "#4a4a52", 6), floorRep: 0.25, window: false, door: false });
  const boxTex = (n, hot) => canvasTex(THREE, 200, 140, (c) => { c.fillStyle = hot ? "#e8c45a" : "#b8bcc4"; c.fillRect(0, 0, 200, 140); c.strokeStyle = "#1d1622"; c.lineWidth = 10; c.strokeRect(5, 5, 190, 130); c.fillStyle = "#1d1622"; c.font = `900 56px ${ff}`; c.textAlign = "center"; c.fillText(String(n), 100, 70); c.beginPath(); c.arc(100, 105, 10, 0, 7); c.fill(); });
  let n = 1; for (let r = 0; r < 5; r++) for (let k = 0; k < 6; k++, n++) E.plane(0.7, 0.5, E.flat("#ffffff", { map: boxTex(n, n === 14) }), [VX - 1.85 + k * 0.74, 3.3 - r * 0.54, -2.96], { noShadow: true });
  R.vlight = new THREE.PointLight(0xffe0a0, 6, 4, 1.5); R.vlight.position.set(VX - 1.85 + 1 * 0.74, 2.2, -2.2); E.scene.add(R.vlight);
  // ---- yakın çekim ----
  E.plane(30, 30, E.flat("#2a2438", { fog: false }), [NX, 0, -4], { noink: true, noShadow: true });
  R.s1 = E.plane(1.3, 2.38, E.flat("#ffffff", { map: screenTex(THREE, (c) => { c.fillStyle = "#22305a"; c.fillRect(28, 70, 544, 130); c.fillStyle = "#ffffff"; c.font = `900 50px ${ff}`; c.fillText("BANKA", 300, 150); c.fillStyle = "#5a6070"; c.font = `800 40px ${ff}`; c.fillText("Gelen havale", 300, 300); c.fillStyle = "#2e9a4e"; c.font = `900 84px ${ff}`; c.fillText("+2.000.000", 300, 420); c.fillText("TL", 300, 520); c.fillStyle = "#5a6070"; c.font = `800 38px ${ff}`; c.fillText("GÖNDEREN: SEN", 300, 620); }), fog: false, transparent: true }), [NX, 0.15, 0], { noShadow: true, noink: true });
  const doc = (draw) => E.plane(2.0, 2.6, E.flat("#ffffff", { fog: false, map: canvasTex(THREE, 800, 1040, (c) => { c.fillStyle = "#fbf6e8"; c.fillRect(0, 0, 800, 1040); c.strokeStyle = "#8a6a3a"; c.lineWidth = 16; c.strokeRect(8, 8, 784, 1024); c.fillStyle = "#1d1622"; c.textAlign = "center"; draw(c); }) }), [NX, 0.1, 0], { noShadow: true });
  const lines = (c, y0, n) => { c.fillStyle = "#c9c0aa"; for (let i = 0; i < n; i++) c.fillRect(110, y0 + i * 46, 580 - (i % 3) * 90, 14); };
  R.will = doc((c) => { c.font = `900 96px ${ff}`; c.fillText("VASİYET", 400, 150); c.fillStyle = "#5a6070"; c.font = `800 44px ${ff}`; c.fillText("BÜYÜK TEYZE", 400, 240); c.fillStyle = "#2e9a4e"; c.font = `900 80px ${ff}`; c.fillText("2.000.000 TL", 400, 360); c.fillStyle = "#c8242c"; c.font = `900 60px ${ff}`; c.fillText("ŞART:", 400, 470); c.fillStyle = "#1d1622"; c.font = `900 64px ${ff}`; c.fillText("KASA NO 14", 400, 550); lines(c, 640, 7); });
  R.sig = doc((c) => { lines(c, 230, 4); c.fillStyle = "#5a6070"; c.font = `800 48px ${ff}`; c.fillText("VASİYET EDEN", 400, 470); c.strokeStyle = "#1d1622"; c.lineWidth = 5; c.beginPath(); c.moveTo(150, 650); c.lineTo(650, 650); c.stroke(); c.translate(0, -200);
    c.strokeStyle = "#2a3a8a"; c.lineWidth = 9; c.lineCap = "round"; c.beginPath(); c.moveTo(190, 800); c.bezierCurveTo(240, 690, 300, 860, 340, 760); c.bezierCurveTo(380, 680, 400, 840, 450, 780); c.bezierCurveTo(500, 720, 560, 830, 620, 740); c.stroke();
    c.fillStyle = "#c8242c"; c.font = `900 66px ${ff}`; c.fillText("İMZA: SEN?!", 400, 960); lines(c, 1060, 3); });
  R.key = E.group(null, [NX - 0.35, -1.0, 0.2]); E.cyl(0.13, 0.13, 0.04, E.mat("#e8c45a"), [0, 0, 0], { parent: R.key, center: true, rot: [Math.PI / 2, 0, 0] }); E.box(0.5, 0.05, 0.04, E.mat("#e8c45a"), [0.33, 0, 0], { parent: R.key, center: true }); E.box(0.05, 0.12, 0.04, E.mat("#e8c45a"), [0.5, -0.06, 0], { parent: R.key, center: true });
  R.dated = doc((c) => { c.font = `900 80px ${ff}`; c.fillText("VASİYET", 400, 120); lines(c, 165, 3); c.strokeStyle = "#2a3a8a"; c.lineWidth = 9; c.lineCap = "round"; c.beginPath(); c.moveTo(190, 380); c.bezierCurveTo(240, 270, 300, 440, 340, 340); c.bezierCurveTo(380, 260, 400, 420, 450, 360); c.bezierCurveTo(500, 300, 560, 410, 620, 320); c.stroke();
    c.fillStyle = "#5a6070"; c.font = `800 48px ${ff}`; c.fillText("TARİH", 400, 480); c.fillStyle = "#c8242c"; c.font = `900 120px ${ff}`; c.fillText("1996", 400, 610); c.strokeStyle = "#c8242c"; c.lineWidth = 10; c.beginPath(); c.ellipse(400, 570, 200, 95, 0, 0, 7); c.stroke(); lines(c, 720, 6); });
  R.call = E.plane(1.3, 2.38, E.flat("#ffffff", { map: screenTex(THREE, (c) => { c.fillStyle = "#5a6070"; c.font = `800 44px ${ff}`; c.fillText("GELEN ARAMA", 300, 200); c.fillStyle = "#22305a"; c.beginPath(); c.arc(300, 380, 110, 0, 7); c.fill(); c.fillStyle = "#ffffff"; c.font = `900 110px ${ff}`; c.fillText("M", 300, 420);
    c.fillStyle = "#1d1622"; c.font = `900 62px ${ff}`; c.fillText("BANKA", 300, 590); c.fillText("MÜDÜRÜ", 300, 665); c.fillStyle = "#2e9a4e"; c.beginPath(); c.arc(170, 880, 70, 0, 7); c.fill(); c.fillStyle = "#c8242c"; c.beginPath(); c.arc(430, 880, 70, 0, 7); c.fill(); }), fog: false, transparent: true }), [NX, 0.15, 0], { noShadow: true, noink: true });
  // ---- avukat bürosu ----
  E.ground(T.planks("#5a3a26"), 30, 0.4, [AX, -0.015, 0]);
  S.room({ x: AX, w: 7, d: 6, h: 6, wall: T.wallpaper("#5f7a62", "#566f58", "stripe"), floor: T.planks("#5a3a26"), floorRep: 0.4, window: true, door: false });
  S.shelf(AX - 2.2, -2.7, { seed: 3 }); S.shelf(AX + 2.2, -2.7, { seed: 8 }); S.frame(AX, 2.6, -2.93, { w: 1.2, h: 0.8 });
  S.desk(AX + 0.4, -1.3, { col: "#3a2418" });
  E.box(0.5, 0.04, 0.36, E.mat("#f4f1ea"), [AX + 0.2, 0.95, -1.05]);
  const lamp = new THREE.PointLight(0xffd9a0, 6, 6, 1.4); lamp.position.set(AX + 0.6, 1.9, -0.6); E.scene.add(lamp);
  // ---- çocukluk mutfağı (anı) ----
  E.ground(T.tiles("#d9c7a0", "#c9b790", 6), 30, 0.25, [KX, -0.015, 0]);
  S.room({ x: KX, w: 6, d: 6, h: 5, wall: T.wallpaper("#e8d2a0", "#dcc492", "dots"), floor: T.tiles("#d9c7a0", "#c9b790", 6), floorRep: 0.25, window: true, door: false });
  E.box(1.8, 0.08, 1.0, E.mat("#a8743e"), [KX, 0.78, -0.9]); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) E.box(0.07, 0.78, 0.07, E.mat("#7a4a2a"), [KX + a * 0.8, 0, -0.9 + b * 0.4]);
  E.plane(0.5, 0.36, E.mat("#ffffff"), [KX + 0.1, 0.83, -0.75], { rot: [-Math.PI / 2, 0, 0.1], noShadow: true });
  // ---- karakterler ----
  E.actor("sen", { shirt: "#e8a33c", hair: "spiky", hairCol: "#2a1d16", seed: 4, skin: "#f2d6b8", jacket: "#c8242c" });
  E.actor("mud", { shirt: "#f4f1ea", jacket: "#2b2f3a", tie: "#2a5fa8", hair: "part", hairCol: "#5a5a60", glasses: true, seed: 33, skin: "#f6dcc0" });
  E.actor("avukat", { shirt: "#f4f1ea", jacket: "#3a2a4a", hair: "bun", hairCol: "#3a2a20", glasses: true, seed: 61, skin: "#eac8a8" });
  E.actor("anne", { shirt: "#c86a8a", hair: "long", hairCol: "#2a1d16", seed: 72, skin: "#f2d6b8" });
  E.actor("cocuk", { shirt: "#e8a33c", hair: "spiky", hairCol: "#2a1d16", seed: 4, skin: "#f2d6b8", build: "kid" });
}

export function frame(f, E) {
  const X = E.X, sh = shotAt(f), { t, d, f0, f1 } = sh, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const C = (p0, l0, v0, p1, l1, v1) => E.camAt(f, [{ f: f0, pos: p0, look: l0, fov: v0 }, { f: f1, pos: p1 || p0, look: l1 || l0, fov: v1 || v0 }], { creep: 0.04 });
  const put = (id, seed, pos, o) => A.push({ id, pos, st: st(seed, o) });
  const shake = 2.5 * Math.sin(f * 1.7), PH = { kind: "phone", hand: "r" };
  const close = (z = 5.4) => C([NX, -0.42, z + 1.9], [NX, -0.47, 0], 36, [NX, -0.42, z + 1.4]);
  let cam, light = "interior", flash = 0, overlay = null;
  ["s1", "will", "sig", "key", "dated", "call"].forEach((k) => (R[k].visible = false)); R.file.visible = true; R.vlight.intensity = 0;
  const av = (o) => put("avukat", 61, [AX + 0.55, 0, -0.75], { look: -0.4, ...o });
  const sen = (o) => put("sen", 4, [AX - 0.75, 0, -0.35], { look: 0.5, ...o });
  const wide = () => C([AX - 0.1, 1.8, 3.6], [AX - 0.1, 1.35, -0.6], 52, null, null, 50);
  const senCam = () => C([AX - 0.75, 1.8, 3.0], [AX - 0.75, 1.25, -0.35], 50, null, null, 47), avCam = () => C([AX + 0.55, 1.8, 2.9], [AX + 0.55, 1.2, -0.75], 50, null, null, 47);
  const docCam = () => C([NX, 0.1, 7.6], [NX, 0.05, 0], 34, [NX, 0.1, 7.0]);

  switch (sh.name) {
    case "hook": av({ face: t > 40 ? "shock" : "think", arms: t > 40 ? "hang" : "holdR", prop: t > 40 ? null : { kind: "pen", hand: "r" }, tilt: t > 40 ? shake * 0.3 : 0 }); cam = avCam(); overlay = both(title("KALEMİNİ\nBIRAKTI…", 175, 100, "#ff5a4a"), tag("AVUKAT")); break;
    case "recap": if (t < 130) { R.s1.visible = true; cam = close(); overlay = title("ÖNCEKİ BÖLÜM:\n2 MİLYON YATTI", 175, 84, "#ffffff"); }
      else { av({ face: "think", arms: "hold", look: -0.5 }); sen({ face: "nervous", arms: "present" }); cam = wide(); overlay = title("ÖNCE AVUKATA\nDANIŞTIN", 175, 86, "#6aa8ff"); } break;
    case "date": R.dated.visible = true; cam = docCam(); overlay = title("TARİHE BAK!", 190, 100, "#ffd86a"); break;
    case "thirty": R.dated.visible = true; cam = C([NX, -0.15, 4.1], [NX, -0.15, 0], 34, [NX, -0.15, 3.7], [NX, -0.15, 0], 34); overlay = title("30 YIL ÖNCE!", 190, 104, "#ff5a4a"); break;
    case "four": sen({ face: "shock", arms: "hang", look: 0.3, tilt: shake * 0.4 }); cam = senCam(); overlay = title("SEN 4\nYAŞINDAYDIN!", 175, 96, "#ffd86a"); break;
    case "lawyer": av({ face: t > 30 ? "talk" : "think", talk: t > 30 ? E.talk(f) : 0, arms: t < 30 ? "holdR" : "present", prop: t < 30 ? { kind: "magnifier", hand: "r" } : null, look: -0.5 }); cam = C([AX + 0.45, 1.8, 2.7], [AX + 0.5, 1.15, -0.75], 46, null, null, 42); overlay = both(tag("AVUKAT"), t > 70 ? title("BU İMZA\nSENİN DEĞİL!", 175, 92, "#ff5a4a") : null); break;
    case "mom": light = "interior"; put("anne", 72, [KX + 0.75, 0, -1.55], { face: "happy", arms: "point", look: -0.6 }); put("cocuk", 4, [KX - 0.3, 0, -0.25], { face: "think", arms: "holdR", prop: { kind: "pen", hand: "r" }, look: 0.4 }); cam = C([KX + 0.1, 1.7, 3.6], [KX + 0.1, 1.0, -0.8], 50, [KX + 0.1, 1.6, 3.1], null, 48); overlay = title("ÇOCUKLUK ANISI", 190, 92, "#ffd86a"); break;
    case "call":
      if (t < 60) { sen({ face: "nervous", arms: "holdR", prop: PH, look: 0.3 }); cam = senCam(); }
      else if (t < 120) { R.call.visible = true; R.call.rotation.z = 0.03 * Math.sin(t * 2); cam = close(); overlay = title("BANKA MÜDÜRÜ\nARIYOR", 175, 86, "#ffffff"); }
      else { R.file.visible = false; put("mud", 33, [BX + 0.55, 0, -0.75], { face: "talk", talk: E.talk(f), arms: "holdR", prop: PH, look: -0.4 }); cam = C([BX + 0.55, 1.8, 2.9], [BX + 0.55, 1.2, -0.75], 50, null, null, 47); overlay = both(tag("BANKA MÜDÜRÜ"), t > 150 ? title("BİRİ KUTUYU\nAÇMAK İSTİYOR!", 175, 84, "#ff5a4a") : null); } break;
    case "ca": case "cb": case "cq": case "cv": sen({ face: f >= SF("cq") ? "nervous" : "think", arms: f >= SF("cq") ? "shrug" : "chin", look: f >= SF("cb") ? -0.5 : 0.5 }); av({ face: "think", arms: "cross", look: -0.5 }); cam = C([AX - 0.2, 1.85, 4.0], [AX - 0.2, 1.4, -0.6], 50); overlay = choiceOverlay(f, X, "ŞUBEYE GİT", "ANNENE SOR"); break;
  }
  const dof = { focus: A.length ? [cam.look[0], 1.4, Math.max(...A.map((a) => a.pos[2]))] : cam.look, amount: A.length ? 3 : 0, range: 2 };
  { const o0 = overlay, cta = followCTA(f, meta.anchors[meta.anchors.length - 1], "YENİ BÖLÜM YARIN 10:00"); overlay = (g, w, h, x) => { if (o0) o0(g, w, h, x); cta(g, w, h, x); }; }
  return { cam, light, dof, actors: A, fx: FX, flash, overlay, focusPt: cam.look };
}
