// Deniz Feneri, 6. bölüm — yeni hikâyenin 1. bölümü (5. bölümün oyları okunamadı; A seçildi: deniz feneri) — A/B oylamalı korku dizisi (kurgu), cizgi-short, Türkçe sesli
export const meta = { fps: 30, frames: 1792, anchors: [14, 160, 368, 514, 637, 792, 910, 1095, 1168, 1366, 1461, 1564, 1634] };

const SHOTS = [[0, "hook"], [156, "recap"], [364, "boat"], [510, "book"], [633, "note"], [788, "dark"], [906, "sea"], [1091, "radio"], [1164, "voice"], [1362, "ca"], [1457, "cb"], [1560, "cq"], [1630, "cv"]];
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

const SEA = { sun: "#9fb4ff", sunI: 0.4, az: 210, el: 35, sky: "#3a4a7a", ground: "#0a0e1a", hemiI: 0.7, amb: 0.18, top: "#050a1a", bot: "#1a2850", fog: "#0c1428", fogNear: 30, fogFar: 140, card: "#c8d0ea", sat: 0.95, warm: -0.06, con: 1.12, vig: 0.55 };
const WARM = { ...SEA, sun: "#ffd9a8", sunI: 0.35, sky: "#c8a07a", ground: "#3a2a20", hemiI: 0.55, amb: 0.16, top: "#140e0a", bot: "#140e0a", fog: "#140e0a", fogNear: 8, fogFar: 30, card: "#e6c9a4", warm: 0.02, vig: 0.6 };
const DARK = { ...SEA, sunI: 0.14, sky: "#7a8fb0", ground: "#141824", hemiI: 0.48, amb: 0.14, top: "#05070c", bot: "#05070c", fog: "#05070c", fogNear: 6, fogFar: 30, card: "#8e9cbc", vig: 0.6 };
const IX = 0, LX = 200, NX = 400; // ada (dış), fenerin lamba odası, yakın çekim
export function build(E) {
  const { S, T, THREE } = E;
  // ---- ada ve deniz ----
  S.water({ size: 300, y: -0.35, col: "#1c2c50" });
  E.cyl(9, 10, 0.6, E.mat("#4a4a52", { map: T.stone("#4a4a52") }), [IX, -0.6, -2]);
  E.ground(T.grass("#2f4a3a"), 14, 0.4, [IX, -0.01, -3]);
  for (const [x, z, s] of [[-6, 3, 1.2], [5.5, 2, 0.9], [-4, -8, 1.5], [7, -6, 1.1]]) { const r = E.sphere(s, E.mat("#3a3a42"), [IX + x, 0.1, z], { seg: 8 }); r.scale.y = 0.6; }
  const LH = [IX + 1.2, 0, -5];
  const tw = E.group(null, LH);
  E.cyl(1.0, 1.4, 8, E.mat("#e9edf2"), [0, 0, 0], { parent: tw, seg: 24 });
  for (const y of [1.6, 4.4]) E.cyl(1.0 + 0.4 * (1 - (y + 1.2) / 8), 1.0 + 0.4 * (1 - y / 8), 1.2, E.mat("#b8262e"), [0, y, 0], { parent: tw, seg: 24 });
  E.cyl(1.45, 1.45, 0.15, E.mat("#2b2f3a"), [0, 8, 0], { parent: tw, seg: 24 });
  R.lampOn = E.cyl(0.85, 0.85, 1.2, E.mat("#ffe9a8", { emissive: "#ffcf6a", glow: 2.2 }), [0, 8.15, 0], { parent: tw, seg: 16 });
  R.lampOff = E.cyl(0.85, 0.85, 1.2, E.mat("#2a3448"), [0, 8.15, 0], { parent: tw, seg: 16 });
  E.cone(1.1, 0.9, E.mat("#b8262e"), [0, 9.35, 0], { parent: tw, seg: 16 });
  E.box(0.8, 1.6, 0.1, E.mat("#3a2418"), [0, 0, 1.36], { parent: tw });
  R.beam = new THREE.PointLight(0xffd890, 14, 30, 1.2); R.beam.position.set(LH[0], 8.8, LH[2] + 3.5); E.scene.add(R.beam);
  const fill = new THREE.PointLight(0xa8b8ff, 10, 18, 1.4); fill.position.set(IX - 1, 3, 4); E.scene.add(fill);
  E.box(1.6, 0.25, 3.5, E.mat("#6b4428", { map: T.planks("#6b4428") }), [IX - 1.5, -0.1, 6.5]);
  R.boat = S.boat(IX + 2.5, 9, { col: "#7a3a2a", s: 0.45, rot: 0.2 }); R.boat.position.y = -0.3;
  R.ghost = S.boat(IX - 5, 20, { col: "#3a3a42", s: 0.4, rot: -0.5 }); R.ghost.position.y = -0.3;
  E.sphere(0.18, E.mat("#ffe2a8", { emissive: "#ffb860", glow: 2 }), [1.2, 0.75, 0], { parent: R.ghost });
  R.glight = new THREE.PointLight(0xffc070, 10, 8, 1.4); R.glight.position.set(0.9, 1.3, 0); R.ghost.add(R.glight);
  // ---- lamba odası ----
  E.ground(T.planks("#4a3424"), 20, 0.35, [LX, -0.02, 0]);
  S.room({ x: LX, w: 5, d: 5, h: 3.6, wall: T.plaster("#4f5c6a"), floor: T.planks("#4a3424"), floorRep: 0.35, window: false, door: false, ceiling: true });
  E.plane(4.4, 1.9, E.flat("#ffffff", { fog: false, map: canvasTex(THREE, 1100, 475, (c) => {
    const g = c.createLinearGradient(0, 0, 0, 475); g.addColorStop(0, "#0a1230"); g.addColorStop(1, "#1c2c50"); c.fillStyle = g; c.fillRect(0, 0, 1100, 475);
    c.fillStyle = "#e8eef8"; c.beginPath(); c.arc(880, 90, 34, 0, 7); c.fill(); c.fillStyle = "#24365e"; c.fillRect(0, 300, 1100, 175);
    c.strokeStyle = "#3a5080"; c.lineWidth = 5; for (let i = 0; i < 18; i++) { const x = (i * 173) % 1100, y = 330 + (i * 37) % 130; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 20, y - 8, x + 40, y); c.stroke(); }
    c.strokeStyle = "#2b2f3a"; c.lineWidth = 24; c.strokeRect(12, 12, 1076, 451); c.beginPath(); c.moveTo(366, 0); c.lineTo(366, 475); c.moveTo(733, 0); c.lineTo(733, 475); c.stroke();
  }) }), [LX, 2.0, -2.47], { noShadow: true });
  E.box(0.5, 1.0, 0.5, E.mat("#2b2f3a"), [LX + 1.3, 0, -1.3]);
  R.bulbOn = E.sphere(0.45, E.mat("#ffe9a8", { emissive: "#ffcf6a", glow: 2 }), [LX + 1.3, 1.45, -1.3]);
  R.bulbOff = E.sphere(0.45, E.mat("#3a4458"), [LX + 1.3, 1.45, -1.3]);
  R.ll = new THREE.PointLight(0xffc878, 16, 8, 1.3); R.ll.position.set(LX + 1.0, 1.8, -0.6); E.scene.add(R.ll);
  const moon = new THREE.PointLight(0x8aa0e0, 4, 8, 1.4); moon.position.set(LX - 0.5, 2.6, 1.0); E.scene.add(moon);
  S.table(LX - 1.3, -1.4, { w: 1.4, d: 0.8, col: "#5a3a26" });
  E.box(0.45, 0.08, 0.32, E.mat("#6a2a2a"), [LX - 1.6, 0.95, -1.35]);
  E.box(0.55, 0.32, 0.3, E.mat("#3f4a3a"), [LX - 0.9, 0.95, -1.5]); E.cyl(0.015, 0.015, 0.5, E.mat("#1d1622"), [LX - 0.75, 1.27, -1.5], { seg: 6 });
  R.rled = E.sphere(0.04, E.mat("#ff4a38", { emissive: "#ff4a38", glow: 2 }), [LX - 1.05, 1.18, -1.34], { seg: 8 });
  // ---- yakın çekim ----
  E.plane(30, 30, E.flat("#0b0e16", { fog: false }), [NX, 0, -4], { noink: true, noShadow: true });
  const page = (draw) => E.plane(2.0, 2.6, E.flat("#ffffff", { fog: false, map: canvasTex(THREE, 800, 1040, (c) => {
    c.fillStyle = "#e8d9a8"; c.fillRect(0, 0, 800, 1040); c.fillStyle = "#d4c08a"; for (let i = 0; i < 12; i++) c.fillRect(40, 150 + i * 72, 720, 4);
    c.strokeStyle = "#6a4a2a"; c.lineWidth = 16; c.strokeRect(8, 8, 784, 1024); c.textAlign = "center"; draw(c);
  }) }), [NX, 0.1, 0], { noShadow: true, rot: [0, 0, -0.02] });
  R.log1 = page((c) => { c.fillStyle = "#3a2a1a"; c.font = `900 70px ${ff}`; c.fillText("SEYİR DEFTERİ", 400, 110); c.fillStyle = "#6a5a4a"; c.font = `800 44px ${ff}`; ["Hava sakin.", "Işık yanıyor.", "Tekne geçmedi."].forEach((l, i) => c.fillText(l, 400, 260 + i * 80));
    c.fillStyle = "#b8202a"; c.font = `900 60px ${ff}`; c.fillText("SON KAYIT", 400, 570); c.save(); c.translate(400, 680); c.rotate(-0.06); c.strokeStyle = "#b8202a"; c.lineWidth = 9; c.strokeRect(-230, -60, 460, 110); c.font = `900 72px ${ff}`; c.fillText("TARİH: YARIN", 0, 22); c.restore(); });
  R.log2 = page((c) => { c.fillStyle = "#6a5a4a"; c.font = `800 44px ${ff}`; c.fillText("Son sayfa", 400, 110); c.save(); c.translate(400, 330); c.rotate(-0.04); c.fillStyle = "#2a3a8a"; c.font = `italic 900 84px ${ff}`;
    c.fillText("Işık sönerse", 0, 0); c.fillStyle = "#b8202a"; c.fillText("sakın aşağı", 10, 120); c.fillText("inme.", 0, 240); c.restore(); });
  R.radio = E.plane(2.4, 1.7, E.flat("#ffffff", { fog: false, map: canvasTex(THREE, 900, 640, (c) => {
    c.fillStyle = "#3f4a3a"; c.beginPath(); c.roundRect(10, 60, 880, 570, 40); c.fill(); c.strokeStyle = "#0c0a10"; c.lineWidth = 14; c.stroke();
    c.fillStyle = "#1d1622"; c.fillRect(700, 0, 20, 70);
    c.fillStyle = "#1d2420"; c.beginPath(); c.roundRect(60, 120, 470, 450, 30); c.fill(); c.fillStyle = "#2f3a34"; for (let y = 160; y < 540; y += 34) for (let x = 100; x < 500; x += 34) { c.beginPath(); c.arc(x, y, 9, 0, 7); c.fill(); }
    c.fillStyle = "#c8e8a8"; c.fillRect(580, 140, 260, 110); c.strokeStyle = "#0c0a10"; c.lineWidth = 8; c.strokeRect(580, 140, 260, 110); c.fillStyle = "#1d2420"; c.font = `900 60px ${ff}`; c.textAlign = "center"; c.fillText("16 KNL", 710, 218);
    for (const [x, y] of [[640, 380], [780, 380]]) { c.fillStyle = "#c9ced6"; c.beginPath(); c.arc(x, y, 55, 0, 7); c.fill(); c.stroke(); c.fillStyle = "#1d1622"; c.fillRect(x - 6, y - 50, 12, 40); }
    c.fillStyle = "#ff4a38"; c.beginPath(); c.arc(710, 520, 22, 0, 7); c.fill();
  }) }), [NX, 0.1, 0], { noShadow: true });
  E.actor("sen", { shirt: "#e8a33c", hair: "spiky", hairCol: "#2a1d16", seed: 4, skin: "#f2d6b8", jacket: "#2a4a6a", hat: "cap", hatCol: "#1d2a3a" });
}

