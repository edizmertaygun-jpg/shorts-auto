// Blok Köy 17. bölüm (10:00) — değirmen taşındaki eski yazı: Ayşe Nine yosunları silip okur ("Unu paylaşan köy, hiçbir kış aç kalmaz"); taşın çok eski bir köyden kaldığını söyler. Değirmen gövdesi (degirmen) duvarlar, pencereler ve çatıyla tamamlanır; kanatlar için kumaş gerekir, Selim sandığından koca beyaz kumaşı çıkarır. Blok/voksel stili köy dizisi (kurgu), cizgi-short, Türkçe sesli. A/B yok; sonunda "devamı" saati.
import { Village } from "./engine/village.js";
export const meta = { fps: 30, style: "voxel", frames: 1482, anchors: [14, 153, 338, 447, 597, 725, 842, 972, 1122, 1205, 1404] };
const SHOTS = [[0, "hook"], [149, "recap"], [334, "wipe"], [443, "read"], [593, "old"], [721, "heart"], [838, "walls"], [968, "roof"], [1118, "done"], [1201, "selim"], [1400, "cta"]];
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
  for (const [list, mt] of [[L, V.mats.log], [Lv, V.mats.leaves]]) { const im = new THREE.InstancedMesh(geo, mt, list.length); list.forEach(([x, y, z], i) => { m4.makeTranslation(x * B, (y + 0.5) * B, z * B); im.setMatrixAt(i, m4); }); im.castShadow = true; im.receiveShadow = true; im.frustumCulled = false; E.scene.add(im); } };const RB = [-16.6, -15.4], RAD = 1.78, ROLL = -(RB[0] - -36.6) / RAD; // değirmen taşı (16. bölümde yuvarlandı; dik durur, yazılı yüzü +z'ye bakar)
const stone = (E, V) => { const { THREE } = E, h = V.B / 2, sc = ["#b4b0a6", "#a8a49a", "#bcb8ae"].map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 1 })), mo = new THREE.MeshStandardMaterial({ color: "#5a8a3a", roughness: 1 }), dk = new THREE.MeshStandardMaterial({ color: "#2a2622", roughness: 1 }), gr = new THREE.MeshStandardMaterial({ color: "#7a766e", roughness: 1 });
  const SG = new THREE.Group(), SI = new THREE.Group(); SG.add(SI); E.scene.add(SG);
  for (let z = -4; z <= 4; z++) for (let x = -4; x <= 4; x++) { const r = Math.hypot(x, z); if (r > 3.9) continue; const c = r < 0.8, groove = !c && (x === 0 || z === 0) && r > 1.5, moss = !c && (x * 5 + z * 3 + 40) % 9 === 0 && x < 0;
    const m = new THREE.Mesh(new THREE.BoxGeometry(h, c ? 0.06 : groove ? h * 0.9 : h, h), c ? dk : moss ? mo : groove ? gr : sc[(x * 7 + z * 13 + 50) % 3]); m.position.set(x * h, c ? h * 0.45 : groove ? -h * 0.05 : 0, z * h); m.castShadow = true; m.receiveShadow = true; SI.add(m); }
  const carv = new THREE.MeshStandardMaterial({ color: "#3a3226", emissive: new THREE.Color("#ffcf70"), emissiveIntensity: 0, roughness: 1 }), moss = [];
  for (const [x, z, w, d] of [[1.05, -0.9, 0.5, 0.06], [1.05, -0.65, 0.06, 0.5], [1.3, -0.7, 0.06, 0.4], [-1.1, 0.75, 0.55, 0.06], [-1.25, 1.0, 0.06, 0.45], [-0.85, 1.0, 0.06, 0.45], [0.95, 0.95, 0.45, 0.06], [1.05, 1.15, 0.25, 0.06], [-1.05, -0.95, 0.06, 0.5], [-0.8, -0.8, 0.4, 0.06]]) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.03, d), carv); m.position.set(x, h / 2 + 0.01, z); SI.add(m); }
  SG.position.set(RB[0], RAD, RB[1]); SG.rotation.set(0, 0, ROLL); SI.rotation.x = Math.PI / 2; return { SG, carv }; };
