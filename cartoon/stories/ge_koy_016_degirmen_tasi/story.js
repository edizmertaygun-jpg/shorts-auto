// Blok Köy 16. bölüm (20:00) — ormanın ötesindeki dev değirmen taşı: dört kişi kıpırdatamaz, Elif'in fikriyle dik çevrilip tekerlek gibi çayırın kenarına yuvarlanır; Elif değirmenin yerini çizer, akşam taş temel ve ilk duvar sırası (degirmen) biter; gece Rıza fenerle taşta eski bir yazı fark eder. Blok/voksel stili köy dizisi (kurgu), cizgi-short, Türkçe sesli. A/B yok; sonunda "devamı" saati.
import { Village } from "./engine/village.js";
export const meta = { fps: 30, style: "voxel", frames: 1545, anchors: [14, 180, 365, 499, 707, 880, 1024, 1120, 1263, 1462] };
const SHOTS = [[0, "hook"], [176, "recap"], [361, "heavy"], [495, "idea"], [703, "lift"], [876, "roll"], [1020, "plan"], [1116, "found"], [1259, "writing"], [1458, "cta"]];
const shotAt = (f) => { let i = 0; while (i < SHOTS.length - 1 && f >= SHOTS[i + 1][0]) i++; const f0 = SHOTS[i][0], f1 = i < SHOTS.length - 1 ? SHOTS[i + 1][0] : meta.frames; return { name: SHOTS[i][1], f0, f1, t: f - f0, d: f1 - f0 }; };
const SF = (n) => SHOTS.find((s) => s[1] === n)[0];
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
const both = (...a) => (g, w, h, s) => a.forEach((x) => x && x(g, w, h, s));
// dizi rozeti (sol üst): BLOK KÖY · N. BÖLÜM
const badge = (ep) => (g, w) => { const k = w / 1080; g.save(); g.font = `900 ${34 * k}px ${ff}`; const txt = `BLOK KÖY · ${ep}. BÖLÜM`, tw = g.measureText(txt).width + 40 * k;
  g.fillStyle = "#5a9a3a"; g.strokeStyle = "#1d1622"; g.lineWidth = 5 * k; g.beginPath(); g.roundRect(40 * k, 40 * k, tw, 56 * k, 10 * k); g.fill(); g.stroke(); g.fillStyle = "#ffffff"; g.textBaseline = "middle"; g.fillText(txt, 60 * k, 69 * k); g.restore(); };