export function frame(f, E) {
  const X = E.X, sh = shotAt(f), { t, d, f0, f1 } = sh, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const C = (p0, l0, v0, p1, l1, v1) => E.camAt(f, [{ f: f0, pos: p0, look: l0, fov: v0 }, { f: f1, pos: p1 || p0, look: l1 || l0, fov: v1 || v0 }], { creep: 0.04 });
  const put = (id, seed, pos, o) => A.push({ id, pos, st: st(seed, o) });
  const shake = 1.5 * Math.sin(t * 1.4);
  let cam, light = SEA, flash = 0, overlay = null;
  const lampOn = f < SF("dark") + 15, room = (k) => [WARM, DARK, k];
  R.lampOn.visible = lampOn; R.lampOff.visible = !lampOn; R.beam.intensity = lampOn ? 14 : 0;
  R.log1.visible = R.log2.visible = R.radio.visible = false; R.boat.visible = f < SF("book"); R.ghost.visible = f >= SF("sea");
  R.ghost.position.set(IX - 5 + 2 * X.span(f, SF("sea"), SF("radio")), -0.3 + 0.05 * Math.sin(f / 12), 20 - 5 * X.span(f, SF("sea"), SF("radio")));
  R.boat.position.y = -0.3 + 0.04 * Math.sin(f / 10);
  const k0 = X.smooth(X.span(f, SF("dark") + 10, SF("dark") + 45)); // ışık yavaşça söner (flaş yok)
  R.bulbOn.visible = k0 < 0.5; R.bulbOff.visible = k0 >= 0.5; R.ll.intensity = 16 * (1 - k0) + 2.5 * k0; R.rled.visible = f >= SF("radio") || f < SF("dark");
  const sen = (o, pos = [LX - 0.4, 0, -0.5]) => put("sen", 4, pos, { look: -0.3, ...o });
  const docCam = () => C([NX, 0.1, 7.6], [NX, 0.05, 0], 34, [NX, 0.1, 7.0]);
  const roomCam = () => C([LX - 0.3, 1.85, 3.4], [LX - 0.3, 1.35, -0.6], 50, null, null, 47);
  const darkL = room(0.25 + 0.45 * k0);

  switch (sh.name) {
    case "hook": if (t < 70) { cam = C([IX - 2.5, 2.2, 9.5], [IX + 1.0, 4.6, -5], 52, [IX - 2.0, 2.4, 8.0], null, 50); overlay = title("FENERDEKİ\nSON NOT…", 170, 96, "#ffffff"); }
      else { R.log1.visible = true; light = room(0.25); cam = docCam(); overlay = title("YARININ\nTARİHİ!", 170, 100, "#ff5a4a"); } break;
    case "recap": if (t < 100) { cam = C([IX + 6, 2.0, 12], [IX + 1.0, 4.5, -5], 50, [IX + 4.5, 2.4, 10], null, 48); overlay = title("EKSİ ÜÇ BİTTİ.\nYENİ HİKÂYE:", 180, 84, "#ffffff"); }
      else { put("sen", 4, [IX - 1.3, 0, 4.3], { face: "nervous", arms: "holdR", prop: { kind: "briefcase", hand: "r" }, look: 0.3 }); cam = C([IX - 1.0, 1.9, 8.6], [IX - 0.6, 2.4, -2], 50, null, null, 47); overlay = title("DENİZ FENERİ\nBEKÇİSİSİN", 175, 90, "#ffd86a"); } break;
    case "boat": { const k = X.smooth(X.span(t, 0, d)); R.boat.position.x = IX + 2.5 + k * 4; R.boat.position.z = 9 + k * 6;
      put("sen", 4, [IX - 1.2, 0, 5.2], { face: "sad", arms: t > 40 ? "wave" : "hang", look: 0.9 }); cam = C([IX - 2.6, 2.1, 1.8], [IX + 1.5, 0.9, 9], 50, null, null, 48); overlay = title("ADADA\nTEK BAŞINA", 175, 96, "#ffffff"); break; }
    case "book": light = room(0.25); sen({ face: "think", arms: "hold", prop: { kind: "letter", hand: "r" }, look: -0.4 }, [LX - 0.9, 0, -0.5]); cam = C([LX - 0.6, 1.85, 3.1], [LX - 0.6, 1.3, -0.8], 48, null, null, 45); overlay = title("ESKİ BEKÇİNİN\nDEFTERİ", 170, 90, "#ffd86a"); break;
    case "note": light = room(0.3); R.log2.visible = true; cam = C([NX, 0.4, 7.2], [NX, 0.35, 0], 34, [NX, 0.45, 6.4], [NX, 0.4, 0], 34); overlay = title("SON SAYFA", 190, 100, "#ffffff"); break;
    case "dark": light = darkL; sen({ face: t > 30 ? "scared" : "neutral", arms: "hang", look: 0.6, tilt: t > 30 ? shake * 0.5 : 0 }, [LX - 0.2, 0, -0.4]); cam = C([LX + 0.2, 1.85, 3.6], [LX + 0.3, 1.35, -0.8], 52, null, null, 49); overlay = t > 30 ? title("IŞIK\nSÖNDÜ!", 175, 104, "#ff5a4a") : title("GECE YARISI", 200, 96, "#ffffff"); break;
    case "sea": light = SEA; cam = C([IX + 1.6, 8.6, -2.8], [IX - 4.5, 0.6, 19], 30, [IX + 1.4, 8.4, -2.4], [IX - 3.5, 0.6, 16], 24); overlay = title("KARANLIKTA\nBİR TEKNE", 170, 96, "#ffd86a"); break;
    case "radio": light = darkL; R.radio.visible = true; R.radio.position.x = NX + 0.03 * Math.sin(t * 1.3); cam = C([NX, 0.1, 8.8], [NX, 0.1, 0], 34, [NX, 0.1, 8.2]); overlay = title("TELSİZ\nCIZIRDIYOR", 170, 96, "#ffffff"); break;
    case "voice": light = darkL; if (t < 95) { R.radio.visible = true; cam = C([NX, 0.1, 8.0], [NX, 0.1, 0], 34, [NX, 0.1, 7.5]); overlay = both(tag("TELSİZDEKİ SES"), t > 25 ? title("IŞIĞI YENİDEN\nYAK!", 175, 92, "#ffd86a") : null); }
      else { sen({ face: "scared", arms: "hang", look: -0.7 }, [LX - 0.6, 0, -0.6]); cam = C([LX - 0.9, 1.8, 2.6], [LX - 0.9, 1.3, -1.0], 48, null, null, 45); overlay = both(tag("TELSİZDEKİ SES"), title("20 YILDIR\nKIYIYA VARAMIYOR", 175, 80, "#ff5a4a")); } break;
    case "ca": case "cb": case "cq": case "cv": light = darkL; sen({ face: f >= SF("cq") ? "scared" : "think", arms: f >= SF("cq") ? "shrug" : "chin", look: f >= SF("cb") ? -0.6 : 0.6 }, [LX - 0.2, 0, -0.4]); cam = C([LX, 1.85, 3.7], [LX, 1.4, -0.6], 50); overlay = choiceOverlay(f, X, "IŞIĞI YAK", "SESİ SORGULA"); break;
  }
  const dof = { focus: A.length ? A[0].pos.map((v, i) => (i === 1 ? 1.4 : v)) : cam.look, amount: A.length ? 4 : 0, range: A.length ? 0.9 : 2 };
  { const o0 = overlay, cta = followCTA(f, meta.anchors[meta.anchors.length - 1], "YENİ BÖLÜM YARIN 15:00"); overlay = (g, w, h, x) => { if (o0) o0(g, w, h, x); cta(g, w, h, x); }; }
  return { cam, light, dof, actors: A, fx: FX, flash, overlay, focusPt: cam.look };
}
