// Deniz Feneri, 10. bölüm — hikâyenin 5. ve son bölümü (9. bölüme oy gelmedi/okunamadı; hikâyeye en iyi giden B seçildi: ışığını ufuktaki fenere çevirdin). Final, yeni hikâye için A/B sorar — A/B oylamalı korku dizisi (kurgu), cizgi-short, Türkçe sesli
export const meta = { fps: 30, style: "brick", frames: 1750, anchors: [14, 170, 406, 523, 665, 756, 938, 986, 1144, 1281, 1392, 1521, 1592] };

const SHOTS = [[0, "hook"], [166, "recap"], [402, "crack"], [519, "radio"], [661, "hatch"], [752, "boat"], [934, "open"], [982, "page"], [1140, "end"], [1277, "ca"], [1388, "cb"], [1517, "cq"], [1588, "cv"]];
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
  E.cyl(0.85, 0.85, 1.2, E.mat("#ffe9a8", { emissive: "#ffcf6a", glow: 2.2 }), [0, 8.15, 0], { parent: tw, seg: 16 });
  E.cone(1.1, 0.9, E.mat("#b8262e"), [0, 9.35, 0], { parent: tw, seg: 16 });
  E.box(0.8, 1.6, 0.1, E.mat("#3a2418"), [0, 0, 1.36], { parent: tw });
  const beam = new THREE.PointLight(0xffd890, 14, 30, 1.2); beam.position.set(LH[0], 8.8, LH[2] + 3.5); E.scene.add(beam);
  const fill = new THREE.PointLight(0xa8b8ff, 12, 22, 1.4); fill.position.set(IX - 2, 3.5, 7); E.scene.add(fill);
  E.box(1.6, 0.25, 3.5, E.mat("#6b4428", { map: T.planks("#6b4428") }), [IX - 1.5, -0.1, 6.5]);
  // hayalet tekne iskelede
  R.ghost = S.boat(IX - 3.6, 6.6, { col: "#3a3a42", s: 0.4, rot: Math.PI / 2 }); R.ghost.position.y = -0.3;
  R.gOn = E.sphere(0.18, E.mat("#ffe2a8", { emissive: "#ffb860", glow: 2 }), [1.2, 0.75, 0], { parent: R.ghost });
  R.gOff = E.sphere(0.18, E.mat("#2a2a30"), [1.2, 0.75, 0], { parent: R.ghost });
  R.glight = new THREE.PointLight(0xffc070, 10, 8, 1.4); R.glight.position.set(0.9, 1.3, 0); R.ghost.add(R.glight);
  R.far = E.group(null, [IX - 40, 0, -90]); R.far.scale.setScalar(1.8); E.cyl(1.2, 1.6, 9, E.mat("#2a2f3a"), [0, 0, 0], { parent: R.far, seg: 12 });
  E.sphere(1.3, E.mat("#ffe9a8", { emissive: "#ffcf6a", glow: 3, fog: false }), [0, 9.8, 0], { parent: R.far });
  R.farL = new THREE.PointLight(0xffd890, 0, 60, 1.0); R.farL.position.set(0, 10, 4); R.far.add(R.farL); R.far.visible = false;
  // ıslak ayak izleri: iskeleden fenerin kapısına
  const pm = E.flat("#04060c", { fog: false });
  for (let i = 0; i < 16; i++) { const k = i / 15, x = IX - 1.5 + k * 2.6 + (i % 2 ? 0.14 : -0.14), z = 7.8 - k * 11.3, y = z > 4.75 ? 0.16 : 0.02;
    const p = E.plane(0.22, 0.42, pm, [x, y, z], { rot: [-Math.PI / 2, 0, 0.2 * (1 - k)], noShadow: true }); p.userData.noink = true; }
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
  R.ll = new THREE.PointLight(0xffc878, 16, 8, 1.3); R.ll.position.set(LX + 1.0, 1.8, -0.6); E.scene.add(R.ll);
  const moon = new THREE.PointLight(0x8aa0e0, 4, 8, 1.4); moon.position.set(LX - 0.5, 2.6, 1.0); E.scene.add(moon);
  S.table(LX - 1.3, -1.4, { w: 1.4, d: 0.8, col: "#5a3a26" });
  R.bookC = E.box(0.45, 0.08, 0.32, E.mat("#6a2a2a"), [LX - 1.6, 0.95, -1.35]);
  R.bookO = E.box(0.8, 0.03, 0.4, E.mat("#e8d9a8"), [LX - 1.6, 0.95, -1.35]);
  E.box(0.55, 0.32, 0.3, E.mat("#3f4a3a"), [LX - 0.9, 0.95, -1.5]); E.cyl(0.015, 0.015, 0.5, E.mat("#1d1622"), [LX - 0.75, 1.27, -1.5], { seg: 6 });
  R.rled = E.sphere(0.04, E.mat("#ff4a38", { emissive: "#ff4a38", glow: 2 }), [LX - 1.05, 1.18, -1.34], { seg: 8 });
  // merdiven kapağı (yerde) ve aralığından sızan ışık
  E.box(1.1, 0.06, 1.1, E.mat("#3a2418", { map: T.planks("#3a2418") }), [LX + 1.0, 0.07, 0.7]);
  E.cyl(0.09, 0.09, 0.03, E.mat("#8a8f98"), [LX + 1.0, 0.13, 1.1], { seg: 10 });
  R.crack = E.box(1.14, 0.02, 0.05, E.mat("#ffcf8a", { emissive: "#ffb860", glow: 1.6 }), [LX + 1.0, 0.12, 0.14]);
  R.hl = new THREE.PointLight(0xffb870, 0, 3, 1.5); R.hl.position.set(LX + 1.0, 0.3, 0.7); E.scene.add(R.hl);
  // ---- yakın çekim ----
  E.plane(30, 30, E.flat("#0b0e16", { fog: false }), [NX, 0, -4], { noink: true, noShadow: true });
  const page = (draw) => E.plane(2.0, 2.6, E.flat("#ffffff", { fog: false, map: canvasTex(THREE, 800, 1040, (c) => {
    c.fillStyle = "#e8d9a8"; c.fillRect(0, 0, 800, 1040); c.fillStyle = "#d4c08a"; for (let i = 0; i < 12; i++) c.fillRect(40, 150 + i * 72, 720, 4);
    c.strokeStyle = "#6a4a2a"; c.lineWidth = 16; c.strokeRect(8, 8, 784, 1024); c.textAlign = "center"; draw(c);
  }) }), [NX, 0.1, 0], { noShadow: true, rot: [0, 0, -0.02] });
  const names = [["Halil", "1945"], ["Rıza", "1965"], ["Sabri", "1985"], ["Kemal", "2005"]];
  const list = (c) => { c.fillStyle = "#6a5a4a"; c.font = `800 44px ${ff}`; c.fillText("BEKÇİLER", 400, 110); c.textAlign = "left";
    names.forEach(([n, y], i) => { c.save(); c.translate(90, 240 + i * 150); c.rotate(-0.02 + 0.015 * i); c.fillStyle = "#2a2a3a"; c.font = `italic 900 70px ${ff}`; c.fillText(n, 0, 0); c.fillStyle = "#6a5a4a"; c.font = `800 56px ${ff}`; c.fillText(y, 430, 0); c.restore(); }); c.textAlign = "center"; };
  R.pg0 = page(list);
  R.pg1 = page((c) => { list(c); c.save(); c.translate(400, 880); c.rotate(-0.03); c.fillStyle = "#b8202a"; c.font = `italic 900 92px ${ff}`; c.fillText("SEN · BUGÜN", 0, 0); c.restore();
    c.strokeStyle = "#b8202a"; c.lineWidth = 8; c.beginPath(); c.moveTo(120, 910); c.lineTo(680, 900); c.stroke(); });
  R.radio = E.plane(2.4, 1.7, E.flat("#ffffff", { fog: false, map: canvasTex(THREE, 900, 640, (c) => {
    c.fillStyle = "#3f4a3a"; c.beginPath(); c.roundRect(10, 60, 880, 570, 40); c.fill(); c.strokeStyle = "#0c0a10"; c.lineWidth = 14; c.stroke();
    c.fillStyle = "#1d1622"; c.fillRect(700, 0, 20, 70);
    c.fillStyle = "#1d2420"; c.beginPath(); c.roundRect(60, 120, 470, 450, 30); c.fill(); c.fillStyle = "#2f3a34"; for (let y = 160; y < 540; y += 34) for (let x = 100; x < 500; x += 34) { c.beginPath(); c.arc(x, y, 9, 0, 7); c.fill(); }
    c.fillStyle = "#c8e8a8"; c.fillRect(580, 140, 260, 110); c.strokeStyle = "#0c0a10"; c.lineWidth = 8; c.strokeRect(580, 140, 260, 110); c.fillStyle = "#1d2420"; c.font = `900 60px ${ff}`; c.textAlign = "center"; c.fillText("16 KNL", 710, 218);
    for (const [x, y] of [[640, 380], [780, 380]]) { c.fillStyle = "#c9ced6"; c.beginPath(); c.arc(x, y, 55, 0, 7); c.fill(); c.stroke(); c.fillStyle = "#1d1622"; c.fillRect(x - 6, y - 50, 12, 40); }
    c.fillStyle = "#ff4a38"; c.beginPath(); c.arc(710, 520, 22, 0, 7); c.fill();
  }) }), [NX, 0.1, 0], { noShadow: true });
  // dönen ışık huzmeleri (bizim fener ve ufuktaki fener)
  const beamMat = E.flat("#ffe9a8", { fog: false, transparent: true, opacity: 0.35, side: THREE.DoubleSide });
  R.beam1 = E.group(null, [LH[0], 8.15, LH[2]]); for (const s of [-1, 1]) { const p = E.plane(9, 0.7, beamMat, [s * 4.8, 0, 0], { parent: R.beam1, noShadow: true, rot: [Math.PI / 2, 0, 0] }); p.userData.noink = true; const q = E.plane(9, 0.7, beamMat, [s * 4.8, 0, 0], { parent: R.beam1, noShadow: true }); q.userData.noink = true; }
  R.beam2 = E.group(null, [0, 9.8, 0]); R.far.add(R.beam2); for (const s of [-1, 1]) { const p = E.plane(9, 0.7, beamMat, [s * 4.8, 0, 0], { parent: R.beam2, noShadow: true }); p.userData.noink = true; const q = E.plane(9, 0.7, beamMat, [s * 4.8, 0, 0], { parent: R.beam2, noShadow: true, rot: [Math.PI / 2, 0, 0] }); q.userData.noink = true; }
  // son sayfa: isimler silinmiş, tek cümle kalmış
  R.pg2 = page((c) => { c.fillStyle = "#6a5a4a"; c.font = `800 44px ${ff}`; c.fillText("BEKÇİLER", 400, 110); c.fillStyle = "rgba(90,70,50,0.18)";
    for (let i = 0; i < 4; i++) { c.beginPath(); c.roundRect(90, 160 + i * 52, 600, 34, 14); c.fill(); }
    c.save(); c.translate(400, 480); c.rotate(-0.03); c.fillStyle = "#2a3a6a"; c.font = `italic 900 100px ${ff}`; c.fillText("Teşekkürler,", 0, 0); c.fillText("eve döndük.", 0, 125); c.restore(); });
  // sabah gelen ikmal teknesi
  R.sup = S.boat(IX - 3.6, 6.6, { col: "#c8402e", s: 0.4, rot: Math.PI / 2 }); R.sup.position.y = -0.3;
  // ufuktaki fenerin çatlakları
  R.cracks = E.plane(3.2, 9, E.flat("#ffffff", { fog: false, transparent: true, map: canvasTex(THREE, 320, 900, (c) => {
    c.strokeStyle = "#ffe9a8"; c.lineWidth = 16; c.lineJoin = "round"; c.shadowColor = "#ffcf6a"; c.shadowBlur = 20;
    for (const [x0, y0, pts] of [[160, 60, [[120, 200], [190, 330], [110, 480], [170, 640], [130, 860]]], [160, 330, [[240, 420], [210, 560], [280, 700]]], [110, 480, [[40, 560], [70, 700]]]]) { c.beginPath(); c.moveTo(x0, y0); pts.forEach(([x, y]) => c.lineTo(x, y)); c.stroke(); }
  }) }), [0, 4.6, 1.7], { parent: R.far, noShadow: true }); R.cracks.userData.noink = true;
  // iki feneri birleştiren ışık köprüsü
  { const dx = -41.2, dz = -85, L = Math.hypot(dx, dz), dy = 17.6 - 8.15; R.link = E.group(null, [IX + 1.2, 8.15, -5]); R.link.rotation.y = Math.atan2(-dz, dx);
    R.linkIn = E.group(null, [0, 0, 0]); R.link.add(R.linkIn); R.linkIn.rotation.z = Math.atan2(dy, L);
    const lm = E.flat("#ffe9a8", { fog: false, transparent: true, opacity: 0.5, side: THREE.DoubleSide });
    for (const r of [[0, 0, 0], [Math.PI / 2, 0, 0]]) { const q = E.plane(Math.hypot(L, dy), 1.1, lm, [Math.hypot(L, dy) / 2, 0, 0], { parent: R.linkIn, noShadow: true, rot: r }); q.userData.noink = true; } }
  E.actor("sen", { shirt: "#e8a33c", hair: "spiky", hairCol: "#2a1d16", seed: 4, skin: "#f2d6b8", jacket: "#2a4a6a", hat: "cap", hatCol: "#1d2a3a" });
  E.actor("kaptan", { shirt: "#e9e4d8", jacket: "#22305a", hat: "cap", hatCol: "#f4f4f4", beard: "#d8d8de", hair: "short", hairCol: "#d8d8de", buttons: "#e8c45a", seed: 63, skin: "#e2b48a", build: "stout" });
}

