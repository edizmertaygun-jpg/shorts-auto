// Para dizisi: Yanlış Havale (1. bölüm) — Para dizisi, cizgi-short, Türkçe sesli, A/B oylamalı
export const meta = { fps: 30, frames: 1654, anchors: [14, 135, 230, 325, 446, 550, 641, 868, 955, 1123, 1223, 1317, 1425, 1496] };

const SHOTS = [[0, "hook"], [131, "name"], [226, "courier"], [321, "desc"], [442, "busy"], [546, "env"], [637, "note"], [864, "ring"], [951, "boss"], [1119, "nine"], [1219, "ca"], [1313, "cb"], [1421, "cq"], [1492, "cv"]];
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
const HX = 0, SX = 100, BX = 200, NX = 400; // ev, sokak, banka, yakın çekim
export function build(E) {
  const { S, T, THREE } = E;
  // ---- ev ----
  E.ground(T.planks("#7a5a3e"), 30, 0.4, [HX, -0.015, 0]);
  S.room({ x: HX, w: 7, d: 6, h: 6, wall: T.wallpaper("#9aa6b8", "#8f9bae", "stripe"), floor: T.planks("#7a5a3e"), floorRep: 0.4, window: false, door: false });
  S.window(HX + 1.3, 1.3, -2.96, { w: 1.3, h: 1.3, night: true }); S.door(HX - 1.6, -2.96, { col: "#5a3a2a" }); S.table(HX + 1.2, -1.9, { w: 1.4, d: 0.8 }); S.chair(HX + 1.9, -1.6, { rot: -0.6 });
  R.env = E.plane(0.8, 0.55, E.mat("#f4ecd6"), [HX - 1.6, 0.03, -2.6], { rot: [-Math.PI / 2, 0, 0.2], noShadow: true });
  // ---- sokak ----
  E.ground(T.plaster("#7f8490"), 90, 0.1, [SX, -0.02, 0]); E.box(60, 0.12, 3, E.mat("#a9a49a"), [SX, -0.02, -8]); S.row(SX - 24, SX + 24, -13, { seed: 6, d: 6 }); S.lamp(SX - 2, -3.5, { on: true });
  const mo = E.group(null, [SX + 1.0, 0, -1.7]); for (const z of [-0.55, 0.55]) E.cyl(0.26, 0.26, 0.12, E.mat("#22252c"), [0, 0.26, z], { parent: mo, center: true, rot: [0, 0, Math.PI / 2] });
  E.box(0.34, 0.4, 1.2, E.mat("#c8242c"), [0, 0.3, 0], { parent: mo }); E.box(0.08, 0.7, 0.08, E.mat("#2b2f3a"), [0, 0.6, 0.55], { parent: mo }); E.box(0.6, 0.05, 0.06, E.mat("#2b2f3a"), [0, 1.3, 0.55], { parent: mo });
  E.box(0.6, 0.55, 0.6, E.mat("#e8a33c"), [0, 0.7, -0.35], { parent: mo }); mo.rotation.y = 0.5;
  // ---- banka ----
  E.ground(T.tiles("#d6dbe2", "#c6ccd5", 6), 30, 0.25, [BX, -0.015, 0]);
  S.room({ x: BX, w: 7, d: 6, h: 6, wall: T.wallpaper("#cfd8e0", "#c3ced8", "stripe"), floor: T.tiles("#d6dbe2", "#c6ccd5", 6), floorRep: 0.25, window: true, door: false });
  E.label(T.sign("ŞUBE MÜDÜRÜ", { bg: "#22305a", fg: "#ffffff", border: "#e8c45a", size: 140 }), 1.6, 0.45, [BX - 0.2, 3.0, -2.93]); S.desk(BX, -1.9, { col: "#5a3a26" }); S.shelf(BX - 2.2, -2.7, { seed: 9 });
  // ---- yakın çekim: telefon ekranları, not, saat ----
  E.plane(30, 30, E.flat("#2a2438", { fog: false }), [NX, 0, -4], { noink: true, noShadow: true });
  const ph = (draw) => E.plane(1.3, 2.38, E.flat("#ffffff", { map: screenTex(THREE, draw), fog: false, transparent: true }), [NX, 0.15, 0], { noShadow: true, noink: true });
  const bank = (c) => { c.fillStyle = "#22305a"; c.fillRect(28, 70, 544, 130); c.fillStyle = "#ffffff"; c.font = `900 50px ${ff}`; c.fillText("BANKA", 300, 150); };
  R.s1 = ph((c) => { bank(c); c.fillStyle = "#5a6070"; c.font = `800 40px ${ff}`; c.fillText("Gelen havale", 300, 300); c.fillStyle = "#2e9a4e"; c.font = `900 84px ${ff}`; c.fillText("+2.000.000", 300, 420); c.fillText("TL", 300, 520); c.fillStyle = "#5a6070"; c.font = `800 38px ${ff}`; c.fillText("00:03", 300, 620); });
  R.s2 = ph((c) => { bank(c); c.fillStyle = "#5a6070"; c.font = `800 40px ${ff}`; c.fillText("GÖNDEREN", 300, 330); c.fillStyle = "#c8242c"; c.font = `900 86px ${ff}`; c.fillText("SEN", 300, 450); c.fillStyle = "#5a6070"; c.font = `800 40px ${ff}`; c.fillText("ALICI", 300, 590); c.fillStyle = "#1d1622"; c.font = `900 86px ${ff}`; c.fillText("SEN", 300, 700); });
  R.s3 = ph((c) => { bank(c); c.fillStyle = "#5a6070"; c.font = `800 40px ${ff}`; c.fillText("AÇIKLAMA", 300, 330); c.fillStyle = "#c8242c"; c.font = `900 92px ${ff}`; c.fillText("SAKIN", 300, 470); c.fillText("HARCAMA", 300, 580); });
  R.note = E.plane(2.0, 1.36, E.flat("#ffffff", { fog: false, map: canvasTex(THREE, 1000, 680, (c) => { c.fillStyle = "#fbf3dc"; c.fillRect(0, 0, 1000, 680); c.strokeStyle = "#1d1622"; c.lineWidth = 18; c.strokeRect(9, 9, 982, 662); c.fillStyle = "#1d1622"; c.textAlign = "center"; c.font = `900 78px ${ff}`; c.fillText("SABAH 09:00", 500, 170); c.fillText("ANAHTARI", 500, 300); c.fillText("İSTEYECEKLER.", 500, 410); c.fillStyle = "#c8242c"; c.font = `900 100px ${ff}`; c.fillText("SAKIN VERME!", 500, 560); }) }), [NX, 0.3, 0], { noShadow: true });
  R.key = E.group(null, [NX - 0.35, -1.0, 0.2]); E.cyl(0.13, 0.13, 0.04, E.mat("#e8c45a"), [0, 0, 0], { parent: R.key, center: true, rot: [Math.PI / 2, 0, 0] }); E.box(0.5, 0.05, 0.04, E.mat("#e8c45a"), [0.33, 0, 0], { parent: R.key, center: true }); E.box(0.05, 0.12, 0.04, E.mat("#e8c45a"), [0.5, -0.06, 0], { parent: R.key, center: true });
  R.clock = E.group(null, [NX, -0.1, 0]); R.clock.scale.setScalar(1.15); E.cyl(0.95, 0.95, 0.1, E.flat("#f4efe4", { fog: false }), [0, 0, 0], { parent: R.clock, center: true, rot: [Math.PI / 2, 0, 0], seg: 64 }); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; E.box(0.05, 0.14, 0.02, E.mat("#1d1622"), [0.8 * Math.sin(a), 0.8 * Math.cos(a), 0.06], { parent: R.clock, center: true, rot: [0, 0, -a] }); }
  R.hh = E.group(R.clock, [0, 0, 0.08]); E.box(0.07, 0.5, 0.02, E.mat("#1d1622"), [0, 0.22, 0], { parent: R.hh, center: true }); R.mh = E.group(R.clock, [0, 0, 0.1]); E.box(0.05, 0.72, 0.02, E.mat("#c8242c"), [0, 0.33, 0], { parent: R.mh, center: true });
  // ---- karakterler ----
  const me = { shirt: "#e8a33c", hair: "spiky", hairCol: "#2a1d16", seed: 4, skin: "#f2d6b8" };
  E.actor("sen", me); E.actor("kurye", { ...me, jacket: "#c8242c", hat: "cap", hatCol: "#c8242c" });
  E.actor("mud", { shirt: "#f4f1ea", jacket: "#2b2f3a", tie: "#2a5fa8", hair: "part", hairCol: "#5a5a60", glasses: true, seed: 33, skin: "#f6dcc0" });
}

