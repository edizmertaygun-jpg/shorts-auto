// The man who sold the Eiffel Tower (Victor Lustig, 1925) — cizgi-short, Türkçe sesli (46.7 s)
export const meta = { fps: 30, frames: 1401, anchors: [15, 87, 141, 176, 267, 344, 442, 492, 591, 684, 762, 859, 938, 1045, 1149, 1235, 1319, 1352] };

const SHOTS = [[0, "hook"], [138, "read"], [262, "costly"], [340, "temp"], [438, "idea"], [488, "letters"], [586, "hotel"], [680, "official"], [758, "poisson"],
  [856, "pays"], [934, "grab"], [985, "train"], [1042, "embar"], [1146, "return"], [1232, "police"], [1316, "final"]];
const shotAt = (f) => { let i = 0; while (i < SHOTS.length - 1 && f >= SHOTS[i + 1][0]) i++; return { i, name: SHOTS[i][1], f0: SHOTS[i][0], t: f - SHOTS[i][0] }; };

const RX = -200, SX = 200, TX = 400, PX = -400, NX = 600; // oda, süit, istasyon, karakol, gazete
let R = {};

const nameCard = (title, sub) => (g, w, h) => {
  const k = w / 1080, x = 70 * k, y = 1390 * k, pw = Math.max(430, 40 + title.length * 34) * k;
  g.save(); g.fillStyle = "rgba(20,14,24,.88)"; g.beginPath(); g.roundRect(x, y, pw, 112 * k, 22 * k); g.fill();
  g.fillStyle = "#ffcf4a"; g.fillRect(x, y, 10 * k, 112 * k);
  g.font = `900 ${46 * k}px CizgiFont, Nunito, sans-serif`; g.fillStyle = "#fff"; g.textBaseline = "middle"; g.fillText(title, x + 34 * k, y + 40 * k);
  g.font = `700 ${30 * k}px CizgiFont, Nunito, sans-serif`; g.fillStyle = "#ffcf4a"; g.fillText(sub, x + 34 * k, y + 82 * k); g.restore();
};

