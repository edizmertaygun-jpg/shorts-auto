// Blok Köy 40. bölüm (20:00) — Akşam; Rıza'nın taş evi (ev4) hazır ama içi karanlık. Bütün köy kapının önünde elinde küçük hediyelerle toplanır: Zehra sıcak ekmek (`R.bread`), Ayşe Nine renkli yamalı yorgan (`makeQuilt()`, katlı `R.qf` → açık `R.qa` Rıza'nın omzunda); Can evin ilk fenerini yakar (kapının sağında asılı `R.doorLamp` + içeride `R.inL` nokta ışık), pencereler altın gibi parlar (`R.wins` pencere parıltıları). Rıza: "Ömrüm boyunca ilk kez bir evim var." Koyunlar ağılda uyur. Son: Nur Hanım fenerini alıp okula döner — o hâlâ okulun bir köşesinde uyuyor (41: Nur Hanım'a ev, ev5 [-12,-14]). Blok/voksel köy dizisi (kurgu), Türkçe sesli. A/B yok; sonunda "devamı" saati.
import { Village } from "./engine/village.js";
export const meta = { fps: 30, style: "voxel", frames: 1356, anchors: [14, 88, 243, 343, 434, 512, 623, 714, 801, 974, 1052, 1178, 1274] };
const SHOTS = [[0, "hook"], [84, "recap"], [239, "gather"], [339, "gifts"], [430, "bread"], [508, "quilt"], [619, "lamp"], [710, "glow"], [797, "rizatalk"], [970, "sheep"], [1048, "nur"], [1174, "school"], [1270, "cta"]];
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
const makeHeart = (E) => { const { THREE } = E, g = new THREE.Group(), gold = new THREE.MeshStandardMaterial({ color: "#ffd25a", roughness: 0.3, metalness: 0.8, emissive: new THREE.Color("#a87a10"), emissiveIntensity: 0.45 }), goldD = new THREE.MeshStandardMaterial({ color: "#e0a830", roughness: 0.4, metalness: 0.7 });
  const disk = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.12, 20), gold); disk.castShadow = true; g.add(disk);
  for (let k = 0; k < 10; k++) { const a = k * Math.PI / 5, t = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.12, 0.11), k % 2 ? gold : goldD); t.position.set(Math.cos(a) * 0.35, 0, Math.sin(a) * 0.35); t.rotation.y = -a; t.castShadow = true; g.add(t); }
  for (let k = 0; k < 4; k++) { const sp = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.13, 0.05), goldD); sp.rotation.y = k * Math.PI / 4; g.add(sp); }
  const axle = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.5, 10), goldD); axle.position.y = 0.12; axle.castShadow = true; g.add(axle);
  E.scene.add(g); return { g, gold }; };
// bakır malzeme ve çan (35. bölümde döküldü)
const copperMat = (E, c = "#d9823e") => new E.THREE.MeshStandardMaterial({ color: c, roughness: 0.35, metalness: 0.75, emissive: new E.THREE.Color("#5a2a0a"), emissiveIntensity: 0.25 });
const makeBell = (E, mat) => { const { THREE } = E, g = new THREE.Group(), m = mat || copperMat(E);
  const pts = [[0.001, 0.64], [0.2, 0.63], [0.25, 0.56], [0.27, 0.42], [0.29, 0.26], [0.34, 0.13], [0.43, 0.04], [0.44, 0.0], [0.4, 0.0]].map(([r, y]) => new THREE.Vector2(r, y));
  const body = new THREE.Mesh(new THREE.LatheGeometry(pts, 14), m); body.material.side = THREE.DoubleSide; body.castShadow = true; g.add(body);
  const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.445, 0.445, 0.05, 14), m); rim.position.y = 0.045; g.add(rim);
  const loop = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.14, 0.06), m); loop.position.y = 0.7; g.add(loop);
  E.scene.add(g); return g; };
const makePot = (E) => { const { THREE } = E, g = new THREE.Group(), m = copperMat(E, "#c8733a");
  const b = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.15, 0.16, 12), m); b.castShadow = true; g.add(b);
  for (const s of [-1, 1]) { const h = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.03, 0.04), m); h.position.set(s * 0.2, 0.05, 0); g.add(h); } E.scene.add(g); return g; };
