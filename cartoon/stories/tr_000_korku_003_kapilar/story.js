// Eksi Üç, 3. bölüm (izleyiciler B dedi: eksi üçe indin) — A/B oylamalı korku dizisi (kurgu), cizgi-short, Türkçe sesli
export const meta = { fps: 30, frames: 1777, anchors: [14, 156, 375, 466, 626, 779, 893, 1049, 1258, 1368, 1458, 1548, 1619] };

const SHOTS = [[0, "hook"], [152, "recapA"], [262, "recapB"], [371, "open"], [462, "doors"], [622, "song"], [775, "close"], [889, "button"], [1045, "phone"], [1254, "ajar"], [1364, "ca"], [1454, "cb"], [1544, "cq"], [1615, "cv"]];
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
const EX = 0, KX = 100, LX = 200, NX = 300, RX = 400; // asansör, eksi üç koridoru, kendi katın, telefon, salon
const LIFT = { sun: "#e6f2dc", sunI: 0.7, az: -20, el: 60, sky: "#cfe0c8", ground: "#3a4038", hemiI: 0.75, amb: 0.2, top: "#20281f", bot: "#20281f", fog: "#1a201a", fogNear: 20, fogFar: 80, card: "#dfe8d6", sat: 0.95, warm: -0.02, con: 1.12, vig: 0.55 };
const WARM = { ...LIFT, sun: "#ffd9a8", sunI: 0.3, sky: "#c8a07a", ground: "#3a2a20", hemiI: 0.5, amb: 0.14, top: "#140e0a", bot: "#140e0a", fog: "#140e0a", fogNear: 8, fogFar: 30, card: "#e6c9a4", vig: 0.62 };
const DARK = { ...LIFT, sunI: 0.12, sky: "#7a8fb0", ground: "#141824", hemiI: 0.42, amb: 0.12, top: "#05070c", bot: "#05070c", fog: "#05070c", fogNear: 6, fogFar: 30, card: "#8e9cbc", vig: 0.6 };
// A / B seçim kartları
const card = (k0, letter, txt, y, col) => (g, w) => {
  const k = w / 1080, s = k0, x = 70 * k, W = 940 * k, H = 170 * k; if (s <= 0) return;
  g.save(); g.translate(w / 2, (y + 85) * k); g.scale(s, s); g.translate(-w / 2, -(y + 85) * k);
  g.fillStyle = col; g.strokeStyle = "#0c0a10"; g.lineWidth = 10 * k; g.beginPath(); g.roundRect(x, y * k, W, H, 34 * k); g.fill(); g.stroke();
  g.fillStyle = "#ffffff"; g.beginPath(); g.arc(x + 92 * k, (y + 85) * k, 60 * k, 0, 7); g.fill(); g.stroke();
  g.textBaseline = "middle"; g.textAlign = "center"; g.fillStyle = col; g.font = `900 ${88 * k}px ${ff}`; g.fillText(letter, x + 92 * k, (y + 90) * k);
  g.textAlign = "left"; g.font = `900 ${74 * k}px ${ff}`; g.lineJoin = "round"; g.lineWidth = 12 * k; g.strokeText(txt, x + 185 * k, (y + 90) * k); g.fillStyle = "#ffffff"; g.fillText(txt, x + 185 * k, (y + 90) * k); g.restore();
};
const both = (...a) => (g, w, h, s) => a.forEach((x) => x && x(g, w, h, s));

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

const SF = (n) => SHOTS.find((s) => s[1] === n)[0];
const choiceOverlay = (f, X, A, B) => {
  const a = X.smooth(X.span(f, SF("ca") + 2, SF("ca") + 12)), b = X.smooth(X.span(f, SF("cb") + 2, SF("cb") + 12)), q = f >= SF("cq");
  return both(q ? title(f >= SF("cv") ? "YORUMLARA A YA DA B YAZ!" : "SEN OLSAN? A MI B Mİ?", 190, f >= SF("cv") ? 66 : 80, "#ffd86a") : null, card(a, "A", A, 240, "#b8262e"), card(b, "B", B, 430, "#2a5fa8"));
};

