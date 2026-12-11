// Para dizisi: Yanlış Havale (2. bölüm, izleyiciler A dedi: şubeye gittin) — cizgi-short, Türkçe sesli, A/B oylamalı (kurgu)
export const meta = { fps: 30, frames: 1657, anchors: [14, 190, 414, 487, 586, 660, 758, 810, 951, 1039, 1169, 1298, 1428, 1498] };

const SHOTS = [[0, "hook"], [186, "recapA"], [300, "recapB"], [410, "tell"], [483, "notes"], [582, "turn"], [656, "desk"], [754, "date"], [806, "ask"], [947, "key"], [1035, "note"], [1165, "ca"], [1294, "cb"], [1424, "cq"], [1494, "cv"]];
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

const HX = 0, SX = 100, BX = 200, NX = 400; // (ev yok) sokak, banka, yakın çekim
export function build(E) {
  const { S, T, THREE } = E;
  // ---- sokak: şube önü ----
  E.ground(T.plaster("#9a9ea8"), 90, 0.1, [SX, -0.02, 0]); E.box(60, 0.12, 3, E.mat("#b9b4a8"), [SX, -0.02, -8]); S.row(SX - 24, SX + 24, -13, { seed: 11, d: 6 });
  S.building(SX + 0.5, -5.2, { w: 7, d: 4, floors: 2, wall: "#d8dee8", roof: "#22305a", flatRoof: true, door: true, chimney: false });
  E.label(T.sign("BANKA", { bg: "#22305a", fg: "#ffffff", border: "#e8c45a", size: 200 }), 2.2, 0.6, [SX + 0.5, 3.6, -3.1]);
  S.tree(SX - 4, -3.8, {}); S.tree(SX + 5, -3.6, {});
  // ---- banka: müdür odası ----
  E.ground(T.tiles("#d6dbe2", "#c6ccd5", 6), 30, 0.25, [BX, -0.015, 0]);
  S.room({ x: BX, w: 7, d: 6, h: 6, wall: T.wallpaper("#cfd8e0", "#c3ced8", "stripe"), floor: T.tiles("#d6dbe2", "#c6ccd5", 6), floorRep: 0.25, window: true, door: false });
  S.frame(BX + 1.6, 2.3, -2.93, { w: 1.0, h: 0.75 }); S.shelf(BX - 2.4, -2.7, { seed: 9 });
  S.desk(BX + 0.4, -1.3, { col: "#5a3a26" });
  R.mon = E.group(null, [BX + 0.1, 0.95, -1.25]); E.box(0.08, 0.3, 0.08, E.mat("#2b2f3a"), [0, 0, 0], { parent: R.mon }); E.box(0.9, 0.58, 0.06, E.mat("#2b2f3a"), [0, 0.3, 0], { parent: R.mon });
  E.plane(0.82, 0.5, E.flat("#e9f0fa", { fog: false, map: canvasTex(THREE, 410, 250, (c) => { c.fillStyle = "#e9f0fa"; c.fillRect(0, 0, 410, 250); c.fillStyle = "#22305a"; c.fillRect(0, 0, 410, 60); c.fillStyle = "#2e9a4e"; c.font = `900 56px ${ff}`; c.textAlign = "center"; c.fillText("2.000.000", 205, 150); c.fillStyle = "#c8242c"; c.font = `900 34px ${ff}`; c.fillText("YARIN", 205, 215); }) }), [0, 0.59, 0.035], { parent: R.mon, noShadow: true, noink: true });
  E.box(0.5, 0.02, 0.35, E.mat("#f4f1ea"), [BX + 0.9, 0.95, -1.0]);
  // ---- yakın çekim ----
  E.plane(30, 30, E.flat("#2a2438", { fog: false }), [NX, 0, -4], { noink: true, noShadow: true });
  const ph = (draw) => E.plane(1.3, 2.38, E.flat("#ffffff", { map: screenTex(THREE, draw), fog: false, transparent: true }), [NX, 0.15, 0], { noShadow: true, noink: true });
  const bank = (c) => { c.fillStyle = "#22305a"; c.fillRect(28, 70, 544, 130); c.fillStyle = "#ffffff"; c.font = `900 50px ${ff}`; c.fillText("BANKA", 300, 150); };
  R.s1 = ph((c) => { bank(c); c.fillStyle = "#5a6070"; c.font = `800 40px ${ff}`; c.fillText("Gelen havale", 300, 300); c.fillStyle = "#2e9a4e"; c.font = `900 84px ${ff}`; c.fillText("+2.000.000", 300, 420); c.fillText("TL", 300, 520); c.fillStyle = "#5a6070"; c.font = `800 38px ${ff}`; c.fillText("GÖNDEREN: SEN", 300, 620); });
  const mon = (draw) => E.plane(3.2, 2.0, E.flat("#ffffff", { fog: false, map: canvasTex(THREE, 960, 600, (c) => { c.fillStyle = "#2b2f3a"; c.fillRect(0, 0, 960, 600); c.fillStyle = "#e9f0fa"; c.fillRect(30, 30, 900, 540); c.fillStyle = "#22305a"; c.fillRect(30, 30, 900, 100); c.fillStyle = "#ffffff"; c.textAlign = "center"; c.font = `900 54px ${ff}`; c.fillText("HAVALE KAYDI", 480, 100); draw(c); }) }), [NX, 0, 0], { noShadow: true });
  R.m1 = mon((c) => { c.fillStyle = "#5a6070"; c.font = `800 46px ${ff}`; c.fillText("GÖNDEREN ŞUBE", 480, 220); c.fillStyle = "#1d1622"; c.font = `900 72px ${ff}`; c.fillText("BU ŞUBE", 480, 300); c.fillStyle = "#5a6070"; c.font = `800 46px ${ff}`; c.fillText("İŞLEM MASASI", 480, 400); c.fillStyle = "#c8242c"; c.font = `900 72px ${ff}`; c.fillText("MÜDÜR MASASI", 480, 480); });
  R.m2 = mon((c) => { c.fillStyle = "#5a6070"; c.font = `800 50px ${ff}`; c.fillText("İŞLEM TARİHİ", 480, 250); c.fillStyle = "#c8242c"; c.font = `900 130px ${ff}`; c.fillText("YARIN", 480, 410); c.fillStyle = "#5a6070"; c.font = `800 40px ${ff}`; c.fillText("09:00", 480, 500); });
  R.note = E.plane(2.0, 1.36, E.flat("#ffffff", { fog: false, map: canvasTex(THREE, 1000, 680, (c) => { c.fillStyle = "#fbf3dc"; c.fillRect(0, 0, 1000, 680); c.strokeStyle = "#1d1622"; c.lineWidth = 18; c.strokeRect(9, 9, 982, 662); c.fillStyle = "#1d1622"; c.textAlign = "center"; c.font = `900 78px ${ff}`; c.fillText("SABAH 09:00", 500, 170); c.fillText("ANAHTARI", 500, 300); c.fillText("İSTEYECEKLER.", 500, 410); c.fillStyle = "#c8242c"; c.font = `900 100px ${ff}`; c.fillText("SAKIN VERME!", 500, 560); }) }), [NX, 0.3, 0], { noShadow: true });
  R.key = E.group(null, [NX - 0.35, -1.0, 0.2]); E.cyl(0.13, 0.13, 0.04, E.mat("#e8c45a"), [0, 0, 0], { parent: R.key, center: true, rot: [Math.PI / 2, 0, 0] }); E.box(0.5, 0.05, 0.04, E.mat("#e8c45a"), [0.33, 0, 0], { parent: R.key, center: true }); E.box(0.05, 0.12, 0.04, E.mat("#e8c45a"), [0.5, -0.06, 0], { parent: R.key, center: true });
  // ---- karakterler ----
  const me = { shirt: "#e8a33c", hair: "spiky", hairCol: "#2a1d16", seed: 4, skin: "#f2d6b8" };
  E.actor("sen", { ...me, jacket: "#c8242c" });
  E.actor("mud", { shirt: "#f4f1ea", jacket: "#2b2f3a", tie: "#2a5fa8", hair: "part", hairCol: "#5a5a60", glasses: true, seed: 33, skin: "#f6dcc0" });
}