// takip rozeti (son cümle): "TAKİP ET" + devam saati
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
// karakterler (tüm Blok Köy bölümlerinde aynı)
const CAST = {
  usta: { shirt: "#c8642e", pants: "#3a4a6a", hair: "short", hairCol: "#8a8a8a", beard: "#9a9a9a", hat: "hardhat", hatCol: "#f4b62c", skin: "#d8a47c" },
  elif: { shirt: "#3f8a5a", pants: "#2a3a5a", hair: "long", hairCol: "#5a3418", skin: "#eac09a" },
  can: { shirt: "#2a5fa8", pants: "#6a4a2a", hair: "spiky", hairCol: "#2a1d16", skin: "#e8b48c", build: "kid" },
  ayse: { dress: "#7a4a8a", shirt: "#7a4a8a", hair: "bun", hairCol: "#e8e8ee", glasses: true, skin: "#e2b08c" },
  // Demir ailesi (3. bölümde geldi)
  baba: { shirt: "#8a3a3a", pants: "#3a3a42", hair: "short", hairCol: "#2a1d16", moustache: "#2a1d16", skin: "#d8a47c" },
  anne: { shirt: "#e8b828", pants: "#5a4a3a", hair: "long", hairCol: "#1d1410", skin: "#e8b48c" },
  kiz: { shirt: "#e07a9a", pants: "#3a4a6a", hair: "bun", hairCol: "#6a3a18", skin: "#eac09a", build: "kid" },
  // tüccar Selim (11. bölümde salla geldi): kahverengi geniş şapka, deniz mavisi yelek, kısa sakal
  selim: { shirt: "#e8dcc0", jacket: "#2a7a7a", pants: "#4a3a2a", hair: "short", hairCol: "#3a2414", beard: "#3a2414", hat: "fedora", hatCol: "#7a5230", hatBand: "#e8b828", skin: "#d8a47c" },
  // çoban Rıza (15. bölümde ormanda çıktı): zeytin yeşili gömlek, kahverengi yelek, beyaz saç ve sakal, koyu kasket
  riza: { shirt: "#7a8a4a", jacket: "#6a4a2a", pants: "#4a3a2a", hair: "short", hairCol: "#e8e8e8", beard: "#ececec", hat: "cap", hatCol: "#4a4438", skin: "#d8a47c" },
};
const castAll = (E, ids) => ids.forEach((id) => E.actor(id, CAST[id]));
// kamp ateşi / fener: ışıklı blok + nokta ışık
const glowBlock = (E, THREE, pos, s = 0.35, col = "#ffb040", I = 6, dist = 8) => { const m = new THREE.Mesh(new THREE.BoxGeometry(s, s, s), new THREE.MeshStandardMaterial({ color: col, emissive: new THREE.Color(col), emissiveIntensity: 1.6 })); m.position.set(...pos); E.scene.add(m); const l = new THREE.PointLight(new THREE.Color(col), I, dist, 1.4); l.position.set(pos[0], pos[1] + 0.4, pos[2]); E.scene.add(l); return { m, l }; };
const FEN = ["fener1", "fener2", "fener3", "fener4"];
const RX = 15.4, RZ = -6.0; // Selim'in salı (11. bölümde yanaştı)
// toynak izi yolu (13. bölümde tarlada başladı): tarla → çayırda kıvrılarak → orman kenarı
const TRL = [[-10.4, -0.2], [-16.0, -4.1], [-18.4, -3.1], [-20.6, -4.4], [-22.6, -3.9], [-24.4, -5.4]];
const SEG = TRL.slice(1).map((p, i) => Math.hypot(p[0] - TRL[i][0], p[1] - TRL[i][1])), LEN = SEG.reduce((a, b) => a + b, 0);
const trail = (u) => { let d = Math.max(0, Math.min(1, u)) * LEN, i = 0; while (i < SEG.length - 1 && d > SEG[i]) d -= SEG[i++]; const k = d / SEG[i], a = TRL[i], b = TRL[i + 1]; return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]; };
// orman kenarı (14. bölümden): köyün batısında sık ağaçlar (blok konumları)
const FOREST = [[-29, -8], [-30, -3], [-29, 2], [-33, -6], [-34, 0], [-32, -11], [-36, -3], [-37, -9], [-28, -13], [-38, 3], [-35, -14], [-40, -6], [-31, 6], [-41, 0]];
const forest = (E, V) => { const { THREE } = E, B = V.B, L = [], Lv = [];
  FOREST.forEach(([x, z], j) => { const h = 5 + (j % 3); for (let y = 1; y <= h; y++) L.push([x, y, z]);
    for (let y = h - 1; y <= h + 1; y++) for (let dz = -2; dz <= 2; dz++) for (let dx = -2; dx <= 2; dx++) if (!(dx === 0 && dz === 0 && y < h + 1) && Math.abs(dx) + Math.abs(dz) <= (y === h + 1 ? 1 : 3)) Lv.push([x + dx, y, z + dz]); });
  const geo = new THREE.BoxGeometry(B, B, B), m4 = new THREE.Matrix4();
  for (const [list, mt] of [[L, V.mats.log], [Lv, V.mats.leaves]]) { const im = new THREE.InstancedMesh(geo, mt, list.length); list.forEach(([x, y, z], i) => { m4.makeTranslation(x * B, (y + 0.5) * B, z * B); im.setMatrixAt(i, m4); }); im.castShadow = true; im.receiveShadow = true; im.frustumCulled = false; E.scene.add(im); } };