export function build(E) {
  const { S, T, THREE } = E;
  // ---- Paris (x = 0) ----
  E.ground(T.grass("#86b860"), 320, 0.2);
  S.street({ len: 160, width: 9, z: -4 });
  S.row(-60, -20, -12, { seed: 4 }); S.row(20, 60, -12, { seed: 8 });
  const em = E.mat("#7a4a32"), tower = E.group(null, [0, 0, -70]); R.tower = tower; tower.scale.setScalar(1.4);
  for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const leg = E.box(1.6, 22, 1.6, em, [sx * 6, 0, sz * 6], { parent: tower }); leg.rotation.set(-sz * 0.26, 0, sx * 0.26); leg.position.set(sx * 3.2, 10, sz * 3.2); }
  E.box(9, 1.2, 9, em, [0, 18, 0], { parent: tower }); E.cyl(1.4, 3.6, 22, em, [0, 18.5, 0], { parent: tower, seg: 4 });
  E.box(4.2, 1, 4.2, em, [0, 30, 0], { parent: tower }); E.cyl(0.4, 1.4, 14, em, [0, 31, 0], { parent: tower, seg: 4 });
  R.sold = E.label(T.sign("SATILDI!", { bg: "#b8262e", fg: "#ffffff", border: "#ffffff", size: 190 }), 17, 5.2, [0, 13, -62]);
  R.temp = E.label(T.sign("20 YIL DAYANSIN DİYE YAPILDI", { bg: "#f4efe4", fg: "#b8262e", border: "#2b2633", size: 80 }), 22, 3.4, [0, 6.5, -62.2]);
  R.hotel = S.building(-15, -9, { w: 12, d: 8, floors: 3, fh: 3.4, wall: "#eadfc4", roof: "#5a6b8a", win: "#7fb2d8", cols: 5 });
  E.label(T.sign("HOTEL DE CRILLON", { bg: "#2b2633", fg: "#ffd86a", border: "#ffd86a", size: 120 }), 6.2, 0.9, [-15, 4.6, -4.95]);
  for (const x of [-9, 9, 14]) { S.tree(x, -8.2, { s: 1.0 }); S.lamp(x + 2.4, -7.6); }
  S.hills({ z: -110, col: "#8cbf6a" }); S.clouds({ n: 7, z: -130, y: 50 });
  // ---- Lustig'in odası (x = RX) ----
  S.room({ x: RX, w: 7, d: 6, h: 3.6, wall: T.wallpaper("#3f5f8a", "#37557d", "stripe"), floor: T.planks("#a8743f"), floorRep: 0.4, window: true, door: false });
  S.desk(RX, -1.4, { col: "#6b4428" }); S.hangLamp(RX, 3.6, -1.4, { col: "#c9a24a", i: 8 });
  S.rug(RX, 0.5, 4, 2.6, "#7a2a30");
  // ---- süit (x = SX) ----
  S.room({ x: SX, w: 11, d: 8, h: 4.4, wall: T.wallpaper("#7a2a30", "#6e252b", "diamond"), floor: T.planks("#a8743f"), floorRep: 0.4, window: false, door: false });
  S.table(SX, -0.4, { w: 5.4, d: 1.5, cloth: "#f4efe4" }); S.hangLamp(SX, 4.4, -0.4, { col: "#c9a24a", i: 8 });
 
  S.frame(SX - 3.6, 2.6, -3.95, { w: 1.4, h: 1.05, kind: "landscape" }); S.frame(SX + 3.6, 2.6, -3.95, { w: 1.4, h: 1.05, kind: "portrait" });
  E.label(T.sign("POSTA BAKANLIĞI", { bg: "#2b2633", fg: "#ffd86a", border: "#ffd86a", size: 120 }), 3.6, 0.55, [SX, 3.35, -3.93]);
  S.rug(SX, 0.2, 7, 4.6, "#3f5f8a");
  // ---- istasyon (x = TX) ----
  E.ground(T.cobble ? T.cobble() : T.dirt(), 200, 0.3, [TX, -0.03, 0]);
  const tr = E.group(null, [TX + 0, 0, -3.2]); R.train = tr; const tm = E.mat("#2f5f6a");
  E.box(11, 3.4, 2.8, tm, [0, 0.5, 0], { parent: tr }); E.box(11.2, 0.4, 3, E.mat("#2b2633"), [0, 3.9, 0], { parent: tr });
  for (let i = 0; i < 4; i++) E.box(1.4, 1.2, 0.06, E.mat("#bfe6ff"), [-4 + i * 2.7, 2.3, 1.43], { parent: tr });
  E.cyl(0.55, 0.55, 0.4, E.mat("#2b2633"), [-4, 0.55, 1.4], { parent: tr, rot: [Math.PI / 2, 0, 0] }); E.cyl(0.55, 0.55, 0.4, E.mat("#2b2633"), [4, 0.55, 1.4], { parent: tr, rot: [Math.PI / 2, 0, 0] });
  E.label(T.sign("WIEN", { bg: "#f4efe4", fg: "#2b2633", border: "#2b2633", size: 170 }), 2.6, 0.9, [TX, 3.2, -1.74]);
  E.box(30, 0.3, 3, E.mat("#9a8a74"), [TX, 0, 0.6]); S.lamp(TX - 6, 2.4, { on: true }); S.lamp(TX + 6, 2.4, { on: true });
  S.hills({ z: -60, col: "#8cbf6a" });
  // ---- karakol (x = PX) ----
  S.room({ x: PX, w: 8, d: 6, h: 3.6, wall: T.wallpaper("#5a6a6a", "#4e5d5d", "stripe"), floor: T.tiles("#d9d2c0", "#8a8478", 10), floorRep: 0.25, window: false, door: true });
  S.desk(PX + 0.4, -1.8, { col: "#5a3a22" }); S.hangLamp(PX, 3.6, -1.2, { col: "#2f4a3a", i: 9 });
  E.label(T.sign("POLİS", { bg: "#22305a", fg: "#ffffff", border: "#e8c45a", size: 150 }), 2.6, 0.85, [PX, 2.6, -2.93]);
  // ---- gazete insert (x = NX) ----
  const bc = document.createElement("canvas"); bc.width = bc.height = 512; const bg = bc.getContext("2d");
  bg.fillStyle = "#ffcf4a"; bg.fillRect(0, 0, 512, 512); bg.fillStyle = "#ffb43a";
  for (let i = 0; i < 24; i++) { const a = (i / 24) * Math.PI * 2; bg.beginPath(); bg.moveTo(256, 256); bg.lineTo(256 + 600 * Math.cos(a), 256 + 600 * Math.sin(a)); bg.lineTo(256 + 600 * Math.cos(a + 0.13), 256 + 600 * Math.sin(a + 0.13)); bg.fill(); }
  const btex = new THREE.CanvasTexture(bc); btex.colorSpace = THREE.SRGBColorSpace;
  E.plane(30, 30, E.flat("#ffffff", { map: btex, fog: false }), [NX, 0, -6], { noink: true, noShadow: true });
  R.paper = E.plane(2.3, 3.07, E.flat("#ffffff", { map: T.newspaper("EYFEL KULESİ\nÇOK MU PAHALI?", { paper: "LE JOURNAL", date: "1925", col: "#b8262e" }), side: THREE.DoubleSide, fog: false }), [NX, 0, 0], { noShadow: true });
  // ---- karakterler ----
  E.actor("lus", { skin: "#f2d6b8", shirt: "#f4f1ea", jacket: "#2b2633", tie: "#b8262e", hat: "fedora", hatCol: "#3a3a44", moustache: "#2a1d16", seed: 5, build: "adult" });
  E.actor("poi", { skin: "#e9c3a0", shirt: "#8c6a3a", apron: "#5a4a3a", hat: "beret", hatCol: "#2b2633", moustache: "#4a3322", build: "stout", seed: 9 });
  const sh = ["#3f6fb5", "#8c3b4a", "#5d7a3a", "#b5653f", "#7b5ac9", "#c2843a"], hh = ["bowler", "cap", "fedora", "tophat", "cap", "bowler"];
  for (let i = 0; i < 6; i++) E.actor("d" + i, { shirt: sh[i], jacket: i % 2 ? "#4a4a55" : null, hat: hh[i], hatCol: ["#3a3a44", "#5a4a3a", "#2b2633"][i % 3], moustache: i % 3 === 0 ? "#2a1d16" : null, seed: 20 + i, build: i % 2 ? "stout" : "adult", skin: ["#f6dcc0", "#e9c3a0", "#d9a98a"][i % 3] });
  for (let i = 0; i < 4; i++) E.actor("c" + i, { shirt: sh[(i + 2) % 6], dress: i % 2 ? sh[i] : null, hair: i % 2 ? "long" : "short", hairCol: "#2a1d16", hat: i === 2 ? "bowler" : null, seed: 60 + i });
  E.actor("cop", { shirt: "#22305a", pants: "#1d2238", hat: "police", buttons: "#e8c45a", moustache: "#3a2a20", seed: 41, skin: "#e9c3a0" });
  E.actor("cop2", { shirt: "#22305a", pants: "#1d2238", hat: "police", buttons: "#e8c45a", seed: 43, skin: "#f6dcc0", build: "stout" });
}