export function frame(f, E) {
  const X = E.X, sh = shotAt(f), { t, d, f0, f1 } = sh, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const C = (p0, l0, v0, p1, l1, v1) => E.camAt(f, [{ f: f0, pos: p0, look: l0, fov: v0 }, { f: f1, pos: p1 || p0, look: l1 || l0, fov: v1 || v0 }], { creep: 0.04 });
  const put = (id, seed, pos, o) => A.push({ id, pos, st: st(seed, o) });
  const pulse = (k, n = 6) => Math.max(0, 1 - Math.abs(f - k) / n);
  const shake = 2.5 * Math.sin(f * 1.7);
  const close = (z = 5.4) => C([NX, -0.42, z + 1.9], [NX, -0.47, 0], 36, [NX, -0.42, z + 1.4]);
  const DAY = { ...ROOM, sun: "#fff1d8", sunI: 0.9, sky: "#cfe0f4", ground: "#8a8a80", hemiI: 0.95, amb: 0.28, top: "#8fb8e8", bot: "#dce8f4", fog: "#cfe0f4", fogNear: 30, fogFar: 140, card: "#f4f1ea", warm: 0 };
  let cam, light = "interior", flash = 0, overlay = null;
  ["s1", "m1", "m2", "note", "key"].forEach((k) => (R[k].visible = false)); R.mon.rotation.y = Math.PI;
  const mud = (o) => put("mud", 33, [BX + 0.55, 0, -0.75], { look: -0.4, ...o });
  const sen = (o) => put("sen", 4, [BX - 0.75, 0, -0.35], { look: 0.5, ...o });
  const wide = () => C([BX - 0.1, 1.8, 3.6], [BX - 0.1, 1.35, -0.6], 52, null, null, 50);
  const senCam = () => C([BX - 0.75, 1.8, 3.0], [BX - 0.75, 1.25, -0.35], 50, null, null, 47), mudCam = () => C([BX + 0.55, 1.8, 2.9], [BX + 0.55, 1.2, -0.75], 50, null, null, 47);

  switch (sh.name) {
    case "hook": mud({ face: "sly", arms: "hang", look: 0 }); cam = mudCam(); overlay = both(title("TEK BİR SORU…", 180, 100, "#ffd86a"), tag("BANKA MÜDÜRÜ")); break;
    case "recapA": R.s1.visible = true; cam = close(); overlay = title("ÖNCEKİ BÖLÜM:\n2 MİLYON YATTI", 175, 84, "#ffffff"); break;
    case "recapB": light = DAY; put("sen", 4, [SX - 1.2 + X.smooth(X.span(t, 0, d)) * 1.4, 0, -1.4], { legs: "walk", phase: t / 7, face: "determined", arms: "hang", look: 0.3 }); cam = C([SX, 1.8, 3.8], [SX, 1.6, -1.6], 54, null, null, 52); overlay = title("SİZ A DEDİNİZ:\nŞUBEYE GİT", 175, 90, "#6aa8ff"); break;
    case "tell": sen({ face: "talk", talk: E.talk(f), arms: "count" }); mud({ face: "neutral", arms: "hang" }); cam = wide(); break;
    case "notes": mud({ face: "neutral", arms: "holdR", prop: { kind: "pen", hand: "r" }, look: -0.2 }); cam = mudCam(); overlay = t > 30 ? title("HİÇ ŞAŞIRMIYOR", 200, 92, "#ffffff") : null; break;
    case "turn": R.mon.rotation.y = Math.PI * (1 - X.smooth(X.span(t, 8, 50))); sen({ face: "think", arms: "hang", look: 0.3 }); mud({ face: "neutral", arms: "present", look: -0.6 }); cam = wide(); break;
    case "desk": R.m1.visible = true; cam = close(5.8); flash = pulse(f0 + 50, 4) * 0.12; break;
    case "date": R.m2.visible = true; cam = close(5.6); overlay = title("TARİH: YARIN?!", 200, 100, "#ff5a4a"); break;
    case "ask": R.mon.rotation.y = 0; mud({ face: t > 30 ? "sly" : "talk", talk: E.talk(f), arms: "whisper", look: -0.5 }); cam = C([BX + 0.45, 1.8, 2.7], [BX + 0.5, 1.15, -0.75], 46, null, null, 42); overlay = tag("BANKA MÜDÜRÜ"); break;
    case "key": R.mon.rotation.y = 0; sen({ face: "nervous", arms: "holdR", prop: { kind: "key", hand: "r" }, sweat: true, tilt: shake * 0.4 }); cam = senCam(); overlay = title("ANAHTAR CEBİNDE", 200, 92, "#ffd86a"); break;
    case "note": R.note.visible = R.key.visible = true; R.key.rotation.z = 0.2 * Math.sin(t / 20); cam = C([NX, 0, 6.0], [NX, -0.05, 0], 36, [NX, 0, 5.6]); break;
    case "ca": case "cb": case "cq": case "cv": R.mon.rotation.y = 0; sen({ face: f >= SF("cq") ? "nervous" : "think", arms: f >= SF("cq") ? "shrug" : "chin", look: f >= SF("cb") ? -0.5 : 0.5 }); mud({ face: "smirk", arms: "hang", look: -0.5 }); cam = C([BX - 0.2, 1.85, 4.0], [BX - 0.2, 1.4, -0.6], 50); overlay = choiceOverlay(f, X, "ANAHTARI VER", "KAYNAĞI SOR"); break;
  }
  const dof = { focus: A.length ? [cam.look[0], 1.4, Math.max(...A.map((a) => a.pos[2]))] : cam.look, amount: A.length ? 3 : 0, range: 2 };
  { const o0 = overlay, cta = followCTA(f, meta.anchors[meta.anchors.length - 1], "YENİ BÖLÜM YARIN 10:00"); overlay = (g, w, h, x) => { if (o0) o0(g, w, h, x); cta(g, w, h, x); }; }
  return { cam, light, dof, actors: A, fx: FX, flash, overlay, focusPt: cam.look };
}
