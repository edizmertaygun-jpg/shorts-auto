// Para dizisi: Kayıp Cüzdan (8. bölüm, hikâyenin 2. bölümü; 7. bölüme oy gelmedi, hikâyeye en iyi giden A seçildi: cüzdanı karakola teslim ettin) — cizgi-short, Türkçe sesli, A/B oylamalı (kurgu)
export const meta = { fps: 30, frames: 1813, anchors: [14, 170, 369, 538, 625, 737, 875, 1118, 1205, 1356, 1455, 1584, 1655] };

const SHOTS = [[0, "hook"], [166, "recap"], [365, "ledger"], [534, "half"], [621, "exact"], [733, "door"], [871, "photo"], [1114, "search"], [1201, "offer"], [1352, "ca"], [1451, "cb"], [1580, "cq"], [1651, "cv"]];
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


const KX = 0, NX = 400; // karakol, yakın çekim
export function build(E) {
  const { S, T, THREE } = E;
  // ---- karakol (kayıp eşya bürosu) ----
  E.ground(T.tiles("#c9ced6", "#bcc2cc", 6), 30, 0.25, [KX, -0.015, 0]);
  S.room({ x: KX, w: 7, d: 6, h: 5, wall: T.plaster("#b8c8d0"), floor: T.tiles("#c9ced6", "#bcc2cc", 6), floorRep: 0.25, window: true, door: false });
  E.label(T.sign("KAYIP EŞYA", { bg: "#22305a", fg: "#ffffff", border: "#1d1622", size: 150 }), 1.8, 0.5, [KX + 1.9, 3.3, -2.95]);
  S.desk(KX + 0.6, -1.6, { col: "#5a3a26" }); S.shelf(KX + 2.6, -2.7, { seed: 5 });
  R.door = S.door(KX - 2.4, -2.95, {});
  R.led3 = E.box(0.5, 0.05, 0.35, E.mat("#e8d9a8"), [KX + 0.4, 0.92, -1.45]);
  R.walletT = E.box(0.24, 0.05, 0.17, E.mat("#7a4a2a"), [KX + 0.95, 0.92, -1.3]);
  R.keyT = E.box(0.2, 0.03, 0.05, E.mat("#8a5a2a"), [KX + 1.25, 0.92, -1.3]);
  // ---- yakın çekim ----
  E.plane(30, 30, E.flat("#2a2438", { fog: false }), [NX, 0, -4], { noink: true, noShadow: true });
  const ledger = (full) => canvasTex(THREE, 900, 760, (c) => {
    c.fillStyle = "#f4efe0"; c.fillRect(0, 0, 900, 760); c.fillStyle = "#22305a"; c.fillRect(0, 0, 900, 110); c.strokeStyle = "#1d1622"; c.lineWidth = 14; c.strokeRect(7, 7, 886, 746);
    c.fillStyle = "#ffffff"; c.font = `900 60px ${ff}`; c.textAlign = "center"; c.fillText("TESLİM DEFTERİ", 450, 78);
    c.textAlign = "left"; c.fillStyle = "#d4c8a8"; for (let i = 0; i < 4; i++) c.fillRect(40, 250 + i * 140, 820, 4);
    for (let i = 0; i < (full ? 4 : 3); i++) { const y = 215 + i * 140, ok = i === 3; c.fillStyle = "#1d1622"; c.font = `900 58px ${ff}`; c.fillText(`${i + 1}. TESLİM`, 60, y);
      c.fillStyle = ok ? "#2e9a4e" : "#c8242c"; c.font = `italic 900 58px ${ff}`; c.fillText(ok ? "TAM ✓" : "YARISI EKSİK", 470, y); }
  });
  R.led0 = E.plane(2.3, 1.95, E.flat("#ffffff", { fog: false, map: ledger(false) }), [NX, 0.4, 0], { noShadow: true, rot: [0, 0, -0.02] });
  R.led1 = E.plane(2.3, 1.95, E.flat("#ffffff", { fog: false, map: ledger(true) }), [NX, 0.4, 0], { noShadow: true, rot: [0, 0, -0.02] });
  R.oldph = E.plane(2.3, 1.95, E.flat("#ffffff", { fog: false, map: canvasTex(THREE, 900, 760, (c) => {
    c.fillStyle = "#efe4c8"; c.fillRect(0, 0, 900, 760); c.strokeStyle = "#1d1622"; c.lineWidth = 12; c.strokeRect(6, 6, 888, 748);
    c.fillStyle = "#c9b48a"; c.fillRect(40, 40, 820, 560); c.fillStyle = "#b8262e"; c.fillRect(40, 40, 820, 70); for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? "#f4efe4" : "#b8262e"; c.beginPath(); c.moveTo(40 + i * 102.5, 110); c.lineTo(91 + i * 102.5, 150); c.lineTo(142 + i * 102.5, 110); c.fill(); }
    c.fillStyle = "#8a6a4a"; c.fillRect(40, 470, 820, 130);
    const person = (x, y, s, shirt, hair) => { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = shirt; c.beginPath(); c.ellipse(0, 120, 70, 110, 0, Math.PI, 0); c.fill(); c.fillRect(-70, 120, 140, 60); c.fillStyle = "#f2d6b8"; c.strokeStyle = "#1d1622"; c.lineWidth = 6; c.beginPath(); c.arc(0, -40, 60, 0, 7); c.fill(); c.stroke(); c.fillStyle = hair; c.beginPath(); c.arc(0, -55, 60, Math.PI, 0); c.fill(); c.fillStyle = "#1d1622"; c.beginPath(); c.arc(-20, -40, 7, 0, 7); c.arc(20, -40, 7, 0, 7); c.fill(); c.restore(); };
    person(610, 330, 1.3, "#3a4a6a", "#8a8a90"); person(300, 420, 0.85, "#e8a33c", "#2a1d16");
    c.save(); c.translate(440, 400); c.rotate(-0.2); c.fillStyle = "#8ac89a"; c.strokeStyle = "#2a5a3a"; c.lineWidth = 5; c.fillRect(-60, -30, 120, 60); c.strokeRect(-60, -30, 120, 60); c.restore();
    c.fillStyle = "#1d1622"; c.font = `italic 900 64px ${ff}`; c.textAlign = "center"; c.fillText("Pazar, on yıl önce", 450, 690); }) }), [NX, 0.4, 0], { noShadow: true, rot: [0, 0, 0.02] });
  R.offer = E.plane(2.4, 1.6, E.flat("#ffffff", { fog: false, map: canvasTex(THREE, 960, 640, (c) => {
    c.fillStyle = "#5a3a26"; c.fillRect(0, 0, 960, 640); c.strokeStyle = "#4a2f1e"; c.lineWidth = 6; for (let i = 0; i < 8; i++) { c.beginPath(); c.moveTo(0, 40 + i * 80); c.lineTo(960, 50 + i * 80); c.stroke(); }
    c.save(); c.translate(270, 330); c.rotate(-0.08); c.fillStyle = "#7a4a2a"; c.strokeStyle = "#1d1622"; c.lineWidth = 10; c.beginPath(); c.roundRect(-170, -120, 340, 240, 30); c.fill(); c.stroke(); c.fillStyle = "#6a3e22"; c.fillRect(-170, -20, 340, 14); c.fillStyle = "#8ac89a"; c.fillRect(-120, -150, 240, 50); c.strokeRect(-120, -150, 240, 50); c.restore();
    c.save(); c.translate(690, 330); c.rotate(0.1); c.strokeStyle = "#1d1622"; c.lineWidth = 10; c.fillStyle = "#b8743a"; c.beginPath(); c.arc(-110, 0, 70, 0, 7); c.fill(); c.stroke(); c.fillStyle = "#5a3a26"; c.beginPath(); c.arc(-110, 0, 30, 0, 7); c.fill(); c.stroke();
    c.fillStyle = "#b8743a"; c.fillRect(-45, -18, 220, 36); c.strokeRect(-45, -18, 220, 36); c.fillRect(120, 18, 26, 50); c.strokeRect(120, 18, 26, 50); c.fillRect(70, 18, 26, 36); c.strokeRect(70, 18, 26, 36); c.fillStyle = "#7a4a20"; c.beginPath(); c.arc(40, -5, 8, 0, 7); c.arc(-130, 30, 10, 0, 7); c.fill(); c.restore();
    c.fillStyle = "#ffffff"; c.font = `900 56px ${ff}`; c.textAlign = "center"; c.lineWidth = 10; c.strokeStyle = "#1d1622"; c.strokeText("20.000 ₺", 270, 90); c.fillText("20.000 ₺", 270, 90); c.strokeText("ESKİ DÜKKÂN", 690, 90); c.fillText("ESKİ DÜKKÂN", 690, 90); }) }), [NX, 0.4, 0], { noShadow: true });
  // ---- karakterler ----
  E.actor("sen", { shirt: "#e8a33c", hair: "spiky", hairCol: "#2a1d16", seed: 4, skin: "#f2d6b8", jacket: "#c8242c" });
  E.actor("kom", { shirt: "#9ab8d8", jacket: "#22305a", hat: "police", hatCol: "#22305a", buttons: "#e8c45a", moustache: "#3a2a20", seed: 41, skin: "#e9c3a0", build: "stout" });
  E.actor("nuri", { shirt: "#e9e4d8", jacket: "#5a4a3a", hat: "fedora", hatCol: "#4a3a30", hair: "short", hairCol: "#d8d8de", moustache: "#e0e0e6", glasses: true, seed: 71, skin: "#ecc8a8" });
  E.actor("torun", { shirt: "#3f8a6a", jacket: "#2a5a4a", hair: "long", hairCol: "#3a2418", seed: 52, skin: "#f2d6b8" });
}

