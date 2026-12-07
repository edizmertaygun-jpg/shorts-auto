// Ya öğretmenin sana beş puan borç verseydi? — "Ya … olsaydı?" serisi, cizgi-short, Türkçe sesli
export const meta = { fps: 30, frames: 1896, anchors: [14, 114, 218, 338, 429, 563, 671, 740, 855, 953, 1072, 1197, 1336, 1457, 1556, 1650, 1784] };

const SHOTS = [[0, "hook"], [110, "failing"], [214, "paper45"], [334, "calls"], [425, "lend"], [559, "promise"], [667, "summer"], [736, "love"], [851, "teacher"], [949, "again45"], [1068, "defne"], [1193, "pay"], [1332, "gate"], [1453, "glasses"], [1552, "reveal"], [1646, "paid"], [1780, "ask"]];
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
const REST = [10, 4], OUT = [62, 28], HOLD = [20, 95];

const CX = 0, GX = 100, PX = 400; // sınıf, okul bahçesi, kâğıt yakın çekim

export function build(E) {
  const { S, T, THREE } = E;
  // ---- sınıf ----
  E.ground(T.planks("#c79a5b"), 40, 0.4, [CX, -0.015, 0]);
  S.room({ x: CX, w: 8, d: 7, h: 6, wall: T.wallpaper("#cfe0d0", "#c5d8c8", "stripe"), floor: T.planks("#c79a5b"), floorRep: 0.4, window: false, door: false });
  const board = (lines) => E.plane(3.6, 1.8, E.mat("#ffffff", { map: canvasTex(THREE, 1024, 512, (g, w, h) => {
    g.fillStyle = "#2f5a48"; g.fillRect(0, 0, w, h); g.fillStyle = "#f4f4ec"; g.textAlign = "center"; g.font = `700 84px ${ff}`; lines.forEach((l, i) => g.fillText(l, w / 2, 130 + i * 130));
  }) }), [CX, 2.35, -3.36]);
  E.box(3.8, 2.0, 0.08, E.mat("#8a5a36"), [CX, 1.35, -3.45]);
  R.b1 = board(["7 × 8 = 56", "x + 5 = 50", "x = ?"]); R.b2 = board(["MATEMATİK", "4 × 9 = 36", "x + 5 = 50"]); R.b0 = board([]);
  S.shelf(CX - 3.1, -3.2, { seed: 5 }); S.window(CX + 2.9, 1.2, -3.46, { w: 1.3 });
  R.tdesk = E.group(null, [CX, 0, 0]); S.table(0.5, -1.5, { w: 1.9, d: 0.8, h: 0.9, col: "#8a5a36", parent: R.tdesk });
  E.box(0.35, 0.12, 0.26, E.mat("#c23b3b"), [1.1, 0.9, -1.5], { parent: R.tdesk }); E.box(0.3, 0.1, 0.24, E.mat("#3f6fb5"), [1.1, 1.02, -1.5], { parent: R.tdesk }); E.sphere(0.1, E.mat("#e04848"), [0.75, 1.0, -1.45], { parent: R.tdesk });
  R.desks = E.group(null, [CX, 0, 0]);
  for (const [x, z] of [[0, 0], [-1.5, -1.3], [0, -1.3], [1.5, -1.3]]) { S.table(x, z, { w: 1.15, d: 0.55, h: 0.6, col: "#b9824f", parent: R.desks }); const pp = E.box(0.34, 0.015, 0.26, E.mat("#ffffff"), [x, 0.605, z], { parent: R.desks }); pp.rotation.y = 0.1; }
  // ---- okul bahçesi ----
  E.ground(T.grass("#86b860"), 200, 0.2, [GX, -0.02, 0]);
  E.box(5, 0.04, 14, E.mat("#d8ccb4", { map: T.stone("#d8ccb4") }), [GX, -0.02, 0]);
  S.building(GX, -10, { w: 15, d: 6, floors: 2, fh: 3.4, wall: "#f6d9a0", roof: "#c4553f", cols: 5, shutter: "#3f6fb5", chimney: false });
  E.label(T.sign("ORTAOKUL", { bg: "#3f6fb5", fg: "#ffffff", border: "#ffffff", size: 190, h: 240 }), 4.0, 0.9, [GX, 5.3, -6.9]);
  S.tree(GX - 4.2, -4, { s: 1.1 }); S.tree(GX + 4.2, -4, { s: 1.1 }); S.tree(GX - 8, -2, { s: 1.2 }); S.tree(GX + 8, -2, { s: 1.2 });
  R.seat = S.bench(GX, -1.2); S.clouds({ n: 6, z: -120, y: 40 }); S.hills({ z: -90 });
  R.books = E.group(null, [GX + 0.6, 0.6, -1.15]); ["#c23b3b", "#3f6fb5", "#e8a33c"].forEach((c, i) => E.box(0.36, 0.09, 0.28, E.mat(c), [0, i * 0.09, 0], { parent: R.books }));
  R.cane = E.cyl(0.03, 0.03, 0.95, E.mat("#6b4428"), [0, 0, 0], { seg: 8 });
  // ---- kâğıt ----
  E.plane(30, 30, E.flat("#ffffff", { fog: false, map: canvasTex(THREE, 512, 512, (g) => { g.fillStyle = "#f3d9a8"; g.fillRect(0, 0, 512, 512); g.fillStyle = "#ecca90"; for (let i = 0; i < 24; i += 1) { const a = (i / 24) * Math.PI * 2; g.beginPath(); g.moveTo(256, 256); g.lineTo(256 + 600 * Math.cos(a), 256 + 600 * Math.sin(a)); g.lineTo(256 + 600 * Math.cos(a + 0.13), 256 + 600 * Math.sin(a + 0.13)); g.fill(); } }) }), [PX, 0, -6], { noink: true, noShadow: true });
  const paper = (name, fixed) => E.plane(2.3, 3.0, E.flat("#ffffff", { fog: false, map: canvasTex(THREE, 690, 900, (g, w, h) => {
    g.fillStyle = "#fdfaf0"; g.fillRect(0, 0, w, h); g.strokeStyle = "#b9d0e6"; g.lineWidth = 2; for (let y = 250; y < h; y += 60) { g.beginPath(); g.moveTo(30, y); g.lineTo(w - 30, y); g.stroke(); }
    g.fillStyle = "#2b2633"; g.font = `900 46px ${ff}`; g.fillText("MATEMATİK YAZILISI", 40, 70); g.font = `700 38px ${ff}`; g.fillStyle = "#2f3f8a"; g.fillText("Ad: " + name, 40, 130);
    [["7 × 8 = 56", 15, 1], ["12 + 19 = 31", 15, 1], ["9 × 6 = 45", 20, 0], ["81 : 9 = 9", 15, 1], ["15 × 4 = 50", 35, 0]].forEach(([l, n, ok], i) => { const y = 205 + i * 56; g.font = `700 38px ${ff}`; g.fillStyle = "#2f3f8a"; g.fillText(`${i + 1})  ${l}`, 50, y); g.fillStyle = ok ? "#3f8a4a" : "#d0262e"; g.font = `900 40px ${ff}`; g.fillText(ok ? "✓" : "✗", 370, y); g.font = `700 32px ${ff}`; g.fillText(`${ok ? n : 0} / ${n}`, 480, y); });
    g.fillStyle = g.strokeStyle = "#d0262e"; g.textAlign = "center"; g.lineWidth = 9;
    const x = fixed ? 190 : 345; g.globalAlpha = fixed ? 0.55 : 1; g.font = `900 140px ${ff}`; g.fillText("45", x, 610); g.globalAlpha = 1;
    if (fixed) { g.beginPath(); g.moveTo(90, 610); g.lineTo(290, 510); g.stroke(); g.font = `900 160px ${ff}`; g.fillText("50", 490, 618); }
    g.beginPath(); g.ellipse(fixed ? 490 : 345, 562, 135, 88, 0, 0, 7); g.stroke();
  }) }), [PX, 0.02, 0], { noShadow: true });
  R.p45 = paper("Sen", false); R.p50 = paper("Sen", true); R.d45 = paper("Defne", false);
  // ---- karakterler ----
  const sev = { shirt: "#b8466a", dress: "#4a3a5a", hair: "bun", glasses: true, seed: 33, skin: "#f6dcc0" };
  E.actor("sevim", { ...sev, hairCol: "#6a4a2a" }); E.actor("nine", { ...sev, hairCol: "#b4aeb6" });
  E.actor("cocuk", { shirt: "#e8a33c", hair: "spiky", hairCol: "#2a1d16", build: "kid", seed: 4, skin: "#f2d6b8" });
  E.actor("sen", { shirt: "#f4f4f4", jacket: "#2f6f5a", tie: "#e8a33c", hair: "spiky", hairCol: "#2a1d16", seed: 4, skin: "#f2d6b8" });
  E.actor("defne", { shirt: "#7b5ac9", dress: "#7b5ac9", hair: "long", hairCol: "#4a2f20", build: "kid", seed: 52, skin: "#f6dcc0" });
  for (let i = 0; i < 3; i++) E.actor("k" + i, { shirt: ["#3f6fb5", "#e04848", "#3f8a4a"][i], hair: i === 1 ? "long" : "short", hairCol: ["#2a1d16", "#6a4a2a", "#3a2a20"][i], build: "kid", seed: 90 + i, skin: ["#f6dcc0", "#e9c3a0", "#d9a98a"][i] });
}