// çan için ortak kule takımı: iskele (3.6 ve 6.3 m), vinç direği, çalışan saat düzeneği
const towerKit = (E) => { const { THREE } = E, [kx, , kz] = R.V.at("kule"), wood = new THREE.MeshStandardMaterial({ color: "#7a5230", roughness: 0.95 }), pole = new THREE.MeshStandardMaterial({ color: "#6b4a2a", roughness: 1 }); const SX = kx - 2.05; R.SX = SX;
  R.front = []; for (const dz of [-1.3, 1.3]) for (const dx of [-0.45, 0.45]) { const q = new THREE.Mesh(new THREE.BoxGeometry(0.14, 9.4, 0.14), pole); q.position.set(SX + dx, 4.7, kz + dz); q.castShadow = true; E.scene.add(q); if (dz > 0) R.front.push(q); }
  for (const y of [3.6, 6.3]) { const pl = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.1, 2.9), wood); pl.position.set(SX, y - 0.05, kz); pl.castShadow = true; pl.receiveShadow = true; E.scene.add(pl); }
  const p = new THREE.Mesh(new THREE.BoxGeometry(0.18, 12.2, 0.18), pole); p.position.set(kx + 3.0, 6.1, kz); p.castShadow = true; E.scene.add(p);
  const bm = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.16, 0.16), pole); bm.position.set(kx + 2.5, 12.1, kz); bm.castShadow = true; E.scene.add(bm);
  R.faceGlow = new THREE.PointLight(new THREE.Color("#ffe0a0"), 0, 6, 1.5); R.faceGlow.position.set(kx, 6.9, kz + 2.4); E.scene.add(R.faceGlow);
  const ZF = kz + 1.35 + 0.07; R.ZF = ZF;
  R.gear = makeGear(E); R.gear.rust.color.set("#ffb468"); R.gear.rustD.color.set("#e08848"); R.gear.rust.metalness = 0.7; R.gear.rust.roughness = 0.4; R.gear.rust.emissive.set("#a85a20"); R.gear.rust.emissiveIntensity = 0.35; R.gear.g.scale.setScalar(0.75);
  R.g2 = makeGear(E); R.g2.g.scale.setScalar(0.55); R.g2.mk.emissiveIntensity = 0.3;
  R.heart = makeHeart(E); R.heart.g.scale.setScalar(0.75);
  R.gear.g.position.set(kx - 0.85, 7.68, ZF); R.g2.g.position.set(kx + 0.7, 7.62, ZF); R.heart.g.position.set(kx, 7.66, ZF);
  const iron = new THREE.MeshStandardMaterial({ color: "#2a2624", roughness: 0.7, metalness: 0.4 }); R.iron = iron;
  R.hp = new THREE.Group(); R.hp.position.set(kx, 6.75, kz + 1.35 + 0.05); E.scene.add(R.hp);
  R.hh = [[0.42, 0.06], [0.28, 0.08]].map(([L, w]) => { const g = new THREE.Group(); const m = new THREE.Mesh(new THREE.BoxGeometry(w, L, 0.03), iron); m.position.y = L / 2 - 0.04; g.add(m);
    const tip = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.09, 0.03), iron); tip.rotation.z = Math.PI / 4; tip.position.y = L - 0.04; g.add(tip); g.position.z = 0.02; R.hp.add(g); return g; });
  const nut = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.06, 10), iron); nut.rotation.x = Math.PI / 2; nut.position.z = 0.05; R.hp.add(nut);
  R.crank = new THREE.Group(); R.crank.position.set(kx - 0.95, 6.5, ZF + 0.02); E.scene.add(R.crank);
  const ca = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.32, 0.05), iron); ca.position.y = 0.14; R.crank.add(ca); const kn = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 0.12), wood); kn.position.set(0, 0.3, 0.06); R.crank.add(kn); };
// saat işler: dişliler döner, ibreler saati gösterir (h: saat, 0–12)
const towerRun = (f, h) => { const sp = f / 30; R.gear.g.rotation.set(Math.PI / 2, sp * 0.6, 0); R.g2.g.rotation.set(Math.PI / 2, -sp * 1.1, 0); R.heart.g.rotation.set(Math.PI / 2, sp * 0.9, 0);
  const m = (h % 1) * 60 + f / 30 / 60; R.hh[0].rotation.z = -m / 60 * Math.PI * 2; R.hh[1].rotation.z = -(Math.floor(h) % 12 + m / 60) / 12 * Math.PI * 2; R.heart.gold.emissiveIntensity = 0.45 + 0.25 * Math.sin(f / 7); };
// iki nokta arası halat
const rope = (m, a, b) => { m.visible = true; const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], L = Math.hypot(dx, dy, dz); m.scale.set(1, L, 1); m.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2);
  m.quaternion.setFromUnitVectors(new R.THREE.Vector3(0, 1, 0), new R.THREE.Vector3(dx / L, dy / L, dz / L)); };
