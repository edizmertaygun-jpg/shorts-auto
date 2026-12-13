// Gerilim dizisi: Karışan Valiz (4. bölüm; oy okunamadı, A seçildi: polisle havalimanına gittin) — cizgi-short, Türkçe sesli, A/B oylamalı (kurgu)
export const meta = { fps: 30, frames: 1711, anchors: [14, 213, 514, 589, 678, 843, 934, 1119, 1201, 1293, 1392, 1482, 1552] };

const SHOTS = [[0, "hook"], [209, "recap"], [510, "list"], [585, "seat"], [674, "plane"], [839, "touch"], [930, "man"], [1115, "file"], [1197, "photo"], [1289, "ca"], [1388, "cb"], [1478, "cq"], [1548, "cv"]];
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
const GX = 0, NX = 400; // havalimanı kapısı, yakın çekim
function suitcase(E, col, pos, s = 1) {
  const g = E.group(null, pos); g.scale.setScalar(s);
  E.box(0.6, 0.62, 0.3, E.mat(col), [0, 0.06, 0], { parent: g }); for (const x of [-0.15, 0.15]) E.box(0.05, 0.62, 0.32, E.mat("#8a1c22"), [x, 0.06, 0], { parent: g });
  E.box(0.05, 0.14, 0.05, E.mat("#2b2f3a"), [-0.1, 0.68, 0], { parent: g }); E.box(0.05, 0.14, 0.05, E.mat("#2b2f3a"), [0.1, 0.68, 0], { parent: g }); E.box(0.26, 0.05, 0.05, E.mat("#2b2f3a"), [0, 0.8, 0], { parent: g });
  for (const x of [-0.22, 0.22]) E.sphere(0.05, E.mat("#22252c"), [x, 0.04, 0.1], { parent: g, seg: 10 });
  E.box(0.14, 0.09, 0.02, E.mat("#f4efe4"), [0.12, 0.5, 0.16], { parent: g });
  return g;
}
const PEEP = (g, w, h) => { const k = w / 1080; g.save(); g.fillStyle = "#05040a"; g.beginPath(); g.rect(0, 0, w, h); g.moveTo(w / 2 + 430 * k, 760 * k); g.arc(w / 2, 760 * k, 430 * k, 0, Math.PI * 2); g.fill("evenodd"); g.strokeStyle = "#3a3448"; g.lineWidth = 18 * k; g.beginPath(); g.arc(w / 2, 760 * k, 430 * k, 0, 7); g.stroke(); g.restore(); };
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

