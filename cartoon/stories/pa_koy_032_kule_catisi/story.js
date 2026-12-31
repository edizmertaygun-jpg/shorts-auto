// Blok Köy 32. bölüm (10:00) — Sabah, saatin kalbi (ana çark) hâlâ kayıp. Kemal Usta: "Kalbi bulana kadar çatıyı yapalım!" Hasan ile Rıza uzatılmış vinçle (direk 12.2 m, kiriş 12.1 m, halat kx+2.55 m) çatı bloklarını çeker; Elif iskelenin yeni üst platformunda (7.4 m) blokları dizer; Can sayar: on bir, on iki, on üç — kulenin sivri çatısı tamam (`progress("kule", 1)`). Bütün köy alkışlar; Ayşe Nine alkışlamaz, bezdeki boşluğa bakıp gülümser: "Saatin kalbi hep bendeydi!" Blok/voksel köy dizisi (kurgu), Türkçe sesli. A/B yok; sonunda "devamı" saati.
import { Village } from "./engine/village.js";
export const meta = { fps: 30, style: "voxel", frames: 1534, anchors: [14, 93, 284, 385, 541, 624, 715, 815, 937, 1020, 1094, 1168, 1264, 1339, 1456] };
const SHOTS = [[0, "hook"], [89, "recap"], [280, "morning"], [381, "usta"], [537, "haul"], [620, "sky"], [711, "elif"], [811, "count"], [933, "roof"], [1016, "cheer"], [1090, "ayse"], [1164, "gap"], [1260, "turn"], [1335, "whisper"], [1452, "cta"]];
const MS = [-38.6, -12.6]; // değirmen taşının ormandaki eski yeri (15. bölüm)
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
  // öğretmen Nur Hanım (20. bölümün sonunda köprüde belirdi): krem gömlek, lacivert ceket ve etek, uzun kestane saç
  nur: { dress: "#2a3f7a", shirt: "#f2e6cc", jacket: "#2a3f7a", pants: "#3a3048", hair: "long", hairCol: "#7a3a1c", skin: "#eac09a" },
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
const HUB = [-19.8, 5.4, -8.2]; // değirmen kanatları (18. bölümden)
const SIGN = (E, txt, w = 1.5) => { const { THREE } = E, c = document.createElement("canvas"); c.width = 256; c.height = 128; const g = c.getContext("2d");
  g.fillStyle = "#e8d2a0"; g.fillRect(0, 0, 256, 128); g.strokeStyle = "#5a3a1c"; g.lineWidth = 12; g.strokeRect(6, 6, 244, 116);
  g.fillStyle = "#2a1d16"; g.font = `900 70px ${ff}`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(txt, 128, 68);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const grp = new THREE.Group();
  const bd = new THREE.Mesh(new THREE.BoxGeometry(w, w / 2, 0.08), [0, 0, 0, 0, 1, 1].map((k) => k ? new THREE.MeshStandardMaterial({ map: t, roughness: 1 }) : new THREE.MeshStandardMaterial({ color: "#8a5a30", roughness: 1 })));
  bd.position.y = 1.55; bd.castShadow = true; grp.add(bd); const post = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.4, 0.14), new THREE.MeshStandardMaterial({ color: "#6b4a2a", roughness: 1 })); post.position.y = 0.7; post.castShadow = true; grp.add(post); E.scene.add(grp); return grp; };
// mavi çini (22. bölümde Can buldu): oymalı
const makeTile = (E) => { const { THREE } = E, c = document.createElement("canvas"); c.width = c.height = 64; const g = c.getContext("2d"); g.fillStyle = "#2f6fb8"; g.fillRect(0, 0, 64, 64); g.fillStyle = "#5a9ad8"; g.fillRect(4, 4, 56, 56); g.strokeStyle = "#1a2a4a"; g.lineWidth = 4;
  for (const [a, b2, c2, d] of [[14, 14, 30, 14], [14, 14, 14, 30], [40, 20, 52, 20], [46, 20, 46, 36], [16, 44, 30, 44], [23, 38, 23, 52], [40, 46, 52, 52]]) { g.beginPath(); g.moveTo(a, b2); g.lineTo(c2, d); g.stroke(); }
  const tt = new THREE.CanvasTexture(c); tt.colorSpace = THREE.SRGBColorSpace; tt.magFilter = THREE.NearestFilter; const side = new THREE.MeshStandardMaterial({ color: "#2f6fb8", roughness: 0.6 });
  const m = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.06, 0.34), [side, side, new THREE.MeshStandardMaterial({ map: tt, roughness: 0.5 }), side, side, side]); m.castShadow = true; E.scene.add(m); return m; };
