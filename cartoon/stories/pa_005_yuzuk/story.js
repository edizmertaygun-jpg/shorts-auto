// Para dizisi: Yanlış Havale (5. bölüm; oylar: A kazandı — hemen şubeye gittin) — cizgi-short, Türkçe sesli, A/B oylamalı (kurgu)
export const meta = { fps: 30, frames: 1805, anchors: [14, 186, 375, 544, 649, 727, 887, 966, 1106, 1253, 1392, 1486, 1576, 1647] };

const SHOTS = [[0, "hook"], [182, "recap"], [371, "vault"], [540, "ring"], [645, "mring"], [723, "aunt"], [883, "key"], [962, "box"], [1102, "photo"], [1249, "env"], [1388, "ca"], [1482, "cb"], [1572, "cq"], [1643, "cv"]];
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



const VX = 100, BX = 200, NX = 400; // kasa dairesi, banka girişi, yakın çekim
const B14 = [VX - 1.11, 1.56, -2.96];
export function build(E) {
  const { S, T, THREE } = E;
  // ---- banka girişi ----
  E.ground(T.tiles("#d6dbe2", "#c6ccd5", 6), 30, 0.25, [BX, -0.015, 0]);
  S.room({ x: BX, w: 7, d: 6, h: 6, wall: T.wallpaper("#cfd8e0", "#c3ced8", "stripe"), floor: T.tiles("#d6dbe2", "#c6ccd5", 6), floorRep: 0.25, window: true, door: false });
  S.counter(BX + 1.2, -2.0, { w: 3.2, col: "#2b3a5a" });
  E.label(T.sign("KASA DAİRESİ", { bg: "#22305a", fg: "#ffffff", border: "#1d1622", size: 150 }), 1.8, 0.5, [BX - 0.9, 2.7, -2.95]);
  // ---- kasa dairesi ----
  E.ground(T.tiles("#5a5a62", "#4a4a52", 6), 30, 0.25, [VX, -0.015, 0]);
  S.room({ x: VX, w: 7, d: 6, h: 5, wall: T.metal("#8a8f98"), floor: T.tiles("#5a5a62", "#4a4a52", 6), floorRep: 0.25, window: false, door: false });
  const boxTex = (n, hot) => canvasTex(THREE, 200, 140, (c) => { c.fillStyle = hot ? "#e8c45a" : "#b8bcc4"; c.fillRect(0, 0, 200, 140); c.strokeStyle = "#1d1622"; c.lineWidth = 10; c.strokeRect(5, 5, 190, 130); c.fillStyle = "#1d1622"; c.font = `900 56px ${ff}`; c.textAlign = "center"; c.fillText(String(n), 100, 70); c.beginPath(); c.arc(100, 105, 10, 0, 7); c.fill(); });
  let n = 1; for (let r = 0; r < 4; r++) for (let k = 0; k < 6; k++, n++) E.plane(0.7, 0.5, E.flat("#ffffff", { map: boxTex(n, n === 14) }), [VX - 1.85 + k * 0.74, 2.1 - r * 0.54, -2.96], { noShadow: true });
  E.box(1.6, 0.9, 0.8, E.mat("#5a5f68"), [VX + 0.4, 0, -0.9]); E.box(1.7, 0.06, 0.9, E.mat("#c9ced6"), [VX + 0.4, 0.9, -0.9]);
  const vl = new THREE.PointLight(0xffe0a0, 7, 5, 1.5); vl.position.set(B14[0], 2.0, -2.0); E.scene.add(vl);
  const vl2 = new THREE.PointLight(0xffe8c0, 6, 7, 1.4); vl2.position.set(VX + 0.4, 2.6, 0.6); E.scene.add(vl2);
  // ---- yakın çekim ----
  E.plane(30, 30, E.flat("#2a2438", { fog: false }), [NX, 0, -4], { noink: true, noShadow: true });
  R.s1 = E.plane(1.3, 2.38, E.flat("#ffffff", { map: screenTex(THREE, (c) => { c.fillStyle = "#22305a"; c.fillRect(28, 70, 544, 130); c.fillStyle = "#ffffff"; c.font = `900 50px ${ff}`; c.fillText("BANKA", 300, 150); c.fillStyle = "#5a6070"; c.font = `800 40px ${ff}`; c.fillText("Gelen havale", 300, 300); c.fillStyle = "#2e9a4e"; c.font = `900 84px ${ff}`; c.fillText("+2.000.000", 300, 420); c.fillText("TL", 300, 520); c.fillStyle = "#5a6070"; c.font = `800 38px ${ff}`; c.fillText("AÇIKLAMA: MİRAS", 300, 620); }), fog: false, transparent: true }), [NX, 0.15, 0], { noShadow: true, noink: true });
  R.ring = E.group(null, [NX, 0.25, 0]);
  E.add(new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.11, 16, 40), E.mat("#e8c45a")), R.ring);
  E.sphere(0.2, E.mat("#2e9a6e", { emissive: "#1a6a4a", glow: 0.6 }), [0, 0.68, 0], { parent: R.ring }); E.cyl(0.12, 0.16, 0.1, E.mat("#e8c45a"), [0, 0.52, 0], { parent: R.ring, seg: 12 });
  R.rlight = new THREE.PointLight(0xfff0c0, 8, 6, 1.4); R.rlight.position.set(NX + 0.8, 1.2, 2.0); E.scene.add(R.rlight);
  R.key = E.group(null, [NX, 0.1, 0]); E.cyl(0.26, 0.26, 0.08, E.mat("#e8c45a"), [0, 0, 0], { parent: R.key, center: true, rot: [Math.PI / 2, 0, 0] }); E.box(1.0, 0.1, 0.08, E.mat("#e8c45a"), [0.66, 0, 0], { parent: R.key, center: true }); E.box(0.1, 0.24, 0.08, E.mat("#e8c45a"), [1.0, -0.12, 0], { parent: R.key, center: true });
  R.lock = E.plane(2.4, 1.7, E.flat("#ffffff", { fog: false, map: canvasTex(THREE, 800, 566, (c) => { c.fillStyle = "#e8c45a"; c.fillRect(0, 0, 800, 566); c.strokeStyle = "#1d1622"; c.lineWidth = 16; c.strokeRect(8, 8, 784, 550); c.fillStyle = "#1d1622"; c.font = `900 200px ${ff}`; c.textAlign = "center"; c.fillText("14", 400, 260); c.beginPath(); c.arc(400, 420, 50, 0, 7); c.fill(); c.fillRect(388, 420, 24, 90); }) }), [NX, 0.1, -0.2], { noShadow: true });
  R.tray = E.plane(2.2, 2.6, E.flat("#ffffff", { fog: false, map: canvasTex(THREE, 800, 945, (c) => {
    c.fillStyle = "#6a6f78"; c.fillRect(0, 0, 800, 945); c.strokeStyle = "#2b2f3a"; c.lineWidth = 24; c.strokeRect(12, 12, 776, 921); c.fillStyle = "#4a4e58"; c.fillRect(40, 40, 720, 865);
    c.save(); c.translate(270, 330); c.rotate(-0.12); c.fillStyle = "#f4ead0"; c.fillRect(-170, -200, 340, 400); c.strokeStyle = "#1d1622"; c.lineWidth = 8; c.strokeRect(-170, -200, 340, 400); c.fillStyle = "#b89a6a"; c.fillRect(-145, -175, 290, 290); c.restore();
    c.save(); c.translate(520, 640); c.rotate(0.08); c.fillStyle = "#f4efe4"; c.fillRect(-210, -140, 420, 280); c.strokeStyle = "#1d1622"; c.lineWidth = 8; c.strokeRect(-210, -140, 420, 280); c.beginPath(); c.moveTo(-210, -140); c.lineTo(0, 20); c.lineTo(210, -140); c.stroke(); c.restore();
  }) }), [NX, 0.1, 0], { noShadow: true });
  const person = (c, x, y, s, hair, hairCol, shirt) => { c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = "#3a2a1a"; c.lineWidth = 6;
    if (hair === "long") { c.fillStyle = hairCol; c.beginPath(); c.ellipse(0, 10, 70, 95, 0, 0, 7); c.fill(); }
    c.fillStyle = shirt; c.beginPath(); c.ellipse(0, 190, 95, 110, 0, 0, 7); c.fill(); c.stroke(); c.fillStyle = "#e6c8a0"; c.beginPath(); c.arc(0, 0, 60, 0, 7); c.fill(); c.stroke();
    c.fillStyle = hairCol; if (hair === "bun") { c.beginPath(); c.arc(0, -70, 30, 0, 7); c.fill(); } c.beginPath(); c.arc(0, -15, 62, Math.PI, 0); c.fill();
    c.fillStyle = "#3a2a1a"; c.beginPath(); c.arc(-20, 5, 6, 0, 7); c.arc(20, 5, 6, 0, 7); c.fill(); c.lineWidth = 5; c.beginPath(); c.arc(0, 22, 14, 0.3, Math.PI - 0.3); c.stroke(); c.restore(); };
  R.photo = E.plane(2.1, 2.5, E.flat("#ffffff", { fog: false, map: canvasTex(THREE, 800, 950, (c) => {
    c.fillStyle = "#f4ead0"; c.fillRect(0, 0, 800, 950); c.fillStyle = "#c8a878"; c.fillRect(50, 50, 700, 700); c.strokeStyle = "#3a2a1a"; c.lineWidth = 10; c.strokeRect(50, 50, 700, 700);
    c.save(); c.beginPath(); c.rect(50, 50, 700, 700); c.clip(); person(c, 250, 330, 1.25, "bun", "#4a3a30", "#6a4a8a"); person(c, 540, 330, 1.25, "long", "#2a1d16", "#c86a8a");
    c.fillStyle = "#9ac8f0"; c.strokeStyle = "#3a2a1a"; c.lineWidth = 7; c.beginPath(); c.ellipse(540, 560, 90, 60, -0.2, 0, 7); c.fill(); c.stroke(); c.fillStyle = "#e6c8a0"; c.beginPath(); c.arc(490, 535, 36, 0, 7); c.fill(); c.stroke(); c.restore();
    c.fillStyle = "#3a2a1a"; c.font = `900 64px ${ff}`; c.textAlign = "center"; c.fillText("1992", 400, 860);
  }) }), [NX, 0.1, 0], { noShadow: true, rot: [0, 0, 0.03] });
  R.env = E.plane(2.4, 1.6, E.flat("#ffffff", { fog: false, map: canvasTex(THREE, 900, 600, (c) => {
    c.fillStyle = "#f4efe4"; c.fillRect(0, 0, 900, 600); c.strokeStyle = "#1d1622"; c.lineWidth = 14; c.strokeRect(7, 7, 886, 586); c.strokeStyle = "#c9c0aa"; c.lineWidth = 8; c.beginPath(); c.moveTo(10, 10); c.lineTo(450, 300); c.lineTo(890, 10); c.stroke();
    c.save(); c.translate(450, 440); c.rotate(-0.06); c.fillStyle = "#b8202a"; c.font = `italic 900 150px ${ff}`; c.textAlign = "center"; c.fillText("Affet.", 0, 40); c.restore();
  }) }), [NX, 0.1, 0], { noShadow: true });
  // ---- karakterler ----
  E.actor("sen", { shirt: "#e8a33c", hair: "spiky", hairCol: "#2a1d16", seed: 4, skin: "#f2d6b8", jacket: "#c8242c" });
  E.actor("teyze", { shirt: "#6a4a8a", jacket: "#3a2a4a", hair: "bun", hairCol: "#d8d8de", glasses: true, seed: 81, skin: "#f0d2b6" });
}

