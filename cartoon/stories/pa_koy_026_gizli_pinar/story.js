// Blok Köy 26. bölüm (10:00) — Havuz kupkuru. Sabah Can ile Ece villanın batısında bir şırıltı duyar: taşların arasından buz gibi bir pınar fışkırır [-24.3, 17.1] m. Kemal Usta "Bir ark yapacağız!" der; Hasan ile Rıza taş taşır, taş oluk (ark) blok blok havuza uzanır (story.js mesh, z = 16.2 m), son taşı Kemal Usta oturtur. Su arktan akar, havuz yavaş yavaş dolar; Can ile Ece ayaklarını suya sokar. Elif: "Bu akşam büyük açılış var!" ama gizlice bir sürpriz hazırlar. Blok/voksel köy dizisi (kurgu), Türkçe sesli. A/B yok; sonunda "devamı" saati.
import { Village } from "./engine/village.js";
export const meta = { fps: 30, style: "voxel", frames: 1451, anchors: [14, 101, 266, 405, 518, 648, 789, 884, 1040, 1157, 1282, 1373] };
const SHOTS = [[0, "hook"], [97, "recap"], [262, "hear"], [401, "spring"], [514, "usta"], [644, "dig"], [785, "last"], [880, "flow"], [1036, "feet"], [1153, "elif"], [1278, "secret"], [1369, "cta"]];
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
// pınar ve ark (26. bölüm): pınar kayası [-24.3, 17.1] m, taş oluk z = 16.2 m boyunca x = -23.4 → -18.9 m (havuzun batı ucu)
const SPX = -27, SPZ = 19, AZ = 18, AX0 = -26, AX1 = -21; // blok
const poolHole = () => { const im = R.V.ims.stone, L = im.userData.list, m4 = new R.THREE.Matrix4(); m4.makeScale(0, 0, 0);
  L.forEach((b, i) => { if (b[4] === "villa" && b[1] === 0 && b[0] >= -20 && b[0] <= -14 && b[2] >= 18 && b[2] <= 20) im.setMatrixAt(i, m4); }); im.instanceMatrix.needsUpdate = true; };