// villa camları: 25. bölüme kadar pencere boşlukları (villa "glass" bloklarını gizle; k = görünen oran)
const vHide = (type, k) => { const im = R.V.ims[type]; if (!im) return; const L = im.userData.list, m4 = new R.THREE.Matrix4(); let j = 0; const n = L.filter((b) => b[4] === "villa" && b[3] === type).length;
  L.forEach((b, i) => { if (b[4] !== "villa" || b[3] !== type) return; if (j++ >= Math.floor(k * n)) { m4.makeScale(0, 0, 0); im.setMatrixAt(i, m4); } }); im.instanceMatrix.needsUpdate = true; };
// pınar ve ark (26. bölümde yapıldı) ve dolu havuz
const SPX = -27, SPZ = 19, AZ = 18, AX0 = -26, AX1 = -21; // blok
const poolHole = () => { const im = R.V.ims.stone, L = im.userData.list, m4 = new R.THREE.Matrix4(); m4.makeScale(0, 0, 0);
  L.forEach((b, i) => { if (b[4] === "villa" && b[1] === 0 && b[0] >= -20 && b[0] <= -14 && b[2] >= 18 && b[2] <= 20) im.setMatrixAt(i, m4); }); im.instanceMatrix.needsUpdate = true; };
const spring = (E, B) => { const { THREE } = E, sm = ["#9a968c", "#8a867c", "#a8a49a"].map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 1 })), mo = new THREE.MeshStandardMaterial({ color: "#4f7a34", roughness: 1 });
  for (const [x, y, z, k] of [[-28, 0, 18, 0], [-28, 0, 19, 1], [-28, 0, 20, 2], [-28, 1, 19, 0], [-28, 1, 18, 2], [-29, 0, 19, 1], [-29, 1, 19, 2], [-29, 0, 18, 0], [-29, 0, 20, 0], [-28, 2, 19, 3], [-27, 0, 20, 3], [-27, 0, 17, 1]]) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(B, B, B), k === 3 ? mo : sm[k]); m.position.set(x * B, (y + 0.5) * B, z * B); m.castShadow = true; m.receiveShadow = true; E.scene.add(m); }
  const wm = new THREE.MeshStandardMaterial({ color: "#6ab8f0", roughness: 0.15, transparent: true, opacity: 0.85, emissive: new THREE.Color("#2a6aa8"), emissiveIntensity: 0.3 });
  const gush = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.36, 0.34), wm); gush.position.set(SPX * B - 0.25, 1.0, SPZ * B - 0.9); E.scene.add(gush);
  const pud = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.05, 1.5), wm); pud.position.set(SPX * B + 0.2, 0.03, SPZ * B - 0.9); E.scene.add(pud);
  const cob = new THREE.MeshStandardMaterial({ color: "#8e8a82", roughness: 1 }), cobD = new THREE.MeshStandardMaterial({ color: "#76726a", roughness: 1 });
  for (let x = AX0; x <= AX1; x++) { const g = new THREE.Group(), y0 = B, H = 0.32;
    if (x < -23) { const lg = new THREE.Mesh(new THREE.BoxGeometry(0.3, B, 0.3), R.V.mats.log); lg.position.y = B / 2; lg.castShadow = true; g.add(lg); }
    const base = new THREE.Mesh(new THREE.BoxGeometry(B, 0.12, B), cob); base.position.y = y0 + 0.06; g.add(base);
    for (const s of [-1, 1]) { const w = new THREE.Mesh(new THREE.BoxGeometry(B, H, 0.18), (x + s) % 2 ? cob : cobD); w.position.set(0, y0 + H / 2, s * (B / 2 - 0.09)); w.castShadow = true; g.add(w); }
    g.position.set(x * B, 0, AZ * B); E.scene.add(g); }
  const x0 = (AX0 - 0.5) * B, x1 = (AX1 + 0.5) * B, aw = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, 0.08, B - 0.4), wm); aw.position.set((x0 + x1) / 2, B + 0.17, AZ * B); E.scene.add(aw);
  const fall = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.6, B - 0.4), wm); fall.position.set((AX1 + 0.6) * B, B - 0.1, AZ * B); E.scene.add(fall); return { gush, fall }; };
