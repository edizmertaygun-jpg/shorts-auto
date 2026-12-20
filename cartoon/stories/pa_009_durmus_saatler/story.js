// Para dizisi: Kayıp Cüzdan (9. bölüm, hikâyenin 3. bölümü; 8. bölümde oylar: A 0, B 1 — izleyici B'yi seçti: eski dükkânın anahtarını aldın) — cizgi-short, Türkçe sesli, A/B oylamalı (kurgu)
export const meta = { fps: 30, frames: 1728, anchors: [14, 178, 411, 492, 656, 782, 977, 1085, 1284, 1392, 1499, 1570] };

const SHOTS = [[0, "hook"], [174, "recap"], [407, "voted"], [488, "clocks"], [652, "env"], [778, "note"], [973, "torun"], [1081, "offer"], [1280, "ca"], [1388, "cb"], [1495, "cq"], [1566, "cv"]];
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

const KX = 0, NX = 400; // saatçi dükkânı, yakın çekim
// 9.10: akrep 9'u biraz geçmiş, yelkovan 2'de
const clockTex = (THREE, rim) => canvasTex(THREE, 256, 256, (c) => {
  c.fillStyle = rim; c.beginPath(); c.arc(128, 128, 124, 0, 7); c.fill(); c.fillStyle = "#f4efe0"; c.beginPath(); c.arc(128, 128, 104, 0, 7); c.fill();
  c.strokeStyle = "#1d1622"; c.lineWidth = 6; c.stroke(); c.fillStyle = "#1d1622";
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; c.beginPath(); c.arc(128 + 86 * Math.sin(a), 128 - 86 * Math.cos(a), i % 3 ? 5 : 9, 0, 7); c.fill(); }
  const hand = (deg, len, wd) => { const a = deg * Math.PI / 180; c.lineWidth = wd; c.lineCap = "round"; c.beginPath(); c.moveTo(128, 128); c.lineTo(128 + len * Math.sin(a), 128 - len * Math.cos(a)); c.stroke(); };
  hand(275, 56, 12); hand(60, 82, 8); c.beginPath(); c.arc(128, 128, 10, 0, 7); c.fill();
});
export function build(E) {
  const { S, T, THREE } = E;
  // ---- saatçi dükkânı ----
  E.ground(T.planks("#6b4428"), 30, 0.3, [KX, -0.015, 0]);
  S.room({ x: KX, w: 7, d: 6, h: 4.2, wall: T.wallpaper("#5a6a4a", "#4f5e42"), floor: T.planks("#6b4428"), floorRep: 0.3, window: false, door: false });
  const rims = ["#b8862e", "#8a5a36", "#5a3a26", "#c8a04a", "#6a2a2a"].map((r) => clockTex(THREE, r));
  let n = 0; for (let row = 0; row < 4; row++) for (let i = 0; i < 9; i++) { const s = 0.42 + ((i * 7 + row * 3) % 5) * 0.08, x = KX - 3.0 + i * 0.75 + (row % 2) * 0.3, y = 1.5 + row * 0.72;
    if (x > KX + 3.1) continue; E.plane(s, s, E.flat("#ffffff", { map: rims[n++ % 5], transparent: true }), [x, y, -2.96], { noShadow: true }); }
  for (const sx of [-3.44, 3.44]) for (let row = 0; row < 3; row++) for (let i = 0; i < 4; i++) { const p = E.plane(0.55, 0.55, E.flat("#ffffff", { map: rims[(row + i) % 5], transparent: true }), [KX + sx * 0.995, 1.6 + row * 0.8, -2.2 + i * 0.85], { noShadow: true, rot: [0, sx < 0 ? Math.PI / 2 : -Math.PI / 2, 0] }); }
  // büyük ayaklı saat
  E.box(0.7, 2.6, 0.45, E.mat("#5a3a26", { map: T.wood("#5a3a26") }), [KX + 2.7, 0, -2.6]); E.plane(0.55, 0.55, E.flat("#ffffff", { map: rims[0], transparent: true }), [KX + 2.7, 2.15, -2.36], { noShadow: true });
  S.counter(KX, -1.1, { w: 3, col: "#5a3a26", top: "#c9b48a" });
  R.env = E.box(0.42, 0.02, 0.28, E.mat("#f4efe0"), [KX - 0.4, 1.19, -1.0]);
  E.box(0.3, 0.12, 0.25, E.mat("#8a8f98"), [KX + 0.8, 1.15, -1.1]);
  S.hangLamp(KX, 4.1, -0.6, {});
  // kepenk (yalnızca açılışta)
  R.shutter = E.plane(9, 6, E.flat("#ffffff", { fog: false, map: canvasTex(THREE, 512, 340, (c) => { c.fillStyle = "#8a9098"; c.fillRect(0, 0, 512, 340); for (let y = 0; y < 340; y += 17) { c.fillStyle = "#6a7078"; c.fillRect(0, y, 512, 4); c.fillStyle = "#a8aeb6"; c.fillRect(0, y + 5, 512, 3); } c.fillStyle = "#3a3e46"; c.fillRect(226, 300, 60, 18); }) }), [KX, 3, 2.6], { noShadow: true });
  // ---- yakın çekim ----
  E.plane(30, 30, E.flat("#2a2438", { fog: false }), [NX, 0, -4], { noink: true, noShadow: true });
  R.bigClock = E.plane(2.3, 2.3, E.flat("#ffffff", { fog: false, map: clockTex(THREE, "#b8862e"), transparent: true }), [NX, 0.3, 0], { noShadow: true });
  R.offer = E.plane(2.4, 1.6, E.flat("#ffffff", { fog: false, map: canvasTex(THREE, 960, 640, (c) => {
    c.fillStyle = "#5a3a26"; c.fillRect(0, 0, 960, 640); c.strokeStyle = "#4a2f1e"; c.lineWidth = 6; for (let i = 0; i < 8; i++) { c.beginPath(); c.moveTo(0, 40 + i * 80); c.lineTo(960, 50 + i * 80); c.stroke(); }
    c.save(); c.translate(270, 330); c.rotate(-0.08); c.fillStyle = "#7a4a2a"; c.strokeStyle = "#1d1622"; c.lineWidth = 10; c.beginPath(); c.roundRect(-170, -120, 340, 240, 30); c.fill(); c.stroke(); c.fillStyle = "#6a3e22"; c.fillRect(-170, -20, 340, 14); c.fillStyle = "#8ac89a"; c.fillRect(-120, -150, 240, 50); c.strokeRect(-120, -150, 240, 50); c.restore();
    c.save(); c.translate(690, 330); c.rotate(0.1); c.strokeStyle = "#1d1622"; c.lineWidth = 10; c.fillStyle = "#b8743a"; c.beginPath(); c.arc(-110, 0, 70, 0, 7); c.fill(); c.stroke(); c.fillStyle = "#5a3a26"; c.beginPath(); c.arc(-110, 0, 30, 0, 7); c.fill(); c.stroke();
    c.fillStyle = "#b8743a"; c.fillRect(-45, -18, 220, 36); c.strokeRect(-45, -18, 220, 36); c.fillRect(120, 18, 26, 50); c.strokeRect(120, 18, 26, 50); c.fillRect(70, 18, 26, 36); c.strokeRect(70, 18, 26, 36); c.restore();
    c.fillStyle = "#ffffff"; c.font = `900 56px ${ff}`; c.textAlign = "center"; c.lineWidth = 10; c.strokeStyle = "#1d1622"; c.strokeText("PARA", 270, 90); c.fillText("PARA", 270, 90); c.strokeText("ANAHTAR", 690, 90); c.fillText("ANAHTAR", 690, 90); }) }), [NX, 0.4, 0], { noShadow: true });
  R.note = E.plane(2.3, 1.95, E.flat("#ffffff", { fog: false, map: canvasTex(THREE, 900, 760, (c) => {
    c.fillStyle = "#f4efe0"; c.fillRect(0, 0, 900, 760); c.strokeStyle = "#1d1622"; c.lineWidth = 12; c.strokeRect(6, 6, 888, 748);
    c.fillStyle = "#e8dcc0"; c.fillRect(40, 40, 380, 300); c.strokeStyle = "#8a6a4a"; c.lineWidth = 5; c.strokeRect(40, 40, 380, 300); c.fillStyle = "#6a4a2a"; c.font = `900 60px ${ff}`; c.textAlign = "center"; c.fillText("TAPU", 230, 150);
    c.fillStyle = "#b8262e"; c.beginPath(); c.arc(330, 270, 40, 0, 7); c.fill(); c.fillStyle = "#8a6a4a"; for (let i = 0; i < 3; i++) c.fillRect(80, 190 + i * 34, 200, 10);
    c.save(); c.translate(660, 140); c.rotate(0.03); c.fillStyle = "#22305a"; c.font = `italic 900 46px ${ff}`; ["Saatleri", "yeniden", "çalıştıracak"].forEach((l, i) => c.fillText(l, 0, i * 62)); c.restore();
    c.save(); c.translate(450, 420); c.rotate(-0.02); c.fillStyle = "#22305a"; c.font = `italic 900 56px ${ff}`; c.fillText("dürüst bir el arıyordum.", 0, 0); c.font = `italic 900 48px ${ff}`; c.fillText("— Nuri", 200, 90); c.restore(); }) }), [NX, 0.4, 0], { noShadow: true, rot: [0, 0, -0.02] });
  R.bid = E.plane(2.0, 2.4, E.flat("#ffffff", { fog: false, map: canvasTex(THREE, 750, 900, (c) => {
    c.fillStyle = "#ffffff"; c.fillRect(0, 0, 750, 900); c.fillStyle = "#22305a"; c.fillRect(0, 0, 750, 130); c.strokeStyle = "#1d1622"; c.lineWidth = 14; c.strokeRect(7, 7, 736, 886);
    c.fillStyle = "#ffffff"; c.font = `900 70px ${ff}`; c.textAlign = "center"; c.fillText("SATIN ALMA", 375, 70); c.font = `800 40px ${ff}`; c.fillText("TEKLİFİ", 375, 115);
    c.fillStyle = "#c9ced6"; for (let i = 0; i < 4; i++) c.fillRect(70, 190 + i * 50, 610, 14);
    c.fillStyle = "#2e9a4e"; c.font = `900 96px ${ff}`; c.fillText("1.000.000 ₺", 375, 540); c.fillStyle = "#c9ced6"; c.fillRect(70, 620, 610, 14); c.fillRect(70, 670, 420, 14);
    c.strokeStyle = "#2a2a3a"; c.lineWidth = 6; c.beginPath(); c.moveTo(430, 800); c.bezierCurveTo(480, 740, 520, 840, 580, 770); c.bezierCurveTo(610, 740, 640, 800, 680, 780); c.stroke(); }) }), [NX, 0.3, 0], { noShadow: true, rot: [0, 0, 0.02] });
  // ---- karakterler ----
  E.actor("sen", { shirt: "#e8a33c", hair: "spiky", hairCol: "#2a1d16", seed: 4, skin: "#f2d6b8", jacket: "#c8242c" });
  E.actor("torun", { shirt: "#3f8a6a", jacket: "#2a5a4a", hair: "long", hairCol: "#3a2418", seed: 52, skin: "#f2d6b8" });
}