// koyun (15. bölümden): Rıza'nın sürüsü
const makeSheep = (E) => { const { THREE } = E, g = new THREE.Group(), M = (c, r = 1) => new THREE.MeshStandardMaterial({ color: c, roughness: r });
  const box = (w, h, d, x, y, z, m) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); o.castShadow = true; g.add(o); return o; };
  const wool = M("#f4f2ec"), leg = M("#3a2e2a"), face = M("#e6d2c0");
  box(0.62, 0.5, 0.86, 0, 0.62, 0, wool); box(0.66, 0.14, 0.7, 0, 0.9, -0.02, wool);
  for (const [x, z] of [[-0.2, -0.3], [0.2, -0.3], [-0.2, 0.3], [0.2, 0.3]]) box(0.14, 0.4, 0.14, x, 0.2, z, leg);
  const head = new THREE.Group(); head.position.set(0, 0.84, 0.5); g.add(head);
  const hb = (w, h, d, x, y, z, m) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); o.castShadow = true; head.add(o); };
  hb(0.36, 0.34, 0.32, 0, 0, 0.08, face); hb(0.4, 0.12, 0.3, 0, 0.18, 0.02, wool); hb(0.06, 0.06, 0.02, -0.09, 0.03, 0.245, M("#1d1410")); hb(0.06, 0.06, 0.02, 0.09, 0.03, 0.245, M("#1d1410"));
  hb(0.14, 0.06, 0.08, -0.24, 0.06, 0.02, face); hb(0.14, 0.06, 0.08, 0.24, 0.06, 0.02, face); hb(0.1, 0.05, 0.02, 0, -0.09, 0.245, M("#b8706a"));
  box(0.4, 0.06, 0.1, 0, 0.7, 0.42, M("#b8302a")); const bell = box(0.12, 0.13, 0.12, 0, 0.6, 0.47, new THREE.MeshStandardMaterial({ color: "#f0c840", roughness: 0.4, metalness: 0.4 }));
  g.userData = { head, bell }; E.scene.add(g); return g; };
// Rıza'nın evi (ev4, PLOTS [12,-12] blok; kapı güneyde z = -9.0 m). Arsadaki yaşlı ağaç: agac9_-11 ([8.1, -9.9] m), 38. bölümde kesildi
const TREE = "agac9_-11";
// ağıl (39. bölümde Ece ile yapıldı): evin batısında tahta çit, x 5.0–7.4, z -12.4 … -8.8 m, giriş güneyde
const PEN = { x0: 5.0, x1: 7.4, z0: -12.4, z1: -8.8 };
const makePen = (E) => { const { THREE } = E, wd = new THREE.MeshStandardMaterial({ color: "#8a6238", roughness: 1 }), L = [];
  const post = (x, z) => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.0, 0.14), wd); m.position.set(x, 0.5, z); m.castShadow = true; E.scene.add(m); L.push(m); };
  const rail = (x0, z0, x1, z1, y) => { const Lx = Math.abs(x1 - x0), Lz = Math.abs(z1 - z0), m = new THREE.Mesh(new THREE.BoxGeometry(Math.max(0.08, Lx), 0.08, Math.max(0.08, Lz)), wd); m.position.set((x0 + x1) / 2, y, (z0 + z1) / 2); m.castShadow = true; E.scene.add(m); L.push(m); };
  const { x0, x1, z0, z1 } = PEN, gx = (x0 + x1) / 2;
  // kenarlar: kuzey, batı, doğu, güney (girişin iki yanı); her kenar: direkler + 2 kat
  const sides = [[x0, z0, x1, z0], [x0, z0, x0, z1], [x1, z0, x1, z1], [x0, z1, gx - 0.5, z1], [gx + 0.5, z1, x1, z1]];
  R.penParts = sides.map(([a, b, c, d]) => { const s0 = L.length, n = Math.max(1, Math.round(Math.hypot(c - a, d - b) / 1.2)); for (let i = 0; i <= n; i++) post(a + (c - a) * i / n, b + (d - b) * i / n); rail(a, b, c, d, 0.45); rail(a, b, c, d, 0.82); return L.slice(s0); });
  const hay = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.45, 0.9), new THREE.MeshStandardMaterial({ color: "#d8b858", roughness: 1 })); hay.position.set(x0 + 0.7, 0.22, z0 + 0.7); hay.castShadow = true; E.scene.add(hay); R.hay = hay;
  return L; };