export function build(E) {
  const { S, T, THREE } = E;
  // ---- havalimanı kapısı (gece) ----
  E.ground(T.tiles("#8a8f98", "#7a7f88", 6), 40, 0.25, [GX, -0.015, 0]);
  S.room({ x: GX, w: 8, d: 7, h: 5, wall: T.plaster("#9aa2ac"), floor: T.tiles("#8a8f98", "#7a7f88", 6), floorRep: 0.25, window: false, door: false });
  R.view = E.plane(7.0, 3.2, E.flat("#ffffff", { fog: false, map: canvasTex(THREE, 1400, 640, (c) => {
    const g = c.createLinearGradient(0, 0, 0, 640); g.addColorStop(0, "#0a1230"); g.addColorStop(1, "#2a3a6a"); c.fillStyle = g; c.fillRect(0, 0, 1400, 640);
    c.fillStyle = "#1a1e28"; c.fillRect(0, 540, 1400, 100); c.fillStyle = "#ffd86a"; for (let i = 0; i < 14; i++) c.fillRect(i * 110, 590, 50, 8);
    c.fillStyle = "#e9edf5"; c.strokeStyle = "#1d1622"; c.lineWidth = 10; c.beginPath(); c.roundRect(-60, 250, 1380, 230, 115); c.fill(); c.stroke();
    c.fillStyle = "#2a5fa8"; c.fillRect(-60, 420, 1380, 22); c.fillStyle = "#c9d0dc"; c.beginPath(); c.moveTo(520, 470); c.lineTo(900, 470); c.lineTo(760, 600); c.lineTo(640, 600); c.closePath(); c.fill(); c.stroke();
    for (let i = 0; i < 13; i++) { const x = 60 + i * 95, lit = i === 6; c.fillStyle = lit ? "#ffd070" : "#5a6a8a"; c.beginPath(); c.roundRect(x, 315, 50, 68, 22); c.fill(); c.stroke(); }
    c.fillStyle = "#1d1622"; c.beginPath(); c.arc(655, 342, 13, 0, 7); c.fill(); c.fillRect(643, 352, 24, 31); c.lineWidth = 7; c.strokeStyle = "#1d1622"; c.beginPath(); c.moveTo(663, 356); c.lineTo(676, 324); c.stroke();
  }) }), [GX, 2.1, -3.45], { noShadow: true });
  for (const x of [-3.5, -1.75, 0, 1.75, 3.5]) E.box(0.1, 3.4, 0.12, E.mat("#2b2f3a"), [GX + x, 0.4, -3.4]); E.box(7.2, 0.12, 0.12, E.mat("#2b2f3a"), [GX, 3.75, -3.4]); E.box(7.2, 0.12, 0.12, E.mat("#2b2f3a"), [GX, 0.45, -3.4]);
  for (const z of [0.2, 1.3]) for (let i = 0; i < 4; i++) { const x = GX - 3.0 + i * 0.62; E.box(0.55, 0.45, 0.5, E.mat("#3a4a6a"), [x, 0, z]); E.box(0.55, 0.5, 0.08, E.mat("#3a4a6a"), [x, 0.45, z + 0.24]); }
  E.box(1.6, 1.05, 0.6, E.mat("#2a5fa8"), [GX + 2.3, 0, -1.6]); E.box(1.7, 0.06, 0.7, E.mat("#e9edf5"), [GX + 2.3, 1.05, -1.6]);
  E.label(T.sign("KAPI 7", { bg: "#ffd86a", fg: "#1d1622", border: "#1d1622", size: 200 }), 0.9, 0.36, [GX + 2.3, 0.6, -1.28]);
  const gl = new THREE.PointLight(0xffffff, 8, 10, 1.3); gl.position.set(GX, 3.6, 0.5); E.scene.add(gl);
  // ---- yakın çekim ----
  E.plane(30, 30, E.flat("#2a2438", { fog: false }), [NX, 0, -4], { noink: true, noShadow: true });
  R.card = E.plane(2.2, 1.1, E.flat("#ffffff", { fog: false, map: canvasTex(THREE, 1000, 500, (c) => {
    c.fillStyle = "#f4f6fb"; c.fillRect(0, 0, 1000, 500); c.fillStyle = "#2a5fa8"; c.fillRect(0, 0, 1000, 110); c.strokeStyle = "#1d1622"; c.lineWidth = 14; c.strokeRect(7, 7, 986, 486);
    c.fillStyle = "#ffffff"; c.font = `900 66px ${ff}`; c.textAlign = "left"; c.fillText("BİNİŞ KARTI", 40, 80);
    c.fillStyle = "#5a6070"; c.font = `800 40px ${ff}`; c.fillText("YOLCU", 60, 190); c.fillStyle = "#1d1622"; c.font = `900 70px ${ff}`; c.fillText("SEN", 60, 265);
    c.fillStyle = "#5a6070"; c.font = `800 40px ${ff}`; c.fillText("KALKIŞ", 60, 340); c.fillStyle = "#c8242c"; c.font = `900 86px ${ff}`; c.fillText("BU GECE 23:00", 60, 425);
  }) }), [NX, 0.2, 0], { noShadow: true, rot: [0, 0, -0.03] });
  R.list = E.plane(2.0, 2.6, E.flat("#ffffff", { fog: false, map: canvasTex(THREE, 800, 1040, (c) => {
    c.fillStyle = "#f4f6fb"; c.fillRect(0, 0, 800, 1040); c.strokeStyle = "#1d1622"; c.lineWidth = 14; c.strokeRect(7, 7, 786, 1026); c.fillStyle = "#22305a"; c.fillRect(14, 14, 772, 130);
    c.fillStyle = "#ffffff"; c.textAlign = "center"; c.font = `900 64px ${ff}`; c.fillText("YOLCU LİSTESİ", 400, 100);
    const rows = [["5C", 0], ["6B", 0], ["7A", 1], ["8D", 0], ["9A", 0]];
    rows.forEach(([s, hot], i) => { const y = 230 + i * 120; if (hot) { c.fillStyle = "#ffd86a"; c.fillRect(40, y - 70, 720, 105); } c.fillStyle = "#1d1622"; c.textAlign = "left"; c.font = `900 60px ${ff}`; c.fillText(s, 70, y); if (hot) { c.fillStyle = "#c8242c"; c.fillText("SEN", 300, y); } else { c.fillStyle = "#b8bcc4"; c.fillRect(300, y - 40, 360, 30); } });
    c.fillStyle = "#2e9a4e"; c.textAlign = "center"; c.font = `900 60px ${ff}`; c.fillText("UÇAĞA BİNDİ", 400, 900);
  }) }), [NX, 0.1, 0], { noShadow: true });
  R.folder = E.plane(2.2, 2.6, E.flat("#ffffff", { fog: false, map: canvasTex(THREE, 800, 945, (c) => {
    c.fillStyle = "#d9b77a"; c.fillRect(0, 0, 800, 945); c.strokeStyle = "#8a6a3a"; c.lineWidth = 16; c.strokeRect(8, 8, 784, 929);
    c.fillStyle = "#fbf8ef"; c.fillRect(200, 150, 400, 480); c.strokeStyle = "#1d1622"; c.lineWidth = 8; c.strokeRect(200, 150, 400, 480); c.fillStyle = "#bfe0c0"; c.fillRect(225, 175, 350, 380);
    c.save(); c.beginPath(); c.rect(225, 175, 350, 380); c.clip();
    c.fillStyle = "#e8a33c"; c.beginPath(); c.ellipse(400, 580, 110, 110, 0, 0, 7); c.fill(); c.stroke(); c.fillStyle = "#f2d6b8"; c.beginPath(); c.arc(400, 380, 90, 0, 7); c.fill(); c.stroke();
    c.fillStyle = "#2a1d16"; c.beginPath(); c.moveTo(310, 360); for (let i = 0; i <= 8; i++) c.lineTo(310 + i * 22.5, i % 2 ? 260 : 300); c.lineTo(490, 360); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = "#1d1622"; c.beginPath(); c.arc(370, 390, 9, 0, 7); c.arc(430, 390, 9, 0, 7); c.fill(); c.lineWidth = 6; c.beginPath(); c.arc(400, 420, 26, 0.2, Math.PI - 0.2); c.stroke(); c.restore();
    c.fillStyle = "#1d1622"; c.textAlign = "center"; c.font = `900 52px ${ff}`; c.fillText("1999", 400, 605);
    c.fillStyle = "#c8242c"; c.font = `900 72px ${ff}`; c.fillText("GİZLİ", 400, 760); c.fillStyle = "#8a6a3a"; for (let i = 0; i < 2; i++) c.fillRect(160, 820 + i * 50, 480 - i * 120, 16);
  }) }), [NX, 0.1, 0], { noShadow: true });
  E.actor("sen", { shirt: "#3f8a8a", hair: "spiky", hairCol: "#2a1d16", seed: 4, skin: "#f2d6b8" });
  E.actor("adam", { shirt: "#2b2633", jacket: "#4a3a30", hat: "fedora", hatCol: "#2b2633", hair: "short", hairCol: "#3a3a3a", moustache: "#2a2a2a", seed: 23, skin: "#e9c3a0" });
  E.actor("memur", { shirt: "#5a7fb0", jacket: "#22305a", hat: "cap", hatCol: "#22305a", hair: "short", hairCol: "#4a3a2a", seed: 41, skin: "#e9c3a0" });
}