export function frame(f, E) {
  const X = E.X, sh = shotAt(f), { t, d, f0, f1 } = sh, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const C = (p0, l0, v0, p1, l1, v1) => E.camAt(f, [{ f: f0, pos: p0, look: l0, fov: v0 }, { f: f1, pos: p1 || p0, look: l1 || l0, fov: v1 || v0 }], { creep: 0.04 });
  const put = (id, seed, pos, o) => A.push({ id, pos, st: st(seed, o) });
  const shake = 2.5 * Math.sin(f * 1.7);
  let cam, light = "interior", flash = 0, overlay = null;
  ["s1", "ring", "key", "lock", "tray", "photo", "env"].forEach((k) => (R[k].visible = false)); R.rlight.intensity = 0;
  const tz = (o, pos = [VX - 0.9, 0, -1.6]) => put("teyze", 81, pos, { look: 0.4, ...o });
  const sen = (o, pos = [VX + 0.5, 0, -0.6]) => put("sen", 4, pos, { look: -0.5, ...o });
  const docCam = () => C([NX, 0.1, 7.6], [NX, 0.05, 0], 34, [NX, 0.1, 7.0]);
  const tzCam = () => C([VX - 0.8, 1.8, 2.4], [VX - 0.85, 1.25, -1.6], 48, null, null, 44);
  const wide = () => C([VX - 0.1, 1.9, 4.0], [VX - 0.2, 1.4, -1.2], 52, null, null, 50);

  switch (sh.name) {
    case "hook": if (t < 95) { tz({ face: "neutral", arms: "hang", look: -1.0 }, [VX - 1.1, 0, -2.2]); cam = C([VX - 0.6, 1.9, 2.6], [VX - 1.0, 1.7, -2.6], 50, [VX - 0.7, 1.85, 2.0], null, 48); overlay = title("KASAYI AÇMAK\nİSTEYEN KİŞİ…", 170, 88, "#ffffff"); }
      else { tz({ face: "smug", arms: "hang", look: 0.1 }, [VX - 1.0, 0, -1.8]); cam = C([VX - 0.95, 1.8, 2.1], [VX - 1.0, 1.3, -1.8], 46, null, null, 42); overlay = title("BÜYÜK TEYZEN!", 200, 100, "#ff5a4a"); } break;
    case "recap": if (t < 120) { R.s1.visible = true; cam = C([NX, -0.42, 7.3], [NX, -0.47, 0], 36, [NX, -0.42, 6.8]); overlay = title("ÖNCEKİ BÖLÜM:\n2 MİLYON MİRAS", 175, 84, "#ffffff"); }
      else { const k = X.smooth(X.span(t, 120, d)); put("sen", 4, [BX + 0.6 - k * 1.6, 0, -0.6], { face: "determined", arms: "hang", legs: "run", phase: t / 5, look: -0.9 }); cam = C([BX, 1.8, 3.6], [BX - 0.3, 1.4, -1.0], 52, null, null, 50); overlay = title("SİZ A DEDİNİZ:\nŞUBEYE KOŞTUN!", 175, 86, "#6aa8ff"); } break;
    case "vault": tz({ face: "neutral", arms: "hang", look: -0.8 }, [VX - 1.1, 0, -2.1]); sen({ face: "nervous", arms: "hang", legs: t < 50 ? "walk" : undefined, phase: t / 7, look: -0.6 }, [VX + 0.9 - 0.4 * X.smooth(X.span(t, 0, 50)), 0, -0.4]); cam = wide(); overlay = title("14 NUMARALI\nKUTU", 170, 92, "#ffd86a"); break;
    case "ring": tz({ face: "happy", arms: "present", look: 0.5 }); cam = tzCam(); overlay = both(tag("BÜYÜK TEYZE"), title("YÜZÜĞÜNÜ\nGÖSTERİYOR", 170, 90, "#ffffff")); break;
    case "mring": R.ring.visible = true; R.rlight.intensity = 8; R.ring.rotation.y = 0.6 * Math.sin(t / 18); cam = C([NX, 0.3, 5.4], [NX, 0.3, 0], 34, [NX, 0.3, 4.8]); overlay = title("ANNENİN\nYÜZÜĞÜ!", 170, 100, "#ff5a4a"); break;
    case "aunt": tz({ face: t > 20 ? "talk" : "neutral", talk: t > 20 ? E.talk(f) : 0, arms: "hang", look: 0.4 }, [VX - 0.9, 0, -0.7]); cam = C([VX - 0.85, 1.8, 3.1], [VX - 0.85, 1.25, -0.7], 44, null, null, 40); overlay = both(tag("BÜYÜK TEYZE"), t > 55 ? title(t > 100 ? "SENİ BULMAK\nİÇİN YAZDIM" : "ÖLMEDİM!", 175, 94, "#ffd86a") : null); break;
    case "key": R.lock.visible = true; R.key.visible = true; R.key.position.set(NX - 0.55, -0.1, 0.4); R.key.rotation.x = -1.2 * X.smooth(X.span(t, 20, 60)); cam = C([NX, 0.1, 6.4], [NX, 0.05, 0], 34, [NX, 0.1, 5.8]); overlay = title("ANAHTARI\nÇEVİRİYORSUNUZ", 170, 84, "#ffffff"); break;
    case "box": if (t < 55) { tz({ face: "think", arms: "hang", look: 0.4 }, [VX - 0.6, 0, -1.4]); sen({ face: "shock", arms: "hang", look: -0.4 }, [VX + 0.4, 0, -1.2]); cam = C([VX - 0.1, 1.85, 3.0], [VX - 0.1, 1.4, -1.3], 48); overlay = title("KUTU AÇILDI", 200, 96, "#ffd86a"); }
      else { R.tray.visible = true; cam = docCam(); overlay = title("PARA YOK!", 190, 104, "#ff5a4a"); } break;
    case "photo": R.photo.visible = true; cam = C([NX, 0.1, 7.4], [NX, 0.15, 0], 34, [NX, 0.2, 6.2], [NX, 0.25, 0], 34); overlay = title("GENÇ ANNEN\nVE BU KADIN", 170, 90, "#ffd86a"); break;
    case "env": R.env.visible = true; cam = C([NX, 0.1, 8.8], [NX, 0.05, 0], 34, [NX, 0.1, 8.2]); overlay = title("ANNENİN\nEL YAZISI", 170, 94, "#ffffff"); break;
    case "ca": case "cb": case "cq": case "cv": sen({ face: f >= SF("cq") ? "nervous" : "think", arms: "holdR", prop: { kind: "letter", hand: "r" }, look: f >= SF("cb") ? -0.5 : 0.5 }, [VX + 0.3, 0, -1.0]); tz({ face: "sad", arms: "hang", look: 0.5 }, [VX - 0.8, 0, -1.6]); cam = C([VX - 0.2, 1.85, 4.0], [VX - 0.2, 1.4, -1.0], 50); overlay = choiceOverlay(f, X, "HEMEN AÇ", "ANNENE GÖTÜR"); break;
  }
  const dof = { focus: A.length ? [cam.look[0], 1.4, Math.max(...A.map((a) => a.pos[2]))] : cam.look, amount: A.length ? 3 : 0, range: 2 };
  { const o0 = overlay, cta = followCTA(f, meta.anchors[meta.anchors.length - 1], "YENİ BÖLÜM YARIN 10:00"); overlay = (g, w, h, x) => { if (o0) o0(g, w, h, x); cta(g, w, h, x); }; }
  return { cam, light, dof, actors: A, fx: FX, flash, overlay, focusPt: cam.look };
}