export function frame(f, E) {
  const X = E.X, sh = shotAt(f), { t, d, f0, f1 } = sh, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const C = (p0, l0, v0, p1, l1, v1) => E.camAt(f, [{ f: f0, pos: p0, look: l0, fov: v0 }, { f: f1, pos: p1 || p0, look: l1 || l0, fov: v1 || v0 }]);
  const put = (id, seed, pos, o) => A.push({ id, pos, st: st(seed, o) });
  const pulse = (k, n = 6) => Math.max(0, 1 - Math.abs(f - k) / n);
  const PEN = { kind: "pen", hand: "r" }, PAP = { kind: "paper", hand: "r" };
  let cam, light = "interior", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null;
  R.p45.visible = R.p50.visible = R.d45.visible = R.cane.visible = R.seat.visible = R.books.visible = R.tdesk.visible = R.desks.visible = false;
  const later = f >= SHOTS[8][0]; R.b0.visible = ["hook", "ask"].includes(sh.name); R.b1.visible = !later && !R.b0.visible; R.b2.visible = later && !R.b0.visible;
  const pap = (m) => { m.visible = true; m.rotation.z = 0.03 * Math.sin(t / 20); m.scale.setScalar(0.84 + 0.05 * (t / d)); cam = { pos: [PX, 0, 6], look: [PX, 0, 0], fov: 40 }; };
  const klass = () => { R.desks.visible = true; [-1.5, 0, 1.5].forEach((x, i) => i !== 1 && put("k" + i, 90 + i, [CX + x, 0, -1.7], { face: ["happy", "neutral", "think"][i], arms: "hang" })); };
  const cane = (pos) => { const h = handAt(pos, REST, 1); R.cane.visible = true; R.cane.scale.y = 0.75; R.cane.position.set(h[0], 0.36, h[2]); };
  // öğretmen masası: yetişkin arkada, çocuk solda
  const duo = (big, seed, o, small, sseed, so) => { R.tdesk.visible = true; put(big, seed, [CX + 0.5, 0, -2.1], { look: -0.6, ...o }); put(small, sseed, [CX - 0.55, 0, -1.0], { look: 0.6, ...so }); cam = C([CX, 1.75, 2.8], [CX, 1.0, -1.6], 52, null, null, 49); };
  const G1 = [GX + 0.55, 0, -0.6], G2 = [GX - 0.5, 0, -0.5];

  switch (sh.name) {
    case "hook": {
      duo("sevim", 33, { face: "happy", arms: "holdR", prop: PEN }, "cocuk", 4, { face: "wow", arms: "hang" });
      cam = C([CX, 1.75, 3.2], [CX, 1.1, -1.6], 52, null, null, 50);
      overlay = title("YA ÖĞRETMENİN\nSANA 5 PUAN BORÇ\nVERSEYDİ?", 250, 86, "#ffd86a");
      break;
    }
    case "failing": {
      klass(); put("cocuk", 4, [CX, 0, -0.4], { face: "nervous", arms: "facepalm", sweat: true });
      cam = C([CX + 0.1, 1.5, 2.6], [CX, 0.72, -0.6], 50, null, null, 46);
      break;
    }
    case "paper45": { pap(R.p45); overlay = title("GEÇME NOTU: 50", 240, 92, "#ffffff"); break; }
    case "calls": {
      duo("sevim", 33, { face: "neutral", arms: "wave", phase: t / 40 }, "cocuk", 4, { face: "scared", arms: "hang" });
      overlay = tag("SEVİM ÖĞRETMEN");
      break;
    }
    case "lend": {
      if (t < 84) { pap(t < 40 ? R.p45 : R.p50); flash = pulse(f0 + 40, 4) * 0.5; }
      else { duo("sevim", 33, { face: "talk", talk: E.talk(f), arms: "holdR", prop: PEN }, "cocuk", 4, { face: "shock", arms: "hang" }); overlay = tag("SEVİM ÖĞRETMEN"); }
      break;
    }
    case "promise": {
      R.tdesk.visible = true; put("sevim", 33, [CX + 0.3, 0, -2.1], { face: "talk", talk: E.talk(f), arms: "count", look: -0.3 });
      cam = C([CX + 0.3, 1.8, 1.4], [CX + 0.3, 1.45, -2.1], 48, null, null, 45); overlay = tag("SEVİM ÖĞRETMEN");
      break;
    }
    case "summer": {
      light = ["day", "golden", t / d]; R.seat.visible = R.books.visible = true;
      put("cocuk", 4, [GX - 0.1, 0.32, -0.85], { legs: "sit", face: "determined", arms: "hold", prop: PAP });
      cam = C([GX + 0.5, 1.5, 2.6], [GX, 1.05, -1], 50, [GX - 0.3, 1.5, 2.4]);
      overlay = title("BÜTÜN YAZ", 330, 96, "#ffd86a");
      break;
    }
    case "love": {
      klass(); put("cocuk", 4, [CX, 0, -0.4], { face: t > 30 ? "laugh" : "think", arms: t > 30 ? "cheer" : "chin" });
      FX.push(t > 30 ? { kind: "stars", pos: [CX, 1.65, -0.4], size: 0.9, t: t / 30 } : { kind: "idea", pos: [CX + 0.45, 1.5, -0.4], size: 0.4, t: 0 });
      cam = C([CX - 0.1, 1.5, 2.6], [CX, 0.72, -0.6], 50, null, null, 47);
      break;
    }
    case "teacher": {
      put("sen", 4, [CX, 0, -2.2], { face: "grin", arms: "present", look: 0.2 });
      cam = C([CX, 1.8, 2.2], [CX, 1.6, -2.4], 52, null, null, 49); flash = pulse(f0, 5) * 0.4;
      overlay = title("YILLAR SONRA", 290, 90, "#ffd86a");
      break;
    }
    case "again45": {
      if (t < 62) { R.tdesk.visible = true; put("sen", 4, [CX + 0.3, 0, -2.1], { face: t > 35 ? "wow" : "neutral", arms: "hold", prop: PAP, look: 0.2 }); cam = C([CX + 0.3, 1.8, 1.8], [CX + 0.3, 1.45, -2.1], 48); }
      else { pap(R.d45); overlay = title("YİNE 45!", 240, 100, "#ffd86a"); flash = pulse(f0 + 62, 4) * 0.4; }
      break;
    }
    case "defne": {
      klass(); put("defne", 52, [CX, 0, -0.4], { face: "sad", arms: "hang", headTilt: 9, look: -0.3, sweat: t > 80 });
      cam = C([CX + 0.2, 1.5, 2.4], [CX, 0.7, -0.6], 50, null, null, 46); overlay = tag("DEFNE");
      break;
    }
    case "pay": {
      duo("sen", 4, { face: t > 76 ? "talk" : "happy", talk: E.talk(f), arms: "holdR", prop: PEN }, "defne", 52, { face: t > 90 ? "wow" : "sad", arms: "hang" });
      overlay = t > 76 ? tag("SEN") : null;
      break;
    }
    case "gate": {
      light = "golden"; const P = [GX + 1.5 - X.span(t, 0, 95) * 0.95, 0, -2.6 + X.span(t, 0, 95) * 2.0];
      A.push({ id: "nine", pos: P, yaw: undefined, st: st(33, { legs: t < 95 ? "walk" : "stand", phase: t / 26, face: "neutral", look: -0.4 }) }); cane(P);
      put("defne", 52, G2, { face: "happy", arms: "wave", phase: t / 40, look: 0.6 });
      cam = C([GX + 0.2, 1.8, 4.4], [GX + 0.1, 1.35, -1], 54, [GX + 0.1, 1.8, 3.6], [GX, 1.3, -0.8], 52);
      break;
    }
    case "glasses": {
      light = "golden"; const P = [GX + 0.2, 0, -0.6]; put("nine", 33, P, { face: "happy", look: -0.2 }); cane(P);
      const k = X.span(t, 20, 60); cam = C([GX + 0.3, 1.2 + 0.5 * k, 2.6], [GX + 0.25, 0.75 + 0.5 * k, -0.6], 46); cam.fov = 48 - 8 * k;
      break;
    }
    case "reveal": {
      light = "golden"; if (t < 42) { put("nine", 33, [GX + 0.3, 0, -0.6], { face: "happy" }); FX.push({ kind: "exclaim", pos: [GX + 0.95, 2.1, -0.6], size: 0.5, t: 0 }); cam = C([GX + 0.35, 1.8, 2.5], [GX + 0.35, 1.45, -0.6], 48); overlay = title("SEVİM ÖĞRETMEN!", 310, 92, "#ffd86a"); flash = pulse(f0, 5) * 0.5; }
      else { put("sen", 4, G2, { face: "shock", arms: "up", look: 0.5 }); cam = C([GX - 0.4, 1.8, 2.5], [GX - 0.45, 1.45, -0.6], 48); overlay = title("DEFNE'NİN\nBABAANNESİ", 280, 88, "#ffffff"); }
      break;
    }
    case "paid": {
      light = "golden"; put("nine", 33, G1, { face: t > 74 ? "talk" : t > 36 ? "happy" : "neutral", talk: E.talk(f), arms: "holdR", prop: { ...PAP, dx: 8 }, look: -0.4, blush: t > 36 });
      put("sen", 4, [GX - 0.6, 0, -0.7], { face: "happy", arms: "hang", look: 0.5, blush: true });
      if (t > 60) FX.push({ kind: "hearts", pos: [GX, 2.6, -0.6], size: 0.65, t: (t - 60) / 60 });
      cam = C([GX, 1.8, 3.7], [GX, 1.3, -0.6], 53, null, null, 50); overlay = t > 74 ? tag("SEVİM ÖĞRETMEN") : null;
      break;
    }
    case "ask": {
      put("sen", 4, [CX, 0, -2.0], { face: "smug", arms: "holdR", prop: PEN, look: 0 });
      cam = C([CX, 1.85, 1.7], [CX, 1.6, -2.0], 51, null, null, 49);
      overlay = title("SEN OLSAN\nO 5 PUANI KİME\nÖDERDİN?\nYORUMLARA YAZ!", 220, 76, "#ffd86a");
      break;
    }
  }
  return { cam, light, dof, actors: A, fx: FX, flash, overlay, focusPt: cam.look };
}
