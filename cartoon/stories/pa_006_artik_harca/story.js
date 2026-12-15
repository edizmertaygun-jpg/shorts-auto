// Para dizisi: Yanlış Havale (6. bölüm, hikâyenin finali; 5. bölümün oyları okunamadı; B seçildi: zarfı açmadan annene götürdün) — cizgi-short, Türkçe sesli, A/B oylamalı (kurgu)
export const meta = { fps: 30, frames: 1857, anchors: [14, 148, 406, 493, 631, 739, 864, 967, 1041, 1196, 1349, 1487, 1628, 1699] };

const SHOTS = [[0, "hook"], [144, "recap"], [402, "open"], [489, "letter"], [627, "quarrel"], [735, "sign"], [860, "door"], [963, "hug"], [1037, "aunt"], [1192, "phone"], [1345, "ca"], [1483, "cb"], [1624, "cq"], [1695, "cv"]];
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
const HX = 100, NX = 400; // annenin salonu, yakın çekim
export function build(E) {
  const { S, T, THREE } = E;
  // ---- annenin salonu ----
  E.ground(T.planks("#9a6a42"), 30, 0.35, [HX, -0.015, 0]);
  S.room({ x: HX, w: 8, d: 6, h: 3.6, wall: T.wallpaper("#e8d2b0", "#dcc29c", "stripe"), floor: T.planks("#9a6a42"), floorRep: 0.35, window: true, door: true });
  S.rug(HX + 0.3, -0.6, 4, 2.6, "#a8343e");
  // kanepe
  E.box(2.6, 0.5, 0.9, E.mat("#4a6a8a"), [HX + 1.6, 0, -2.4]); E.box(2.6, 0.8, 0.25, E.mat("#3e5a78"), [HX + 1.6, 0.4, -2.85]);
  for (const s of [-1, 1]) E.box(0.25, 0.75, 0.9, E.mat("#3e5a78"), [HX + 1.6 + s * 1.3, 0, -2.4]);
  S.frame(HX + 1.6, 2.4, -2.96, { w: 1.2, h: 0.8 });
  S.hangLamp(HX + 0.3, 3.6, -0.6, { col: "#c8742c" });
  const l2 = new THREE.PointLight(0xffe0b0, 6, 8, 1.4); l2.position.set(HX - 1.0, 2.4, 1.2); E.scene.add(l2);
  // ---- yakın çekim ----
  E.plane(30, 30, E.flat("#2a2438", { fog: false }), [NX, 0, -4], { noink: true, noShadow: true });
  R.s1 = E.plane(1.3, 2.38, E.flat("#ffffff", { map: screenTex(THREE, (c) => { c.fillStyle = "#22305a"; c.fillRect(28, 70, 544, 130); c.fillStyle = "#ffffff"; c.font = `900 50px ${ff}`; c.fillText("BANKA", 300, 150); c.fillStyle = "#5a6070"; c.font = `800 40px ${ff}`; c.fillText("Gelen havale", 300, 300); c.fillStyle = "#2e9a4e"; c.font = `900 84px ${ff}`; c.fillText("+2.000.000", 300, 420); c.fillText("TL", 300, 520); c.fillStyle = "#5a6070"; c.font = `800 38px ${ff}`; c.fillText("AÇIKLAMA:", 300, 640); c.fillStyle = "#b8202a"; c.font = `900 50px ${ff}`; c.fillText("Sakın harcama.", 300, 710); }), fog: false, transparent: true }), [NX, 0.15, 0], { noShadow: true, noink: true });
  R.s2 = E.plane(1.3, 2.38, E.flat("#ffffff", { map: screenTex(THREE, (c) => { c.fillStyle = "#22305a"; c.fillRect(28, 70, 544, 130); c.fillStyle = "#ffffff"; c.font = `900 50px ${ff}`; c.fillText("BANKA", 300, 150); c.fillStyle = "#5a6070"; c.font = `800 40px ${ff}`; c.fillText("Havale detayı", 300, 300); c.fillStyle = "#2e9a4e"; c.font = `900 84px ${ff}`; c.fillText("+2.000.000", 300, 420); c.fillText("TL", 300, 520); c.fillStyle = "#5a6070"; c.font = `800 38px ${ff}`; c.fillText("AÇIKLAMA:", 300, 640); c.fillStyle = "#2e9a4e"; c.font = `900 50px ${ff}`; c.fillText("Artık", 300, 715); c.fillText("harcayabilirsin.", 300, 780); }), fog: false, transparent: true }), [NX, 0.15, 0], { noShadow: true, noink: true });
  R.letter = E.plane(2.0, 2.6, E.flat("#ffffff", { fog: false, map: canvasTex(THREE, 800, 1040, (c) => {
    c.fillStyle = "#f4ead0"; c.fillRect(0, 0, 800, 1040); c.fillStyle = "#e0d2b0"; for (let i = 0; i < 12; i++) c.fillRect(40, 170 + i * 72, 720, 4);
    c.strokeStyle = "#8a6a4a"; c.lineWidth = 14; c.strokeRect(7, 7, 786, 1026); c.fillStyle = "#6a5a4a"; c.font = `800 44px ${ff}`; c.textAlign = "center"; c.fillText("1994", 400, 110);
    c.save(); c.translate(400, 330); c.rotate(-0.04); c.fillStyle = "#2a3a8a"; c.font = `italic 900 70px ${ff}`; c.fillText("Teyzeciğim,", 0, -110); c.fillText("çok özledim.", 0, -10); c.fillText("Gururuma", 0, 100); c.fillText("yenildim.", 0, 195); c.fillStyle = "#b8202a"; c.font = `italic 900 120px ${ff}`; c.fillText("Affet.", 0, 590); c.restore();
  }) }), [NX, 0.1, 0], { noShadow: true, rot: [0, 0, -0.02] });
  R.sign = E.plane(2.4, 1.7, E.flat("#ffffff", { fog: false, map: canvasTex(THREE, 900, 640, (c) => {
    c.fillStyle = "#f4efe4"; c.fillRect(0, 0, 900, 640); c.strokeStyle = "#1d1622"; c.lineWidth = 12; c.strokeRect(6, 6, 888, 628);
    c.fillStyle = "#5a6070"; c.font = `800 46px ${ff}`; c.textAlign = "center"; c.fillText("Çocukluk defterin", 450, 90);
    c.strokeStyle = "#2a3a8a"; c.lineWidth = 9; c.lineCap = "round"; c.fillStyle = "#2a3a8a"; c.font = `italic 900 86px ${ff}`; for (let r = 0; r < 2; r++) { const y0 = 210 + r * 130; c.save(); c.translate(450, y0); c.rotate(-0.05); c.fillText("Saniye K.", 0, 0); c.restore(); c.beginPath(); c.moveTo(220, y0 + 30); c.lineTo(690, y0 + 18); c.stroke(); }
  }) }), [NX, 0.1, 0], { noShadow: true });
  // ---- karakterler ----
  E.actor("sen", { shirt: "#e8a33c", hair: "spiky", hairCol: "#2a1d16", seed: 4, skin: "#f2d6b8", jacket: "#c8242c" });
  E.actor("anne", { shirt: "#3f8a6a", jacket: "#5a3a2a", hair: "bun", hairCol: "#6a5a50", seed: 33, skin: "#eac8a8" });
  E.actor("teyze", { shirt: "#6a4a8a", jacket: "#3a2a4a", hair: "bun", hairCol: "#d8d8de", glasses: true, seed: 81, skin: "#f0d2b6" });
}