const penShow = (k) => { R.penParts.forEach((side, i) => side.forEach((m, j) => (m.visible = k * R.penParts.length > i + j / side.length))); R.hay.visible = k >= 1; };
// taş yığını, kütükler, küçük taş (elde)
const makeProps = (E) => { const { THREE } = E, B = R.V.B, cob = R.V.mats.cobble, lg = R.V.mats.log;
  R.pile = new THREE.Group(); for (const [x, y, z] of [[0, 0, 0], [1, 0, 0], [0, 0, 1], [1, 0, 1], [0.5, 1, 0.5]]) { const m = new THREE.Mesh(new THREE.BoxGeometry(B * 0.6, B * 0.6, B * 0.6), cob); m.position.set(x * B * 0.6, (y + 0.5) * B * 0.6, z * B * 0.6); m.castShadow = true; R.pile.add(m); } E.scene.add(R.pile);
  R.logs = new THREE.Group(); for (const [x, y, z] of [[0, 0, 0], [0, 0, 0.5], [0, 0.45, 0.25]]) { const m = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.42, 0.42), lg); m.position.set(x, y + 0.21, z); m.castShadow = true; R.logs.add(m); } E.scene.add(R.logs);
  R.stump = new THREE.Mesh(new THREE.BoxGeometry(B, 0.35, B), lg); R.stump.position.set(8.1, 0.17, -9.9); R.stump.castShadow = true; E.scene.add(R.stump);
  R.felled = new THREE.Group(); const tr = new THREE.Mesh(new THREE.BoxGeometry(B, 4.2, B), lg); tr.position.y = 2.1; tr.castShadow = true; R.felled.add(tr);
  for (const [dx, dy, dz] of [[0, 4.5, 0], [0.9, 4.2, 0], [-0.9, 4.2, 0], [0, 4.2, 0.9], [0, 4.2, -0.9], [0, 5.2, 0]]) { const m = new THREE.Mesh(new THREE.BoxGeometry(B, B, B), R.V.mats.leaves); m.position.set(dx, dy, dz); m.castShadow = true; R.felled.add(m); }
  R.felled.position.set(8.1, 0.2, -9.9); E.scene.add(R.felled);
  R.hand = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.34, 0.34), cob); R.hand.castShadow = true; E.scene.add(R.hand);
  R.hand2 = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.34, 0.34), cob); R.hand2.castShadow = true; E.scene.add(R.hand2);
  R.axe = new THREE.Group(); const hd = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.9, 0.06), R.V.mats.log); hd.position.y = 0.45; R.axe.add(hd); const bl = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.2, 0.26), R.iron); bl.position.set(0, 0.85, 0.1); R.axe.add(bl); E.scene.add(R.axe); };
// elde taşıma: karakterin önünde (yaw yönünde) h yüksekliğinde
const inFront = (m, p, yaw, h = 1.0, d = 0.38) => { m.visible = true; m.position.set(p[0] + Math.sin(yaw) * d, h, p[2] + Math.cos(yaw) * d); m.rotation.y = yaw; };
// yamalı yorgan (40. bölümde Ayşe Nine getirdi)
const makeQuilt = (E, w, h, d) => { const { THREE } = E, c = document.createElement("canvas"); c.width = 96; c.height = 80; const g = c.getContext("2d"), P = ["#c8463a", "#e8b828", "#3f8a5a", "#2a5fa8", "#7a4a8a", "#e07a9a", "#f2e6cc", "#d87a2a"];
  for (let y = 0; y < 5; y++) for (let x = 0; x < 6; x++) { g.fillStyle = P[(x * 3 + y * 5) % P.length]; g.fillRect(x * 16, y * 16, 16, 16); g.fillStyle = "rgba(255,255,255,0.25)"; g.fillRect(x * 16 + 2, y * 16 + 2, 3, 3); }
  g.strokeStyle = "#f8f0e0"; g.lineWidth = 1; for (let x = 0; x <= 96; x += 16) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 80); g.stroke(); } for (let y = 0; y <= 80; y += 16) { g.beginPath(); g.moveTo(0, y); g.lineTo(96, y); g.stroke(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.magFilter = THREE.NearestFilter; const m = new THREE.MeshStandardMaterial({ map: t, roughness: 1 });
  const q = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); q.castShadow = true; E.scene.add(q); return q; };