export function build(E) {
  const { THREE } = E; R.THREE = THREE;
  R.V = new Village(E, { done: ["ev1", "kulube", "kopru", "kuyu", "tarla", "ev2", "firin", ...FEN, "pazar", "selimev", "degirmen", "okul", "villa"] });
  castAll(E, ["usta", "elif", "can", "kiz", "baba", "riza"]);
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
  const [vx, , vz] = R.V.at("villa");
  // boş havuz: su blokları gizli; çukurun dibi + yükselen su
  R.pit = new THREE.Mesh(new THREE.BoxGeometry(7 * B - 0.02, 0.04, 3 * B - 0.02), new THREE.MeshStandardMaterial({ color: "#5e3e22", roughness: 1 })); R.pit.position.set(vx, 0.03, vz + 7 * B); R.pit.receiveShadow = true; E.scene.add(R.pit);
  R.pw = new THREE.Mesh(new THREE.BoxGeometry(7 * B - 0.03, 1, 3 * B - 0.03), new THREE.MeshStandardMaterial({ color: "#3a8ad8", roughness: 0.2, transparent: true, opacity: 0.82, emissive: new THREE.Color("#1a4a8a"), emissiveIntensity: 0.25 })); R.pw.position.set(vx, 0, vz + 7 * B); E.scene.add(R.pw);
  // pınar kayası (yosunlu taş blokları)
  const sm = ["#9a968c", "#8a867c", "#a8a49a"].map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 1 })), mo = new THREE.MeshStandardMaterial({ color: "#4f7a34", roughness: 1 });
  for (const [x, y, z, k] of [[-28, 0, 18, 0], [-28, 0, 19, 1], [-28, 0, 20, 2], [-28, 1, 19, 0], [-28, 1, 18, 2], [-29, 0, 19, 1], [-29, 1, 19, 2], [-29, 0, 18, 0], [-29, 0, 20, 0], [-28, 2, 19, 3], [-27, 0, 20, 3], [-27, 0, 17, 1]]) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(B, B, B), k === 3 ? mo : sm[k]); m.position.set(x * B, (y + 0.5) * B, z * B); m.castShadow = true; m.receiveShadow = true; E.scene.add(m); }
  // pınar suyu: kayadan fışkıran ve önünde göllenen su
  const wm = new THREE.MeshStandardMaterial({ color: "#6ab8f0", roughness: 0.15, transparent: true, opacity: 0.85, emissive: new THREE.Color("#2a6aa8"), emissiveIntensity: 0.3 });
  R.gush = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.36, 0.34), wm); R.gush.position.set(SPX * B - 0.25, 1.0, SPZ * B - 0.9); E.scene.add(R.gush);
  R.drops = [0, 1, 2, 3, 4].map(() => { const d = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.14), wm); E.scene.add(d); return d; });
  R.puddle = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.05, 1.5), wm); R.puddle.position.set(SPX * B + 0.2, 0.03, SPZ * B - 0.9); E.scene.add(R.puddle);
  // ark: her blok için taş oluk (taban + iki yan duvar) + içinden akan su şeridi
  const cob = new THREE.MeshStandardMaterial({ color: "#8e8a82", roughness: 1 }), cobD = new THREE.MeshStandardMaterial({ color: "#76726a", roughness: 1 });
  R.ark = []; for (let x = AX0; x <= AX1; x++) { const g = new THREE.Group(), onT = x >= -23, y0 = B, H = 0.32;
    if (!onT) { const lg = new THREE.Mesh(new THREE.BoxGeometry(0.3, B, 0.3), R.V.mats.log); lg.position.y = B / 2; lg.castShadow = true; g.add(lg); }
    const base = new THREE.Mesh(new THREE.BoxGeometry(B, 0.12, B), cob); base.position.y = y0 + 0.06; g.add(base);
    for (const s of [-1, 1]) { const w = new THREE.Mesh(new THREE.BoxGeometry(B, H, 0.18), (x + s) % 2 ? cob : cobD); w.position.set(0, y0 + H / 2, s * (B / 2 - 0.09)); w.castShadow = true; g.add(w); }
    g.position.set(x * B, 0, AZ * B); g.userData.y0 = y0; E.scene.add(g); R.ark.push(g); }
  R.aw = new THREE.Mesh(new THREE.BoxGeometry(1, 0.08, B - 0.4), wm); E.scene.add(R.aw);
  R.fall = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.6, B - 0.4), wm); R.fall.position.set((AX1 + 0.6) * B, B - 0.1, AZ * B); E.scene.add(R.fall);
  // taşınan taş
  R.carry = [0, 1].map(() => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.32, 0.42), cob); m.castShadow = true; E.scene.add(m); return m; });
}
export function frame(f, E) {
  const X = E.X, sh = shotAt(f), { t, d, f0, f1 } = sh, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const C = (p0, l0, v0, p1, l1, v1) => E.camAt(f, [{ f: f0, pos: p0, look: l0, fov: v0 }, { f: f1, pos: p1 || p0, look: l1 || l0, fov: v1 || v0 }], { creep: 0.03 });
  const put = (id, seed, pos, o, yaw) => A.push({ id, pos, st: st(seed, o), ...(yaw !== undefined ? { yaw } : {}) });
  let cam, light = "day", overlay = null;
  const usta = (o, p, y) => put("usta", 7, p, o, y), elif = (o, p, y) => put("elif", 3, p, o, y), can = (o, p, y) => put("can", 5, p, o, y), kiz = (o, p, y) => put("kiz", 13, p, o, y), baba = (o, p, y) => put("baba", 11, p, o, y), riza = (o, p, y) => put("riza", 23, p, o, y);
  const WEST = -Math.PI / 2, EAST = Math.PI / 2, NORTH = Math.PI;
  const s = (a, b) => X.smooth(X.span(f, a, b)), DG = SF("dig"), LS = SF("last"), FL = SF("flow");
  R.spin.rotation.z = -f / 40;
  R.V.progress("villa", 1); poolHole();
  const B = R.V.B, [vx, , vz] = R.V.at("villa");
  // ark ilerlemesi (0..1): dig çekiminde %85'e, last çekiminde tamam
  const ap = f < DG ? 0 : f < LS ? 0.85 * s(DG + 10, LS - 10) : 0.85 + 0.15 * s(LS + 20, LS + 70), nA = R.ark.length;
  R.ark.forEach((g, i) => { const k = Math.max(0, Math.min(1, ap * nA - i)); g.visible = k > 0; g.position.y = (1 - X.smooth(k)) * 0.9; });
  // su akışı ve havuz dolumu
  const flowK = s(FL + 5, FL + 60), fill = f < FL ? 0 : s(FL + 50, SF("feet") - 5), full = f >= SF("feet");
  const x0 = (AX0 - 0.5) * B, x1 = (AX1 + 0.5) * B, xe = x0 + (x1 - x0) * flowK; R.aw.visible = flowK > 0.01; R.aw.scale.x = Math.max(0.01, xe - x0); R.aw.position.set((x0 + xe) / 2, B + 0.17, AZ * B);
  R.fall.visible = flowK > 0.98 && !full; R.fall.scale.y = 1 + 0.15 * Math.sin(f / 3);
  vHide("water", full ? 1 : 0); R.pit.visible = !full; R.pw.visible = fill > 0.01 && !full; R.pw.scale.y = Math.max(0.01, fill * (B - 0.08)); R.pw.position.y = 0.06 + R.pw.scale.y / 2;
  // pınar fışkırması
  const springOn = f >= SF("hear"); R.gush.visible = springOn; R.puddle.visible = springOn; R.gush.scale.x = 1 + 0.15 * Math.sin(f / 2.5);
  R.drops.forEach((d, i) => { const u = ((f / 14 + i / 5) % 1); d.visible = springOn; d.position.set(SPX * B - 0.3 + 0.9 * u, 1.0 + 0.5 * u - 1.6 * u * u, SPZ * B - 0.9 + 0.2 * Math.sin(i * 2)); });
  R.carry.forEach((m) => (m.visible = false));
  const carry = (m, p, yaw) => { m.visible = true; m.position.set(p[0] + 0.42 * Math.sin(yaw), p[1] + 1.05, p[2] + 0.42 * Math.cos(yaw)); m.rotation.y = yaw; };
  const ex = vx + 1.0, ez = vz + 4.6; // villanın ön terası
  const sx = SPX * B, sz = SPZ * B, ax = (AX0 + AX1) / 2 * B, az = AZ * B, pwx = vx - 2.4; // pınar, ark ortası, havuzun batı ucu
  switch (sh.name) {
    case "hook": elif({ face: "sad", arms: "hang" }, [vx - 0.6, B, vz + 4.7], 0.2); FX.push({ kind: "question", pos: [vx - 0.6, 3.1, vz + 4.7], size: 0.5, t: (t % 30) / 30 });
      cam = C([vx + 0.6, 4.4, vz + 12.8], [vx - 0.4, 1.0, vz + 6.0], 54, [vx + 0.5, 4.2, vz + 12.0]); overlay = title("HAVUZA SU\nNEREDEN GELİR?", 200, 92, "#ffd86a"); break;
    case "recap": elif({ face: "think", arms: "chin" }, [ex, B, ez], 0.3); usta({ face: "think", arms: "hip" }, [ex + 1.3, B, ez + 0.2], -0.3);
      cam = C([vx - 2.0, 3.2, vz + 16.4], [vx + 0.0, 4.6, vz + 3.0], 62, [vx - 1.8, 3.1, vz + 15.4]); overlay = title("ÖNCEKİ BÖLÜM:\nKUPKURU HAVUZ", 200, 84, "#ffffff"); break;
    case "hear": { const k = s(f0, f0 + 60); can({ face: "wow", arms: "point" }, [sx + 2.4 - 0.6 * k, 0, sz + 1.6], WEST + 0.5); kiz({ face: "think", arms: "hang", look: -1 }, [sx + 3.0 - 0.6 * k, 0, sz + 2.5], WEST + 0.7);
      FX.push({ kind: "lines", pos: [sx + 0.6, 1.6, sz - 0.6], size: 0.6, t: (t % 20) / 20 });
      cam = C([sx + 4.4, 1.6, sz + 6.0], [sx + 1.0, 1.0, sz + 0.6], 52, [sx + 4.0, 1.55, sz + 5.5]); overlay = title("ŞIRIL\nŞIRIL...", 200, 104, "#ffffff"); } break;
    case "spring": can({ face: "laugh", arms: "cheer" }, [sx + 1.6, 0, sz + 0.9], WEST + 0.6); kiz({ face: "wow", arms: "up" }, [sx + 2.3, 0, sz + 1.8], WEST + 0.8);
      FX.push({ kind: "sparkle", pos: [sx - 0.3, 1.3, sz - 0.8], size: 0.6, t: (t % 24) / 24 });
      cam = C([sx + 3.0, 1.6, sz + 4.6], [sx + 0.6, 1.0, sz + 0.2], 50, [sx + 2.7, 1.55, sz + 4.1]); overlay = title("BUZ GİBİ\nBİR PINAR!", 200, 104, "#ffd86a"); break;
    case "usta": usta({ face: "determined", talk: t > 40 ? E.talk(f) : 0, arms: t > 40 ? "point" : "up" }, [sx + 2.4, 0, sz + 1.7], WEST + 0.6); can({ face: "happy", arms: "cheer" }, [sx + 1.3, 0, sz + 2.5], EAST - 0.4);
      cam = C([sx + 3.8, 1.7, sz + 5.8], [sx + 1.9, 1.3, sz + 1.8], 50, [sx + 3.6, 1.65, sz + 5.3]); overlay = both(tag("KEMAL USTA"), title(t > 40 ? "BİR ARK\nYAPACAĞIZ!" : "KOLLAR\nSIVANDI!", 200, 100, "#ffd86a")); break;
    case "dig": { const u = (t % 60) / 60, bx = ax - 2.4 + 1.8 * u, bp = [bx, 0, az + 1.0], rp = [bx - 0.9, 0, az + 1.8]; baba({ face: "determined", arms: "hold" }, bp, EAST); carry(R.carry[0], bp, EAST);
      riza({ face: "happy", arms: "hold" }, rp, EAST); carry(R.carry[1], rp, EAST); usta({ face: "determined", arms: t % 20 < 10 ? "reach" : "up" }, [ax - 0.5, 0, az - 1.1], -0.4);
      FX.push({ kind: "dust", pos: [ax, 0.4, az], size: 0.6, t: (t % 15) / 15 });
      cam = C([ax - 1.2, 3.4, az + 6.6], [ax - 1.0, 0.7, az + 0.3], 56, [ax - 1.2, 3.2, az + 6.0]); overlay = title("BLOK BLOK\nHAVUZA!", 200, 104, "#ffd86a"); } break;
    case "last": { const lp = [(AX1 - 0.2) * B, B, az - 1.0]; usta({ face: t > 60 ? "laugh" : "determined", arms: t > 60 ? "cheer" : "reach" }, lp, 0.3);
      if (t > 60) FX.push({ kind: "sparkle", pos: [(AX1) * B, 1.3, az], size: 0.6, t: (t % 24) / 24 });
      cam = C([lp[0] + 2.4, 3.0, az + 4.8], [lp[0] - 0.2, 1.5, az - 0.6], 52, [lp[0] + 2.2, 2.9, az + 4.4]); overlay = both(tag("KEMAL USTA"), title("SON TAŞ!", 220, 110, "#ffffff")); } break;
    case "flow": { const fe = f < FL + 70; can({ face: "wow", arms: "point" }, fe ? [x0 + 1.4, 0, az + 1.2] : [vx - 4.2, B, vz + 6.6], fe ? EAST - 0.4 : EAST); kiz({ face: "laugh", arms: "cheer" }, fe ? [x0 + 2.2, 0, az + 1.9] : [vx + 4.2, B, vz + 6.6], fe ? WEST + 0.3 : WEST);
      FX.push({ kind: "sparkle", pos: fe ? [x0 + (x1 - x0) * flowK, 0.9, az] : [vx, 1.3, vz + 6.3], size: 0.6, t: (t % 24) / 24 });
      cam = fe ? E.camAt(f, [{ f: f0, pos: [x0 - 0.6, 3.6, az + 4.4], look: [x0 + 1.8, 0.9, az], fov: 54 }, { f: FL + 70, pos: [x0 + 0.2, 3.6, az + 4.4], look: [x0 + 3.6, 0.9, az], fov: 54 }], { creep: 0.02 })
        : C([vx - 0.4, 3.4, vz + 12.6], [vx - 0.6, 0.9, vz + 6.6], 56, [vx - 0.4, 3.2, vz + 11.8]); overlay = title(fe ? "ŞIRIL\nŞIRIL!" : "HAVUZ\nDOLUYOR!", 200, 104, "#ffd86a"); } break;
    case "feet": { const k = (t % 30) < 15; can({ face: "laugh", arms: k ? "cheer" : "up" }, [vx - 0.6, 0.5, vz + 6.6], 0.2); kiz({ face: "laugh", arms: k ? "up" : "cheer" }, [vx + 0.6, 0.5, vz + 6.6], -0.2);
      FX.push({ kind: "sparkle", pos: [vx, 0.95, vz + 7.1], size: 0.7, t: (t % 18) / 18 });
      cam = C([vx + 0.2, 2.1, vz + 10.8], [vx, 1.1, vz + 6.6], 50, [vx + 0.2, 2.05, vz + 10.2]); overlay = title("BUZ GİBİ!", 220, 110, "#ffd86a"); } break;
    case "elif": elif({ face: "laugh", talk: t > 40 ? E.talk(f) : 0, arms: t > 40 ? "present" : "hip" }, [ex, B, ez], 0.1); usta({ face: "happy", arms: "hip" }, [ex + 1.3, B, ez + 0.2], -0.3);
      FX.push({ kind: "stars", pos: [ex, 3.4, ez], size: 0.6, t: (t % 30) / 30 });
      cam = C([ex + 0.7, 2.4, ez + 4.2], [ex + 0.6, 2.0, ez + 0.3], 50, [ex + 0.7, 2.35, ez + 3.7]); overlay = both(t > 40 ? tag("ELİF") : null, title("BU AKŞAM\nBÜYÜK AÇILIŞ!", 200, 96, "#ffd86a")); break;
    case "secret": { const p = [vx - 2.6, 0, vz - 6.4]; elif({ face: "sly", arms: "hold", prop: { kind: "paper", hand: "r" }, look: 1 }, p, NORTH + 0.4);
      FX.push({ kind: "question", pos: [p[0], 2.9, p[2]], size: 0.5, t: (t % 30) / 30 });
      cam = C([p[0] + 1.4, 1.6, p[2] - 3.6], [p[0], 1.2, p[2]], 50, [p[0] + 1.2, 1.55, p[2] - 3.2]); overlay = title("GİZLİ BİR\nSÜRPRİZ!", 200, 104, "#ffd86a"); } break;
    case "cta": can({ face: "laugh", arms: "cheer" }, [vx - 0.6, 0.5, vz + 6.6], 0.2); kiz({ face: "laugh", arms: "up" }, [vx + 0.6, 0.5, vz + 6.6], -0.2); usta({ face: "happy", arms: "hip" }, [vx + 3.9, B, vz + 6.8], WEST + 0.4); elif({ face: "sly", arms: "hip" }, [vx - 3.9, B, vz + 6.8], EAST - 0.4);
      cam = C([vx + 0.2, 3.0, vz + 12.8], [vx, 1.8, vz + 6.6], 56, [vx + 0.2, 2.9, vz + 12.0]); overlay = title("DEVAMI\nSAAT 15:00'TE!", 220, 100, "#ffd86a"); break;
  }
  const o0 = overlay, cta = followCTA(f, meta.anchors[meta.anchors.length - 1], "DEVAMI BUGÜN 15:00"), bd = badge(26);
  overlay = (g, w, h, x) => { if (o0) o0(g, w, h, x); bd(g, w, h, x); cta(g, w, h, x); };
  const dof = { focus: A.length ? A[0].pos.map((v, i) => (i === 1 ? v + 1.2 : v)) : cam.look, amount: A.length ? 2 : 0, range: 2.5 };
  return { cam, light, dof, actors: A, fx: FX, flash: 0, overlay, focusPt: cam.look };
}