// paslı dişli (28. bölümde kule temelinden çıktı): üstünde mavi çinideki işaret
const makeGear = (E) => { const { THREE } = E, g = new THREE.Group(), rust = new THREE.MeshStandardMaterial({ color: "#9a5a2a", roughness: 0.9, metalness: 0.3 }), rustD = new THREE.MeshStandardMaterial({ color: "#6a3a1a", roughness: 1 });
  const disk = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.1, 20), rust); disk.castShadow = true; g.add(disk);
  for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6, t = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.1, 0.14), k % 3 ? rust : rustD); t.position.set(Math.cos(a) * 0.48, 0, Math.sin(a) * 0.48); t.rotation.y = -a; t.castShadow = true; g.add(t); }
  const hole = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.12, 12), new THREE.MeshStandardMaterial({ color: "#1d1410" })); g.add(hole);
  const mk = new THREE.MeshStandardMaterial({ color: "#5a9ad8", emissive: new THREE.Color("#5a9ad8"), emissiveIntensity: 0.6, roughness: 0.6 });
  for (const [a, b2, c2, d] of [[14, 14, 30, 14], [14, 14, 14, 30], [40, 20, 52, 20], [46, 20, 46, 36], [16, 44, 30, 44], [23, 38, 23, 52], [40, 46, 52, 52]]) { const x0 = (a - 32) / 64 * 0.62, z0 = (b2 - 32) / 64 * 0.62, x1 = (c2 - 32) / 64 * 0.62, z1 = (d - 32) / 64 * 0.62, L = Math.hypot(x1 - x0, z1 - z0);
    const m = new THREE.Mesh(new THREE.BoxGeometry(L + 0.03, 0.02, 0.03), mk); m.position.set((x0 + x1) / 2, 0.06, (z0 + z1) / 2); m.rotation.y = -Math.atan2(z1 - z0, x1 - x0); g.add(m); }
  E.scene.add(g); return { g, mk, rust, rustD }; };
// saatin kalbi (33. bölümde Ayşe Nine'nin sandığından çıkar): altın çark + mil
const makeHeart = (E) => { const { THREE } = E, g = new THREE.Group(), gold = new THREE.MeshStandardMaterial({ color: "#ffd25a", roughness: 0.3, metalness: 0.8, emissive: new THREE.Color("#a87a10"), emissiveIntensity: 0.45 }), goldD = new THREE.MeshStandardMaterial({ color: "#e0a830", roughness: 0.4, metalness: 0.7 });
  const disk = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.12, 20), gold); disk.castShadow = true; g.add(disk);
  for (let k = 0; k < 10; k++) { const a = k * Math.PI / 5, t = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.12, 0.11), k % 2 ? gold : goldD); t.position.set(Math.cos(a) * 0.35, 0, Math.sin(a) * 0.35); t.rotation.y = -a; t.castShadow = true; g.add(t); }
  for (let k = 0; k < 4; k++) { const sp = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.13, 0.05), goldD); sp.rotation.y = k * Math.PI / 4; g.add(sp); }
  const axle = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.5, 10), goldD); axle.position.y = 0.12; axle.castShadow = true; g.add(axle);
  E.scene.add(g); return { g, gold }; };
