// Blok Köy 28. bölüm (20:00) — Ayşe Nine eski saat kulesini anlatır (çan çalınca bütün köy aynı anda sofraya otururmuş). Kemal Usta: "Yeni kuleyi kuyunun kuzeyine kuracağız!" Akşam fenerlerin ışığında kule (kule, [0,-13] blok) temeli kazılır, taş taban blok blok oturur (`progress("kule", R.pr(0))`). Can'ın küreği bir şeye çarpar: topraktan paslı, kocaman bir dişli çıkar; üstünde mavi çinideki (22. bölüm) işaretin aynısı. Eski saatin parçası mı? Blok/voksel köy dizisi (kurgu), Türkçe sesli. A/B yok; sonunda "devamı" saati.
import { Village } from "./engine/village.js";
export const meta = { fps: 30, style: "voxel", frames: 1490, anchors: [14, 123, 340, 431, 626, 796, 906, 992, 1105, 1203, 1312, 1408] };
const SHOTS = [[0, "hook"], [119, "recap"], [336, "gather"], [427, "ayse"], [622, "usta"], [792, "dig"], [902, "base"], [988, "clang"], [1101, "gear"], [1199, "mark"], [1308, "ask"], [1404, "cta"]];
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
  E.scene.add(g); return { g, mk }; };