export function frame(f, E) {
  const X = E.X, sh = shotAt(f), { t, d, f0, f1 } = sh, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const C = (p0, l0, v0, p1, l1, v1) => E.camAt(f, [{ f: f0, pos: p0, look: l0, fov: v0 }, { f: f1, pos: p1 || p0, look: l1 || l0, fov: v1 || v0 }], { creep: 0.04 });
  const put = (id, seed, pos, o) => A.push({ id, pos, st: st(seed, o) });
  const shake = 2.5 * Math.sin(f * 1.7);
  const GATE = [ROOM, NIGHT, 0.3];
  let cam, light = GATE, flash = 0, overlay = null;
  R.card.visible = R.list.visible = R.folder.visible = false;
  const docCam = () => C([NX, 0.1, 7.6], [NX, 0.05, 0], 34, [NX, 0.1, 7.0]);
  const sen = (o, pos = [GX - 0.5, 0, -1.0]) => put("sen", 4, pos, { look: 0.4, ...o });
  const memur = (o, pos = [GX + 1.2, 0, -1.2]) => put("memur", 41, pos, { look: -0.4, ...o });
  const adam = (o, pos = [GX + 0.5, 0, 0.3]) => put("adam", 23, pos, { look: -0.4, ...o });
  const wide = () => C([GX + 0.2, 1.85, 4.4], [GX + 0.2, 1.45, -1.0], 52, null, null, 50);

  switch (sh.name) {
    case "hook": sen({ face: "shock", arms: "hang", look: -0.2, tilt: shake * 0.3 }, [GX - 0.3, 0, -1.4]); memur({ face: "think", arms: "hang" }, [GX + 0.75, 0, -1.7]); cam = C([GX + 0.2, 1.8, 3.4], [GX + 0.2, 1.6, -2.0], 50, null, null, 46); overlay = title("ÇOKTAN\nUÇAĞA BİNDİ!", 170, 96, "#ff5a4a"); break;
    case "recap": if (t < 150) { R.card.visible = true; cam = docCam(); overlay = title("ÖNCEKİ BÖLÜM:\nSENİN ADINA BİLET", 175, 80, "#ffffff"); }
      else { const k = X.smooth(X.span(t, 150, d)); sen({ face: "determined", arms: "hang", legs: "walk", phase: t / 7 }, [GX - 1.6 + k * 1.1, 0, -1.0]); memur({ face: "neutral", arms: "hang", legs: "walk", phase: t / 7 + 0.5, look: 0.3 }, [GX - 0.8 + k * 1.1, 0, -1.4]); cam = wide(); overlay = title("POLİSLE\nHAVALİMANINDASIN", 175, 84, "#6aa8ff"); } break;
    case "list": memur({ face: "think", arms: "hold", prop: { kind: "paper", hand: "r" }, look: -0.2 }, [GX + 0.6, 0, -1.2]); sen({ face: "nervous", arms: "hang" }, [GX - 0.4, 0, -1.0]); cam = C([GX + 0.1, 1.8, 3.0], [GX + 0.1, 1.35, -1.1], 48, null, null, 45); overlay = both(tag("POLİS MEMURU"), title("YOLCU LİSTESİ", 200, 92, "#ffffff")); break;
    case "seat": R.list.visible = true; cam = C([NX, 0.1, 7.2], [NX, 0.1, 0], 34, [NX, 0.2, 5.8], [NX, 0.3, 0], 32); overlay = title("KOLTUK 7A!", 190, 104, "#ffd86a"); break;
    case "plane": if (t < 80) { sen({ face: "think", arms: "hang", look: 0 }, [GX - 0.5, 0, -2.4]); cam = C([GX - 0.3, 1.9, 2.4], [GX - 0.3, 1.4, -2.4], 50); overlay = title("CAMDAN BAKIYORSUN", 200, 82, "#ffffff"); }
      else { cam = C([GX - 0.2, 2.0, 2.6], [GX - 0.22, 1.8, -3.45], 30, [GX - 0.22, 2.0, 1.0], [GX - 0.22, 1.85, -3.45], 28); overlay = title("SANA EL SALLIYOR!", 200, 86, "#ff5a4a"); } break;
    case "touch": sen({ face: "shock", arms: "hang", look: 0.8, tilt: shake * 0.4 }, [GX - 0.2, 0, -2.0]); adam({ face: "neutral", arms: "reach", look: -0.6 }, [GX + 0.55, 0, -1.5]); cam = C([GX + 0.1, 1.8, 2.2], [GX + 0.15, 1.4, -1.8], 48); overlay = t > 20 ? title("OMZUNDA BİR EL", 200, 92, "#ffd86a") : null; break;
    case "man": adam({ face: t > 25 ? "talk" : "neutral", talk: t > 25 ? E.talk(f) : 0, arms: "hang", look: -0.3 }, [GX + 0.4, 0, -1.4]); cam = C([GX + 0.4, 1.8, 2.7], [GX + 0.4, 1.3, -1.4], 46, null, null, 42); overlay = both(tag("VALİZİ GETİREN ADAM"), t > 90 ? title("BEN DE ONU\nİZLİYORUM", 175, 90, "#ffd86a") : null); break;
    case "file": adam({ face: "neutral", arms: "present", prop: { kind: "letter", hand: "r" }, look: -0.4 }, [GX + 0.4, 0, -1.4]); sen({ face: "think", arms: "hang", look: 0.6 }, [GX - 0.5, 0, -1.2]); cam = C([GX, 1.8, 3.0], [GX, 1.35, -1.3], 48); overlay = title("BİR DOSYA", 200, 100, "#ffffff"); break;
    case "photo": R.folder.visible = true; cam = docCam(); flash = Math.max(0, 1 - Math.abs(t - 25) / 6) * 0.08; overlay = title("ÇOCUKLUK\nFOTOĞRAFIN!", 170, 92, "#ff5a4a"); break;
    case "ca": case "cb": case "cq": case "cv": sen({ face: f >= SF("cq") ? "nervous" : "think", arms: f >= SF("cq") ? "shrug" : "chin", look: f >= SF("cb") ? 0.5 : -0.5 }, [GX - 0.1, 0, -1.0]); memur({ face: "neutral", arms: "hang", look: 0.4 }, [GX - 1.1, 0, -1.5]); adam({ face: "neutral", arms: "cross", look: -0.4 }, [GX + 0.9, 0, -1.5]); cam = C([GX - 0.1, 1.85, 4.0], [GX - 0.1, 1.4, -1.0], 50); overlay = choiceOverlay(f, X, "UÇAĞI DURDUR", "DOSYAYI OKU"); break;
  }
  const dof = { focus: A.length ? [cam.look[0], 1.4, Math.max(...A.map((a) => a.pos[2]))] : cam.look, amount: A.length ? 3 : 0, range: 2 };
  { const o0 = overlay, cta = followCTA(f, meta.anchors[meta.anchors.length - 1], "YENİ BÖLÜM YARIN 20:00"); overlay = (g, w, h, x) => { if (o0) o0(g, w, h, x); cta(g, w, h, x); }; }
  return { cam, light, dof, actors: A, fx: FX, flash, overlay, focusPt: cam.look };
}