export function frame(f, E) {
  const X = E.X, sh = shotAt(f), { t, d, f0, f1 } = sh, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const C = (p0, l0, v0, p1, l1, v1) => E.camAt(f, [{ f: f0, pos: p0, look: l0, fov: v0 }, { f: f1, pos: p1 || p0, look: l1 || l0, fov: v1 || v0 }], { creep: 0.04 });
  const put = (id, seed, pos, o) => A.push({ id, pos, st: st(seed, o) });
  let cam, light = "interior", flash = 0, overlay = null;
  ["led0", "led1", "oldph", "offer"].forEach((k) => (R[k].visible = false));
  R.keyT.visible = f >= SF("offer");
  const WAL = { kind: "money", hand: "r" };
  const kom = (o, pos = [KX + 0.4, 0, -2.45]) => put("kom", 41, pos, { look: 0.3, ...o });
  const sen = (o, pos = [KX - 0.7, 0, -0.3]) => put("sen", 4, pos, { look: 0.4, ...o });
  const nuri = (o, pos = [KX - 1.3, 0, -1.2]) => put("nuri", 71, pos, { look: 0.5, ...o });
  const torun = (o, pos = [KX - 2.0, 0, -1.6]) => put("torun", 52, pos, { look: 0.5, ...o });
  const docCam = () => C([NX, 0.05, 7.4], [NX, 0.05, 0], 34, [NX, 0.05, 6.9]);
  const komCam = () => C([KX + 0.3, 1.95, 1.6], [KX + 0.4, 1.55, -2.45], 46, null, null, 42);
  const wide = () => C([KX - 0.4, 1.95, 4.2], [KX - 0.3, 1.4, -1.2], 54, null, null, 51);

  switch (sh.name) {
    case "hook": if (t < 70) { kom({ face: "think", arms: "hang", look: 0 }); sen({ face: "neutral", arms: "hang" }); cam = wide(); overlay = title("CÜZDANI\nKARAKOLA VERDİN", 170, 86, "#ffffff"); }
      else { kom({ face: "laugh", arms: "hip", look: 0.2 }); cam = komCam(); overlay = both(tag("KOMİSER"), title("KOMİSER\nGÜLDÜ!", 175, 104, "#ffd86a")); } break;
    case "recap": { const k = X.smooth(X.span(t, 0, 120)); sen({ face: "determined", arms: "holdR", prop: WAL, legs: k < 1 ? "walk" : undefined, phase: t / 7, look: 0.3 }, [KX - 2.0 + 1.3 * k, 0, -0.3]); kom({ face: "neutral", arms: "hang", look: -0.4 }); cam = wide(); overlay = title(t < 100 ? "ÖNCEKİ BÖLÜM:\nKAYIP CÜZDAN" : "İÇİNDE SENİN\nFOTOĞRAFIN", 170, 86, t < 100 ? "#ffd86a" : "#ffffff"); } break;
    case "ledger": if (t < 60) { kom({ face: "talk", talk: E.talk(f), arms: "point", look: 0.4 }); cam = komCam(); overlay = tag("KOMİSER"); }
      else { R.led0.visible = true; cam = docCam(); overlay = both(tag("KOMİSER"), title("BU AY\nDÖRDÜNCÜ KEZ!", 175, 92, "#ff5a4a")); } break;
    case "half": R.led0.visible = true; cam = C([NX, 0.05, 6.9], [NX, 0.05, 0], 34, [NX, 0.05, 6.4]); overlay = title("PARANIN\nYARISI EKSİK", 175, 92, "#ff5a4a"); break;
    case "exact": R.led1.visible = true; cam = docCam(); overlay = title("KURUŞU\nKURUŞUNA!", 175, 100, "#6ae08a"); break;
    case "door": { const k = X.smooth(X.span(t, 10, 110)); nuri({ face: "neutral", arms: "hang", legs: k < 1 ? "walk" : undefined, phase: t / 9, look: 0.6 }, [KX - 2.4 + 1.1 * k, 0, -2.2 + 1.0 * k]); torun({ face: "neutral", arms: "hang", legs: k < 1 ? "walk" : undefined, phase: t / 8, look: 0.6 }, [KX - 2.9 + 0.9 * k, 0, -2.4 + 0.8 * k]); sen({ face: "shock", arms: "hang", look: -0.7 }, [KX - 0.55, 0, -0.2]);
      cam = C([KX - 0.6, 1.9, 4.0], [KX - 1.2, 1.4, -1.4], 52, null, null, 49); overlay = title("YAŞLI BİR ADAM\nVE TORUNU", 170, 86, "#ffd86a"); } break;
    case "photo": if (t < 110) { nuri({ face: t > 20 ? "talk" : "happy", talk: E.talk(f), arms: "present", look: 0.4 }); cam = C([KX - 1.15, 1.8, 1.8], [KX - 1.25, 1.35, -1.2], 46, null, null, 42); overlay = both(tag("NURİ BEY"), title("ON YIL ÖNCE…", 175, 96, "#ffffff")); }
      else { R.oldph.visible = true; cam = docCam(); overlay = title("O ÇOCUK\nSENDİN!", 175, 100, "#ff5a4a"); } break;
    case "search": nuri({ face: "happy", arms: "hang", look: 0.6 }); torun({ face: "happy", arms: "hang", look: 0.4 }); sen({ face: "wow", arms: "hang", look: -0.6 }, [KX + 0.1, 0, -0.5]); cam = wide(); overlay = title("YILLARDIR\nSENİ ARIYORMUŞ", 170, 86, "#ffd86a"); break;
    case "offer": if (t < 70) { nuri({ face: "talk", talk: E.talk(f), arms: "present", look: 0.6 }, [KX - 0.4, 0, -0.9]); cam = C([KX - 0.3, 1.8, 2.2], [KX - 0.4, 1.35, -0.9], 46, null, null, 42); overlay = both(tag("NURİ BEY"), title("BİRİNİ SEÇ\nEVLAT", 175, 96, "#ffd86a")); }
      else { R.offer.visible = true; cam = docCam(); overlay = both(tag("NURİ BEY"), title("PARA MI,\nANAHTAR MI?", 175, 92, "#ffffff")); } break;
    case "ca": case "cb": case "cq": case "cv": nuri({ face: "smile", arms: "hang", look: 0.6 }, [KX - 1.2, 0, -1.4]); sen({ face: f >= SF("cq") ? "nervous" : "think", arms: "chin", look: f >= SF("cb") ? -0.5 : 0.5 }, [KX + 0.1, 0, -0.6]); cam = C([KX - 0.4, 1.9, 4.0], [KX - 0.4, 1.4, -1.0], 50); overlay = choiceOverlay(f, X, "20 BİN LİRAYI AL", "DÜKKÂNI AL"); break;
  }
  const dof = { focus: A.length ? [cam.look[0], 1.4, Math.max(...A.map((a) => a.pos[2]))] : cam.look, amount: A.length ? 3 : 0, range: 2 };
  { const o0 = overlay, cta = followCTA(f, meta.anchors[meta.anchors.length - 1], "YENİ BÖLÜM YARIN 10:00"); overlay = (g, w, h, x) => { if (o0) o0(g, w, h, x); cta(g, w, h, x); }; }
  return { cam, light, dof, actors: A, fx: FX, flash, overlay, focusPt: cam.look };
}