export function frame(f, E) {
  const X = E.X, sh = shotAt(f), { t, d, f0, f1 } = sh, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const C = (p0, l0, v0, p1, l1, v1) => E.camAt(f, [{ f: f0, pos: p0, look: l0, fov: v0 }, { f: f1, pos: p1 || p0, look: l1 || l0, fov: v1 || v0 }], { creep: 0.04 });
  const put = (id, seed, pos, o) => A.push({ id, pos, st: st(seed, o) });
  let cam, light = "interior", flash = 0, overlay = null;
  ["s1", "s2", "letter", "sign"].forEach((k) => (R[k].visible = false));
  const anne = (o, pos = [HX - 0.3, 0, -1.2]) => put("anne", 33, pos, { look: 0.4, ...o });
  const tz = (o, pos = [HX - 1.9, 0, -2.2]) => put("teyze", 81, pos, { look: 0.4, ...o });
  const sen = (o, pos = [HX + 0.7, 0, -0.8]) => put("sen", 4, pos, { look: -0.5, ...o });
  const docCam = () => C([NX, 0.1, 7.6], [NX, 0.05, 0], 34, [NX, 0.1, 7.0]);
  const phoneCam = () => C([NX, -0.05, 7.8], [NX, -0.1, 0], 36, [NX, -0.05, 7.3]);
  const two = () => C([HX + 0.2, 1.85, 3.4], [HX + 0.2, 1.35, -1.0], 50, null, null, 47);

  switch (sh.name) {
    case "hook": if (t < 70) { const k = X.smooth(X.span(t, 0, 60)); sen({ face: "nervous", arms: "holdR", prop: { kind: "letter", hand: "r" }, legs: t < 60 ? "walk" : undefined, phase: t / 7, look: -0.8 }, [HX + 1.25 - 0.6 * k, 0, -0.8]); anne({ face: "neutral", arms: "hang" }); cam = two(); overlay = title("ZARFI ANNENE\nGÖTÜRDÜN", 170, 90, "#ffffff"); }
      else { anne({ face: "sad", arms: "holdR", prop: { kind: "letter", hand: "r" }, look: 0.2 }, [HX - 0.3, 0, -1.0]); cam = C([HX - 0.3, 1.8, 2.3], [HX - 0.3, 1.3, -1.0], 46, null, null, 42); overlay = both(tag("ANNEN"), title("30 YILLIK\nSIR!", 180, 104, "#ff5a4a")); } break;
    case "recap": if (t < 125) { R.s1.visible = true; cam = phoneCam(); overlay = title("ÖNCEKİ BÖLÜM:\n2 MİLYON MİRAS", 175, 84, "#ffffff"); }
      else { sen({ face: "think", arms: "holdR", prop: { kind: "letter", hand: "r" }, look: -0.6 }); anne({ face: "neutral", arms: "hang" }); cam = two(); overlay = title("ZARFI AÇMADAN\nANNENE VERDİN", 175, 84, "#ffd86a"); } break;
    case "open": anne({ face: "nervous", arms: "hold", prop: { kind: "letter", hand: "r" }, look: 0.2, tilt: 1.2 * Math.sin(t * 1.6) }, [HX - 0.3, 0, -1.0]); cam = C([HX - 0.3, 1.75, 2.1], [HX - 0.3, 1.25, -1.0], 44, null, null, 40); overlay = both(tag("ANNEN"), title("TİTREYEN\nELLER", 180, 100, "#ffffff")); break;
    case "letter": R.letter.visible = true; cam = C([NX, 0.3, 7.2], [NX, 0.25, 0], 34, [NX, 0.3, 6.5]); overlay = title("HİÇ GÖNDERİLMEMİŞ\nBİR MEKTUP", 175, 78, "#ffd86a"); break;
    case "quarrel": anne({ face: "sad", arms: "hang", look: 0.3 }, [HX - 0.3, 0, -1.0]); sen({ face: "sad", arms: "hang", look: -0.6 }, [HX + 0.8, 0, -0.9]); cam = two(); overlay = both(tag("ANNEN"), title("TEYZESİNE\nKÜSMÜŞ", 175, 96, "#ffffff")); break;
    case "sign": R.sign.visible = true; cam = docCam(); overlay = title(t < 50 ? "O İMZA…" : "ONU UNUTMAMAK\nİÇİN", 175, 88, "#ffd86a"); break;
    case "door": tz({ face: "smile", arms: "hang", look: 0.2 }, [HX - 2.4, 0, -2.5]); anne({ face: "shock", arms: "hang", look: -0.6 }, [HX - 1.0, 0, -1.4]); cam = C([HX - 1.6, 1.85, 2.6], [HX - 1.7, 1.35, -2.0], 48, null, null, 44); overlay = title("KAPIDA\nBÜYÜK TEYZEN", 170, 92, "#ffd86a"); break;
    case "hug": tz({ face: "happy", arms: "reach", look: 0.9 }, [HX - 1.45, 0, -1.6]); anne({ face: "happy", arms: "reach", look: -0.9 }, [HX - 0.75, 0, -1.55]); cam = C([HX - 1.1, 1.8, 2.4], [HX - 1.1, 1.3, -1.6], 46, null, null, 42); overlay = title("SIMSIKI\nSARILDILAR", 175, 96, "#ffffff"); FX.push({ kind: "hearts", pos: [HX - 1.1, 2.55, -1.5], size: 0.8, t: t / 30 }); break;
    case "aunt": tz({ face: "talk", talk: E.talk(f), arms: "present", look: 0.4 }, [HX - 0.9, 0, -0.9]); cam = C([HX - 0.85, 1.8, 2.7], [HX - 0.85, 1.25, -0.9], 44, null, null, 40); overlay = both(tag("BÜYÜK TEYZE"), title(t < 70 ? "PARA SİZİN" : "AİLEMİ GERİ\nİSTEDİM", 180, 96, "#ffd86a")); break;
    case "phone": R.s2.visible = true; cam = phoneCam(); overlay = title(t < 85 ? "ERTESİ SABAH…" : "ARTIK\nHARCAYABİLİRSİN!", 175, t < 85 ? 96 : 84, t < 85 ? "#ffffff" : "#6ae08a"); break;
    case "ca": case "cb": case "cq": case "cv": sen({ face: f >= SF("cq") ? "grin" : "think", arms: f >= SF("cq") ? "shrug" : "chin", look: f >= SF("cb") ? -0.5 : 0.5 }, [HX + 0.4, 0, -0.7]); anne({ face: "happy", arms: "hang", look: 0.5 }, [HX - 0.6, 0, -2.0]); tz({ face: "happy", arms: "hang", look: 0.5 }, [HX - 1.3, 0, -2.3]); cam = C([HX - 0.3, 1.85, 4.2], [HX - 0.3, 1.4, -1.0], 50); overlay = choiceOverlay(f, X, "KAYIP CÜZDAN", "GİZEMLİ TEKLİF"); break;
  }
  const dof = { focus: A.length ? [cam.look[0], 1.4, Math.max(...A.map((a) => a.pos[2]))] : cam.look, amount: A.length ? 3 : 0, range: 2 };
  { const o0 = overlay, cta = followCTA(f, meta.anchors[meta.anchors.length - 1], "YENİ BÖLÜM YARIN 10:00"); overlay = (g, w, h, x) => { if (o0) o0(g, w, h, x); cta(g, w, h, x); }; }
  return { cam, light, dof, actors: A, fx: FX, flash, overlay, focusPt: cam.look };
}