export function frame(f, E) {
  const X = E.X, sh = shotAt(f), t = sh.t, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  let cam, light = "day", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  R.sold.visible = false; R.temp.visible = false;
  const pulse = (f0, n = 6) => Math.max(0, 1 - Math.abs(f - f0) / n);
  const lusIdle = (o = {}) => ({ id: "lus", ...o });

  switch (sh.name) {
    case "hook": {
      R.sold.visible = f >= 70;
      const k = X.span(f, 0, 40);
      cam = E.camAt(f, [{ f: 0, pos: [2.0, 1.3, 7.5], look: [0, 16, -70], fov: 60 }, { f: 138, pos: [1.0, 1.5, 5.2], look: [0, 14, -70], fov: 56 }]);
      A.push({ id: "lus", pos: [1.0 + 0.3 * k, 0, -1.6], st: st(5, { face: f < 70 ? "smug" : "grin", arms: f < 70 ? "hip" : "present", look: 0.4 }) });
      if (f >= 70) FX.push({ kind: "stars", pos: [0.4, 2.6, -1.4], size: 0.9, t: (f - 70) / 30 });
      focusPt = [0, 0, -2]; dof = { focus: [0, 1.5, -1.6], amount: 6 };
      flash = pulse(70, 5) * 0.6;
      break;
    }
    case "read": {
      light = "interior";
      A.push({ id: "lus", pos: [RX - 0.2, 0, -0.7], st: st(5, { legs: "stand", face: f < 200 ? "think" : "smug", arms: "hold", look: -0.5, prop: { kind: "paper", hand: "r" } }) });
      cam = E.camAt(f, [{ f: 138, pos: [RX + 0.8, 1.6, 3.0], look: [RX - 0.2, 1.4, -0.7], fov: 42 }, { f: 262, pos: [RX + 0.3, 1.55, 2.3], look: [RX - 0.2, 1.4, -0.7], fov: 40 }]);
      dof = { focus: [RX - 0.2, 1.4, -0.7], amount: 7 };
      overlay = f >= 176 ? nameCard("Victor Lustig", "dolandırıcı") : null;
      break;
    }
    case "costly": {
      light = "day";
      R.paper.position.set(NX, 0, 0); R.paper.rotation.set(0, 0, Math.sin(t / 24) * 0.04);
      const s = 0.85 + 0.02 * Math.sin(t / 12) + X.span(f, 262, 300) * 0.04; R.paper.scale.setScalar(s);
      cam = E.camAt(f, [{ f: 262, pos: [NX, 0, 6.4], look: [NX, 0, 0], fov: 40 }, { f: 340, pos: [NX, 0, 5.6], look: [NX, 0, 0], fov: 40 }]);
      FX.push({ kind: "sweat", pos: [NX + 1.1, 1.0, 0.3], size: 0.6, t: t / 30 });
      if (f >= 300) FX.push({ kind: "exclaim", pos: [NX - 1.2, 1.4, 0.4], size: 0.7, t: (f - 300) / 30 });
      dof = { focus: 6, amount: 0 };
      break;
    }
    case "temp": {
      R.temp.visible = true;
      A.push({ id: "c0", pos: [-1.5, 0, -1.2], flip: true, st: st(61, { face: "shock", arms: "point", look: 0.5 }) }, { id: "c1", pos: [1.6, 0, -1.6], st: st(62, { face: "wow", arms: "up", look: -0.5 }) });
      cam = E.camAt(f, [{ f: 340, pos: [0.6, 2.0, 7.0], look: [0, 9, -70], fov: 56 }, { f: 438, pos: [0.3, 2.6, 5.6], look: [0, 10, -70], fov: 52 }]);
      dof = { focus: [0, 3, -3], amount: 3 };
      if (f >= 390) FX.push({ kind: "question", pos: [-1.5, 2.6, -1.2], size: 0.7, t: (f - 390) / 30 });
      break;
    }
    case "idea": {
      light = "interior";
      A.push({ id: "lus", pos: [RX - 0.3, 0, -0.4], st: st(5, { legs: "stand", face: f < 462 ? "think" : "sly", arms: f < 462 ? "chin" : "point", look: 0.3 }) });
      if (f >= 458) FX.push({ kind: "idea", pos: [RX - 0.3, 2.35, -0.4], size: 0.9, t: (f - 458) / 30 });
      cam = E.camAt(f, [{ f: 438, pos: [RX + 0.1, 1.7, 2.0], look: [RX - 0.3, 1.7, -0.4], fov: 38 }, { f: 488, pos: [RX - 0.1, 1.75, 1.45], look: [RX - 0.3, 1.8, -0.4], fov: 36 }]);
      dof = { focus: [RX - 0.3, 1.7, -0.4], amount: 8 };
      flash = pulse(458, 4) * 0.5;
      break;
    }
    case "letters": {
      light = "day";
      for (let i = 0; i < 6; i++) { const x = -3.4 + i * 1.36, k = X.span(f, 500 + i * 6, 520 + i * 6);
        A.push({ id: "d" + i, pos: [x, 0, -2 - (i % 2) * 0.5], st: st(20 + i, { face: f > 520 + i * 6 ? ["wow", "happy", "shock", "wow", "grin", "wow"][i] : "neutral", arms: k > 0.5 ? "hold" : "hang", look: -0.3, bob: 6 * k * Math.abs(Math.sin(f / 7 + i)), prop: { kind: "letter", hand: "r" } }) }); }
      cam = E.camAt(f, [{ f: 488, pos: [-3.6, 1.75, 3.2], look: [-1.2, 1.5, -2.2], fov: 46 }, { f: 586, pos: [3.4, 1.75, 3.4], look: [1.2, 1.5, -2.2], fov: 46 }]);
      dof = { focus: [0, 1.5, -2.2], amount: 5 };
      focusPt = [0, 0, -2.4];
      break;
    }
    case "hotel": {
      for (let i = 0; i < 6; i++) { const ph = t / 26 + i * 0.3; A.push({ id: "d" + i, pos: [-30 + i * 1.5 + X.keyed(f, [[586, 0], [680, 10]]) * 0.6, 0, -3.3 + (i % 2) * 0.5], st: st(20 + i, { legs: "walk", phase: ph, face: "happy", arms: "hold", prop: { kind: "letter", hand: "r" } }) }); }
      for (let i = 0; i < 6; i++) A[i].pos[0] = -24 + i * 1.5 + X.keyed(f, [[586, 0], [680, 9]]);
      cam = E.camAt(f, [{ f: 586, pos: [-19.5, 2.6, 8.5], look: [-15.5, 2.8, -5], fov: 56 }, { f: 680, pos: [-17.5, 2.4, 7.5], look: [-15.5, 2.6, -5], fov: 54 }]);
      dof = { focus: [-15, 2, -5], amount: 3 };
      focusPt = [-15, 0, -4];
      break;
    }
    case "official": {
      light = "interior";
      const stamp = f >= 706 && f < 716;
      const DX = [-2.7, -1.9, -1.1, 1.1, 1.9, 2.7], DZ = [-0.4, 0.7, -0.5, -0.5, 0.7, -0.4];
      for (let i = 0; i < 6; i++) A.push({ id: "d" + i, pos: [SX + DX[i], 0, DZ[i]], st: st(20 + i, { face: ["wow", "happy", "think", "wow", "happy", "smug"][i], arms: "hang", look: i < 3 ? 0.6 : -0.6 }) });
      A.push({ id: "lus", pos: [SX, 0, -3.2], st: st(5, { face: "smug", arms: stamp || f > 706 ? "present" : "hold", prop: f < 706 ? { kind: "scroll", hand: "r" } : null, look: 0 }) });
      if (stamp) FX.push({ kind: "burst", pos: [SX + 0.8, 2.0, -3.0], size: 0.7, t: (f - 706) / 30 });
      cam = E.camAt(f, [{ f: 680, pos: [SX, 2.4, 7.4], look: [SX, 1.4, -1.5], fov: 58 }, { f: 758, pos: [SX, 2.2, 6.2], look: [SX, 1.5, -2], fov: 54 }]);
      dof = { focus: [SX, 1.6, -3], amount: 4 };
      overlay = f >= 700 ? nameCard("“Devlet memuru”", "(aslında değil)") : null;
      break;
    }
    case "poisson": {
      light = "interior";
      const k = X.span(f, 758, 780);
      A.push({ id: "poi", pos: [SX + 0.4, 0, -1.2], st: st(9, { face: f < 818 ? "wow" : "grin", arms: f < 788 ? "hang" : "up", look: -0.3, bob: 10 * k * Math.abs(Math.sin(f / 8)) }) });
      A.push({ id: "lus", pos: [SX - 1.1, 0, -2.3], yaw: 0.5, st: st(5, { face: "sly", arms: "present", look: 0.6 }) });
      if (f >= 818) FX.push({ kind: "hearts", pos: [SX + 0.5, 2.5, -1.2], size: 0.6, t: (f - 818) / 30 });
      cam = E.camAt(f, [{ f: 758, pos: [SX + 0.9, 1.7, 1.9], look: [SX + 0.4, 1.55, -1.2], fov: 38 }, { f: 856, pos: [SX + 0.7, 1.65, 1.35], look: [SX + 0.4, 1.6, -1.2], fov: 34 }]);
      dof = { focus: [SX + 0.4, 1.6, -1.2], amount: 9 };
      overlay = f >= 788 ? nameCard("André Poisson", "hurdacı") : null;
      break;
    }
    case "pays": {
      light = "interior";
      const give = X.span(f, 866, 890);
      A.push({ id: "poi", pos: [SX + 0.5, 0, -1.4], st: st(9, { face: "happy", arms: give < 0.5 ? "hold" : "reach", look: -0.5, prop: give < 0.9 ? { kind: "money", hand: "r" } : null }) });
      A.push({ id: "lus", pos: [SX - 0.7, 0, -2.2], yaw: 0.2, st: st(5, { face: "smug", arms: give > 0.9 ? "hold" : "reach", look: 0.4, prop: give > 0.9 ? { kind: "money", hand: "r" } : null }) });
      if (f >= 878) FX.push({ kind: "money", pos: [SX - 0.1, 2.2, -1.8], size: 0.9, t: (f - 878) / 30 });
      cam = E.camAt(f, [{ f: 856, pos: [SX + 0.9, 1.7, 1.8], look: [SX, 1.5, -1.8], fov: 42 }, { f: 934, pos: [SX + 0.5, 1.75, 1.4], look: [SX - 0.1, 1.6, -1.8], fov: 38 }]);
      dof = { focus: [SX, 1.5, -1.8], amount: 6 };
      break;
    }
    case "grab": {
      light = "interior";
      A.push({ id: "lus", pos: [SX - 0.3, 0, -1.6], yaw: 0, st: st(5, { face: "grin", arms: "cheer", look: 0, prop: { kind: "briefcase", hand: "r" }, bob: 10 * Math.abs(Math.sin(f / 5)) }) });
      FX.push({ kind: "money", pos: [SX - 0.3, 2.6, -1.6], size: 1.0, t: t / 30 });
      cam = E.camAt(f, [{ f: 934, pos: [SX + 0.4, 1.6, 2.2], look: [SX - 0.3, 1.5, -1.6], fov: 40 }, { f: 985, pos: [SX + 0.1, 1.7, 1.7], look: [SX - 0.3, 1.6, -1.6], fov: 36 }]);
      dof = { focus: [SX - 0.3, 1.5, -1.6], amount: 8 };
      break;
    }
    case "train": {
      const x = X.keyed(f, [[985, TX - 7], [1030, TX - 1.2]]);
      const run = f < 1022;
      A.push({ id: "lus", pos: [x, 0, 0.2], st: st(5, { legs: run ? "run" : "stand", phase: t / 14, face: run ? "grin" : "smug", arms: run ? "hold" : "wave", look: 0.3, prop: { kind: "briefcase", hand: "r" } }) });
      R.train.position.x = TX + X.keyed(f, [[985, 0], [1030, 0], [1042, 4]]);
      cam = E.camAt(f, [{ f: 985, pos: [TX - 6, 1.7, 6.2], look: [TX - 5, 2.0, -1], fov: 52 }, { f: 1042, pos: [TX - 1.4, 2.0, 6.0], look: [TX - 1.2, 2.2, -1.2], fov: 50 }]);
      light = "golden";
      if (run) FX.push({ kind: "dust", pos: [x - 0.7, 0.2, 0.3], size: 0.6, t: t / 30 });
      dof = { focus: [x, 1.6, 0], amount: 4 };
      break;
    }
    case "embar": {
      light = "interior";
      const k = X.span(f, 1042, 1070);
      A.push({ id: "poi", pos: [SX + 0.3, 0, -1.4], st: st(9, { face: f < 1100 ? "nervous" : "sad", arms: f < 1100 ? "facepalm" : "hang", look: -0.4, blush: true, sweat: true, bob: 6 * k }) });
      if (f >= 1075) FX.push({ kind: "cross", pos: [SX + 1.7, 2.3, -1.2], size: 0.8, t: (f - 1075) / 30 });
      if (f >= 1075) FX.push({ kind: "sweat", pos: [SX + 0.4, 2.3, -1.4], size: 0.6, t: (f - 1075) / 30 });
      cam = E.camAt(f, [{ f: 1042, pos: [SX + 0.6, 1.65, 2.0], look: [SX + 0.3, 1.5, -1.4], fov: 38 }, { f: 1146, pos: [SX + 0.4, 1.6, 1.3], look: [SX + 0.3, 1.6, -1.4], fov: 34 }]);
      dof = { focus: [SX + 0.3, 1.5, -1.4], amount: 9 };
      break;
    }
    case "return": {
      light = "day";
      const x = X.keyed(f, [[1146, -24], [1190, -17.6]]);
      const walking = f < 1186;
      A.push({ id: "lus", pos: [x, 0, -3.4], st: st(5, { legs: walking ? "walk" : "stand", phase: t / 24, face: "sly", arms: walking ? "hold" : "present", look: 0.2, prop: { kind: "briefcase", hand: "r" } }) });
      for (let i = 0; i < 4; i++) A.push({ id: "c" + i, pos: [-15.8 + i * 1.3, 0, -3.1 + (i % 2) * 0.4], st: st(60 + i, { face: "happy", arms: "hold", look: -0.3 }) });
      flash = pulse(1146, 5) * 0.8;
      cam = E.camAt(f, [{ f: 1146, pos: [-18.5, 2.0, 8.5], look: [-16.5, 1.7, -3], fov: 56 }, { f: 1232, pos: [-15.6, 2.1, 8.6], look: [-14.6, 1.8, -3], fov: 56 }]);
      dof = { focus: [x, 1.5, -3.4], amount: 4 };
      break;
    }
    case "police": {
      light = "interior";
      const ring = f >= 1256;
      A.push({ id: "d0", pos: [PX - 0.8, 0, -0.4], st: st(20, { face: ring ? "angry" : "think", arms: "hold", look: 0.3, prop: { kind: "phone", hand: "r" } }) });
      A.push({ id: "cop", pos: [PX + 0.35, 0, -1.0], st: st(41, { face: "determined", arms: ring ? "point" : "hip", look: -0.4 }) });
      A.push({ id: "cop2", pos: [PX + 1.3, 0, -0.4], st: st(43, { face: "angry", arms: "up", look: -0.3 }) });
      if (ring) FX.push({ kind: "anger", pos: [PX - 0.8, 2.4, -0.4], size: 0.7, t: (f - 1256) / 30 }, { kind: "exclaim", pos: [PX + 0.35, 2.6, -1.0], size: 0.8, t: (f - 1256) / 30 });
      cam = E.camAt(f, [{ f: 1232, pos: [PX + 0.4, 1.9, 2.9], look: [PX + 0.3, 1.5, -0.8], fov: 68 }, { f: 1316, pos: [PX + 0.4, 1.8, 2.5], look: [PX + 0.3, 1.5, -0.8], fov: 64 }]);
      dof = { focus: [PX, 1.6, -1], amount: 4 };
      break;
    }
    case "final": {
      R.sold.visible = false;
      const k = X.span(f, 1316, 1352);
      for (let i = 0; i < 3; i++) A.push({ id: "c" + i, pos: [-3 + i * 3, 0, -2.4], st: st(60 + i, { face: "wow", arms: "up", look: -0.3 }) });
      cam = E.camAt(f, [{ f: 1316, pos: [0, 1.8, 7.5], look: [0, 14, -70], fov: 58 }, { f: 1401, pos: [0, 3.0, 12], look: [0, 20, -70], fov: 64 }]);
      if (f >= 1352) FX.push({ kind: "sparkle", pos: [0, 30, -62], size: 9.0, t: (f - 1352) / 30 }, { kind: "check", pos: [-2.4, 2.4, -2.4], size: 1.0, t: (f - 1352) / 30 });
      dof = { focus: [0, 2, -3], amount: 3 };
      break;
    }
  }
  return { cam, light, dof, actors: A, fx: FX, flash, overlay, focusPt };
}