const MS = [-38.6, -12.6]; // değirmen taşının ormandaki yeri (15. bölüm)
const RA = [-36.6, -14.6], RB = [-16.6, -15.4], RAD = 1.78; // yuvarlama başı/sonu (yol ağaçlardan ≥2 m uzak; taş değirmenin güneydoğusunda durur) · taşın yarıçapı
export function build(E) {
  const { THREE } = E;
  R.V = new Village(E, { done: ["ev1", "kulube", "kopru", "kuyu", "tarla", "ev2", "firin", ...FEN, "pazar", "selimev"], building: ["degirmen"] });
  castAll(E, ["usta", "elif", "can", "baba", "riza"]);
  const B = R.V.B;
  forest(E, R.V);
  FEN.forEach((id) => { const [x, , z] = R.V.at(id), m = new THREE.Mesh(new THREE.BoxGeometry(B, B, B), R.V.mats.log); m.position.set(x, B / 2, z); m.castShadow = true; E.scene.add(m); });
  // değirmen inşaat oranları (kat kat)
  const HB = R.V.blocks.filter((b) => b[4] === "degirmen"), n = HB[0][6]; R.pr = (y) => HB.filter((b) => b[1] <= y).length / n;
  // değirmen taşı (15. bölümdeki taş): dış grup = konum + yuvarlanma, iç grup = yatık → dik
  const h = B / 2, sc = ["#b4b0a6", "#a8a49a", "#bcb8ae"].map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 1 })), mo = new THREE.MeshStandardMaterial({ color: "#5a8a3a", roughness: 1 }), dk = new THREE.MeshStandardMaterial({ color: "#2a2622", roughness: 1 }), gr = new THREE.MeshStandardMaterial({ color: "#7a766e", roughness: 1 });
  R.SG = new THREE.Group(); R.SI = new THREE.Group(); R.SG.add(R.SI); E.scene.add(R.SG);
  for (let z = -4; z <= 4; z++) for (let x = -4; x <= 4; x++) { const r = Math.hypot(x, z); if (r > 3.9) continue; const c = r < 0.8, groove = !c && (x === 0 || z === 0) && r > 1.5, moss = !c && (x * 5 + z * 3 + 40) % 9 === 0 && x < 0;
    const m = new THREE.Mesh(new THREE.BoxGeometry(h, c ? 0.06 : groove ? h * 0.9 : h, h), c ? dk : moss ? mo : groove ? gr : sc[(x * 7 + z * 13 + 50) % 3]); m.position.set(x * h, c ? h * 0.45 : groove ? -h * 0.05 : 0, z * h); m.castShadow = true; m.receiveShadow = true; R.SI.add(m); }
  // eski yazı: taşın üst yüzünde (dikilince +z'ye bakar) yosun altında oyma çizgiler; gece fenerle hafif parlar
  R.carv = new THREE.MeshStandardMaterial({ color: "#3a3226", emissive: new THREE.Color("#ffcf70"), emissiveIntensity: 0, roughness: 1 });
  for (const [x, z, w, d] of [[1.05, -0.9, 0.5, 0.06], [1.05, -0.65, 0.06, 0.5], [1.3, -0.7, 0.06, 0.4], [-1.1, 0.75, 0.55, 0.06], [-1.25, 1.0, 0.06, 0.45], [-0.85, 1.0, 0.06, 0.45], [0.95, 0.95, 0.45, 0.06], [1.05, 1.15, 0.25, 0.06], [-1.05, -0.95, 0.06, 0.5], [-0.8, -0.8, 0.4, 0.06]]) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.03, d), R.carv); m.position.set(x, h / 2 + 0.01, z); R.SI.add(m); }
  // kaldıraç kütükleri ve Rıza'nın feneri
  R.levers = [0, 1].map(() => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.22, 2.6), R.V.mats.log); m.castShadow = true; E.scene.add(m); return m; });
  R.lan = glowBlock(E, THREE, [0, -5, 0], 0.26, "#ffc860", 7, 9);
  R.lamps = FEN.map((id) => { const [x, , z] = R.V.at(id), l = new THREE.PointLight(new THREE.Color("#ffc060"), 0, 11, 1.3); l.position.set(x, 4.3, z); E.scene.add(l); return l; });
}
export function frame(f, E) {
  const X = E.X, sh = shotAt(f), { t, d, f0, f1 } = sh, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const C = (p0, l0, v0, p1, l1, v1) => E.camAt(f, [{ f: f0, pos: p0, look: l0, fov: v0 }, { f: f1, pos: p1 || p0, look: l1 || l0, fov: v1 || v0 }], { creep: 0.03 });
  const put = (id, seed, pos, o, yaw) => A.push({ id, pos, st: st(seed, o), ...(yaw !== undefined ? { yaw } : {}) });
  let cam, light = "day", overlay = null;
  const usta = (o, p, y) => put("usta", 7, p, o, y), elif = (o, p, y) => put("elif", 3, p, o, y), can = (o, p, y) => put("can", 5, p, o, y), baba = (o, p, y) => put("baba", 11, p, o, y), riza = (o, p, y) => put("riza", 23, p, o, y);
  const WEST = -Math.PI / 2, EAST = Math.PI / 2, NORTH = Math.PI;
  const s = (a, b) => X.smooth(X.span(f, a, b)), LI = SF("lift"), RO = SF("roll"), FO = SF("found"), WR = SF("writing");
  // taş: yatık (ormanda) → kaldırılıp dikilir → yuvarlanır → çayırın kenarında dik durur
  const SG = R.SG, SI = R.SI; let lift = 0, sx = MS[0], sz = MS[1], roll = 0;
  if (f >= LI) lift = s(LI + 40, RO - 15);
  if (f >= RO || sh.name === "hook") { lift = 1; const k = sh.name === "hook" ? 0.35 + 0.15 * X.span(f, f0, f1) : s(RO, SF("plan") - 10); sx = RA[0] + (RB[0] - RA[0]) * k; sz = RA[1] + (RB[1] - RA[1]) * k; roll = -(sx - RA[0]) / RAD; }
  if (f >= SF("plan")) { sx = RB[0]; sz = RB[1]; roll = -(RB[0] - RA[0]) / RAD; }
  SG.position.set(sx, 0.12 + (RAD - 0.12) * Math.sin(lift * Math.PI / 2), sz); SG.rotation.set(0.08 * (1 - lift), 0.3 * (1 - lift), -0.06 * (1 - lift) + roll); SI.rotation.x = lift * Math.PI / 2;
  // kaldıraçlar yalnızca kaldırırken
  R.levers.forEach((m, i) => { m.visible = sh.name === "lift"; m.position.set(MS[0] + 1.9, 0.35 + 0.5 * lift, MS[1] - 0.6 + i * 1.2); m.rotation.set(0, Math.PI / 2, 0.25 + 0.35 * lift); });
  // değirmen temeli: taş taban (y0) → ilk duvar sırası (y1)
  const p = f < FO ? 0 : R.pr(0) * s(FO + 5, FO + 70) + (R.pr(1) - R.pr(0)) * s(FO + 70, WR - 10);
  R.V.progress("degirmen", p);
  // ışık: gün → gün batımı → gece
  if (f >= FO) light = ["day", "golden", Math.min(1, X.span(f, FO, FO + 80))];
  if (f >= WR) light = ["golden", "night", 0.45];
  const night = f >= WR; R.lamps.forEach((l) => (l.intensity = night ? 5 : 0));
  R.lan.m.visible = night; R.lan.l.intensity = night ? 7 : 0;
  R.carv.emissiveIntensity = night ? 0.25 + 0.5 * s(WR + 90, WR + 140) : 0;
  const [mx, , mz] = R.V.at("degirmen"), PAP = { kind: "paper", hand: "r" };
  switch (sh.name) {
    case "hook": { const push = { face: "determined", arms: "reach", tilt: 16, legs: "walk", phase: f / 18 };
      usta(push, [sx - 2.1, 0, sz + 0.5], EAST); baba({ ...push, phase: f / 18 + 0.5 }, [sx - 2.1, 0, sz - 0.5], EAST); can({ ...push, face: "laugh" }, [sx - 2.9, 0, sz], EAST);
      cam = C([sx - 0.6, 2.4, sz - 6.4], [sx - 1.4, 1.3, sz], 54); overlay = title("DEV TAŞI\nYUVARLIYORUZ!", 200, 96, "#ffd86a"); } break;
    case "recap": riza({ face: "happy", arms: "point" }, [MS[0] + 2.4, 0, MS[1] + 1.6], WEST + 0.5); can({ face: "wow", arms: "hang" }, [MS[0] + 2.6, 0, MS[1] + 2.8], WEST);
      cam = C([MS[0] + 4.6, 3.4, MS[1] + 6.0], [MS[0] + 0.9, 0.6, MS[1] + 0.8], 54, [MS[0] + 4.2, 3.2, MS[1] + 5.4]); overlay = title("ÖNCEKİ BÖLÜM:\nDEĞİRMEN TAŞI", 200, 84, "#ffffff"); break;
    case "heavy": { const pz = MS[1] - 2.2, o = { face: "angry", arms: "reach", tilt: 20 };
      usta(o, [MS[0] - 1.1, 0, pz], 0); baba(o, [MS[0] - 0.35, 0, pz - 0.1], 0); can({ ...o, face: "nervous" }, [MS[0] + 0.4, 0, pz], 0); riza(o, [MS[0] + 1.15, 0, pz - 0.1], 0);
      FX.push({ kind: "sweat", pos: [MS[0] - 0.35, 2.1, pz], size: 0.35, t: (t % 25) / 25 });
      cam = C([MS[0] + 0.2, 2.6, MS[1] + 4.6], [MS[0], 0.9, MS[1] - 1.4], 54, [MS[0] + 0.2, 2.5, MS[1] + 4.0]); overlay = title("KIPIRDAMIYOR!", 200, 104, "#ff9a8a"); } break;
    case "idea": { const a = t < 60; elif({ face: a ? "think" : "laugh", talk: a ? 0 : E.talk(f), arms: a ? "chin" : "wave" }, [MS[0] + 0.2, 0, MS[1] + 2.3], 0.2); usta({ face: "think", arms: "hip" }, [MS[0] - 0.9, 0, MS[1] + 2.0], 0.5);
      if (a) FX.push({ kind: "idea", pos: [MS[0] + 0.2, 2.35, MS[1] + 2.3], size: 0.55, t: t / 60 });
      cam = C([MS[0] + 0.0, 1.7, MS[1] + 5.6], [MS[0] - 0.1, 1.3, MS[1] + 2.0], 48, [MS[0] + 0.0, 1.7, MS[1] + 5.1]); overlay = both(a ? null : tag("ELİF"), title(a ? "BİR FİKİR!" : "TEKERLEK GİBİ\nYUVARLAYALIM!", 200, a ? 110 : 90, "#ffd86a")); } break;
    case "lift": { const o = { face: "determined", arms: lift < 0.5 ? "reach" : "up", tilt: lift < 0.5 ? 18 : 0 };
      usta(o, [MS[0] + 2.9, 0, MS[1] - 0.6], WEST); baba(o, [MS[0] + 2.9, 0, MS[1] + 0.6], WEST);
      if (lift > 0.95) FX.push({ kind: "dust", pos: [MS[0], 0.4, MS[1] + 0.5], size: 0.9, t: Math.min(1, (t - 140) / 30) });
      cam = C([MS[0] + 3.4, 2.4, MS[1] + 6.0], [MS[0] + 1.0, 1.3, MS[1] - 0.2], 54, [MS[0] + 3.2, 2.3, MS[1] + 5.5]); overlay = title(lift < 0.9 ? "KALDIR!" : "DİKİLDİ!", 200, 112, "#ffffff"); } break;
    case "roll": { const push = { face: "determined", arms: "reach", tilt: 16, legs: "walk", phase: f / 18 };
      usta(push, [sx - 2.1, 0, sz + 0.5], EAST); baba({ ...push, phase: f / 18 + 0.5 }, [sx - 2.1, 0, sz - 0.5], EAST); riza({ ...push, phase: f / 18 + 0.25 }, [sx - 2.6, 0, sz - 1.0], EAST); can({ ...push, face: "laugh" }, [sx - 2.9, 0, sz + 0.2], EAST); elif({ face: "laugh", arms: "cheer", legs: "walk", phase: f / 16 }, [sx - 1.2, 0, sz - 2.0], EAST - 0.6);
      cam = C([sx + 0.2, 2.8, sz - 8.0], [sx - 1.2, 1.4, sz - 0.2], 54); overlay = title("YUVARLA\nYUVARLA!", 200, 108, "#ffd86a"); } break;
    case "plan": elif({ face: "happy", arms: t % 60 < 30 ? "hold" : "point", prop: t % 60 < 30 ? PAP : undefined }, [mx + 0.2, 0, mz + 2.9], WEST + 0.9); usta({ face: "happy", arms: "hip" }, [mx + 1.3, 0, mz + 3.4], -0.3);
      FX.push({ kind: "sparkle", pos: [mx, 0.6, mz], size: 0.8, t: (t % 40) / 40 });
      cam = C([mx + 1.8, 2.6, mz + 8.2], [mx - 0.4, 0.9, mz + 1.2], 52, [mx + 1.6, 2.5, mz + 7.6]); overlay = title("DEĞİRMENİN\nYERİ", 200, 104, "#ffffff"); break;
    case "found": { const up = t % 34 < 17, STN = { kind: "bag", hand: "r", text: "", col: "#9a9a92" };
      usta({ face: "determined", arms: up ? "reach" : "hold", prop: up ? undefined : STN }, [mx - 0.8, 0, mz + 3.0], NORTH + 0.3); baba({ face: "happy", arms: up ? "hold" : "reach", prop: up ? STN : undefined }, [mx + 0.9, 0, mz + 3.0], NORTH - 0.3);
      cam = C([mx + 2.2, 3.6, mz + 8.4], [mx, 0.6, mz + 0.8], 54, [mx + 2.0, 3.4, mz + 7.8]); overlay = title(t < 70 ? "TAŞ\nTEMEL" : "İLK DUVAR\nSIRASI", 200, 104, t < 70 ? "#ffd86a" : "#ffffff"); } break;
    case "writing": { const a = t < 90, rz = RB[1] + 1.5; R.lan.m.position.set(RB[0] + 0.55, 1.1, rz - 0.3); R.lan.l.position.set(RB[0] + 0.55, 1.5, rz - 0.1);
      riza({ face: a ? "think" : "shock", arms: "holdR" }, [RB[0] + 0.9, 0, rz], a ? NORTH + 0.5 : 0.4);
      if (!a) FX.push({ kind: "exclaim", pos: [RB[0] + 0.9, 2.15, rz], size: 0.5, t: Math.min(1, (t - 90) / 15) });
      cam = a ? C([RB[0] + 2.6, 1.8, rz + 4.0], [RB[0] + 0.4, 1.3, RB[1] + 0.2], 52) : E.camAt(f, [{ f: f0 + 90, pos: [RB[0] + 0.6, 1.9, rz + 3.0], look: [RB[0] + 0.2, 1.7, RB[1]], fov: 50 }, { f: f1, pos: [RB[0] + 0.5, 1.85, rz + 2.4], look: [RB[0] + 0.2, 1.7, RB[1]], fov: 46 }], { creep: 0.03 });
      overlay = title(a ? "GECE…" : "ESKİ BİR\nYAZI!", 200, 108, "#ffd86a"); } break;
    case "cta": { const rz = RB[1] + 1.5; R.lan.m.position.set(RB[0] + 0.55, 1.1, rz - 0.3); R.lan.l.position.set(RB[0] + 0.55, 1.5, rz - 0.1);
      riza({ face: "wow", arms: "holdR" }, [RB[0] + 0.9, 0, rz], NORTH + 0.4);
      cam = C([RB[0] + 0.8, 5.2, rz + 7.4], [RB[0] - 0.9, 0.9, RB[1] + 1.6], 56, [RB[0] + 0.6, 4.8, rz + 6.8]); overlay = title("DEVAMI\nYARIN 10:00'DA!", 220, 100, "#ffd86a"); } break;
  }
  const o0 = overlay, cta = followCTA(f, meta.anchors[meta.anchors.length - 1], "DEVAMI YARIN 10:00"), bd = badge(16);
  overlay = (g, w, h, x) => { if (o0) o0(g, w, h, x); bd(g, w, h, x); cta(g, w, h, x); };
  const dof = { focus: A.length ? A[0].pos.map((v, i) => (i === 1 ? 1.2 : v)) : cam.look, amount: A.length ? 2 : 0, range: 2.5 };
  return { cam, light, dof, actors: A, fx: FX, flash: 0, overlay, focusPt: cam.look };
}