export function build(E) {
  const { THREE } = E; R.THREE = THREE;
  R.V = new Village(E, { done: ["ev1", "kulube", "kopru", "kuyu", "tarla", "ev2", "firin", ...FEN, "pazar", "selimev", "degirmen", "okul", "villa"], building: ["kule"] });
  castAll(E, ["usta", "elif", "can", "kiz", "ayse", "baba", "riza", "nur", "anne"]);
  const B = R.V.B;
  forest(E, R.V);
  R.posts = FEN.map((id) => { const [x, , z] = R.V.at(id), m = new THREE.Mesh(new THREE.BoxGeometry(B, B, B), R.V.mats.log); m.position.set(x, B / 2, z); m.castShadow = true; E.scene.add(m); return m; });
  R.st = stone(E, R.V);
  const wood = new THREE.MeshStandardMaterial({ color: "#7a5230", roughness: 0.95 }), cloth = new THREE.MeshStandardMaterial({ color: "#f4f0e4", roughness: 0.9, side: THREE.DoubleSide });
  R.sail = new THREE.Group(); R.spin = new THREE.Group(); R.sail.add(R.spin); E.scene.add(R.sail); R.sail.position.set(...HUB);
  const hub = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.5, 0.5), wood); R.sail.add(hub);
  for (let k = 0; k < 4; k++) { const arm = new THREE.Group(); arm.rotation.z = k * Math.PI / 2 + Math.PI / 4; R.spin.add(arm);
    const beam = new THREE.Mesh(new THREE.BoxGeometry(0.16, 3.3, 0.16), wood); beam.position.y = 1.65; beam.castShadow = true; arm.add(beam);
    for (const yy of [1.0, 2.0, 3.0]) { const r = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.08, 0.08), wood); r.position.set(0.45, yy, 0.02); arm.add(r); }
    const c = new THREE.Mesh(new THREE.BoxGeometry(0.82, 2.4, 0.03), cloth); c.position.set(0.47, 2.0, 0.05); c.castShadow = true; arm.add(c); }
  const [ox, , oz] = R.V.at("okul"); R.sign = SIGN(E, "OKUL"); R.sign.position.set(ox + 2.0, 0, oz + 3.3);
  R.sp = spring(E, B);
  R.V.chop("agac-2_-8", 1);
  const HB = R.V.blocks.filter((b) => b[4] === "kule"), n = HB[0][6]; R.pr = (y) => HB.filter((b) => b[1] <= y).length / n;
  const [kx, , kz] = R.V.at("kule");
  // iskele (kulenin batısı; 32. bölümde en üste 7.4 m'de üçüncü platform eklendi)
  const pole = new THREE.MeshStandardMaterial({ color: "#6b4a2a", roughness: 1 }); const SX = kx - 2.05; R.SX = SX;
  R.front = []; for (const dz of [-1.3, 1.3]) for (const dx of [-0.45, 0.45]) { const q = new THREE.Mesh(new THREE.BoxGeometry(0.14, 9.4, 0.14), pole); q.position.set(SX + dx, 4.7, kz + dz); q.castShadow = true; E.scene.add(q); if (dz > 0) R.front.push(q); }
  for (const y of [3.6, 6.3, 7.4]) { const pl = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.1, 2.9), wood); pl.position.set(SX, y - 0.05, kz); pl.castShadow = true; pl.receiveShadow = true; E.scene.add(pl); }
  // vinç direği (çatı için uzatıldı: 12.2 m, kiriş 12.1 m; halat kx+2.55 m — çatının dışından)
  const p = new THREE.Mesh(new THREE.BoxGeometry(0.18, 12.2, 0.18), pole); p.position.set(kx + 3.0, 6.1, kz); p.castShadow = true; E.scene.add(p);
  const bm = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.16, 0.16), pole); bm.position.set(kx + 2.5, 12.1, kz); bm.castShadow = true; E.scene.add(bm);
  R.PX = kx + 2.55;
  R.rope = new THREE.Mesh(new THREE.BoxGeometry(0.03, 1, 0.03), new THREE.MeshStandardMaterial({ color: "#d8c49a", roughness: 1 })); E.scene.add(R.rope);
  R.lift = new THREE.Mesh(new THREE.BoxGeometry(B * 0.9, B * 0.9, B * 0.9), R.V.mats.roof || R.V.mats.stone); R.lift.castShadow = true; E.scene.add(R.lift);
  R.held = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.42, 0.42), R.V.mats.roof || R.V.mats.stone); R.held.castShadow = true; E.scene.add(R.held);
  // parçaların dizildiği bez (kulenin önü, 31. bölümden)
  R.LX = kx - 0.4; R.LZ = kz + 5.4;
  const cl = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.03, 1.7), new THREE.MeshStandardMaterial({ color: "#d8cfb8", roughness: 1 })); cl.position.set(R.LX, 0.015, R.LZ); cl.receiveShadow = true; E.scene.add(cl);
  const gapM = new THREE.MeshStandardMaterial({ color: "#3a2a1c", roughness: 1 });
  R.gapMark = new THREE.Group(); for (const [x, z, w, d] of [[0, -0.42, 0.9, 0.05], [0, 0.42, 0.9, 0.05], [-0.42, 0, 0.05, 0.9], [0.42, 0, 0.05, 0.9]]) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.02, d), gapM); m.position.set(x, 0.04, z); R.gapMark.add(m); }
  R.gapMark.position.set(R.LX, 0, R.LZ); E.scene.add(R.gapMark);
  R.gear = makeGear(E); R.tile = makeTile(E);
  R.gear.rust.color.set("#ffb468"); R.gear.rustD.color.set("#e08848"); R.gear.rust.metalness = 0.7; R.gear.rust.roughness = 0.4; R.gear.rust.emissive.set("#a85a20"); R.gear.rust.emissiveIntensity = 0.35;
  R.g2 = makeGear(E); R.g2.g.scale.setScalar(0.55); R.g2.mk.emissiveIntensity = 0.3;
  const iron = new THREE.MeshStandardMaterial({ color: "#3a3634", roughness: 0.8, metalness: 0.4 });
  R.hands = [1.05, 0.75].map((L) => { const g = new THREE.Group(); const r = new THREE.Mesh(new THREE.BoxGeometry(L, 0.05, 0.07), iron); r.castShadow = true; g.add(r);
    const tip = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.05, 0.16), iron); tip.rotation.y = Math.PI / 4; tip.position.x = L / 2; g.add(tip);
    const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.06, 10), iron); ring.position.x = -L / 2; g.add(ring); E.scene.add(g); return g; });
  const LX = R.LX, LZ = R.LZ;
  R.gear.g.position.set(LX - 1.15, 0.08, LZ); R.tile.position.set(LX + 1.45, 0.06, LZ + 0.4); R.g2.g.position.set(LX + 0.95, 0.07, LZ - 0.3);
  R.hands.forEach((h, i) => { h.position.set(LX + 0.2 * i - 0.1, 0.06, LZ + (i ? 0.62 : -0.62)); h.rotation.set(0, i ? 0.1 : -0.05, 0); });
}
export function frame(f, E) {
  const X = E.X, sh = shotAt(f), { t, d, f0, f1 } = sh, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const C = (p0, l0, v0, p1, l1, v1) => E.camAt(f, [{ f: f0, pos: p0, look: l0, fov: v0 }, { f: f1, pos: p1 || p0, look: l1 || l0, fov: v1 || v0 }], { creep: 0.03 });
  const put = (id, seed, pos, o, yaw) => A.push({ id, pos, st: st(seed, o), ...(yaw !== undefined ? { yaw } : {}) });
  let cam, light = "day", overlay = null;
  const usta = (o, p, y) => put("usta", 7, p, o, y), elif = (o, p, y) => put("elif", 3, p, o, y), can = (o, p, y) => put("can", 5, p, o, y), kiz = (o, p, y) => put("kiz", 13, p, o, y), ayse = (o, p, y) => put("ayse", 29, p, o, y),
    baba = (o, p, y) => put("baba", 11, p, o, y), riza = (o, p, y) => put("riza", 23, p, o, y), nur = (o, p, y) => put("nur", 31, p, o, y), anne = (o, p, y) => put("anne", 17, p, o, y);
  const WEST = -Math.PI / 2, EAST = Math.PI / 2, NORTH = Math.PI;
  const s = (a, b) => X.smooth(X.span(f, a, b)), EL = SF("elif"), CO = SF("count"), RO = SF("roof");
  R.spin.rotation.z = -f / 40; [...R.posts, R.st.SG, R.sign, R.sail].forEach((m) => (m.visible = false));
  R.V.progress("villa", 1); poolHole();
  R.sp.gush.scale.x = 1 + 0.15 * Math.sin(f / 2.5); R.sp.fall.scale.y = 1 + 0.15 * Math.sin(f / 3);
  const pv = f < EL ? R.pr(10) : f < CO ? R.pr(10) + (R.pr(11) - R.pr(10)) * s(EL + 10, CO - 5) : R.pr(11) + (1 - R.pr(11)) * s(CO + 10, RO - 5);
  R.V.progress("kule", pv);
  const [kx, , kz] = R.V.at("kule"), LX = R.LX, LZ = R.LZ, SX = R.SX, PT = 7.4;
  light = ["day", "golden", 0.25];
  R.rope.visible = false; R.lift.visible = false; R.held.visible = false;
  const lift = (h) => { R.lift.visible = true; R.lift.position.set(R.PX, h, kz); R.rope.visible = true; R.rope.position.set(R.PX, (12.0 + h) / 2, kz); R.rope.scale.y = Math.max(0.1, 12.0 - h); };
  R.front.forEach((m) => (m.visible = sh.name !== "elif"));
  R.gear.mk.emissiveIntensity = 0.5;
  const crowd = (o = {}) => { usta({ face: "laugh", arms: "cheer", ...o }, [kx + 1.3, 0, kz + 3.4], 0); elif({ face: "laugh", arms: "cheer", ...o }, [kx - 0.3, 0, kz + 3.6], 0); can({ face: "laugh", arms: "up", ...o }, [kx + 0.5, 0, kz + 4.2], 0);
    riza({ face: "happy", arms: "cheer", ...o }, [kx + 2.3, 0, kz + 3.0], -0.3); baba({ face: "happy", arms: "cheer", ...o }, [kx - 1.3, 0, kz + 3.2], 0.3); nur({ face: "happy", arms: "cheer", ...o }, [kx - 2.2, 0, kz + 2.8], 0.4); };
  switch (sh.name) {
    case "hook": can({ face: "think", arms: "chin" }, [LX - 0.3, 0, LZ - 1.4], 0.1);
      FX.push({ kind: "question", pos: [LX, 1.0, LZ], size: 0.7, t: (t % 30) / 30 });
      cam = C([LX + 0.2, 2.9, LZ + 4.4], [LX, 1.0, LZ - 0.8], 56, [LX + 0.2, 2.8, LZ + 4.0]); overlay = title("SAATİN KALBİ\nNEREDE?", 200, 100, "#ffd86a"); break;
    case "recap": riza({ face: "think", arms: "hang" }, [LX + 0.9, 0, LZ - 1.3], -0.2); can({ face: "think", arms: "chin" }, [LX - 0.3, 0, LZ - 1.4], 0); usta({ face: "think", arms: "chin" }, [LX - 1.4, 0, LZ - 1.3], 0.2);
      cam = C([LX, 2.0, LZ + 4.6], [LX, 1.0, LZ - 0.8], 54, [LX, 1.95, LZ + 4.2]); overlay = title("ÖNCEKİ BÖLÜM:\nKAYIP KALP", 200, 84, "#ffffff"); break;
    case "morning": FX.push({ kind: "sparkle", pos: [kx, 8.2, kz + 1.5], size: 0.8, t: (t % 26) / 26 });
      cam = C([kx + 0.8, 3.0, kz + 10.2], [kx, 4.4, kz], 64, [kx + 0.8, 3.2, kz + 9.8]); overlay = title("GÜNAYDIN\nKULE!", 200, 104, "#ffd86a"); break;
    case "usta": usta({ face: "laugh", talk: E.talk(f), arms: (t % 14) < 7 ? "cheer" : "present" }, [kx + 0.4, 0, kz + 3.6], 0); elif({ face: "happy", arms: "hang" }, [kx - 0.7, 0, kz + 3.2], 0.4); baba({ face: "happy", arms: "hip" }, [kx + 1.5, 0, kz + 3.1], -0.4);
      cam = C([kx + 0.4, 1.8, kz + 7.8], [kx + 0.4, 1.3, kz + 3.0], 50, [kx + 0.4, 1.75, kz + 7.4]); overlay = both(tag("KEMAL USTA"), title("ÇATIYI\nYAPALIM!", 200, 104, "#ffd86a")); break;
    case "haul": { const k = (t % 54) / 54; lift(0.45 + 9.0 * X.smooth(k)); const c = (t % 16) < 8;
      baba({ face: "determined", arms: c ? "up" : "reach" }, [kx + 3.6, 0, kz + 0.6], WEST - 0.3); riza({ face: "determined", arms: c ? "reach" : "up" }, [kx + 3.6, 0, kz + 1.6], WEST - 0.5);
      cam = C([kx + 0.2, 2.2, kz + 7.0], [kx + 3.0, 2.6, kz + 0.8], 60, [kx + 0.2, 2.3, kz + 6.7]); overlay = title("HALATI\nÇEKİN!", 200, 104, "#ffffff"); } break;
    case "sky": { const k = X.smooth(Math.min(1, t / (d - 10))); lift(2.0 + 8.6 * k);
      cam = C([kx + 0.6, 1.4, kz + 7.2], [kx + 1.4, 7.4, kz], 62, [kx + 0.6, 1.4, kz + 7.0], [kx + 1.6, 8.6, kz]); overlay = title("GÖKYÜZÜNE\nDOĞRU!", 200, 100, "#ffd86a"); } break;
    case "elif": { const c = (t % 20) < 10; elif({ face: "determined", arms: c ? "reach" : "hold" }, [SX - 0.3, PT, kz + 0.4], EAST - 0.5);
      if (c) { R.held.visible = true; R.held.position.set(SX + 0.2, PT + 1.25, kz + 0.8); }
      FX.push({ kind: "dust", pos: [kx - 1.0, 10.0, kz + 1.0], size: 0.5, t: (t % 15) / 15 });
      cam = C([SX + 0.6, PT + 1.5, kz + 6.0], [SX + 0.6, PT + 1.4, kz], 56, [SX + 0.6, PT + 1.5, kz + 5.6]); overlay = title("ELİF\nTEPEDE!", 200, 104, "#ffffff"); } break;
    case "count": can({ face: "laugh", talk: E.talk(f), arms: "count" }, [kx + 0.5, 0, kz + 3.8], 0.2); kiz({ face: "happy", arms: "up" }, [kx - 0.5, 0, kz + 3.5], 0.2);
      cam = C([kx + 0.4, 1.7, kz + 8.6], [kx + 0.3, 1.7, kz + 3.8], 56, [kx + 0.4, 1.6, kz + 8.8], [kx, 7.6, kz], 66); overlay = both(t < d * 0.45 ? tag("CAN") : null, title("ON BİR, ON İKİ,\nON ÜÇ!", 200, 92, "#ffd86a")); break;
    case "roof": FX.push({ kind: "sparkle", pos: [kx, 11.8, kz + 0.6], size: 0.9, t: (t % 26) / 26 });
      cam = C([kx + 1.0, 9.0, kz + 12.0], [kx, 8.6, kz], 58, [kx + 1.0, 9.4, kz + 11.4]); overlay = title("SİVRİ ÇATI\nTAMAM!", 200, 100, "#ffd86a"); break;
    case "cheer": crowd(); FX.push({ kind: "stars", pos: [kx, 10.8, kz + 1.0], size: 0.9, t: (t % 26) / 26 });
      cam = C([kx + 0.3, 5.0, kz + 13.4], [kx, 5.2, kz], 62, [kx + 0.3, 5.0, kz + 13.0]); overlay = title("BRAVO!", 200, 120, "#ffd86a"); break;
    case "ayse": ayse({ face: "happy", arms: "hang" }, [LX + 0.9, 0, LZ - 1.2], -0.3);
      cam = C([LX + 0.9, 1.8, LZ + 3.2], [LX + 0.9, 1.2, LZ - 1.3], 46, [LX + 0.9, 1.75, LZ + 2.9]); overlay = title("AMA AYŞE\nNİNE…", 200, 104, "#ffffff"); break;
    case "gap": ayse({ face: "smug", arms: "hang" }, [LX + 0.9, 0, LZ - 1.2], -0.3);
      FX.push({ kind: "sparkle", pos: [LX, 0.3, LZ], size: 0.6, t: (t % 24) / 24 });
      cam = C([LX + 0.3, 3.0, LZ + 3.8], [LX + 0.2, 0.5, LZ - 0.4], 54, [LX + 0.3, 2.9, LZ + 3.5]); overlay = title("O BOŞLUĞA\nBAKIYOR", 200, 100, "#ffffff"); break;
    case "turn": ayse({ face: "smug", arms: "hang" }, [LX + 0.9, 0, LZ - 1.2], -0.2); can({ face: "shock", arms: "hang" }, [LX - 0.3, 0, LZ - 1.5], EAST - 0.9); usta({ face: "wow", arms: "hip" }, [LX - 1.4, 0, LZ - 1.4], EAST - 0.9); elif({ face: "wow", arms: "hang" }, [LX + 2.0, 0, LZ - 1.5], WEST + 0.9);
      FX.push({ kind: "exclaim", pos: [LX - 0.3, 1.6, LZ - 1.5], size: 0.45, t: (t % 30) / 30 });
      cam = C([LX + 0.4, 2.2, LZ + 4.6], [LX + 0.4, 1.1, LZ - 1.2], 54, [LX + 0.4, 2.15, LZ + 4.3]); overlay = title("HERKES\nŞAŞKIN!", 200, 104, "#ffffff"); break;
    case "whisper": ayse({ face: "smug", talk: E.talk(f), arms: "whisper" }, [LX + 0.9, 0, LZ - 1.2], -0.1); can({ face: "wow", arms: "hang" }, [LX - 0.1, 0, LZ - 1.5], EAST - 0.8);
      cam = C([LX + 0.6, 1.7, LZ + 3.0], [LX + 0.5, 1.2, LZ - 1.3], 46, [LX + 0.6, 1.65, LZ + 2.7]); overlay = both(tag("AYŞE NİNE"), title("KALP\nBENDEYDİ!", 200, 110, "#ffd86a")); break;
    case "cta": ayse({ face: "smug", arms: "hang" }, [LX + 0.9, 0, LZ - 1.2], -0.1); can({ face: "wow", arms: "up" }, [LX - 0.3, 0, LZ - 1.5], EAST - 0.8); usta({ face: "wow", arms: "hip" }, [LX - 1.4, 0, LZ - 1.4], EAST - 0.9); elif({ face: "wow", arms: "hang" }, [LX + 2.0, 0, LZ - 1.5], WEST + 0.9);
      cam = C([LX + 0.4, 2.6, LZ + 5.8], [LX + 0.4, 1.0, LZ - 2.2], 58, [LX + 0.4, 2.6, LZ + 5.4]); overlay = title("DEVAMI\nSAAT 15:00'TE!", 220, 100, "#ffd86a"); break;
  }
  const o0 = overlay, cta = followCTA(f, meta.anchors[meta.anchors.length - 1], "DEVAMI BUGÜN 15:00"), bd = badge(32);
  overlay = (g, w, h, x) => { if (o0) o0(g, w, h, x); bd(g, w, h, x); cta(g, w, h, x); };
  const dof = { focus: A.length ? A[0].pos.map((v, i) => (i === 1 ? v + 1.2 : v)) : cam.look, amount: A.length ? 2 : 0, range: 2.5 };
  return { cam, light, dof, actors: A, fx: FX, flash: 0, overlay, focusPt: cam.look };
}