export function frame(f, E) {
  const X = E.X, sh = shotAt(f), { t, d, f0, f1 } = sh, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const C = (p0, l0, v0, p1, l1, v1) => E.camAt(f, [{ f: f0, pos: p0, look: l0, fov: v0 }, { f: f1, pos: p1 || p0, look: l1 || l0, fov: v1 || v0 }], { creep: 0.04 });
  const put = (id, seed, pos, o) => A.push({ id, pos, st: st(seed, o) });
  let cam, light = "interior", flash = 0, overlay = null;
  ["bigClock", "offer", "note", "bid"].forEach((k) => (R[k].visible = false));
  R.env.visible = f < SF("note");
  const up = X.smooth(X.span(f, 20, 120)); R.shutter.visible = f < SF("recap"); R.shutter.position.y = 3 + 6.2 * up;
  const KEY = { kind: "key", hand: "r" };
  const sen = (o, pos = [KX - 0.5, 0, 0.3]) => put("sen", 4, pos, { look: 0.3, ...o });
  const torun = (o, pos = [KX + 0.55, 0, 0.4]) => put("torun", 52, pos, { look: -0.5, ...o });
  const docCam = () => C([NX, 0.05, 7.4], [NX, 0.05, 0], 34, [NX, 0.05, 6.9]);
  const wide = () => C([KX - 0.2, 2.0, 5.2], [KX, 1.7, -1.5], 54, null, null, 51);
  const wallCam = () => C([KX + 0.3, 2.4, 2.6], [KX + 0.3, 2.5, -3], 50, null, null, 46);

  switch (sh.name) {
    case "hook": if (t < 120) { cam = C([KX, 2.2, 5.6], [KX, 2.2, -3], 56, [KX, 2.2, 5.0], null, 54); overlay = title("KEPENGİ\nKALDIRDIN…", 170, 96, "#ffffff"); }
      else { cam = wallCam(); overlay = title("YÜZLERCE\nSAAT!", 175, 110, "#ffd86a"); } break;
    case "recap": if (t < 110) { R.offer.visible = true; cam = docCam(); overlay = title("ÖNCEKİ BÖLÜM:\nPARA MI, ANAHTAR MI?", 170, 76, "#ffd86a"); }
      else { sen({ face: "wow", arms: "hang", look: 0.2 }); cam = wide(); overlay = title("NURİ BEYİN\nESKİ DÜKKÂNI", 170, 86, "#ffffff"); } break;
    case "voted": sen({ face: "happy", arms: "holdR", prop: KEY, look: 0.3 }); cam = C([KX - 0.5, 1.8, 3.3], [KX - 0.5, 1.4, 0.3], 46, null, null, 43); overlay = title("SİZ B DEDİNİZ!", 175, 100, "#6aa8ff"); break;
    case "clocks": if (t < 70) { cam = wallCam(); overlay = title("BÜTÜN SAATLER\nDURMUŞ", 175, 88, "#ffffff"); }
      else { R.bigClock.visible = true; cam = docCam(); overlay = title("DOKUZU\nON GEÇE", 175, 100, "#ff5a4a"); } break;
    case "env": sen({ face: "think", arms: "reach", look: 0.6 }, [KX - 0.6, 0, -0.2]); cam = C([KX + 0.3, 2.0, 3.0], [KX - 0.3, 1.3, -0.6], 48, null, null, 45); overlay = title("SENİN ADINA\nBİR ZARF", 175, 92, "#ffd86a"); break;
    case "note": R.note.visible = true; cam = docCam(); overlay = title(t < 90 ? "TAPU VE\nBİR NOT" : "DÜRÜST\nBİR EL!", 175, 96, t < 90 ? "#ffffff" : "#6ae08a"); break;
    case "torun": { const k = X.smooth(X.span(t, 5, 90)); torun({ face: "neutral", arms: "hang", legs: k < 1 ? "walk" : undefined, phase: t / 8 }, [KX + 2.2 - 1.65 * k, 0, 1.8 - 1.4 * k]); sen({ face: "neutral", arms: "hang", look: 0.6 });
      cam = wide(); overlay = title("NURİ BEYİN\nTORUNU", 170, 92, "#ffffff"); } break;
    case "offer": if (t < 80) { torun({ face: "talk", talk: E.talk(f), arms: "present" }); sen({ face: "shock", arms: "hang", look: 0.6 }); cam = C([KX, 1.9, 4.2], [KX, 1.4, 0.3], 48, null, null, 45); overlay = both(tag("TORUN"), title("BİR YATIRIMCI\nVAR", 175, 92, "#ffffff")); }
      else { R.bid.visible = true; cam = docCam(); overlay = both(tag("TORUN"), title("BİR MİLYON\nLİRA!", 175, 104, "#6ae08a")); } break;
    case "ca": case "cb": case "cq": case "cv": torun({ face: "smile", arms: "hang" }); sen({ face: f >= SF("cq") ? "nervous" : "think", arms: "chin", look: f >= SF("cb") ? 0.6 : -0.4 }); cam = C([KX, 1.9, 5.0], [KX, 1.45, 0.2], 50); overlay = choiceOverlay(f, X, "SAT, BANKAYA YATIR", "SAAT TAMİRİ ÖĞREN"); break;
  }
  const dof = { focus: A.length ? [cam.look[0], 1.4, Math.max(...A.map((a) => a.pos[2]))] : cam.look, amount: A.length ? 3 : 0, range: 2 };
  { const o0 = overlay, cta = followCTA(f, meta.anchors[meta.anchors.length - 1], "YENİ BÖLÜM YARIN 10:00"); overlay = (g, w, h, x) => { if (o0) o0(g, w, h, x); cta(g, w, h, x); }; }
  return { cam, light, dof, actors: A, fx: FX, flash, overlay, focusPt: cam.look };
}