export function frame(f, E) {
  const X = E.X, sh = shotAt(f), { t, d, f0, f1 } = sh, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const C = (p0, l0, v0, p1, l1, v1) => E.camAt(f, [{ f: f0, pos: p0, look: l0, fov: v0 }, { f: f1, pos: p1 || p0, look: l1 || l0, fov: v1 || v0 }], { creep: 0.04 });
  const put = (id, seed, pos, o) => A.push({ id, pos, st: st(seed, o) });
  let cam, light = SEA, flash = 0, overlay = null;
  const room = (k) => [WARM, DARK, k], darkL = room(0.3);
  const morning = f >= SF("boat") && f < SF("end");
  R.gOn.visible = false; R.gOff.visible = true; R.glight.intensity = 0; R.ghost.visible = !morning; R.sup.visible = morning;
  R.ghost.position.set(IX - 3.6, -0.3 + 0.04 * Math.sin(f / 11), 6.6); R.sup.position.set(IX - 3.6, -0.3 + 0.04 * Math.sin(f / 13), 6.6);
  R.pg0.visible = R.pg1.visible = R.pg2.visible = R.radio.visible = false; R.bookO.visible = f >= SF("open") + 20; R.bookC.visible = !R.bookO.visible;
  // ufuktaki fener: ışıklar birleşince çatlar ve kaybolur
  const ck = X.smooth(X.span(f, SF("crack") + 15, SF("crack") + 100));
  R.far.visible = f < SF("radio"); R.cracks.visible = f >= SF("crack") + 15; R.farL.intensity = 30 * (1 - ck);
  R.far.scale.set(1.8, 1.8 * (1 - 0.5 * ck), 1.8); R.far.rotation.z = 0.12 * ck;
  const aim = Math.atan2(-(-90 - (-5)), (IX - 40) - (IX + 1.2)); // bizim huzmenin ufka dönük açısı
  const hk = X.smooth(X.span(f, 10, 140));
  R.beam1.rotation.y = f < SF("crack") ? (1 - hk) * 1.2 + aim : f < SF("end") && !morning ? aim : f * 0.035; R.beam2.rotation.y = aim;
  R.beam2.visible = f < SF("crack") + 60; R.beam1.visible = !morning;
  const lk = X.smooth(X.span(f, 60, 140)); R.link.visible = f >= 60 && f < SF("crack") + 30; R.linkIn.scale.set(Math.max(0.001, lk), 1, 1);
  const quiet = f >= SF("hatch");
  R.crack.visible = !quiet; R.hl.intensity = quiet ? 0 : 3; R.crack.position.y = 0.12 + (quiet ? 0 : 0.015 * Math.max(0, Math.sin(f * 0.45)));
  R.slip && (R.slip.visible = false);
  const sen = (o, pos = [LX - 0.4, 0, -0.5]) => put("sen", 4, pos, { look: -0.3, ...o });
  const pageCam = () => C([NX, 0.3, 7.0], [NX, 0.25, 0], 34, [NX, 0.3, 6.4]);
  const docCam = () => C([NX, 0.1, 7.4], [NX, 0.1, 0], 34, [NX, 0.1, 6.8]);
  const RAD = { kind: "phone", hand: "r" }, EAR = [[10, 4], [52, 112]];
  const hatchCam = () => C([LX + 1.0, 1.4, 2.8], [LX + 1.0, 0, 0.5], 46, null, null, 44);
  const farCam = () => C([IX + 2.5, 2.2, 13], [IX - 20, 4.0, -60], 44, [IX + 2.2, 2.2, 12.2], null, 40);

  switch (sh.name) {
    case "hook": cam = C([IX + 9, 3.0, 16], [IX - 8, 5.0, -30], 52, [IX + 8, 3.0, 15], null, 50); overlay = title(t < 80 ? "IŞIĞI FENERE\nÇEVİRDİN…" : "İKİ IŞIK\nBİRLEŞTİ!", 170, t < 80 ? 88 : 100, t < 80 ? "#ffffff" : "#ffd86a"); break;
    case "recap": if (t < 110) { cam = C([IX + 6, 2.0, 12], [IX + 1.0, 4.5, -5], 50, [IX + 4.5, 2.4, 10], null, 48); overlay = title("ISSIZ ADADA\nFENER BEKÇİSİSİN", 175, 84, "#ffffff"); }
      else { cam = farCam(); overlay = title("YİRMİ YIL\nSONRAKİ SEN?", 170, 92, "#ffd86a"); } break;
    case "crack": cam = C([IX + 2.5, 2.2, 13], [IX - 20, 4.0, -60], 40, [IX + 2.3, 2.2, 12.5], null, 34); overlay = title("AYNA GİBİ\nÇATLADI!", 170, 100, "#ff5a4a"); break;
    case "radio": light = darkL; R.radio.visible = true; cam = docCam(); overlay = both(tag("TELSİZDEKİ SES"), title("AYNA KIRILDI,\nNÖBET BİTTİ", 175, 88, "#ffd86a")); break;
    case "hatch": light = darkL; cam = hatchCam(); overlay = title("VURUŞLAR\nSUSTU…", 175, 96, "#ffffff"); break;
    case "boat": { light = "day"; const talk = t > 60;
      put("kaptan", 63, [IX - 1.7, 0, 7.2], { face: talk ? "talk" : "think", talk: talk ? E.talk(f) : 0, arms: talk ? "shrug" : "hang", look: 0.5 });
      put("sen", 4, [IX - 0.9, 0, 5.4], { face: talk ? "shock" : "neutral", arms: "hang", look: -0.5 });
      cam = C([IX + 1.6, 1.7, 11.2], [IX - 1.3, 1.25, 6.4], 44, null, null, 41); overlay = talk ? both(tag("KAPTAN"), title("YİRMİ YILDIR\nBEKÇİ YOK!", 175, 96, "#ff5a4a")) : title("SABAH OLDU", 175, 100, "#ffffff"); } break;
    case "open": light = room(0); sen({ face: "nervous", arms: "reach", look: -0.6 }, [LX - 1.6, 0, -0.55]); cam = C([LX - 0.8, 1.9, 3.0], [LX - 1.5, 1.2, -1.0], 48, null, null, 45); overlay = title("DEFTERİ\nAÇIYORSUN", 175, 92, "#ffffff"); break;
    case "page": light = room(0); R.pg2.visible = true; cam = pageCam(); overlay = title("İSİMLER\nSİLİNMİŞ!", 170, 100, "#ff5a4a"); break;
    case "end": if (t < 70) { cam = C([IX + 6, 2.0, 12], [IX + 1.0, 4.5, -5], 50, [IX + 6.5, 2.2, 13], null, 52); overlay = title("FENER HİKÂYESİ\nBİTTİ…", 175, 88, "#ffffff"); }
      else { light = darkL; sen({ face: "scared", arms: "hang", look: 0.3 }, [LX - 0.2, 0, -0.5]); cam = C([LX, 1.8, 3.0], [LX - 0.2, 1.4, -0.5], 46, null, null, 42); overlay = title("YENİ BİR\nKÂBUS!", 175, 104, "#ff5a4a"); } break;
    case "ca": case "cb": case "cq": case "cv": light = darkL; sen({ face: f >= SF("cq") ? "scared" : "think", arms: f >= SF("cq") ? "shrug" : "chin", look: f >= SF("cb") ? -0.6 : 0.6 }, [LX - 0.2, 0, -0.5]); cam = C([LX, 1.85, 3.7], [LX, 1.4, -0.6], 50); overlay = choiceOverlay(f, X, "ESKİ OKUL", "13. KAT ASANSÖRÜ"); break;
  }
  const dof = { focus: A.length ? A[0].pos.map((v, i) => (i === 1 ? 1.4 : v)) : cam.look, amount: A.length ? 4 : 0, range: A.length ? 0.9 : 2 };
  { const o0 = overlay, cta = followCTA(f, meta.anchors[meta.anchors.length - 1], "YENİ BÖLÜM YARIN 15:00"); overlay = (g, w, h, x) => { if (o0) o0(g, w, h, x); cta(g, w, h, x); }; }
  return { cam, light, dof, actors: A, fx: FX, flash, overlay, focusPt: cam.look };
}