export function frame(f, E) {
  const X = E.X, sh = shotAt(f), { t, d, f0, f1 } = sh, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const C = (p0, l0, v0, p1, l1, v1) => E.camAt(f, [{ f: f0, pos: p0, look: l0, fov: v0 }, { f: f1, pos: p1 || p0, look: l1 || l0, fov: v1 || v0 }], { creep: 0.04 });
  const put = (id, seed, pos, o) => A.push({ id, pos, st: st(seed, o) });
  const pulse = (k, n = 6) => Math.max(0, 1 - Math.abs(f - k) / n);
  const PH = { kind: "phone", hand: "r" }, EAR = [[10, 4], [52, 112]], shake = 2.5 * Math.sin(f * 1.7);
  const close = (z = 5.4) => C([NX, -0.42, z + 1.9], [NX, -0.47, 0], 36, [NX, -0.42, z + 1.4]);
  const home = (o, x = HX) => put("sen", 4, [x, 0, -1.3], o), homeCam = () => C([HX, 1.8, 2.7], [HX, 1.5, -1.3], 52, null, null, 49);
  let cam, light = ROOM, flash = 0, overlay = null;
  ["s1", "s2", "s3", "note", "key", "clock"].forEach((k) => (R[k].visible = false)); R.env.position.x = HX - 1.6;

  switch (sh.name) {
    case "hook": R.s1.visible = true; cam = close(); overlay = title("2 MİLYON YATTI!", 175, 96, "#ffd86a"); flash = pulse(f0 + 20, 4) * 0.15; break;
    case "name": R.s2.visible = true; cam = close(5.2); overlay = title("GÖNDEREN: SEN?!", 230, 92, "#ff5a4a"); break;
    case "courier": light = NIGHT; put("kurye", 4, [SX - 0.3, 0, -1.4], { face: "sad", arms: "hip", look: 0.5 }); cam = C([SX + 0.2, 1.8, 3.6], [SX + 0.2, 1.4, -1.5], 52, null, null, 50); overlay = title("AY SONU ZOR GELİYOR", 250, 84); break;
    case "desc": R.s3.visible = true; cam = close(5.0); break;
    case "busy": home({ face: t > 50 ? "nervous" : "talk", talk: 0, arms: EAR, prop: PH, look: 0.4, sweat: t > 50 }); cam = homeCam(); overlay = title("HAT MEŞGUL…", 260, 96, "#ffffff"); break;
    case "env": { const k = X.smooth(X.span(t, 10, 50)); R.env.position.x = HX - 1.6 + 0.9 * k; home({ face: k > 0.5 ? "shock" : "nervous", arms: "holdR", prop: PH, look: -0.8 }, HX + 0.45); if (k > 0.5) FX.push({ kind: "exclaim", pos: [HX + 1.15, 2.2, -1.3], size: 0.5, t: 0 }); cam = C([HX - 0.4, 1.5, 3.6], [HX - 0.4, 0.75, -1.8], 52); break; }
    case "note": R.note.visible = R.key.visible = true; R.key.rotation.z = 0.2 * Math.sin(t / 20); cam = C([NX, 0, 6.0], [NX, -0.05, 0], 36, [NX, 0, 5.6]); break;
    case "ring": home({ face: "shock", arms: "holdR", prop: PH, look: 0.5, tilt: shake }); FX.push({ kind: "exclaim", pos: [HX + 0.7, 2.2, -1.3], size: 0.5, t: 0 }); cam = homeCam(); overlay = title("DIRRR!", 280, 120, "#ffffff"); break;
    case "boss": put("mud", 33, [BX, 0, -1.3], { face: t > 50 ? "talk" : "determined", talk: E.talk(f), arms: EAR, prop: PH, look: 0.1 }); cam = C([BX, 1.8, 2.7], [BX, 1.5, -1.3], 50, null, null, 47); overlay = tag("BANKA MÜDÜRÜ"); break;
    case "nine": R.clock.visible = true; R.hh.rotation.z = -Math.PI * 1.5 + 0.0; R.mh.rotation.z = -X.smooth(X.span(t, 0, d)) * 0.4; cam = close(6.4); overlay = title("SAAT 09:00", 230, 110, "#ffd86a"); break;
    case "ca": case "cb": case "cq": case "cv": home({ face: f >= SF("cq") ? "scared" : "think", arms: f >= SF("cq") ? "shrug" : "chin", look: f >= SF("cb") ? -0.5 : 0.5 }); cam = C([HX, 1.85, 4.0], [HX, 1.45, -1.0], 52); overlay = choiceOverlay(f, X, "ŞUBEYE GİT", "EVDE BEKLE"); break;
  }
  const dof = { focus: A.length ? [cam.look[0], 1.4, Math.max(...A.map((a) => a.pos[2]))] : cam.look, amount: A.length ? 3 : 0, range: 2 };
  return { cam, light, dof, actors: A, fx: FX, flash, overlay, focusPt: cam.look };
}