export function build(E) {
  const { S, T, THREE } = E;
  // ---- asansör içi ----
  E.ground(T.tiles("#6f7a78", "#5f6a68", 6), 20, 0.3, [EX, -0.015, 0]);
  S.room({ x: EX, w: 2.9, d: 2.6, h: 4.5, wall: T.metal("#8f9c98"), floor: T.tiles("#6f7a78", "#5f6a68", 6), floorRep: 0.3, window: false, door: false });
  E.box(2.8, 0.07, 0.07, E.mat("#c9d2d0"), [EX, 1.0, -1.2]);
  E.box(0.72, 0.5, 0.05, E.mat("#15181a"), [EX - 0.85, 2.15, -1.27]);
  R.num = {}; for (const n of ["5", "2", "0", "-2", "-3"]) R.num[n] = E.label(T.sign(n, { bg: "#15181a", fg: "#ff4a38", border: null, size: 330, w: 620 }), 0.66, 0.41, [EX - 0.85, 2.4, -1.23], { lit: false });
  // ---- eksi üç koridoru: kapılarla dolu ----
  E.ground(T.tiles("#4a4f58", "#3c414a", 6), 60, 0.3, [KX, -0.03, 0]);
  S.room({ x: KX, z: -8, w: 3.4, d: 18, h: 3.6, wall: T.plaster("#6a7078"), floor: T.tiles("#59606a", "#474d57", 6), floorRep: 0.3, window: false, door: false, ceiling: true });
  const sign15 = () => T.sign("15", { bg: "#e8c45a", fg: "#1d1622", border: "#1d1622", size: 300 });
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) {
    const z = -3.6 - i * 3.0, g = S.door(KX + s * 1.64, z, { rotY: -s * Math.PI / 2, col: "#7a2420" });
    E.label(sign15(), 0.5, 0.24, [0, 2.85, 0.1], { parent: g });
  }
  R.glow = E.box(0.04, 0.05, 1.05, E.mat("#ffd090", { emissive: "#ffb050", glow: 3 }), [KX - 1.58, 0, -9.6]);
  R.song = new THREE.PointLight(0xffb060, 6, 3.5, 1.5); R.song.position.set(KX - 1.2, 0.4, -9.6); E.scene.add(R.song);
  E.box(1.5, 2.75, 0.08, E.mat("#2a1c16"), [KX, 0, -16.9]);
  E.plane(1.16, 2.46, E.flat("#ffcf86", { fog: false }), [KX, 1.25, -16.86], { noink: true, noShadow: true });
  R.end = E.group(null, [KX - 0.58, 0, -16.82]); E.box(1.16, 2.48, 0.07, E.mat("#7a2420"), [0.58, 0, 0], { parent: R.end }); E.sphere(0.07, E.mat("#e8c45a"), [1.0, 1.15, 0.07], { parent: R.end });
  E.label(sign15(), 0.62, 0.3, [KX, 2.95, -16.84]);
  R.lamp = new THREE.PointLight(0xffa860, 10, 9, 1.4); R.lamp.position.set(KX, 2.7, -15.6); E.scene.add(R.lamp);
  for (const z of [-2.5, -8.5]) { E.sphere(0.1, E.mat("#e8eef0", { emissive: "#c8d8e0", glow: 1 }), [KX, 3.5, z]); const l = new THREE.PointLight(0xc8d8ff, 5, 7, 1.5); l.position.set(KX, 3.0, z); E.scene.add(l); }
  R.gates = [-1, 1].map((s) => E.box(1.3, 4.2, 0.1, E.mat("#7d8a87", { map: T.metal("#8f9c98") }), [KX + s * 1.6, -0.3, 1.9]));
  // ---- salon (önceki bölüm) ----
  E.ground(T.planks("#6a4a32"), 40, 0.35, [RX, -0.02, 0]);
  S.room({ x: RX, z: -1, w: 6, d: 7, h: 3.4, wall: T.wallpaper("#8a6a58", "#7a5a4a"), floor: T.planks("#6a4a32"), floorRep: 0.35, window: false, door: false, ceiling: true });
  S.rug(RX, -1, 3.2, 2.4, "#6a2a2e");
  const arm = E.group(null, [RX, 0, -2.6]), ac = E.mat("#3f5a4a");
  E.box(1.5, 0.5, 1.0, ac, [0, 0.15, 0], { parent: arm }); E.box(1.5, 1.2, 0.25, ac, [0, 0.15, -0.45], { parent: arm });
  for (const s of [-1, 1]) E.box(0.22, 0.8, 1.0, ac, [s * 0.75, 0.15, 0], { parent: arm });
  S.frame(RX - 1.8, 2.2, -4.42, { w: 1.0, h: 0.75 }); S.shelf(RX + 2.2, -4.2, { seed: 7 });
  E.cyl(0.04, 0.06, 1.5, E.mat("#2b2f3a"), [RX - 1.3, 0, -2.8], { seg: 8 }); E.cone(0.32, 0.4, E.mat("#ffe2a8", { emissive: "#ffb860", glow: 1.4 }), [RX - 1.3, 1.5, -2.8], { seg: 14 });
  const rl = new THREE.PointLight(0xffb868, 16, 8, 1.4); rl.position.set(RX - 1.1, 1.8, -2.2); E.scene.add(rl);
  // ---- yakın çekim: asansör ekranı ve telefon ----
  E.plane(30, 30, E.flat("#0b0e16", { fog: false }), [NX, 0, -4], { noink: true, noShadow: true });
  R.panel = E.plane(2.6, 2.6, E.flat("#ffffff", { fog: false, map: canvasTex(THREE, 900, 900, (c) => {
    c.fillStyle = "#8f9c98"; c.fillRect(0, 0, 900, 900); c.fillStyle = "#15181a"; c.beginPath(); c.roundRect(90, 90, 720, 300, 30); c.fill();
    c.fillStyle = "#ff4a38"; c.textAlign = "center"; c.font = `900 92px ${ff}`; c.fillText("KAT", 450, 210); c.fillText("SEÇİLEMİYOR", 450, 320);
    for (const [x, y, n] of [[300, 560, "5"], [600, 560, "0"], [300, 760, "-2"], [600, 760, "-3"]]) { c.fillStyle = "#d8dedc"; c.strokeStyle = "#1d1622"; c.lineWidth = 10; c.beginPath(); c.arc(x, y, 78, 0, 7); c.fill(); c.stroke(); c.fillStyle = "#1d1622"; c.font = `900 70px ${ff}`; c.fillText(n, x, y + 25); }
  }) }), [NX, 0.1, 0], { noShadow: true });
  R.ph = E.plane(1.75, 2.7, E.flat("#ffffff", { fog: false, transparent: true, map: canvasTex(THREE, 700, 1080, (c) => {
    c.fillStyle = "#23262f"; c.fillRect(0, 0, 700, 1080); c.fillStyle = "#dfe8f4"; c.fillRect(34, 34, 632, 1012);
    c.fillStyle = "#2f6f5a"; c.fillRect(34, 34, 632, 170); c.fillStyle = "#ffffff"; c.textAlign = "center"; c.font = `900 60px ${ff}`; c.fillText("KENDİ NUMARAN", 350, 140);
    c.fillStyle = "#7a8494"; c.font = `800 44px ${ff}`; c.fillText("03:21", 350, 290);
    c.fillStyle = "#ffffff"; c.strokeStyle = "#1d1622"; c.lineWidth = 8; c.beginPath(); c.roundRect(64, 340, 572, 400, 40); c.fill(); c.stroke();
    c.fillStyle = "#1d1622"; c.font = `900 62px ${ff}`; c.fillText("Doğru kapıyı bul.", 350, 450);
    c.fillStyle = "#b8202a"; c.font = `900 60px ${ff}`; c.fillText("Yoksa o senin", 350, 570); c.fillText("yerine yaşar.", 350, 650);
  }) }), [NX, 0.2, 0], { noShadow: true });
  const me = { shirt: "#e8a33c", hair: "spiky", hairCol: "#2a1d16", seed: 4, skin: "#f2d6b8", jacket: "#3f5a7a" };
  E.actor("sen", me); E.actor("ikiz", me);
}

