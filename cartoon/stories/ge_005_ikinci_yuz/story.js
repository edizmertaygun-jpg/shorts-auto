// Gerilim dizisi: Karışan Valiz (5. bölüm; oy okunamadı, B seçildi: adamın dosyasını okudun) — cizgi-short, Türkçe sesli, A/B oylamalı (kurgu)
export const meta = { fps: 30, frames: 1750, anchors: [14, 160, 428, 510, 617, 746, 893, 1065, 1179, 1307, 1405, 1521, 1592] };

const SHOTS = [[0, "hook"], [156, "recap"], [424, "pages"], [506, "babies"], [613, "one"], [742, "whisper"], [889, "announce"], [1061, "crowd"], [1175, "face"], [1303, "ca"], [1401, "cb"], [1517, "cq"], [1588, "cv"]];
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
  const babyDoc = (draw) => E.plane(2.0, 2.6, E.flat("#ffffff", { fog: false, map: canvasTex(THREE, 800, 1040, (c) => {
    c.fillStyle = "#fbf8ef"; c.fillRect(0, 0, 800, 1040); c.strokeStyle = "#8a6a3a"; c.lineWidth = 16; c.strokeRect(8, 8, 784, 1024);
    c.fillStyle = "#22305a"; c.fillRect(16, 16, 768, 140); c.fillStyle = "#ffffff"; c.textAlign = "center"; c.font = `900 66px ${ff}`; c.fillText("DOĞUM KAYDI", 400, 112); draw(c);
  }) }), [NX, 0.1, 0], { noShadow: true });
  const baby = (c, x, y, col, label, lcol) => {
    c.fillStyle = "#e9eef5"; c.strokeStyle = "#1d1622"; c.lineWidth = 8; c.beginPath(); c.roundRect(x - 150, y - 150, 300, 330, 26); c.fill(); c.stroke();
    c.fillStyle = col; c.beginPath(); c.ellipse(x, y + 95, 105, 70, 0, 0, 7); c.fill(); c.stroke(); c.fillStyle = "#f2d6b8"; c.beginPath(); c.arc(x, y - 10, 72, 0, 7); c.fill(); c.stroke();
    c.fillStyle = "#1d1622"; c.beginPath(); c.arc(x - 24, y - 12, 8, 0, 7); c.arc(x + 24, y - 12, 8, 0, 7); c.fill(); c.lineWidth = 5; c.beginPath(); c.arc(x, y + 12, 16, 0.3, Math.PI - 0.3); c.stroke();
    c.fillStyle = lcol; c.font = `900 70px ${ff}`; c.fillText(label, x, y + 250);
  };
  R.rec1 = babyDoc((c) => { baby(c, 220, 380, "#9ac8f0", "1", "#1d1622"); baby(c, 580, 380, "#9ac8f0", "2", "#1d1622"); c.fillStyle = "#c9c0aa"; for (let i = 0; i < 4; i++) c.fillRect(110, 760 + i * 60, 580 - (i % 2) * 120, 16); });
  R.rec2 = babyDoc((c) => { c.fillStyle = "#5a6070"; c.font = `800 46px ${ff}`; c.fillText("TARİH", 400, 250); c.fillStyle = "#c8242c"; c.font = `900 92px ${ff}`; c.fillText("AYNI GÜN", 400, 350);
    c.fillStyle = "#5a6070"; c.font = `800 46px ${ff}`; c.fillText("HASTANE", 400, 480); c.fillStyle = "#c8242c"; c.font = `900 84px ${ff}`; c.fillText("AYNI HASTANE", 400, 580);
    c.fillStyle = "#1d1622"; c.font = `900 80px ${ff}`; c.fillText("BEBEK SAYISI: 2", 400, 690); c.fillStyle = "#c9c0aa"; for (let i = 0; i < 3; i++) c.fillRect(110, 880 + i * 55, 580 - (i % 2) * 120, 16); });
  R.rec3 = babyDoc((c) => { baby(c, 220, 380, "#9ac8f0", "SEN", "#2a5fa8"); baby(c, 580, 380, "#9ac8f0", "?", "#c8242c"); c.fillStyle = "#c8242c"; c.font = `900 64px ${ff}`; c.fillText("AYRI BÜYÜDÜLER", 400, 745); });
  R.board = E.plane(2.6, 1.6, E.flat("#ffffff", { fog: false, map: canvasTex(THREE, 1000, 615, (c) => {
    c.fillStyle = "#14161e"; c.fillRect(0, 0, 1000, 615); c.strokeStyle = "#3a3e4a"; c.lineWidth = 20; c.strokeRect(10, 10, 980, 595);
    c.fillStyle = "#ffd86a"; c.font = `900 64px ${ff}`; c.textAlign = "left"; c.fillText("UÇUŞ", 60, 120); c.fillText("KAPI", 620, 120);
    c.fillStyle = "#e9edf5"; c.font = `900 84px ${ff}`; c.fillText("23:00", 60, 260); c.fillText("7", 660, 260);
    c.fillStyle = "#c8242c"; c.fillRect(40, 340, 920, 200); c.fillStyle = "#ffffff"; c.textAlign = "center"; c.font = `900 130px ${ff}`; c.fillText("İPTAL", 500, 490);
  }) }), [NX, 0.1, 0], { noShadow: true });
  R.bag = suitcase(E, "#b8262e", [GX + 1.3, 0, -1.2], 1.0);
  const me = { shirt: "#3f8a8a", jacket: "#3a4a6a", hair: "spiky", hairCol: "#2a1d16", seed: 4, skin: "#f2d6b8" };
  E.actor("sen", me); E.actor("ikiz", me);
  E.actor("adam", { shirt: "#2b2633", jacket: "#4a3a30", hat: "fedora", hatCol: "#2b2633", hair: "short", hairCol: "#3a3a3a", moustache: "#2a2a2a", seed: 23, skin: "#e9c3a0" });
  E.actor("memur", { shirt: "#5a7fb0", jacket: "#22305a", hat: "cap", hatCol: "#22305a", hair: "short", hairCol: "#4a3a2a", seed: 41, skin: "#e9c3a0" });
  E.actor("y1", { shirt: "#c86a8a", hair: "long", hairCol: "#5a3a20", seed: 51, skin: "#eac8a8" });
  E.actor("y2", { shirt: "#7a9a4a", jacket: "#5a4a3a", hair: "short", hairCol: "#1d1622", seed: 57, skin: "#d9a87a" });
}

