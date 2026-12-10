// Ya mahallenin en huysuz amcasının camını kırsaydın? — "Ya … olsaydı?" serisi, cizgi-short, Türkçe sesli
export const meta = { fps: 30, frames: 2070, anchors: [14, 132, 246, 383, 461, 573, 658, 737, 886, 995, 1087, 1149, 1280, 1402, 1513, 1602, 1684, 1817, 1955] };

const SHOTS = [[0, "hook"], [128, "match"], [242, "kick"], [379, "gone"], [457, "legend"], [569, "choice"], [654, "bell"], [733, "confess"], [882, "wait"], [991, "shed"], [1083, "amaze"], [1145, "balls"], [1276, "keeper"], [1398, "repair"], [1509, "first"], [1598, "again"], [1680, "goal"], [1813, "sign"], [1951, "ask"]];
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
const HX = 0, KX = 100, SX = 200, GX = 300; // Cemal amcanın evi, kulübe, sokak, bahçe kapısı

const ballTex = (THREE, i) => canvasTex(THREE, 256, 128, (c) => {
  c.fillStyle = ["#ffffff", "#ffd86a", "#ff9a5a", "#9fd0f0", "#f4f1ea", "#b9e08a", "#f3a6b4"][i % 7]; c.fillRect(0, 0, 256, 128); c.fillStyle = "#1d1622";
  for (let y = 0; y < 3; y++) for (let x = 0; x < 5; x++) { c.beginPath(); for (let k = 0; k < 5; k++) { const a = k * 1.2566 - 1.57; c.lineTo(x * 52 + (y % 2) * 26 + 12 + 10 * Math.cos(a), 24 + y * 40 + 10 * Math.sin(a)); } c.fill(); }
  c.fillStyle = ["#e04848", "#3f8a4a", "#3f6fb5", "#7b5ac9"][i % 4]; c.strokeStyle = "#1d1622"; c.lineWidth = 4; c.fillRect(44, 46, 34, 30); c.strokeRect(44, 46, 34, 30);
});