export function frame(f, E) {
  const X = E.X, sh = shotAt(f), { t, d, f0, f1 } = sh, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const C = (p0, l0, v0, p1, l1, v1) => E.camAt(f, [{ f: f0, pos: p0, look: l0, fov: v0 }, { f: f1, pos: p1 || p0, look: l1 || l0, fov: v1 || v0 }], { creep: 0.04 });
  const put = (id, seed, pos, o, tint) => A.push({ id, pos, tint, st: st(seed, o) });
  const num = (n) => { for (const k in R.num) R.num[k].visible = k === n; };
  const flick = (a = 0.35) => [LIFT, DARK, a * (0.5 + 0.5 * Math.sin(t / 5) * Math.sin(t / 13))];
  const shake = 1.5 * Math.sin(t * 1.4), PH = { kind: "phone", hand: "r" }, P = [EX, 0, -0.3];
  const HALL = [LIFT, DARK, 0.55];
  let cam, light = HALL, flash = 0, overlay = null;
  const gate = (k) => R.gates.forEach((m, i) => (m.position.x = KX + (i ? 1 : -1) * (0.66 + 0.94 * k)));
  num("-3"); gate(1); R.end.rotation.y = 0; R.ph.visible = R.panel.visible = false; R.glow.visible = true; R.song.intensity = 6 + 2 * Math.sin(f / 9); R.lamp.intensity = 10;
  const lift = (z0 = 3.5, v = 50, dv = 0) => C([EX, 1.85, z0], [EX, 1.32, -0.5], v, null, null, v + dv);
  const hallSen = (o, pos = [KX, 0, -6.4]) => put("sen", 4, pos, o);

  switch (sh.name) {
    case "hook": light = flick(0.5); put("sen", 4, P, { face: "scared", arms: "hang", look: 0, tilt: shake }); cam = lift(3.5, 50, -5); overlay = title("KORİDOR SENİ\nBEKLİYORDU", 170, 96, "#ff5a4a"); break;
    case "recapA": light = WARM; put("ikiz", 9, [RX, 0, -1.85], { legs: "sit", arms: "hang", face: "smirk", look: 0 }, "#b8a8a0"); cam = C([RX, 1.75, 2.0], [RX, 0.7, -2.3], 42, [RX, 1.7, 1.5], null, 40); overlay = title("ÖNCEKİ BÖLÜM:\nKOLTUKTAKİ SEN", 180, 84, "#ffffff"); break;
    case "recapB": { const s = ["5", "2", "0", "-2", "-3"]; num(s[Math.min(4, Math.floor(t / 20))]); light = flick(0.4); put("sen", 4, P, { face: "nervous", arms: "hang", look: 0.2, tilt: shake }); cam = lift(3.3); overlay = title("SİZ B DEDİNİZ:\nEKSİ ÜÇE İN", 180, 90, "#6aa8ff"); break; }
    case "open": gate(X.smooth(X.span(t, 5, 50))); cam = C([KX, 1.75, 3.6], [KX, 1.5, -15], 44, [KX, 1.75, 2.6], null, 44); overlay = t > 50 ? title("KORİDOR DEĞİŞMİŞ", 210, 92, "#ffffff") : null; break;
    case "doors": cam = C([KX + 0.2, 1.75, 0.6], [KX - 0.1, 1.5, -15], 48, [KX + 0.1, 1.75, -1.6], null, 46); overlay = t > 40 ? title("HEPSİ 15 NUMARA!", 210, 96, "#ffd86a") : null; break;
    case "song": hallSen({ face: t > 60 ? "sad" : "think", arms: t > 60 ? "chin" : "hang", look: -0.8 }, [KX - 0.75, 0, -8.4]); cam = C([KX + 0.7, 1.75, -4.4], [KX - 0.75, 1.3, -9.2], 48, [KX + 0.6, 1.7, -5.2]); overlay = t > 40 ? title("BU ŞARKIYI\nTANIYORSUN", 190, 92, "#ffd86a") : null; break;
    case "close": gate(1 - X.smooth(X.span(t, 15, 85)) * 0.82); hallSen({ face: t > 50 ? "shock" : "scared", arms: t > 50 ? "reach" : "hang", look: 0 }, [KX, 0, -1.4]); cam = C([KX, 1.8, 4.6], [KX, 1.4, -1.4], 46); overlay = t > 85 ? title("KAPI KAPANDI", 200, 100, "#ff5a4a") : null; break;
    case "button": R.panel.visible = true; R.panel.rotation.z = t < 20 ? 0.02 * Math.sin(t * 2) : 0; cam = C([NX, 0, 6.6], [NX, 0.1, 0], 34, null, null, 31); flash = Math.max(0, 1 - Math.abs(t - 40) / 6) * 0.12; break;
    case "phone": if (t < 70) { hallSen({ face: "scared", arms: "holdR", prop: PH, look: 0.3, tilt: shake }, [KX, 0, -3.2]); cam = C([KX + 0.2, 1.8, 0.4], [KX, 1.4, -3.2], 46); } else { R.ph.visible = true; R.ph.rotation.z = t < 90 ? 0.03 * Math.sin(t * 2) : 0; cam = C([NX, 0, 6.2], [NX, -0.1, 0], 34, null, null, 31); } break;
    case "ajar": { const k = X.smooth(X.span(t, 10, 90)); R.end.rotation.y = -0.9 * k; R.lamp.intensity = 10 + 10 * k; hallSen({ face: "shock", arms: "hang", look: 0 }, [KX + 0.35, 0, -6.8]); cam = C([KX + 0.25, 1.75, -1.6], [KX, 1.1, -16], 44, [KX + 0.2, 1.75, -2.6], null, 42); overlay = t > 60 ? title("KAPI ARALANIYOR…", 200, 88, "#ffd86a") : null; break; }
    case "ca": case "cb": case "cq": case "cv": R.end.rotation.y = -0.9; R.lamp.intensity = 20; hallSen({ face: f >= SF("cq") ? "scared" : "think", arms: f >= SF("cq") ? "shrug" : "chin", look: f >= SF("cb") ? 0.5 : -0.5 }, [KX, 0, -6.6]); cam = C([KX, 1.85, -2.2], [KX, 1.45, -6.6], 52); overlay = choiceOverlay(f, X, "ŞARKILI KAPI", "ARALIK KAPI"); break;
  }
  const dof = { focus: A.length ? A[0].pos.map((v, i) => (i === 1 ? 1.4 : v)) : cam.look, amount: 4, range: A.length ? 0.9 : 2 };
  { const o0 = overlay, cta = followCTA(f, meta.anchors[meta.anchors.length - 1], "YENİ BÖLÜM YARIN 15:00"); overlay = (g, w, h, x) => { if (o0) o0(g, w, h, x); cta(g, w, h, x); }; }
  return { cam, light, dof, actors: A, fx: FX, flash, overlay, focusPt: cam.look };
}