export function build(E) {
  const { THREE } = E;
  R.V = new Village(E, { done: ["ev1", "kulube", "kopru", "kuyu", "tarla", "ev2", "firin", ...FEN, "pazar", "selimev"], building: ["degirmen"] });
  castAll(E, ["usta", "elif", "can", "baba", "riza", "ayse", "selim"]);
  const B = R.V.B;
  forest(E, R.V);
  FEN.forEach((id) => { const [x, , z] = R.V.at(id), m = new THREE.Mesh(new THREE.BoxGeometry(B, B, B), R.V.mats.log); m.position.set(x, B / 2, z); m.castShadow = true; E.scene.add(m); });
  const HB = R.V.blocks.filter((b) => b[4] === "degirmen"), n = HB[0][6]; R.pr = (y) => HB.filter((b) => b[1] <= y).length / n;
  R.st = stone(E, R.V);
  R.lan = glowBlock(E, THREE, [0, -5, 0], 0.26, "#ffc860", 7, 9);
  R.lamps = FEN.map((id) => { const [x, , z] = R.V.at(id), l = new THREE.PointLight(new THREE.Color("#ffc060"), 0, 11, 1.3); l.position.set(x, 4.3, z); E.scene.add(l); return l; });
  // Selim'in sandığı (12. bölümdeki) evinin önünde; içinden koca beyaz kumaş topu çıkar
  const [hx, , hz] = R.V.at("selimev"), chestMat = new THREE.MeshStandardMaterial({ color: "#6a4a2a", roughness: 0.95 }), gold = new THREE.MeshStandardMaterial({ color: "#e8b828", roughness: 0.5, metalness: 0.3 });
  const c = new THREE.Group(), b = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.55, 0.55), chestMat); b.position.y = 0.275; b.castShadow = true; c.add(b);
  for (const x of [-0.25, 0.25]) { const s = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.56, 0.57), gold); s.position.set(x, 0.28, 0); c.add(s); }
  const hinge = new THREE.Group(); hinge.position.set(0, 0.55, -0.29); c.add(hinge);
  const lid = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.14, 0.59), new THREE.MeshStandardMaterial({ color: "#4a3018", roughness: 0.95 })); lid.position.set(0, 0.07, 0.29); hinge.add(lid);
  R.cx = hx + 1.1; R.cz = hz + 4.2; c.position.set(R.cx, 0, R.cz); E.scene.add(c); R.hinge = hinge;
  R.roll = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.34, 0.34), new THREE.MeshStandardMaterial({ color: "#f4f0e4", roughness: 0.9 })); R.roll.castShadow = true; E.scene.add(R.roll);
  R.sheet = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1, 0.03), new THREE.MeshStandardMaterial({ color: "#f4f0e4", roughness: 0.9 })); R.sheet.castShadow = true; E.scene.add(R.sheet);
}
export function frame(f, E) {
  const X = E.X, sh = shotAt(f), { t, d, f0, f1 } = sh, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const C = (p0, l0, v0, p1, l1, v1) => E.camAt(f, [{ f: f0, pos: p0, look: l0, fov: v0 }, { f: f1, pos: p1 || p0, look: l1 || l0, fov: v1 || v0 }], { creep: 0.03 });
  const put = (id, seed, pos, o, yaw) => A.push({ id, pos, st: st(seed, o), ...(yaw !== undefined ? { yaw } : {}) });
  let cam, light = "day", overlay = null;
  const usta = (o, p, y) => put("usta", 7, p, o, y), elif = (o, p, y) => put("elif", 3, p, o, y), can = (o, p, y) => put("can", 5, p, o, y), baba = (o, p, y) => put("baba", 11, p, o, y), riza = (o, p, y) => put("riza", 23, p, o, y), ayse = (o, p, y) => put("ayse", 17, p, o, y), selim = (o, p, y) => put("selim", 19, p, o, y);
  const WEST = -Math.PI / 2, EAST = Math.PI / 2, NORTH = Math.PI;
  const s = (a, b) => X.smooth(X.span(f, a, b)), WI = SF("wipe"), WA = SF("walls"), RO = SF("roof"), SE = SF("selim");
  // değirmen gövdesi: ilk sıra (16. bölüm) → duvarlar → pencereler, çatı
  const p = f < WA ? R.pr(1) : f < RO ? R.pr(1) + (R.pr(3) - R.pr(1)) * s(WA + 10, RO - 8) : R.pr(3) + (1 - R.pr(3)) * s(RO + 5, SF("done") - 15);
  R.V.progress("degirmen", p);
  const read = sh.name === "read" || sh.name === "old";
  R.st.carv.emissiveIntensity = sh.name === "recap" ? 0.7 : read ? 0.45 + 0.15 * Math.sin(f / 9) : sh.name === "wipe" ? 0.4 * s(WI + 30, SF("read")) : 0;
  // ışık
  if (sh.name === "recap") light = ["golden", "night", 0.45];
  if (sh.name === "done") light = ["day", "golden", 0.7];
  if (f >= SE) light = ["day", "golden", 0.85];
  const night = sh.name === "recap"; R.lamps.forEach((l) => (l.intensity = night ? 5 : 0)); R.lan.m.visible = night; R.lan.l.intensity = night ? 7 : 0;
  // Selim'in sandığı ve kumaş
  const open = f < SE ? 0 : s(SE + 10, SE + 45); R.hinge.rotation.x = -1.9 * open;
  const up = f < SE ? 0 : s(SE + 35, SE + 90), unf = f < SF("cta") ? 0 : s(SF("cta") + 5, SF("cta") + 50);
  R.roll.visible = up > 0 && unf < 1; R.roll.position.set(R.cx, 0.3 + 0.9 * up + 0.5 * unf, R.cz);
  R.sheet.visible = unf > 0; R.sheet.scale.y = Math.max(0.01, 1.3 * unf); R.sheet.position.set(R.cx, 1.0, R.cz + 0.05);
  const [mx, , mz] = R.V.at("degirmen"), fz = RB[1] + 1.6, BAG = { kind: "bag", hand: "r", text: "", col: "#9a9a92" };
  switch (sh.name) {
    case "hook": ayse({ face: "think", arms: "chin" }, [RB[0] + 1.3, 0, fz], NORTH + 0.4); riza({ face: "wow", arms: "point" }, [RB[0] - 0.2, 0, fz + 0.4], NORTH - 0.2); can({ face: "wow", arms: "hang" }, [RB[0] + 2.2, 0, fz + 0.6], NORTH + 0.5);
      FX.push({ kind: "question", pos: [RB[0] + 1.3, 2.3, fz], size: 0.5, t: (t % 40) / 40 });
      cam = C([RB[0] + 1.6, 1.9, fz + 5.4], [RB[0] + 0.5, 1.5, RB[1] + 0.6], 52, [RB[0] + 1.4, 1.85, fz + 4.8]); overlay = title("TAŞTAKİ\nESKİ YAZI!", 200, 104, "#ffd86a"); break;
    case "recap": { const rz = RB[1] + 1.5; R.lan.m.position.set(RB[0] + 0.55, 1.1, rz - 0.3); R.lan.l.position.set(RB[0] + 0.55, 1.5, rz - 0.1);
      riza({ face: "shock", arms: "holdR" }, [RB[0] + 0.9, 0, rz], 0.4); FX.push({ kind: "exclaim", pos: [RB[0] + 0.9, 2.15, rz], size: 0.5, t: Math.min(1, t / 15) });
      cam = C([RB[0] + 1.4, 2.6, rz + 6.2], [RB[0] + 0.3, 1.4, RB[1] + 0.6], 52, [RB[0] + 1.3, 2.5, rz + 5.6]); overlay = title("ÖNCEKİ BÖLÜM:\nGİZLİ YAZI", 200, 84, "#ffffff"); } break;
    case "wipe": { const w = t % 30 < 15; ayse({ face: "determined", arms: w ? "reach" : "up", tilt: 8 }, [RB[0] + 0.3, 0, fz - 0.4], NORTH); riza({ face: "happy", arms: "hip" }, [RB[0] + 1.6, 0, fz + 0.3], NORTH + 0.5);
      if (t > 20) FX.push({ kind: "dust", pos: [RB[0] + 0.2, 1.6, RB[1] + 0.5], size: 0.6, t: (t % 30) / 30 });
      cam = C([RB[0] + 2.4, 1.9, fz + 4.6], [RB[0] + 0.4, 1.5, RB[1] + 0.4], 50, [RB[0] + 2.2, 1.85, fz + 4.1]); overlay = title("YOSUNLARI\nSİLİYORUZ", 200, 100, "#ffffff"); } break;
    case "read": ayse({ face: "wow", talk: E.talk(f), arms: "point" }, [RB[0] + 1.8, 0, fz + 0.4], NORTH + 0.7);
      FX.push({ kind: "sparkle", pos: [RB[0], RAD, RB[1] + 0.4], size: 1.4, t: (t % 45) / 45 });
      cam = C([RB[0] + 2.0, 1.9, fz + 5.4], [RB[0] + 1.0, 1.5, RB[1] + 0.8], 52, [RB[0] + 1.9, 1.85, fz + 4.8]);
      overlay = both(tag("AYŞE NİNE"), title("UNU PAYLAŞAN KÖY\nHİÇBİR KIŞ\nAÇ KALMAZ!", 190, 78, "#ffd86a")); break;
    case "old": ayse({ face: "happy", talk: E.talk(f), arms: "present" }, [RB[0] + 1.3, 0, fz + 0.2], 0.2); can({ face: "wow", arms: "hang" }, [RB[0] + 2.0, 0, fz + 1.3], WEST - 0.3); usta({ face: "think", arms: "chin" }, [RB[0] + 0.1, 0, fz + 0.9], EAST - 0.3); riza({ face: "happy", arms: "hip" }, [RB[0] + 2.6, 0, fz - 0.2], WEST + 0.3);
      cam = C([RB[0] + 1.5, 2.0, fz + 7.2], [RB[0] + 1.1, 1.4, fz + 0.6], 52, [RB[0] + 1.4, 1.95, fz + 6.6]); overlay = both(tag("AYŞE NİNE"), title("ÇOK ESKİ\nBİR KÖY…", 200, 104, "#ffffff")); break;
    case "heart": { const o = { face: "laugh", arms: "cheer", jump: Math.abs(Math.sin(f / 7)) * 0.25 };
      usta(o, [RB[0] + 0.3, 0, fz + 1.5], 0.1); baba({ ...o, jump: Math.abs(Math.sin(f / 7 + 1)) * 0.25 }, [RB[0] + 1.3, 0, fz + 1.8], -0.1); elif({ ...o, jump: Math.abs(Math.sin(f / 7 + 2)) * 0.25 }, [RB[0] + 2.3, 0, fz + 1.5], -0.3); can({ ...o, jump: Math.abs(Math.sin(f / 7 + 3)) * 0.3 }, [RB[0] + 1.8, 0, fz + 2.5], -0.2); ayse({ face: "happy", arms: "hip" }, [RB[0] - 0.2, 0, fz + 2.6], 0.4);
      cam = C([RB[0] + 1.4, 2.2, fz + 7.6], [RB[0] + 1.0, 1.3, fz + 1.6], 52, [RB[0] + 1.3, 2.1, fz + 7.0]); overlay = title("HADİ İŞE!", 200, 112, "#ffd86a"); } break;
    case "walls": { const c = t % 34 < 17, o = (k) => ({ face: "determined", arms: k ? "hold" : "reach", prop: k ? BAG : undefined });
      usta(o(c), [mx + 3.1, 0, mz + 0.6], WEST); baba(o(!c), [mx + 3.1, 0, mz - 0.8], WEST);
      FX.push({ kind: "dust", pos: [mx + 2.1, 0.5 + 1.8 * p, mz], size: 0.5, t: (t % 17) / 17 });
      cam = C([mx + 7.6, 3.6, mz + 4.4], [mx + 1.2, 1.8, mz - 0.2], 54, [mx + 7.0, 3.6, mz + 4.0]); overlay = title("KAT KAT!", 200, 112, "#ffffff"); } break;
    case "roof": { const late = t > d * 0.6;
      elif({ face: "happy", arms: late ? "cheer" : "hold", prop: late ? undefined : { kind: "bag", hand: "r", text: "", col: "#a8d8f0" } }, [mx + 1.4, 0, mz + 3.6], NORTH - 0.4); can({ face: late ? "laugh" : "determined", arms: "up", jump: late ? Math.abs(Math.sin(f / 6)) * 0.3 : 0 }, [mx - 0.6, 0, mz + 3.9], NORTH + 0.3);
      if (late) FX.push({ kind: "sparkle", pos: [mx, 8.3, mz], size: 1.2, t: ((t - d * 0.6) % 30) / 30 });
      cam = C([mx + 2.4, 2.4, mz + 11.4], [mx + 0.2, 3.4, mz + 1.6], 58, [mx + 2.2, 2.4, mz + 10.6]); overlay = title(late ? "SON BLOK!" : "PENCERELER\nVE ÇATI", 200, 100, late ? "#ffd86a" : "#ffffff"); } break;
    case "done": { const o = { face: "laugh", arms: "cheer" };
      usta(o, [mx - 1.2, 0, mz + 4.0], 0.2); elif(o, [mx, 0, mz + 4.6], 0); can({ ...o, jump: Math.abs(Math.sin(f / 6)) * 0.3 }, [mx + 1.0, 0, mz + 4.2], -0.2); baba(o, [mx + 2.0, 0, mz + 3.8], -0.4); riza({ face: "happy", arms: "wave" }, [mx - 2.2, 0, mz + 3.6], 0.4);
      FX.push({ kind: "stars", pos: [mx, 7.5, mz], size: 1.4, t: (t % 40) / 40 });
      cam = C([mx + 0.8, 2.6, mz + 13.4], [mx + 0.1, 2.4, mz + 2.0], 62, [mx + 0.7, 2.6, mz + 12.8]); overlay = title("DEĞİRMENİN\nGÖVDESİ TAMAM!", 200, 90, "#ffd86a"); } break;
    case "selim": selim({ face: "happy", arms: up > 0.5 ? "present" : "reach" }, [R.cx - 0.9, 0, R.cz - 0.2], EAST - 0.5); can({ face: "wow", arms: "hang" }, [R.cx + 1.1, 0, R.cz + 0.3], WEST + 0.3);
      if (up > 0.6) FX.push({ kind: "sparkle", pos: [R.cx, 1.4, R.cz], size: 0.7, t: (t % 30) / 30 });
      cam = C([R.cx + 0.2, 2.0, R.cz + 6.0], [R.cx, 1.3, R.cz], 50, [R.cx + 0.2, 1.95, R.cz + 5.4]); overlay = title("SELİM'İN\nSANDIĞI", 200, 104, "#ffffff"); break;
    case "cta": selim({ face: "laugh", arms: "up" }, [R.cx - 1.0, 0, R.cz], EAST - 0.2); can({ face: "wow", arms: "up" }, [R.cx + 1.0, 0, R.cz], WEST + 0.2);
      cam = C([R.cx + 0.2, 2.2, R.cz + 7.8], [R.cx, 1.5, R.cz], 52, [R.cx + 0.2, 2.15, R.cz + 7.2]); overlay = title("DEVAMI\nSAAT 15:00'TE!", 220, 100, "#ffd86a"); break;
  }
  const o0 = overlay, cta = followCTA(f, meta.anchors[meta.anchors.length - 1], "DEVAMI BUGÜN 15:00"), bd = badge(17);
  overlay = (g, w, h, x) => { if (o0) o0(g, w, h, x); bd(g, w, h, x); cta(g, w, h, x); };
  const dof = { focus: A.length ? A[0].pos.map((v, i) => (i === 1 ? 1.2 : v)) : cam.look, amount: A.length ? 2 : 0, range: 2.5 };
  return { cam, light, dof, actors: A, fx: FX, flash: 0, overlay, focusPt: cam.look };
}