// Takip çağrısı: son cümlede alt-orta bölgede çıkan sarı rozet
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
  const balls = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map((i) => E.mat("#ffffff", { map: ballTex(THREE, i) }));
  // ---- Cemal amcanın evi ----
  E.ground(T.grass("#7fb35a"), 60, 0.25, [HX, -0.02, 0]);
  E.box(12, 7, 0.4, E.mat("#ffffff", { map: T.plaster("#d9c3a0") }), [HX, 0, -3.2]); E.box(12, 0.5, 0.5, E.mat("#8a7a66"), [HX, 0, -3.15]);
  S.door(HX - 1.0, -2.95, { col: "#4a6b4a" }); S.window(HX + 0.95, 1.0, -2.95, { w: 1.5, h: 1.5 });
  E.box(0.2, 0.28, 0.06, E.mat("#f4efe4"), [HX - 0.18, 0.8, -2.95]); E.sphere(0.06, E.mat("#e04848"), [HX - 0.18, 0.94, -2.9]);
  R.crack = E.plane(1.5, 1.5, new THREE.MeshBasicMaterial({ transparent: true, alphaTest: 0.3, map: canvasTex(THREE, 512, 512, (c) => {
    c.strokeStyle = "#ffffff"; c.lineWidth = 9; for (let i = 0; i < 12; i++) { const a = i * 0.5236 + (i % 3) * 0.1, r = 150 + (i * 67) % 110; c.beginPath(); c.moveTo(256, 256); c.lineTo(256 + r * 0.5 * Math.cos(a + 0.12), 256 + r * 0.5 * Math.sin(a + 0.12)); c.lineTo(256 + r * Math.cos(a), 256 + r * Math.sin(a)); c.stroke(); }
    c.fillStyle = "#231a2c"; c.beginPath(); for (let i = 0; i < 18; i++) { const a = i * 0.349, r = i % 2 ? 72 : 125; c.lineTo(256 + r * Math.cos(a), 256 + r * Math.sin(a)); } c.closePath(); c.fill(); c.stroke();
  }) }), [HX + 0.95, 1.87, -2.77], { noShadow: true, noink: true });
  S.bush(HX - 2.7, -2.2, 0.8); S.bush(HX + 2.8, -2.2, 0.8);
  // ---- kulübe ----
  E.ground(T.grass("#7fb35a"), 60, 0.25, [KX, -0.02, 0]);
  const pl = E.mat("#ffffff", { map: T.planks("#a8743f", 8) });
  E.box(3.4, 5.6, 0.1, E.mat("#8a5f38"), [KX, 0, -3.6]);
  for (const s of [-1, 1]) { E.box(2.6, 4.6, 0.2, pl, [KX + s * 2.8, 0, -2.6]); E.box(0.12, 4.2, 1, E.mat("#6b4428"), [KX + s * 1.5, 0, -3.1]); }
  E.box(8.4, 2.2, 0.25, pl, [KX, 3.95, -2.6]); E.box(8.8, 0.3, 1.4, E.mat("#8a3a3a"), [KX, 5.9, -2.4]);
  for (let r = 0; r < 8; r++) { E.box(2.9, 0.05, 0.5, E.mat("#6b4428"), [KX, 0.35 + r * 0.44, -3.25]); for (let c = 0; c < 5; c++) { const b = E.sphere(0.175, balls[(r * 5 + c * 3 + r) % 14], [KX + (c - 2) * 0.54, 0.575 + r * 0.44, -3.2], { seg: 18 }); b.rotation.y = -0.9 + ((r * 7 + c * 5) % 5) * 0.3; } }
  R.doors = [-1, 1].map((s) => { const g = E.group(null, [KX, 0, -2.45]); E.box(1.5, 3.95, 0.1, E.mat("#ffffff", { map: T.planks("#5f8a6a", 7) }), [s * 0.75, 0, 0], { parent: g }); E.box(0.08, 0.4, 0.1, E.mat("#e8c45a"), [s * 0.15, 1.3, 0.08], { parent: g }); g.s = s; return g; });
  // ---- sokak ----
  E.ground(T.plaster("#b9b4a8"), 120, 0.1, [SX, -0.03, 0]); S.row(SX - 26, SX + 26, -10, { seed: 12, d: 6 }); S.tree(SX - 3.6, -5.2); S.tree(SX + 3.8, -5.6, { s: 1.1 });
  R.goal = E.group(null, [SX, 0, -1.6]); for (const s of [-1, 1]) E.cyl(0.07, 0.07, 2.75, E.mat("#ffffff"), [s * 1.5, 0, 0], { parent: R.goal, seg: 10 }); E.cyl(0.07, 0.07, 3.1, E.mat("#ffffff"), [0, 2.75, 0], { parent: R.goal, center: true, rot: [0, 0, Math.PI / 2], seg: 10 });
  E.plane(3, 2.75, new THREE.MeshBasicMaterial({ transparent: true, map: canvasTex(THREE, 600, 550, (c) => { c.strokeStyle = "rgba(255,255,255,.85)"; c.lineWidth = 4; for (let i = 0; i < 24; i++) { c.beginPath(); c.moveTo(i * 50 - 600, 0); c.lineTo(i * 50 - 50, 550); c.moveTo(i * 50, 0); c.lineTo(i * 50 - 550, 550); c.stroke(); } }) }), [0, 1.375, -0.4], { parent: R.goal, noShadow: true, noink: true });
  // ---- bahçe kapısı ----
  E.ground(T.grass("#7fb35a"), 60, 0.25, [GX, -0.02, 0]); S.building(GX, -8, { w: 9, d: 6, floors: 2, wall: "#d9c3a0", roof: "#8a4a3a" }); S.fence(GX - 5, GX + 5, -1.6, { col: "#f4efe4" });
  E.box(0.14, 2.6, 0.14, E.mat("#8a5a36"), [GX - 0.95, 0, -1.5]); E.box(0.14, 2.6, 0.14, E.mat("#8a5a36"), [GX + 0.95, 0, -1.5]);
  E.label(T.sign("TOP KAÇARSA\nZİLE BAS", { bg: "#fff6e0", fg: "#c8242c", border: "#3f7a5a", size: 170, h: 480 }), 2.1, 0.98, [GX, 2.15, -1.4]);
  // ---- top + eldiven ----
  R.ball = E.sphere(0.18, balls[0], [0, -5, 0]); R.gl = [0, 1].map(() => E.sphere(0.14, E.mat("#ff8a2a"), [0, -5, 0], { scale: [1, 1.15, 0.6] }));
  // ---- karakterler ----
  E.actor("sen", { build: "kid", shirt: "#e04848", pants: "#2f4f8a", hair: "spiky", hairCol: "#2a1d16", seed: 4, skin: "#f2d6b8" });
  E.actor("k1", { build: "kid", shirt: "#3f8ad0", hair: "long", hairCol: "#8a4a2a", seed: 6, skin: "#f6dcc0" });
  E.actor("k2", { build: "kid", shirt: "#e8b33c", hair: "short", hairCol: "#2a1d16", glasses: true, seed: 8, skin: "#e9c3a0" });
  const cem = { hair: "part", hairCol: "#c4c4c8", moustache: "#8f8f96", seed: 21, skin: "#f2d6b8", build: "stout" };
  E.actor("cem", { ...cem, shirt: "#f4f1ea", jacket: "#5a6250" }); E.actor("kal", { ...cem, shirt: "#3fae6a", pants: "#1d2a22", hat: "cap", hatCol: "#2f7a4a" });
}

