// Blok Köy 23. bölüm (10:00) — Can mavi çiniyi Nur Hanım'a gösterir ("Bu bir harf değil, bir işaret!"); villanın birinci katı (y1–4) yükselir, pencere boşlukları bırakılır (camlar 25. bölümde); Zehra ekmek getirir; Elif kapıdan ilk adımı atar. Nur Hanım çiniyi güneşe tutunca gölgesi yerde batıyı (ormanı) gösteren bir ok olur. Blok/voksel köy dizisi (kurgu), Türkçe sesli. A/B yok; sonunda "devamı" saati.
import { Village } from "./engine/village.js";
export const meta = { fps: 30, style: "voxel", frames: 1530, anchors: [14, 118, 309, 438, 596, 648, 761, 895, 986, 1147, 1190, 1366, 1452] };
const SHOTS = [[0, "hook"], [114, "recap"], [305, "show"], [434, "nur"], [592, "work"], [644, "walls"], [757, "windows"], [891, "bread"], [982, "done"], [1143, "cheer"], [1186, "shadow"], [1362, "arrow"], [1448, "cta"]];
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
export function build(E) {
  const { THREE } = E; R.THREE = THREE;
  R.V = new Village(E, { done: ["ev1", "kulube", "kopru", "kuyu", "tarla", "ev2", "firin", ...FEN, "pazar", "selimev", "degirmen", "okul"], building: ["villa"] });
  castAll(E, ["usta", "elif", "can", "anne", "nur"]);
  const B = R.V.B;
  forest(E, R.V);
  FEN.forEach((id) => { const [x, , z] = R.V.at(id), m = new THREE.Mesh(new THREE.BoxGeometry(B, B, B), R.V.mats.log); m.position.set(x, B / 2, z); m.castShadow = true; E.scene.add(m); });
  R.st = stone(E, R.V);
  const wood = new THREE.MeshStandardMaterial({ color: "#7a5230", roughness: 0.95 }), cloth = new THREE.MeshStandardMaterial({ color: "#f4f0e4", roughness: 0.9, side: THREE.DoubleSide });
  R.sail = new THREE.Group(); R.spin = new THREE.Group(); R.sail.add(R.spin); E.scene.add(R.sail); R.sail.position.set(...HUB);
  const hub = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.5, 0.5), wood); R.sail.add(hub);
  for (let k = 0; k < 4; k++) { const arm = new THREE.Group(); arm.rotation.z = k * Math.PI / 2 + Math.PI / 4; R.spin.add(arm);
    const beam = new THREE.Mesh(new THREE.BoxGeometry(0.16, 3.3, 0.16), wood); beam.position.y = 1.65; beam.castShadow = true; arm.add(beam);
    for (const yy of [1.0, 2.0, 3.0]) { const r = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.08, 0.08), wood); r.position.set(0.45, yy, 0.02); arm.add(r); }
    const c = new THREE.Mesh(new THREE.BoxGeometry(0.82, 2.4, 0.03), cloth); c.position.set(0.47, 2.0, 0.05); c.castShadow = true; arm.add(c); }
  const [ox, , oz] = R.V.at("okul"); R.sign = SIGN(E, "OKUL"); R.sign.position.set(ox + 2.0, 0, oz + 3.3);
  // villa ilerlemesi (y katmanına kadar oran)
  const VB = R.V.blocks.filter((b) => b[4] === "villa"), n = VB[0][6]; R.pr = (y) => VB.filter((b) => b[1] <= y).length / n;
  const [vx, , vz] = R.V.at("villa");
  // havuz çukuru (22. bölümde kazıldı; su henüz yok)
  R.pit = new THREE.Mesh(new THREE.BoxGeometry(7 * B - 0.02, 0.04, 3 * B - 0.02), new THREE.MeshStandardMaterial({ color: "#5e3e22", roughness: 1 })); R.pit.position.set(vx, B + 0.02, vz + 7 * B); R.pit.receiveShadow = true; E.scene.add(R.pit);
  R.tile = makeTile(E); R.tileG = glowBlock(E, THREE, [0, -5, 0], 0.01, "#9fd4ff", 0, 3);
  // Zehra'nın ekmeği
  R.loaf = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.24, 0.3), new THREE.MeshStandardMaterial({ color: "#c8873a", roughness: 0.9 })); R.loaf.castShadow = true; E.scene.add(R.loaf);
  R.basket = []; for (let i = 0; i < 3; i++) { const m = R.loaf.clone(); m.scale.set(0.8, 0.8, 0.8); E.scene.add(m); R.basket.push(m); }
  R.table = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.08, 0.7), wood); R.table.castShadow = true; E.scene.add(R.table); R.legs = [];
  for (const [dx, dz] of [[-0.55, -0.25], [0.55, -0.25], [-0.55, 0.25], [0.55, 0.25]]) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.7, 0.08), wood); l.userData.d = [dx, dz]; E.scene.add(l); R.legs.push(l); }
  // çininin gölgesi: yerde batıyı (ormanı) gösteren ok
  R.arrow = new THREE.Group(); const am = new THREE.MeshBasicMaterial({ color: "#1a1612", transparent: true, opacity: 0.6, depthWrite: false });
  const sh = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.01, 0.22), am); sh.position.x = -0.8; R.arrow.add(sh);
  for (const s of [1, -1]) { const hd = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.01, 0.2), am); hd.position.set(-1.42, 0, s * 0.2); hd.rotation.y = -s * 0.75; R.arrow.add(hd); }
  R.arrow.position.y = 0.03; E.scene.add(R.arrow);
}
export function frame(f, E) {
  const X = E.X, sh = shotAt(f), { t, d, f0, f1 } = sh, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const C = (p0, l0, v0, p1, l1, v1) => E.camAt(f, [{ f: f0, pos: p0, look: l0, fov: v0 }, { f: f1, pos: p1 || p0, look: l1 || l0, fov: v1 || v0 }], { creep: 0.03 });
  const put = (id, seed, pos, o, yaw) => A.push({ id, pos, st: st(seed, o), ...(yaw !== undefined ? { yaw } : {}) });
  let cam, light = "day", overlay = null;
  const usta = (o, p, y) => put("usta", 7, p, o, y), elif = (o, p, y) => put("elif", 3, p, o, y), can = (o, p, y) => put("can", 5, p, o, y), anne = (o, p, y) => put("anne", 17, p, o, y), nur = (o, p, y) => put("nur", 23, p, o, y);
  const WEST = -Math.PI / 2, EAST = Math.PI / 2, NORTH = Math.PI;
  const s = (a, b) => X.smooth(X.span(f, a, b)), W0 = SF("walls"), DN = SF("done");
  R.spin.rotation.z = -f / 40;
  R.V.progress("villa", f < W0 ? R.pr(0) : f < DN + 50 ? R.pr(0) + (R.pr(4) - R.pr(0)) * s(W0 + 8, DN + 45) : R.pr(4)); vHide("glass", 0); vHide("water", 0);
  const B = R.V.B, [vx, , vz] = R.V.at("villa"), ex = vx + 6.0, hx = vx + 1.0, hz = vz + 9.6; // ex: villanın doğusu; (hx,hz): villanın güneyi (havuz çukurunun ötesi)
  if (["hook", "recap", "show", "nur"].includes(sh.name)) light = ["golden", "day", 0.7];
  if (sh.name === "done") light = ["day", "golden", 0.5 * X.span(f, f0, f1)];
  if (sh.name === "cheer") light = ["day", "golden", 0.5];
  if (["shadow", "arrow", "cta"].includes(sh.name)) light = ["day", "golden", 0.8];
  R.tile.visible = false; R.tileG.l.intensity = 0; R.loaf.visible = false; R.basket.forEach((m) => (m.visible = false)); R.table.visible = false; R.legs.forEach((l) => (l.visible = false)); R.arrow.visible = false;
  const tileAt = (p, yaw, up = 0.6, tilt = -0.9) => { R.tile.visible = true; R.tile.position.set(p[0] + 0.42 * Math.sin(yaw), up, p[2] + 0.42 * Math.cos(yaw)); R.tile.rotation.set(tilt, yaw, 0); };
  const table = (x, z) => { R.table.visible = true; R.table.position.set(x, 0.74, z); R.legs.forEach((l) => { l.visible = true; l.position.set(x + l.userData.d[0], 0.35, z + l.userData.d[1]); }); R.basket.forEach((m, i) => { m.visible = true; m.position.set(x - 0.4 + i * 0.4, 0.88, z); }); };
  switch (sh.name) {
    case "hook": usta({ face: "think", arms: "chin" }, [vx + 3.0, B, vz + 4.6], 0.5); elif({ face: "wow", arms: "hang" }, [vx + 4.1, B, vz + 5.0], 0.2);
      FX.push({ kind: "question", pos: [vx + 3.5, 3.1, vz + 4.8], size: 0.5, t: (t % 30) / 30 });
      cam = C([vx + 5.0, 2.4, vz + 10.2], [vx + 3.5, 1.9, vz + 4.8], 54, [vx + 4.8, 2.35, vz + 9.4]); overlay = title("DUVARLAR\nTEK GÜNDE?", 200, 104, "#ffd86a"); break;
    case "recap": { const cp = [ex + 0.3, 0, vz + 3.0], cy = 0.35; can({ face: "wow", arms: "hold" }, cp, cy); tileAt(cp, cy);
      FX.push({ kind: "sparkle", pos: [R.tile.position.x, 1.0, R.tile.position.z], size: 0.5, t: (t % 30) / 30 });
      cam = C([ex + 0.9, 1.4, vz + 7.4], [ex + 0.4, 1.0, vz + 3.1], 50, [ex + 0.8, 1.35, vz + 6.8]); overlay = title("ÖNCEKİ BÖLÜM:\nMAVİ ÇİNİ", 200, 84, "#ffffff"); } break;
    case "show": { const cp = [ex - 0.1, 0, vz + 3.0], cy = EAST - 0.4; can({ face: "laugh", arms: "hold" }, cp, cy); tileAt(cp, cy); nur({ face: "think", arms: "chin" }, [ex + 1.1, 0, vz + 2.8], WEST + 0.5);
      cam = C([ex + 0.7, 1.45, vz + 7.0], [ex + 0.5, 1.05, vz + 2.9], 50, [ex + 0.6, 1.4, vz + 6.4]); overlay = title("NUR HANIM\nNE DİYECEK?", 200, 92, "#ffd86a"); } break;
    case "nur": { const np = [ex + 1.1, 0, vz + 2.8], ny = WEST + 0.5; nur({ face: t < 50 ? "think" : "wow", talk: t > 40 ? E.talk(f) : 0, arms: "hold" }, np, ny); tileAt(np, ny, 1.05, -1.2 + 0.5 * Math.sin(t / 12)); R.tile.rotation.z = 0.6 * Math.sin(t / 9);
      can({ face: "wow", arms: "hang" }, [ex - 0.1, 0, vz + 3.0], EAST - 0.4);
      cam = C([ex + 0.9, 1.45, vz + 6.4], [ex + 0.6, 1.15, vz + 2.9], 48, [ex + 0.85, 1.42, vz + 5.8]); overlay = both(t > 40 ? tag("NUR HANIM") : null, title("HARF DEĞİL,\nİŞARET!", 200, 104, "#ffd86a")); } break;
    case "work": usta({ face: "laugh", arms: "cheer", jump: Math.abs(Math.sin(f / 6)) * 0.25 }, [ex + 0.2, 0, vz + 0.9], WEST + 0.6); elif({ face: "happy", arms: "point" }, [ex + 1.1, 0, vz + 1.4], WEST + 0.2);
      cam = C([ex + 1.4, 1.6, vz + 5.6], [ex + 0.5, 1.1, vz + 1.0], 52); overlay = title("AMA ÖNCE\nİŞ VAR!", 200, 104, "#ffffff"); break;
    case "walls": { const c = t % 30 < 15;
      usta({ face: "determined", arms: c ? "reach" : "up" }, [vx + 3.2, B, vz + 5.0], NORTH + 0.3);
      FX.push({ kind: "dust", pos: [vx + 3.4, 1.6, vz + 3.8], size: 0.6, t: (t % 15) / 15 });
      cam = C([vx + 7.2, 3.0, vz + 12.4], [vx + 2.4, 1.8, vz + 3.6], 56, [vx + 6.4, 2.9, vz + 11.6]); overlay = title("BEMBEYAZ\nBLOKLAR!", 200, 104, "#ffd86a"); } break;
    case "windows": elif({ face: "happy", arms: "point" }, [vx - 1.6, B, vz + 4.9], -0.6); usta({ face: "smug", arms: "hip" }, [vx - 0.4, B, vz + 5.1], 0.3);
      cam = C([vx - 0.6, 2.3, vz + 9.8], [vx - 1.0, 1.9, vz + 4.2], 54, [vx - 0.7, 2.25, vz + 9.2]); overlay = title("CAMLAR\nSONRA GELECEK!", 200, 92, "#ffffff"); break;
    case "bread": { const tx = ex + 1.7, tz = vz + 3.6; table(tx, tz);
      const ay = EAST - 0.5, ap = [tx - 0.9, 0, tz + 0.9]; anne({ face: "laugh", arms: "present" }, ap, ay); R.loaf.visible = true; R.loaf.position.set(ap[0] + 0.45 * Math.sin(ay), 1.0, ap[2] + 0.45 * Math.cos(ay)); R.loaf.rotation.y = ay;
      usta({ face: "happy", arms: "hold" }, [tx + 0.6, 0, tz + 1.1], WEST + 0.5); FX.push({ kind: "hearts", pos: [tx, 1.6, tz + 0.4], size: 0.5, t: (t % 40) / 40 });
      cam = C([tx - 0.1, 1.6, tz + 5.4], [tx - 0.2, 1.0, tz + 0.8], 52, [tx - 0.15, 1.55, tz + 4.8]); overlay = both(tag("ZEHRA"), title("SICACIK\nEKMEK!", 200, 104, "#ffd86a")); } break;
    case "done": { const k = s(f0 + 50, f1 - 10), z0 = vz + 6.2, z1 = vz + 4.4;
      elif({ face: k > 0.6 ? "laugh" : "wow", arms: k > 0.6 ? "cheer" : "hang", legs: k > 0 && k < 1 ? "walk" : undefined, phase: f / 14 }, [vx + 0.0, B, z0 + (z1 - z0) * k], NORTH);
      cam = C([vx + 2.4, 2.6, vz + 13.0], [vx, 2.0, vz + 4.0], 54, [vx + 2.0, 2.4, vz + 11.2]); overlay = title("BİRİNCİ KAT\nTAMAM!", 200, 104, "#ffd86a"); } break;
    case "cheer": usta({ face: "laugh", arms: "cheer", jump: Math.abs(Math.sin(f / 6)) * 0.3 }, [vx + 1.6, B, vz + 4.8], 0.3); elif({ face: "laugh", arms: "cheer", jump: Math.abs(Math.sin(f / 6 + 1)) * 0.3 }, [vx + 0.3, B, vz + 4.6], 0);
      anne({ face: "laugh", arms: "cheer" }, [vx - 1.0, B, vz + 4.8], -0.3); FX.push({ kind: "stars", pos: [vx + 0.3, 2.9, vz + 4.8], size: 0.8, t: (t % 30) / 30 });
      cam = C([vx + 0.4, 2.2, vz + 9.0], [vx + 0.3, 1.9, vz + 4.7], 54); overlay = title("HERKES\nALKIŞLIYOR!", 200, 104, "#ffffff"); break;
    case "shadow": { const np = [hx, 0, hz], ny = 0.3, k = s(f0 + 40, f0 + 110); nur({ face: k > 0.5 ? "wow" : "think", arms: "up" }, np, ny); R.tile.visible = true; R.tile.position.set(hx + 0.15, 2.15, hz + 0.1); R.tile.rotation.set(0.2, 0, 0.3);
      R.arrow.visible = k > 0.01; R.arrow.position.set(hx + 0.5, 0.03, hz + 0.5); R.arrow.scale.set(1.3 * (0.2 + 0.8 * k), 1, 1.3); R.arrow.children.forEach((m) => (m.material.opacity = 0.6 * k));
      can({ face: "wow", arms: "point" }, [hx + 1.0, 0, hz + 0.6], WEST + 0.4);
      FX.push({ kind: "sparkle", pos: [hx + 0.15, 2.2, hz + 0.1], size: 0.5, t: (t % 30) / 30 });
      cam = C([hx + 0.6, 2.5, hz + 5.2], [hx - 0.3, 0.9, hz + 0.4], 56, [hx + 0.5, 2.4, hz + 4.6]); overlay = title("GÖLGESİ\nBİR OK!", 200, 104, "#ffd86a"); } break;
    case "arrow": R.arrow.visible = true; R.arrow.position.set(hx + 0.5, 0.03, hz + 0.1); R.arrow.scale.set(1.3, 1, 1.3); R.arrow.children.forEach((m) => (m.material.opacity = 0.6));
      nur({ face: "wow", arms: "point" }, [hx - 1.9, 0, hz - 0.75], WEST); can({ face: "wow", arms: "hang" }, [hx - 1.9, 0, hz + 0.95], WEST);
      cam = C([hx + 3.2, 2.6, hz + 0.1], [hx - 2.6, 0.2, hz + 0.1], 54, [hx + 2.8, 2.4, hz + 0.1], [hx - 12.0, 1.6, hz + 0.1]); overlay = title("ORMANI\nGÖSTERİYOR!", 200, 104, "#ffffff"); break;
    case "cta": { R.arrow.visible = true; R.arrow.position.set(hx + 0.5, 0.03, hz + 0.5); R.arrow.scale.set(1.3, 1, 1.3); R.arrow.children.forEach((m) => (m.material.opacity = 0.6));
      nur({ face: "smile", arms: "hold" }, [hx + 0.1, 0, hz + 0.1], 0.5); tileAt([hx + 0.1, 0, hz + 0.1], 0.5, 1.05, -1.0); can({ face: "wow", arms: "point" }, [hx + 1.1, 0, hz + 0.5], WEST + 0.5);
      cam = C([hx + 1.2, 1.5, hz + 5.0], [hx + 0.5, 1.0, hz + 0.4], 50, [hx + 1.1, 1.45, hz + 4.4]); overlay = title("DEVAMI\nSAAT 15:00'TE!", 220, 100, "#ffd86a"); } break;
  }
  const o0 = overlay, cta = followCTA(f, meta.anchors[meta.anchors.length - 1], "DEVAMI BUGÜN 15:00"), bd = badge(23);
  overlay = (g, w, h, x) => { if (o0) o0(g, w, h, x); bd(g, w, h, x); cta(g, w, h, x); };
  const dof = { focus: A.length ? A[0].pos.map((v, i) => (i === 1 ? 1.2 : v)) : cam.look, amount: A.length ? 2 : 0, range: 2.5 };
  return { cam, light, dof, actors: A, fx: FX, flash: 0, overlay, focusPt: cam.look };
}