export function build(E) {
  const { THREE } = E; R.THREE = THREE;
  R.V = new Village(E, { done: ["ev1", "kulube", "kopru", "kuyu", "tarla", "ev2", "firin", ...FEN, "pazar", "selimev", "degirmen", "okul", "villa"], building: ["kule"] });
  castAll(E, ["usta", "elif", "can", "kiz", "ayse", "baba", "riza", "nur"]);
  const B = R.V.B;
  forest(E, R.V);
  R.posts = FEN.map((id) => { const [x, , z] = R.V.at(id), m = new THREE.Mesh(new THREE.BoxGeometry(B, B, B), R.V.mats.log); m.position.set(x, B / 2, z); m.castShadow = true; E.scene.add(m); return m; });
  R.lamps = FEN.map((id) => { const [x, , z] = R.V.at(id), l = new THREE.PointLight(new THREE.Color("#ffc060"), 0, 11, 1.3); l.position.set(x, 4.3, z); E.scene.add(l); return l; });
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
  R.V.chop("agac-2_-8", 1); // 1. bölümde kesilen ağaç (kule ile kuyu arası)
  const HB = R.V.blocks.filter((b) => b[4] === "kule"), n = HB[0][6]; R.pr = (y) => HB.filter((b) => b[1] <= y).length / n;
  const [kx, , kz] = R.V.at("kule");
  // temel çukuru (kazılan toprak) ve kenarında toprak yığını
  R.pit = new THREE.Mesh(new THREE.BoxGeometry(5 * B, 0.04, 5 * B), new THREE.MeshStandardMaterial({ color: "#5e3e22", roughness: 1 })); R.pit.position.set(kx, 0.02, kz); R.pit.receiveShadow = true; E.scene.add(R.pit);
  R.heap = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.5, 1.0), new THREE.MeshStandardMaterial({ color: "#6a4628", roughness: 1 })); R.heap.position.set(kx - 3.4, 0.25, kz + 1.0); R.heap.castShadow = true; E.scene.add(R.heap);
  // kazı alanında fener
  R.lan = glowBlock(E, THREE, [kx + 2.9, 0.25, kz + 2.6], 0.32, "#ffb040", 0, 9);
  R.gear = makeGear(E); R.tile = makeTile(E);
  // eski saat kulesi (Ayşe Nine'nin anlattığı; hayal: yarı saydam)
  R.ghost = new THREE.Group(); const gm = new THREE.MeshStandardMaterial({ color: "#ffffff", transparent: true, opacity: 0.35, emissive: new THREE.Color("#ffe8b0"), emissiveIntensity: 0.6, depthWrite: false });
  for (let y = 0; y < 9; y++) { const m = new THREE.Mesh(new THREE.BoxGeometry(2.7, B, 2.7), gm); m.position.y = (y + 0.5) * B; R.ghost.add(m); }
  const roof = new THREE.Mesh(new THREE.ConeGeometry(2.4, 2.4, 4), gm); roof.rotation.y = Math.PI / 4; roof.position.y = 9 * B + 1.2; R.ghost.add(roof);
  const face = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 0.1, 24), new THREE.MeshStandardMaterial({ color: "#fff6dc", emissive: new THREE.Color("#ffd880"), emissiveIntensity: 0.8, transparent: true, opacity: 0.8, depthWrite: false })); face.rotation.x = Math.PI / 2; face.position.set(0, 6.6 * B, 1.4); R.ghost.add(face);
  for (const [l, a] of [[0.7, 0], [0.5, 1.6]]) { const h = new THREE.Mesh(new THREE.BoxGeometry(0.08, l, 0.05), new THREE.MeshStandardMaterial({ color: "#3a2a1a" })); h.geometry.translate(0, l / 2, 0); h.position.set(0, 6.6 * B, 1.47); h.rotation.z = -a; R.ghost.add(h); }
  R.ghost.position.set(kx, 0, kz); E.scene.add(R.ghost);
}
export function frame(f, E) {
  const X = E.X, sh = shotAt(f), { t, d, f0, f1 } = sh, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const C = (p0, l0, v0, p1, l1, v1) => E.camAt(f, [{ f: f0, pos: p0, look: l0, fov: v0 }, { f: f1, pos: p1 || p0, look: l1 || l0, fov: v1 || v0 }], { creep: 0.03 });
  const put = (id, seed, pos, o, yaw) => A.push({ id, pos, st: st(seed, o), ...(yaw !== undefined ? { yaw } : {}) });
  let cam, light = "day", overlay = null;
  const usta = (o, p, y) => put("usta", 7, p, o, y), elif = (o, p, y) => put("elif", 3, p, o, y), can = (o, p, y) => put("can", 5, p, o, y), kiz = (o, p, y) => put("kiz", 13, p, o, y), ayse = (o, p, y) => put("ayse", 29, p, o, y),
    baba = (o, p, y) => put("baba", 11, p, o, y), riza = (o, p, y) => put("riza", 23, p, o, y), nur = (o, p, y) => put("nur", 31, p, o, y);
  const WEST = -Math.PI / 2, EAST = Math.PI / 2, NORTH = Math.PI;
  const s = (a, b) => X.smooth(X.span(f, a, b)), DG = SF("dig"), BS = SF("base"), CL = SF("clang"), GR = SF("gear");
  R.spin.rotation.z = -f / 40; [...R.posts, R.st.SG, R.sign, R.sail].forEach((m) => (m.visible = false)); // uzak tekil mesh'lerin kenar çizgisi yapıların üstüne düşmesin
  R.V.progress("villa", 1); poolHole();
  R.sp.gush.scale.x = 1 + 0.15 * Math.sin(f / 2.5); R.sp.fall.scale.y = 1 + 0.15 * Math.sin(f / 3);
  R.V.progress("kule", f < BS ? 0 : R.pr(0) * s(BS + 5, CL - 8));
  const B = R.V.B, [kx, , kz] = R.V.at("kule");
  const dusk = f < SF("gather"), night = !dusk; light = dusk ? ["day", "golden", 0.75] : ["golden", "night", 0.45];
  R.lamps.forEach((l) => (l.intensity = night ? 5 : 0)); R.lan.m.visible = f >= DG; R.lan.l.intensity = f >= DG ? 6 : 0;
  R.pit.visible = f >= DG; R.pit.material.color.set("#5e3e22"); R.pit.scale.set(f < BS ? Math.max(0.05, s(DG, BS - 10)) : 1, 1, f < BS ? Math.max(0.05, s(DG, BS - 10)) : 1); R.heap.visible = f >= DG; R.heap.scale.y = f < BS ? Math.max(0.1, s(DG, BS)) : 1;
  R.ghost.visible = sh.name === "recap"; R.ghost.children.forEach((m) => { if (m.material.transparent && m.geometry.type === "BoxGeometry") m.material.opacity = 0.32 * s(SF("recap"), SF("recap") + 40); });
  // dişli: clang'dan sonra topraktan çıkar
  const gp = [kx + 1.2, 0, kz + 2.9]; R.gear.g.visible = f >= CL + 50; R.tile.visible = sh.name === "mark";
  const up = s(CL + 50, GR + 40); R.gear.g.position.set(gp[0], -0.2 + 0.3 * up, gp[2]); R.gear.g.rotation.set(-0.5 * (1 - up), 0, 0.3 * (1 - up)); R.gear.mk.emissiveIntensity = sh.name === "mark" ? 0.9 + 0.4 * Math.sin(f / 6) : 0.5;
  if (f >= GR + 40) R.gear.g.position.y = 0.1;
  R.tile.position.set(gp[0] + 0.95, 0.05, gp[2] + 0.1);
  const ku = [0, 0, 0]; // kuyu
  switch (sh.name) {
    case "hook": can({ face: "think", arms: "chin", look: 1 }, [ku[0] + 1.5, 0, ku[2] + 1.6], 0.3); FX.push({ kind: "question", pos: [1.5, 2.2, 1.6], size: 0.5, t: (t % 30) / 30 });
      cam = C([2.4, 1.6, 5.4], [1.4, 1.2, 1.5], 48, [2.3, 1.58, 5.0]); overlay = title("ZAMAN NASIL\nÖĞRENİLİR?", 200, 96, "#ffd86a"); break;
    case "recap": ayse({ face: "happy", arms: "point" }, [0.3, 0, -6.8], NORTH + 0.7); can({ face: "wow", arms: "hang" }, [1.3, 0, -7.0], NORTH - 0.5);
      cam = C([1.1, 2.0, -3.6], [0.2, 3.6, kz], 62, [1.0, 2.0, -4.1]); overlay = title("ESKİ\nSAAT KULESİ", 200, 100, "#ffd86a"); break;
    case "gather": ayse({ face: "happy", arms: "hang" }, [ku[0], 0, ku[2] + 1.6], 0); usta({ face: "happy", arms: "hip" }, [ku[0] + 1.4, 0, ku[2] + 1.4], -0.6); can({ face: "happy", arms: "hang" }, [ku[0] - 1.3, 0, ku[2] + 1.5], 0.6);
      baba({ face: "happy", arms: "hang" }, [ku[0] + 2.0, 0, ku[2] + 0.3], -1.0); nur({ face: "happy", arms: "hang" }, [ku[0] - 2.0, 0, ku[2] + 0.3], 1.0);
      cam = C([0.3, 2.6, 7.6], [0, 1.2, 0.6], 56, [0.3, 2.5, 7.0]); overlay = title("KUYUNUN\nBAŞINDA", 200, 104, "#ffffff"); break;
    case "ayse": ayse({ face: "happy", talk: t > 30 ? E.talk(f) : 0, arms: t > 100 ? "present" : "hang" }, [ku[0], 0, ku[2] + 1.6], 0); can({ face: "wow", arms: "hang" }, [ku[0] - 1.3, 0, ku[2] + 1.5], 0.6);
      FX.push({ kind: "hearts", pos: [0, 2.6, 1.6], size: 0.45, t: (t % 40) / 40 });
      cam = C([0.0, 1.8, 5.2], [-0.3, 1.3, 1.5], 48, [0.0, 1.75, 4.8]); overlay = both(t > 30 ? tag("AYŞE NİNE") : null, title("ÇAN ÇALINCA\nHERKES SOFRAYA!", 200, 88, "#ffd86a")); break;
    case "usta": usta({ face: "determined", talk: t > 40 ? E.talk(f) : 0, arms: t > 40 ? "point" : "hip" }, [ku[0] + 1.4, 0, ku[2] + 1.4], NORTH + 0.2); baba({ face: "happy", arms: "hang" }, [ku[0] + 2.0, 0, ku[2] + 0.3], -1.0);
      cam = C([2.6, 1.8, 4.8], [1.3, 1.4, 1.2], 48, [2.5, 1.75, 4.4]); overlay = both(t > 40 ? tag("KEMAL USTA") : null, title("KUYUNUN\nKUZEYİNE!", 200, 104, "#ffd86a")); break;
    case "dig": { const c = (t % 20) < 10; usta({ face: "determined", arms: c ? "up" : "reach" }, [kx + 2.6, 0, kz + 1.0], WEST); riza({ face: "determined", arms: c ? "reach" : "up" }, [kx - 0.8, 0, kz + 2.7], NORTH); baba({ face: "determined", arms: c ? "up" : "reach" }, [kx + 0.9, 0, kz + 2.7], NORTH - 0.3);
      FX.push({ kind: "dust", pos: [kx, 0.3, kz + 1.4], size: 0.7, t: (t % 15) / 15 });
      cam = C([kx + 1.4, 3.0, kz + 7.6], [kx + 0.6, 0.6, kz + 1.0], 56, [kx + 1.3, 2.9, kz + 7.0]); overlay = title("TEMEL\nKAZILIYOR!", 200, 104, "#ffd86a"); } break;
    case "base": usta({ face: "happy", arms: (t % 20) < 10 ? "reach" : "hold" }, [kx + 2.7, 0, kz + 1.0], WEST); riza({ face: "happy", arms: "hip" }, [kx - 0.8, 0, kz + 2.9], NORTH); can({ face: "wow", arms: "hang" }, [kx + 1.4, 0, kz + 3.0], NORTH);
      cam = C([kx + 1.6, 3.4, kz + 7.8], [kx + 0.4, 0.6, kz + 0.6], 56, [kx + 1.5, 3.3, kz + 7.2]); overlay = title("TAŞ TABAN!", 220, 108, "#ffffff"); break;
    case "clang": { const hit = t > 30; can({ face: hit ? "shock" : "determined", arms: hit ? "up" : "reach" }, [gp[0], 0, gp[2] + 0.8], NORTH);
      if (hit) { FX.push({ kind: "burst", pos: [gp[0], 0.4, gp[2]], size: 0.6, t: Math.min(1, (t - 30) / 15) }); FX.push({ kind: "exclaim", pos: [gp[0], 2.2, gp[2] + 0.8], size: 0.5, t: (t % 30) / 30 }); }
      cam = C([gp[0] + 1.6, 1.6, gp[2] + 4.0], [gp[0] + 0.2, 0.9, gp[2] + 0.4], 48, [gp[0] + 1.5, 1.55, gp[2] + 3.6]); overlay = title("ÇIN!", 220, 120, "#ffd86a"); } break;
    case "gear": can({ face: "wow", arms: "hang" }, [gp[0] - 0.6, 0, gp[2] + 1.0], NORTH + 0.4); usta({ face: "wow", arms: "hip" }, [gp[0] + 0.7, 0, gp[2] + 1.4], NORTH - 0.5);
      FX.push({ kind: "sparkle", pos: [gp[0], 0.5, gp[2]], size: 0.5, t: (t % 24) / 24 });
      cam = C([gp[0] + 0.2, 1.9, gp[2] + 4.4], [gp[0] + 0.1, 0.8, gp[2] + 0.5], 50, [gp[0] + 0.2, 1.8, gp[2] + 4.0]); overlay = title("PASLI BİR\nDİŞLİ!", 200, 104, "#ffd86a"); break;
    case "mark":
      FX.push({ kind: "sparkle", pos: [gp[0] + 0.45, 0.3, gp[2] + 0.1], size: 0.6, t: (t % 24) / 24 });
      cam = C([gp[0] + 0.5, 1.6, gp[2] + 1.9], [gp[0] + 0.45, 0.05, gp[2] + 0.05], 46, [gp[0] + 0.5, 1.4, gp[2] + 1.6]); overlay = title("ÇİNİDEKİ\nİŞARET!", 200, 104, "#ffd86a"); break;
    case "ask": can({ face: "think", arms: "chin" }, [gp[0] - 0.6, 0, gp[2] + 1.0], NORTH + 0.4); ayse({ face: "think", arms: "hang" }, [gp[0] + 0.7, 0, gp[2] + 1.2], -0.6);
      FX.push({ kind: "question", pos: [gp[0] + 0.15, 2.3, gp[2] + 1.0], size: 0.6, t: (t % 30) / 30 });
      cam = C([gp[0] + 0.3, 1.8, gp[2] + 4.2], [gp[0] + 0.15, 1.0, gp[2] + 0.6], 50, [gp[0] + 0.3, 1.75, gp[2] + 3.8]); overlay = title("ESKİ SAATİN\nPARÇASI MI?", 200, 96, "#ffd86a"); break;
    case "cta": can({ face: "determined", arms: "point" }, [gp[0] - 0.6, 0, gp[2] + 1.0], NORTH + 0.4); ayse({ face: "happy", arms: "hang" }, [gp[0] + 0.7, 0, gp[2] + 1.2], -0.6); usta({ face: "think", arms: "chin" }, [kx + 2.7, 0, kz + 1.0], WEST + 0.6);
      cam = C([gp[0] + 0.6, 2.6, gp[2] + 5.6], [gp[0], 1.0, gp[2] - 0.6], 54, [gp[0] + 0.6, 2.55, gp[2] + 5.0]); overlay = title("DEVAMI\nYARIN 10:00'DA!", 220, 100, "#ffd86a"); break;
  }
  const o0 = overlay, cta = followCTA(f, meta.anchors[meta.anchors.length - 1], "DEVAMI YARIN 10:00"), bd = badge(28);
  overlay = (g, w, h, x) => { if (o0) o0(g, w, h, x); bd(g, w, h, x); cta(g, w, h, x); };
  const dof = { focus: A.length ? A[0].pos.map((v, i) => (i === 1 ? v + 1.2 : v)) : cam.look, amount: A.length ? 2 : 0, range: 2.5 };
  return { cam, light, dof, actors: A, fx: FX, flash: 0, overlay, focusPt: cam.look };
}