export function frame(f, E) {
  const X = E.X, sh = shotAt(f), { t, d, f0, f1 } = sh, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const C = (p0, l0, v0, p1, l1, v1) => E.camAt(f, [{ f: f0, pos: p0, look: l0, fov: v0 }, { f: f1, pos: p1 || p0, look: l1 || l0, fov: v1 || v0 }], { creep: 0.04 });
  const put = (id, seed, pos, o) => A.push({ id, pos, st: st(seed, o) });
  const pulse = (k, n = 6) => Math.max(0, 1 - Math.abs(f - k) / n);
  const ball = (x, y, z, spin = 0) => { R.ball.position.set(x, y, z); R.ball.rotation.set(spin, -0.9, 0); };
  const doors = (k) => R.doors.forEach((g) => { g.position.x = KX + g.s * 1.52 * k; });
  let cam, light = "day", flash = 0, overlay = null, blur = true;
  ball(0, -5, 0); R.gl.forEach((g) => g.position.set(0, -5, 0)); doors(1); R.crack.visible = true; R.goal.visible = false;
  const U = [KX + 0.6, 0, -1.2], M = [KX - 0.6, 0, -0.9], two = () => C([KX, 1.6, 3.3], [KX, 1.05, -1], 52, null, null, 50);

  switch (sh.name) {
    case "hook": {
      put("cem", 21, [HX - 0.5, 0, -2.0], { face: "angry", arms: "hip", look: 0.4 }); put("sen", 4, [HX + 0.65, 0, -0.9], { face: "scared", arms: "up", look: -0.5, sweat: true });
      FX.push({ kind: "anger", pos: [HX - 0.95, 2.3, -1.9], size: 0.35, t: 0 });
      cam = C([HX + 0.1, 1.6, 3.4], [HX + 0.1, 1.25, -2], 53, [HX + 0.1, 1.6, 3.0]); overlay = title("YA HUYSUZ AMCANIN\nCAMINI KIRSAYDIN?", 230, 84, "#ffd86a");
      break;
    }
    case "match": {
      put("k1", 6, [SX - 0.85, 0, -1.5], { legs: "run", phase: t / 22, arms: "reach", face: "grin" }); put("k2", 8, [SX + 0.85, 0, -1.7], { legs: "run", phase: t / 20, arms: "reach", face: "laugh" }); put("sen", 4, [SX, 0, -0.2], { legs: "run", phase: t / 18, face: "determined" });
      ball(SX + 0.4 + 0.15 * Math.sin(t / 6), 0.18, 0.5, t / 5); cam = C([SX, 1.6, 4.4], [SX, 0.95, -0.5], 50, null, null, 47); overlay = title("SKOR 9 - 9", 330, 110, "#ffffff");
      break;
    }
    case "kick": {
      if (t < 66) { const k = X.span(t, 26, 60); put("sen", 4, [SX - 0.2, 0, 0], { legs: "run", phase: t < 26 ? 0 : 0.25, arms: "up", face: "determined", tilt: t < 26 ? -6 : 8 }); ball(SX + 0.35 + 0.5 * k, 0.18 + 1.7 * k, 0.3 + 2.4 * k, t / 3); cam = C([SX, 1.4, 4.2], [SX, 0.95, 0], 50); }
      else { const k = X.span(t, 66, 100), b = t >= 100; R.crack.visible = b; if (!b) ball(HX + 0.95 - 0.5 * (1 - k), 1.87 - 0.5 * (1 - k) + 0.5 * Math.sin(k * 3.14), 1.2 - 3.9 * k, t / 3); else FX.push({ kind: "burst", pos: [HX + 0.95, 2.95, -2.5], size: 1.0, t: 0, opt: { text: "" } }); cam = C([HX + 0.95, 1.8, 2.4], [HX + 0.95, 1.65, -2.9], 46); if (b) { overlay = title("ŞANGIR!", 330, 140, "#ffd86a"); cam.pos = cam.pos.map((v, i) => v + E.shake(f, f0 + 100, 0.12, 12)[i]); } flash = pulse(f0 + 100, 4) * 0.25; }
      break;
    }
    case "gone": {
      const g = t > 34; put("sen", 4, [SX, 0, -0.3], { face: "shock", arms: "shrug", look: g ? 0.6 * Math.sin(t / 8) : 0 });
      if (!g) { put("k1", 6, [SX - 0.8, 0, -1.2], { face: "scared", legs: "run", phase: t / 12 }); put("k2", 8, [SX + 0.8, 0, -1.2], { face: "scared", legs: "run", phase: t / 12 }); }
      else if (t < 60) for (const s of [-1, 1]) FX.push({ kind: "puff", pos: [SX + s * 0.8, 0.7, -1.2], size: 1, t: (t - 34) / 26 });
      cam = C([SX, 1.6, 4.0], [SX, 0.95, -0.5], 50);
      break;
    }
    case "legend": {
      light = ["day", "dramatic", 0.75]; const p = [HX, 0, -1.9]; put("cem", 21, p, { face: "angry", arms: "holdR", look: 0, bob: 0, tilt: 0 }); const h = handAt(p, [20, 95], 1, "stout"); ball(h[0], h[1] + 0.1, h[2] + 0.1);
      cam = C([HX, 1.2, 2.4], [HX, 1.4, -1.9], 50, [HX, 1.2, 1.9]); overlay = title("BURAYA DÜŞEN TOP\nGERİ GELMEZ!", 240, 84, "#ffffff");
      break;
    }
    case "choice": {
      put("sen", 4, [HX + 0.1, 0, -1.2], { face: "nervous", arms: "think", look: 0.9 * Math.sin(t / 9), sweat: true }); FX.push({ kind: "question", pos: [HX + 0.75, 1.75, -1.2], size: 0.5, t: 0 });
      cam = C([HX + 0.1, 1.5, 2.2], [HX + 0.1, 0.95, -1.2], 50); overlay = title("KAÇ MI, KAL MI?", 320, 100, "#ffd86a");
      break;
    }
    case "bell": {
      put("sen", 4, [HX - 0.5, 0, -2.6], { face: "scared", arms: t > 24 ? [[10, 4], [140, 4]] : "hang", look: 0.6, tilt: 2.5 * Math.sin(t * 1.5), bob: 0, headTilt: 0 });
      cam = C([HX - 0.4, 1.5, 1.2], [HX - 0.4, 1.0, -2.5], 50, null, null, 46); overlay = t > 34 ? title("ZIRRR!", 330, 130, "#ffffff") : null;
      break;
    }
    case "confess": {
      put("cem", 21, [HX - 0.85, 0, -2.1], { face: "determined", arms: "hang", look: 0.6 }); put("sen", 4, [HX + 0.35, 0, -1.6], { face: t > 48 ? "talk" : "nervous", talk: E.talk(f), arms: t > 70 ? "shrug" : "hang", look: -0.6, sweat: true });
      cam = C([HX - 0.2, 1.6, 2.6], [HX - 0.2, 1.05, -1.8], 52, null, null, 50); overlay = t > 48 ? tag("SEN") : null;
      break;
    }
    case "wait": {
      const s = t > 70; put("cem", 21, [HX - 0.85, 0, -2.1], { face: s ? "talk" : "angry", talk: E.talk(f), arms: s ? "point" : "hip", look: 0.5 }); if (s) put("sen", 4, [HX + 0.45, 0, -1.6], { face: "scared", arms: "hang", look: -0.5 });
      cam = s ? C([HX - 0.2, 1.6, 2.6], [HX - 0.2, 1.05, -1.8], 51) : C([HX - 0.85, 1.7, 1.0], [HX - 0.85, 1.35, -2.1], 46); overlay = s ? tag("CEMAL AMCA") : null;
      break;
    }
    case "shed": {
      doors(X.smooth(X.span(t, 38, 86))); put("cem", 21, [KX + 0.85, 0, -1.7], { face: "neutral", arms: "present", look: -0.4 }); put("sen", 4, [KX - 0.7, 0, -0.9], { face: "nervous", arms: "hang", look: 0.5 });
      cam = C([KX, 1.7, 3.9], [KX, 1.25, -2], 53, null, null, 51);
      break;
    }
    case "amaze": {
      put("sen", 4, [KX, 0, -0.6], { face: "wow", arms: "up", look: 0 }); FX.push({ kind: "sparkle", pos: [KX, 1.75, -0.7], size: 0.9, t: t / 60 });
      cam = C([KX, 1.3, 2.4], [KX, 0.9, -0.6], 48, [KX, 1.3, 2.1]);
      break;
    }
    case "balls": {
      blur = false; cam = C([KX, 2.0, 2.9], [KX, 1.95, -3.2], 42, [KX, 2.1, 2.5], [KX, 2.0, -3.2]); overlay = title("TAM 40 TOP!", 300, 120, "#ffd86a"); flash = pulse(f0, 5) * 0.2;
      break;
    }
    case "keeper": {
      put("cem", 21, U, { face: t > 48 ? "talk" : "happy", talk: E.talk(f), arms: "present", look: -0.5 }); put("sen", 4, M, { face: "wow", arms: "hang", look: 0.6 }); cam = two(); overlay = tag("CEMAL AMCA");
      break;
    }
    case "repair": {
      light = "golden"; const p = [KX, 0, -1.3]; put("cem", 21, p, { face: t > 55 ? "sad" : "happy", arms: "holdR", look: t > 55 ? -0.8 : 0.6, bob: 0, tilt: 0 }); const h = handAt(p, [20, 95], 1, "stout"); ball(h[0], h[1] + 0.12, h[2] + 0.1, 0);
      cam = C([KX, 1.7, 2.1], [KX, 1.4, -1.3], 49, null, null, 46); overlay = tag("CEMAL AMCA");
      break;
    }
    case "first": {
      const s = t > 34; put("cem", 21, U, { face: "talk", talk: E.talk(f), arms: s ? [[88, 2], [10, 4]] : "hang", look: -0.5, blush: s }); put("sen", 4, M, { face: s ? "grin" : "wow", arms: s ? "cheer" : "hang", look: 0.5, blush: s });
      if (s) FX.push({ kind: "hearts", pos: [KX - 0.55, 1.95, -0.9], size: 0.55, t: (t - 34) / 60 }); cam = two(); overlay = tag("CEMAL AMCA");
      break;
    }
    case "again": {
      put("k1", 6, [SX - 0.85, 0, -1.2], { arms: "cheer", face: "laugh" }); put("k2", 8, [SX + 0.85, 0, -1.2], { arms: "cheer", face: "grin" }); put("sen", 4, [SX, 0, -0.2], { arms: "up", face: "laugh" });
      ball(SX + 0.45, 0.18, 0.3, t / 8); cam = C([SX, 1.6, 4.2], [SX, 0.95, -0.5], 50, null, null, 48); overlay = title("ERTESİ GÜN", 330, 100, "#ffffff");
      break;
    }
    case "goal": {
      R.goal.visible = true; const k = X.smooth(X.span(t, 40, 64)), x = SX + 0.25 * Math.sin(t / 9) * (1 - k), p = [x, 0, -0.9], ar = k > 0.4 ? [124, -34] : [70, 10];
      put("kal", 21, p, { face: k > 0.4 ? "laugh" : "determined", arms: [ar, ar], bob: 0, tilt: 0, headTilt: 0 });
      [-1, 1].forEach((s, i) => { const h = handAt(p, ar, s, "stout"); R.gl[i].position.set(h[0], h[1], h[2] + 0.04); }); if (k > 0.4) { const h = handAt(p, ar, 1, "stout"); ball(h[0], h[1] + 0.28, h[2] + 0.05); FX.push({ kind: "stars", pos: [SX, 2.75, -0.8], size: 0.6, t: t / 120 }); } else ball(SX + 0.2, 0.9, 2.2 - 2 * X.span(t, 10, 50), t / 3);
      cam = C([SX, 1.6, 4.3], [SX, 1.35, -1], 50, null, null, 47); overlay = title("KALECİ CEMAL", 300, 110, "#ffd86a");
      break;
    }
    case "sign": { put("sen", 4, [GX - 0.5, 0, -0.9], { face: "grin", arms: "up", look: 0.2 }); cam = C([GX, 1.8, 3.4], [GX, 1.45, -1.5], 50, [GX, 1.9, 2.8]); break; }
    case "ask": {
      R.goal.visible = true; put("kal", 21, [SX + 0.72, 0, -1.3], { face: "happy", arms: "hip", look: -0.4 }); put("sen", 4, [SX - 0.4, 0, 0], { face: "smug", arms: "point", look: 0 }); ball(SX + 0.2, 0.18, 0.3);
      cam = C([SX, 1.6, 4.2], [SX, 1.15, -0.5], 51, null, null, 49); overlay = title("SEN OLSAN KAÇAR MIYDIN,\nZİLE BASAR MIYDIN?\nYORUMLARA YAZ!", 210, 70, "#ffd86a");
      break;
    }
  }
  const dof = { focus: A.length ? [cam.look[0], 1.4, Math.max(...A.map((a) => a.pos[2]))] : cam.look, amount: blur ? 4 : 0, range: A.length ? 1.3 : 2 };
  { const o0 = overlay, cta = followCTA(f, meta.anchors[meta.anchors.length - 1], "HER GÜN YENİ HİKÂYE"); overlay = (g, w, h, x) => { if (o0) o0(g, w, h, x); cta(g, w, h, x); }; }
  return { cam, light, dof, actors: A, fx: FX, flash, overlay, focusPt: cam.look };
}