export function build(E) {
  const { THREE } = E; R.THREE = THREE;
  R.V = new Village(E, { done: ["ev1", "kulube", "kopru", "kuyu", "tarla", "ev2", "firin", ...FEN, "pazar", "selimev", "degirmen", "okul", "villa", "kule", "ev4"], building: [] });
  castAll(E, ["usta", "elif", "can", "kiz", "ayse", "baba", "riza", "nur", "anne", "selim"]);
  castAll(E, ["usta", "elif", "can", "kiz", "ayse", "baba", "riza", "nur", "anne", "selim"]);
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
  towerKit(E);
  R.lamps = FEN.map((id) => { const [x, , z] = R.V.at(id), l = new THREE.PointLight(new THREE.Color("#ffc060"), 0, 11, 1.3); l.position.set(x, 4.3, z); E.scene.add(l); return l; });
  // çan (36. bölümde asıldı) ve kirişi; 37. bölümde çanın içine Rıza'nın değneğinin demir topuzu (dil) bağlanır
  const [kx, , kz] = R.V.at("kule"), wd = new THREE.MeshStandardMaterial({ color: "#6b4a2a", roughness: 1 });
  R.cu = copperMat(E, "#f0a050"); R.cu.emissiveIntensity = 0.45; R.cu.roughness = 0.25; R.bell = makeBell(E, R.cu); R.bell.scale.setScalar(1.1); R.BZ = kz + 2.05; R.bell.position.set(kx, 8.85, R.BZ);
  R.beam = new THREE.Group(); const bm = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.2, 1.05), wd); bm.position.z = 0.52; bm.castShadow = true; R.beam.add(bm);
  const br = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.95), wd); br.position.set(0, -0.32, 0.3); br.rotation.x = -0.62; R.beam.add(br);
  const hk = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.14, 0.08), R.iron); hk.position.set(0, -0.15, 0.7); R.beam.add(hk);
  R.beam.position.set(kx, 9.72, kz + 1.35); E.scene.add(R.beam);
  const rm = new THREE.MeshStandardMaterial({ color: "#c8b080", roughness: 1 }); R.ropes = [0, 1].map(() => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.04, 1, 0.04), rm); E.scene.add(m); return m; });
  R.clap = new THREE.Group(); const rod = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.42, 0.05), R.iron); rod.position.y = 0.4; R.clap.add(rod); const ball = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.15, 0.15), R.iron); ball.position.y = 0.16; R.clap.add(ball); R.bell.add(R.clap);
  R.bellL = new THREE.PointLight(new THREE.Color("#ffd8a0"), 0, 5, 1.5); R.bellL.position.set(kx, 8.6, R.BZ + 1.2); E.scene.add(R.bellL);
  // Rıza'nın çoban değneği (ucunda demir topuz)
  R.staff = new THREE.Group(); const sp = new THREE.Mesh(new THREE.BoxGeometry(0.07, 1.7, 0.07), R.V.mats.log[0] || wd); sp.position.y = 0.85; sp.castShadow = true; R.staff.add(sp);
  const kn = new THREE.MeshStandardMaterial({ color: "#7a7670", roughness: 0.5, metalness: 0.6, emissive: new THREE.Color("#3a3630"), emissiveIntensity: 0.5 }); R.knob = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.17, 0.17), kn); R.knob.position.y = 1.76; R.knob.castShadow = true; R.staff.add(R.knob); E.scene.add(R.staff);
  R.knob.visible = false;
  makeProps(E); R.sheep = [0, 1, 2].map(() => makeSheep(E)); makePen(E);
  [R.pile, R.logs, R.stump, R.felled, R.hand, R.hand2, R.axe].forEach((m) => (m.visible = false));
  R.bread = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.16, 0.22), new THREE.MeshStandardMaterial({ color: "#c8843a", roughness: 1, emissive: new THREE.Color("#5a2a0a"), emissiveIntensity: 0.3 })); R.bread.castShadow = true; E.scene.add(R.bread);
  R.qf = makeQuilt(E, 0.5, 0.22, 0.4); R.qa = makeQuilt(E, 0.95, 0.85, 0.06);
  // evin pencereleri (ön: x 9.0 / 12.6 m, z -8.55; yanlar: z -9.9 / -11.7, x 7.65 / 13.95) ve içerideki ışık
  const wm = new THREE.MeshStandardMaterial({ color: "#ffd070", emissive: new THREE.Color("#ffb040"), emissiveIntensity: 0, transparent: true, opacity: 0.0 });
  R.winMat = wm; R.wins = [];
  for (const x of [9.0, 12.6]) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.8, 0.03), wm); m.position.set(x, 2.25, -8.52); E.scene.add(m); R.wins.push(m); }
  for (const z of [-9.9, -11.7]) for (const x of [7.62, 13.98]) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.8, 0.8), wm); m.position.set(x, 2.25, z); E.scene.add(m); R.wins.push(m); }
  R.inL = new THREE.PointLight(new THREE.Color("#ffb850"), 0, 6, 1.4); R.inL.position.set(10.8, 1.8, -10.8); E.scene.add(R.inL);
  R.doorLamp = glowBlock(E, THREE, [11.55, 2.05, -8.36], 0.2, "#ffb040", 0, 6);
  R.hook = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.3, 0.05), R.iron); R.hook.position.set(11.55, 2.3, -8.36); E.scene.add(R.hook);
  R.lan = glowBlock(E, THREE, [0, 0, 0], 0.2, "#ffb040", 0, 7); R.lan2 = glowBlock(E, THREE, [0, 0, 0], 0.2, "#ffb040", 0, 7);
  R.penL = glowBlock(E, THREE, [7.4, 1.08, -12.4], 0.18, "#ffb040", 3, 5);
  R.schL = glowBlock(E, THREE, [1.4, 1.9, 16.6], 0.2, "#ffb040", 0, 5);
}
export function frame(f, E) {
  const X = E.X, sh = shotAt(f), { t, d, f0, f1 } = sh, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const C = (p0, l0, v0, p1, l1, v1) => E.camAt(f, [{ f: f0, pos: p0, look: l0, fov: v0 }, { f: f1, pos: p1 || p0, look: l1 || l0, fov: v1 || v0 }], { creep: 0.03 });
  const put = (id, seed, pos, o, yaw) => A.push({ id, pos, st: st(seed, o), ...(yaw !== undefined ? { yaw } : {}) });
  let cam, light = "day", overlay = null;
  const usta = (o, p, y) => put("usta", 7, p, o, y), elif = (o, p, y) => put("elif", 3, p, o, y), can = (o, p, y) => put("can", 5, p, o, y), kiz = (o, p, y) => put("kiz", 13, p, o, y), ayse = (o, p, y) => put("ayse", 29, p, o, y),
    baba = (o, p, y) => put("baba", 11, p, o, y), riza = (o, p, y) => put("riza", 23, p, o, y), nur = (o, p, y) => put("nur", 31, p, o, y), anne = (o, p, y) => put("anne", 17, p, o, y), selim = (o, p, y) => put("selim", 19, p, o, y);
  const WEST = -Math.PI / 2, EAST = Math.PI / 2, NORTH = Math.PI, SOUTH = 0;
  const s = (a, b) => X.smooth(X.span(f, a, b));
  R.spin.rotation.z = -f / 40; [...R.posts, R.st.SG, R.sign].forEach((m) => (m.visible = false));
  R.V.progress("villa", 1); poolHole(); R.V.prog[TREE] = 0; R.V.progress("ev4", 1);
  R.sp.gush.scale.x = 1 + 0.15 * Math.sin(f / 2.5); R.sp.fall.scale.y = 1 + 0.15 * Math.sin(f / 3);
  const n = sh.name; R.front.forEach((m) => (m.visible = true)); R.ropes.forEach((m) => (m.visible = false)); R.bell.rotation.set(0, 0, 0);
  light = ["golden", "night", 0.45]; towerRun(f, 20.0); R.lamps.forEach((l) => (l.intensity = 5)); R.faceGlow.intensity = 3; R.bellL.intensity = 0.6;
  // ilk fener: 'lamp' çekiminde yanar, 'glow'da pencereler parlar
  const LA = SF("lamp"), on = s(LA + 45, LA + 65), gl = Math.max(on, s(SF("glow"), SF("glow") + 30));
  R.doorLamp.m.visible = f >= LA + 45; R.doorLamp.l.intensity = 4 * on; R.inL.intensity = 7 * gl; R.winMat.opacity = 0.75 * gl; R.winMat.emissiveIntensity = 1.4 * gl;
  R.bread.visible = false; R.qf.visible = false; R.qa.visible = false; R.staff.visible = false; R.lan.m.visible = false; R.lan.l.intensity = 0; R.lan2.m.visible = false; R.lan2.l.intensity = 0; R.schL.m.visible = false; R.schL.l.intensity = 0;
  const staffAt = (p, yaw, tilt = 0.08) => { R.staff.visible = true; const rx = -Math.cos(yaw), rz = Math.sin(yaw); R.staff.position.set(p[0] + rx * 0.42 + Math.sin(yaw) * 0.12, p[1], p[2] + rz * 0.42 + Math.cos(yaw) * 0.12); R.staff.rotation.set(0, yaw, tilt); };
  const lanAt = (L, p, yaw, h = 0.75) => { L.m.visible = true; const rx = Math.cos(yaw), rz = -Math.sin(yaw); L.m.position.set(p[0] + rx * 0.42 + Math.sin(yaw) * 0.15, h, p[2] + rz * 0.42 + Math.cos(yaw) * 0.15); L.l.position.copy(L.m.position); L.l.position.y += 0.4; L.l.intensity = 4; };
  const shawl = (p, yaw) => { R.qa.visible = true; R.qa.position.set(p[0] - Math.sin(yaw) * 0.2, 1.18, p[2] - Math.cos(yaw) * 0.2); R.qa.rotation.set(0.12, yaw, 0); };
  // koyunlar ağılda; gece uyurlar
  const IN = [[5.8, -10.0, 0.6], [6.7, -11.2, 2.6], [5.6, -11.7, -0.8]];
  R.sheep.forEach((m, i) => { const q = IN[i]; m.visible = n === "sheep"; m.position.set(q[0], -0.12, q[1]); m.rotation.y = q[2]; m.userData.head.rotation.x = 0.55; });
  penShow(n === "sheep" ? 1 : 0); R.penL.m.visible = n === "sheep"; R.penL.l.intensity = n === "sheep" ? 3 : 0;
  const QG = SF("quilt"), RT = SF("rizatalk");
  // kapının önündeki kalabalık (yarım halka, kapıya bakar); Rıza kapının önünde
  const RP = [10.8, 0, -7.9];
  const crowd = (face) => { usta({ face, arms: "hip" }, [9.3, 0, -6.6], NORTH - 0.5); elif({ face, arms: "hang" }, [10.0, 0, -6.0], NORTH - 0.25); kiz({ face, arms: "hang" }, [10.9, 0, -5.9], NORTH); baba({ face, arms: "hang" }, [11.7, 0, -6.0], NORTH + 0.25); selim({ face, arms: "hang" }, [12.4, 0, -6.5], NORTH + 0.5); nur({ face, arms: "hold" }, [8.7, 0, -7.2], NORTH - 0.8); lanAt(R.lan, [8.7, 0, -7.2], NORTH - 0.8, 0.9); };
  switch (n) {
    case "hook": FX.push({ kind: "question", pos: [10.8, 3.2, -8.2], size: 0.5, t: (t % 30) / 30 });
      cam = C([12.6, 2.8, -3.0], [10.8, 2.0, -9.2], 56, [12.4, 2.7, -3.5]); overlay = title("BİR EV NE ZAMAN\nYUVA OLUR?", 200, 88, "#ffd86a"); break;
    case "recap": { riza({ face: "think", arms: "hang" }, RP, SOUTH); staffAt(RP, SOUTH);
      cam = C([14.6, 5.0, -0.6], [10.8, 1.6, -10.0], 56, [14.2, 4.8, -1.0]); overlay = title("ÖNCEKİ BÖLÜM:\nTAŞ EV HAZIR", 200, 88, "#ffffff"); } break;
    case "gather": { const u = s(f0, f1 - 20); riza({ face: "wow", arms: "hang" }, RP, SOUTH); staffAt(RP, SOUTH);
      [["ayse", ayse, 10.2, -6.8], ["anne", anne, 11.4, -6.8], ["can", can, 12.2, -7.1]].forEach(([id, fn, x, z], i) => fn({ face: "happy", arms: "hang", ...(u < 1 ? { legs: "walk", phase: f / 11 + i } : {}) }, [x, 0, z + 3.0 * (1 - u)], NORTH));
      crowd("happy"); cam = C([10.8, 3.4, -1.0], [10.8, 1.0, -7.2], 58, [10.8, 3.2, -1.6]); overlay = title("KAPININ\nÖNÜNDE…", 200, 104, "#ffffff"); } break;
    case "gifts": { riza({ face: "wow", arms: "hang" }, RP, SOUTH); staffAt(RP, SOUTH);
      ayse({ face: "smile", arms: "hold" }, [10.1, 0, -6.9], NORTH - 0.2); inFront(R.qf, [10.1, 0, -6.9], NORTH - 0.2, 1.0, 0.38); anne({ face: "smile", arms: "hold" }, [11.5, 0, -6.9], NORTH + 0.2); inFront(R.bread, [11.5, 0, -6.9], NORTH + 0.2, 1.05, 0.4);
      FX.push({ kind: "sparkle", pos: [10.8, 1.5, -7.0], size: 0.5, t: (t % 26) / 26 });
      cam = C([10.8, 2.3, -3.6], [10.8, 1.3, -7.4], 54, [10.8, 2.3, -3.9]); overlay = title("HERKESİN BİR\nHEDİYESİ VAR", 200, 92, "#ffd86a"); } break;
    case "bread": { const give = t > 40, yr = SOUTH + 0.9; riza({ face: give ? "happy" : "wow", arms: give ? "hold" : "hang" }, RP, yr);
      anne({ face: "happy", arms: give ? "hang" : "present" }, [11.7, 0, -7.2], -2.2); inFront(R.bread, give ? RP : [11.7, 0, -7.2], give ? yr : -2.2, 1.05, 0.42);
      FX.push({ kind: "puff", pos: [R.bread.position.x, 1.35, R.bread.position.z], size: 0.3, t: (t % 24) / 24 });
      cam = C([10.4, 2.1, -3.6], [11.1, 1.4, -7.6], 52, [10.4, 2.1, -3.9]); overlay = title("SICACIK\nBİR EKMEK!", 200, 104, "#ffd86a"); } break;
    case "quilt": { const yr = SOUTH - 0.9, give = t > 55; riza({ face: give ? "smile" : "wow", arms: "hang" }, RP, yr);
      ayse({ face: "smile", arms: give ? "hang" : "present" }, [9.9, 0, -7.2], 2.2); if (!give) inFront(R.qf, [9.9, 0, -7.2], 2.2, 1.0, 0.42); else shawl(RP, yr);
      FX.push({ kind: "hearts", pos: [10.3, 2.0, -7.4], size: 0.4, t: (t % 40) / 40 });
      cam = C([11.2, 2.1, -3.6], [10.5, 1.4, -7.6], 52, [11.2, 2.1, -3.9]); overlay = title("YAMALI\nBİR YORGAN", 200, 104, "#ffffff"); } break;
    case "lamp": { const p = [11.9, 0, -7.9]; can({ face: t > 45 ? "laugh" : "determined", arms: t > 45 ? "cheer" : "up" }, p, NORTH + 0.5); riza({ face: "wow", arms: "hang" }, [10.3, 0, -7.7], EAST - 0.4); shawl([10.3, 0, -7.7], EAST - 0.4);
      if (t > 40 && t < 70) FX.push({ kind: "burst", pos: [11.55, 2.05, -8.2], size: 0.35, t: (t - 40) / 30 });
      cam = C([12.2, 1.6, -4.6], [11.5, 1.6, -8.2], 48, [12.1, 1.7, -4.9]); overlay = both(tag("CAN"), title("EVİN İLK\nFENERİ!", 200, 104, "#ffd86a")); } break;
    case "glow": { crowd("wow"); riza({ face: "wow", arms: "hang" }, RP, NORTH); shawl(RP, NORTH); FX.push({ kind: "stars", pos: [10.8, 3.0, -8.6], size: 1.2, t: (t % 30) / 30 });
      cam = C([13.2, 3.0, -2.0], [10.8, 1.8, -9.0], 58, [12.8, 2.9, -2.4]); overlay = title("PENCERELER\nPARLIYOR!", 200, 100, "#ffd86a"); } break;
    case "rizatalk": { riza({ face: "smile", talk: E.talk(f), arms: "hang" }, RP, SOUTH); shawl(RP, SOUTH); staffAt(RP, SOUTH);
      cam = C([10.9, 1.75, -4.6], [10.8, 1.45, -7.9], 46, [10.9, 1.75, -5.0]); overlay = both(tag("RIZA"), title("ÖMRÜM BOYUNCA\nİLK KEZ BİR EVİM VAR", 200, 80, "#ffd86a")); } break;
    case "sheep": FX.push({ kind: "zzz", pos: [6.2, 1.3, -10.9], size: 0.5, t: (t % 40) / 40 });
      cam = C([6.5, 2.4, -15.6], [6.2, 0.5, -10.9], 48, [6.5, 2.3, -15.2]); overlay = title("KOYUNLAR\nUYUYOR…", 200, 104, "#ffffff"); break;
    case "nur": { const u = s(f0, f1), p = [4.4 - 0.4 * u, 0, -1.4 + 2.3 * u], y = SOUTH - 0.2; nur({ face: "smile", arms: "hold", legs: "walk", phase: f / 13 }, p, y); lanAt(R.lan, p, y, 0.95);
      cam = C([-1.0, 2.4, 3.6], [4.2, 1.0, -1.0], 52, [-0.9, 2.3, 3.8], [4.0, 1.0, 0.6]); overlay = title("AMA NUR\nHANIM…", 200, 110, "#ffffff"); } break;
    case "school": { const p = [0.8, 0, 17.9], yn = -0.5 - t / 300; R.sign.visible = true; nur({ face: "sad", arms: "hold" }, p, yn); lanAt(R.lan, p, yn, 0.95);
      R.schL.m.visible = true; R.schL.l.intensity = 2;
      cam = C([-1.4, 2.3, 21.9], [0.6, 1.5, 17.6], 58, [-1.3, 2.3, 21.6]); overlay = title("HÂLÂ OKULDA\nUYUYOR!", 200, 100, "#ffd86a"); } break;
    case "cta": { const p = [0.2, 0, 17.9]; R.sign.visible = true; nur({ face: "smile", arms: "hold" }, p, SOUTH - 0.3); lanAt(R.lan, p, SOUTH - 0.3, 0.95); FX.push({ kind: "question", pos: [0.9, 2.1, 18.0], size: 0.45, t: (t % 30) / 30 });
      cam = C([1.8, 2.1, 21.8], [0.3, 1.3, 17.8], 56, [1.7, 2.1, 21.4]); overlay = title("DEVAMI\nYARIN 10:00'DA!", 220, 100, "#ffd86a"); } break;
  }
  const o0 = overlay, cta = followCTA(f, meta.anchors[meta.anchors.length - 1], "DEVAMI YARIN 10:00"), bd = badge(40);
  overlay = (g, w, h, x) => { if (o0) o0(g, w, h, x); bd(g, w, h, x); cta(g, w, h, x); };
  const dof = { focus: A.length ? A[0].pos.map((v, i) => (i === 1 ? v + 1.2 : v)) : cam.look, amount: A.length ? 2 : 0, range: 2.5 };
  return { cam, light, dof, actors: A, fx: FX, flash: 0, overlay, focusPt: cam.look };
}