export function frame(f, E) {
  const X = E.X, sh = shotAt(f), { t, d, f0, f1 } = sh, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const C = (p0, l0, v0, p1, l1, v1) => E.camAt(f, [{ f: f0, pos: p0, look: l0, fov: v0 }, { f: f1, pos: p1 || p0, look: l1 || l0, fov: v1 || v0 }], { creep: 0.04 });
  const put = (id, seed, pos, o) => A.push({ id, pos, st: st(seed, o) });
  const shake = 2.5 * Math.sin(f * 1.7);
  const GATE = [ROOM, NIGHT, 0.3];
  let cam, light = GATE, flash = 0, overlay = null;
  R.card.visible = R.rec1.visible = R.rec2.visible = R.rec3.visible = R.board.visible = false; R.bag.visible = false;
  const docCam = () => C([NX, 0.1, 7.6], [NX, 0.05, 0], 34, [NX, 0.1, 7.0]);
  const sen = (o, pos = [GX - 0.5, 0, -1.0]) => put("sen", 4, pos, { look: 0.4, ...o });
  const memur = (o, pos = [GX + 1.2, 0, -1.2]) => put("memur", 41, pos, { look: -0.4, ...o });
  const adam = (o, pos = [GX + 0.5, 0, -1.3]) => put("adam", 23, pos, { look: -0.4, ...o });
  const wide = () => C([GX + 0.2, 1.85, 4.4], [GX + 0.2, 1.45, -1.0], 52, null, null, 50);

  switch (sh.name) {
    case "hook": R.rec1.visible = true; cam = docCam(); overlay = title("DOĞUM KAYDINDA\nİKİ BEBEK!", 170, 90, "#ff5a4a"); break;
    case "recap": if (t < 130) { R.card.visible = true; cam = docCam(); overlay = title("ÖNCEKİ BÖLÜM:\nSENİN ADINLA UÇTU", 175, 80, "#ffffff"); }
      else { adam({ face: "neutral", arms: "present", prop: { kind: "letter", hand: "r" } }); sen({ face: "think", arms: "hang", look: 0.6 }, [GX - 0.5, 0, -1.1]); cam = C([GX, 1.8, 3.2], [GX, 1.35, -1.2], 48, null, null, 46); overlay = title("DOSYAYI\nAÇTIN", 175, 92, "#6aa8ff"); } break;
    case "pages": adam({ face: "neutral", arms: "hold", prop: { kind: "paper", hand: "r" }, look: -0.3 }); sen({ face: "nervous", arms: "hang", look: 0.6 }, [GX - 0.5, 0, -1.1]); cam = C([GX, 1.8, 2.9], [GX, 1.35, -1.2], 46, null, null, 43); overlay = title("SAYFA SAYFA…", 200, 92, "#ffffff"); break;
    case "babies": R.rec2.visible = true; cam = docCam(); overlay = title("İKİ BEBEK", 190, 100, "#ffd86a"); break;
    case "one": if (t < 60) { R.rec3.visible = true; cam = docCam(); overlay = title("BİRİ SENSİN…", 190, 96, "#6aa8ff"); }
      else { sen({ face: "shock", arms: "hang", look: 0.2, tilt: shake * 0.4 }, [GX - 0.3, 0, -1.2]); cam = C([GX - 0.3, 1.8, 2.6], [GX - 0.3, 1.35, -1.2], 46, null, null, 42); overlay = title("DİĞERİ SENİ\nİZLEYEN KİŞİ!", 175, 90, "#ff5a4a"); } break;
    case "whisper": adam({ face: t > 25 ? "talk" : "neutral", talk: t > 25 ? E.talk(f) : 0, arms: "hang", look: -0.3 }, [GX + 0.4, 0, -1.4]); cam = C([GX + 0.4, 1.8, 2.7], [GX + 0.4, 1.3, -1.4], 46, null, null, 42); overlay = both(tag("VALİZİ GETİREN ADAM"), t > 70 ? title("O SENİN\nİKİZİN!", 175, 100, "#ff5a4a") : null); break;
    case "announce": if (t < 75) { sen({ face: "shock", arms: "hang", look: 0 }, [GX - 0.7, 0, -1.0]); memur({ face: "think", arms: "hang", look: 0 }, [GX + 0.4, 0, -1.4]); adam({ face: "neutral", arms: "cross", look: 0 }, [GX + 1.3, 0, -1.8]); cam = wide(); overlay = title("ANONS!", 210, 110, "#ffd86a"); }
      else { R.board.visible = true; R.board.position.y = 0.45; cam = C([NX, 0.1, 9.0], [NX, 0.1, 0], 34, [NX, 0.1, 8.4]); overlay = title("UÇUŞ İPTAL!", 190, 100, "#ff5a4a"); } break;
    case "crowd": { const k = X.smooth(X.span(t, 0, d)); put("y1", 51, [GX + 2.2 - k * 2.6, 0, -2.5], { face: "neutral", arms: "hang", legs: "walk", phase: t / 7, look: -0.9 }); put("y2", 57, [GX + 2.9 - k * 2.4, 0, -2.9], { face: "neutral", arms: "hang", legs: "walk", phase: t / 7 + 0.5, look: -0.9 });
      put("ikiz", 9, [GX + 0.7, 0, -1.8], { face: "neutral", arms: "hang", look: -0.6 }); sen({ face: "nervous", arms: "hang", look: 0.7 }, [GX - 0.6, 0, -0.6]); cam = C([GX + 0.1, 1.85, 4.4], [GX + 0.1, 1.4, -1.4], 50, null, null, 47); overlay = title("BİRİ SANA\nBAKIYOR", 175, 92, "#ffd86a"); break; }
    case "face": R.bag.visible = true; R.bag.position.set(GX + 0.95, 0, -1.2); put("ikiz", 9, [GX + 0.5, 0, -1.4], { face: t > 50 ? "sly" : "neutral", arms: "hang", look: -0.5 }); sen({ face: "shock", arms: "hang", look: 0.6, tilt: shake * 0.3 }, [GX - 0.5, 0, -1.0]); cam = C([GX, 1.8, 3.3], [GX, 1.35, -1.2], 48, null, null, 44); overlay = title(t < 70 ? "AYNI YÜZ!" : "ELİNDE\nSENİN VALİZİN!", t < 70 ? 200 : 175, t < 70 ? 104 : 90, "#ff5a4a"); break;
    case "ca": case "cb": case "cq": case "cv": R.bag.visible = true; R.bag.position.set(GX + 1.45, 0, -2.1); put("ikiz", 9, [GX + 1.0, 0, -2.2], { face: "neutral", arms: "hang", look: -0.5 }); sen({ face: f >= SF("cq") ? "nervous" : "think", arms: f >= SF("cq") ? "shrug" : "chin", look: f >= SF("cb") ? -0.5 : 0.5 }, [GX - 0.3, 0, -0.9]); adam({ face: "neutral", arms: "hold", prop: { kind: "paper", hand: "r" }, look: 0.4 }, [GX - 1.0, 0, -1.6]); cam = C([GX, 1.85, 4.2], [GX - 0.1, 1.4, -1.0], 50); overlay = choiceOverlay(f, X, "ADINI SOR", "POLİSE VER"); break;
  }
  const dof = { focus: A.length ? [cam.look[0], 1.4, Math.max(...A.map((a) => a.pos[2]))] : cam.look, amount: A.length ? 3 : 0, range: 2 };
  { const o0 = overlay, cta = followCTA(f, meta.anchors[meta.anchors.length - 1], "YENİ BÖLÜM YARIN 20:00"); overlay = (g, w, h, x) => { if (o0) o0(g, w, h, x); cta(g, w, h, x); }; }
  return { cam, light, dof, actors: A, fx: FX, flash, overlay, focusPt: cam.look };
}
