// Blok Köy 25. bölüm (20:00) — Selim, Can ve Ece nehir kıyısından kum toplar; Zehra fırını kızdırır; Selim kumu toprak kapta eritir (turuncu bal gibi), kalıba döker, şeffaf cam olur. Akşam Kemal Usta camları villanın pencerelerine takar (villa glass blokları sırayla görünür); gece içerideki fenerler yanar, villa mücevher gibi parlar; Elif: "Hayalim gerçek oldu." Ama havuz kupkuru: kuyu uzakta, su nasıl gelecek? Blok/voksel köy dizisi (kurgu), Türkçe sesli. A/B yok; sonunda "devamı" saati.
import { Village } from "./engine/village.js";
export const meta = { fps: 30, style: "voxel", frames: 1582, anchors: [14, 97, 267, 421, 525, 642, 767, 901, 1035, 1205, 1314, 1379, 1500] };
const SHOTS = [[0, "hook"], [93, "recap"], [263, "sand"], [417, "oven"], [521, "pot"], [638, "melt"], [763, "pour"], [897, "install"], [1031, "night"], [1201, "elif"], [1310, "pool"], [1375, "water"], [1496, "cta"]];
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
  R.V = new Village(E, { done: ["ev1", "kulube", "kopru", "kuyu", "tarla", "ev2", "firin", ...FEN, "pazar", "selimev", "degirmen", "okul", "villa"] });
  castAll(E, ["usta", "elif", "can", "anne", "kiz", "selim"]);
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
  R.pit = new THREE.Mesh(new THREE.BoxGeometry(7 * B - 0.02, 0.04, 3 * B - 0.02), new THREE.MeshStandardMaterial({ color: "#5e3e22", roughness: 1 })); R.pit.position.set(vx, B + 0.02, vz + 7 * B); R.pit.receiveShadow = true; E.scene.add(R.pit);
  // villanın içindeki fenerler (gece camlardan sıcak ışık)
  R.inL = [[vx - 2.2, 2.4, vz], [vx + 2.2, 2.4, vz], [vx - 2.2, 6.0, vz], [vx + 2.2, 6.0, vz]].map((p) => { const l = new THREE.PointLight(new THREE.Color("#ffc870"), 0, 9, 1.2); l.position.set(...p); E.scene.add(l); return l; });
  R.front = new THREE.PointLight(new THREE.Color("#ffd090"), 0, 12, 1.3); R.front.position.set(vx + 1.0, 3.2, vz + 6.4); E.scene.add(R.front);
  // fırının ağzındaki ateş
  const [fx, , fz] = R.V.at("firin"); R.fire = glowBlock(E, THREE, [fx, 1.2, fz + 1.95], 0.5, "#ff7a20", 0, 6);
  // kum yığını (nehir kıyısı) ve toprak kap
  R.SX = 13.6; R.SZ = 4.0;
  R.pile = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.35, 0.9), new THREE.MeshStandardMaterial({ color: "#e4cf94", roughness: 1 })); R.pile.position.set(R.SX - 0.6, 0.17, R.SZ - 0.8); R.pile.castShadow = true; E.scene.add(R.pile);
  R.pot = new THREE.Group(); const pm = new THREE.MeshStandardMaterial({ color: "#9a5a32", roughness: 1 });
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.3, 0.42), pm); body.castShadow = true; R.pot.add(body);
  R.melt = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.02, 0.34), new THREE.MeshStandardMaterial({ color: "#e8d49a", emissive: new THREE.Color("#ff8a20"), emissiveIntensity: 0, roughness: 0.6 })); R.melt.position.y = 0.155; R.pot.add(R.melt); E.scene.add(R.pot);
  R.potL = new THREE.PointLight(new THREE.Color("#ff9a40"), 0, 4, 1.4); E.scene.add(R.potL);
  // kalıp masası ve cam levha
  R.table = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.08, 0.8), wood); R.table.castShadow = true; E.scene.add(R.table); R.legs = [];
  for (const [dx, dz] of [[-0.6, -0.3], [0.6, -0.3], [-0.6, 0.3], [0.6, 0.3]]) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.7, 0.08), wood); l.userData.d = [dx, dz]; E.scene.add(l); R.legs.push(l); }
  R.frame = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.06, 0.66), new THREE.MeshStandardMaterial({ color: "#5a3a1c", roughness: 1 })); E.scene.add(R.frame);
  R.pane = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.04, 0.52), new THREE.MeshStandardMaterial({ color: "#cfe8ff", emissive: new THREE.Color("#ff7a20"), emissiveIntensity: 1, roughness: 0.15, transparent: true, opacity: 0.9 })); E.scene.add(R.pane);
}
export function frame(f, E) {
  const X = E.X, sh = shotAt(f), { t, d, f0, f1 } = sh, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const C = (p0, l0, v0, p1, l1, v1) => E.camAt(f, [{ f: f0, pos: p0, look: l0, fov: v0 }, { f: f1, pos: p1 || p0, look: l1 || l0, fov: v1 || v0 }], { creep: 0.03 });
  const put = (id, seed, pos, o, yaw) => A.push({ id, pos, st: st(seed, o), ...(yaw !== undefined ? { yaw } : {}) });
  let cam, light = "day", overlay = null;
  const usta = (o, p, y) => put("usta", 7, p, o, y), elif = (o, p, y) => put("elif", 3, p, o, y), can = (o, p, y) => put("can", 5, p, o, y), anne = (o, p, y) => put("anne", 17, p, o, y), kiz = (o, p, y) => put("kiz", 13, p, o, y), selim = (o, p, y) => put("selim", 19, p, o, y);
  const WEST = -Math.PI / 2, EAST = Math.PI / 2, NORTH = Math.PI;
  const s = (a, b) => X.smooth(X.span(f, a, b)), IN = SF("install"), NI = SF("night");
  R.spin.rotation.z = -f / 40;
  R.V.progress("villa", 1); vHide("glass", f < IN ? 0 : s(IN + 10, NI - 10)); vHide("water", 0);
  const B = R.V.B, [vx, , vz] = R.V.at("villa"), [fx, , fz] = R.V.at("firin"), SX = R.SX, SZ = R.SZ;
  const night = f >= NI, inI = night ? 2.2 * s(NI, NI + 40) : 0; R.inL.forEach((l) => (l.intensity = inI * 1.2)); R.front.intensity = night ? 2.2 * s(NI, NI + 40) : 0;
  if (["install"].includes(sh.name)) light = ["day", "golden", 0.4 + 0.6 * X.span(f, f0, f1)];
  if (["pour"].includes(sh.name)) light = ["day", "golden", 0.3];
  if (night) light = ["golden", "night", 0.55];
  R.fire.l.intensity = ["oven", "pot", "melt", "pour"].includes(sh.name) ? 5 + Math.sin(f / 3) : 0; R.fire.m.visible = R.fire.l.intensity > 0;
  [R.pot, R.table, R.frame, R.pane, ...R.legs].forEach((m) => (m.visible = false)); R.potL.intensity = 0; R.melt.material.emissiveIntensity = 0;
  [...R.posts, R.st.SG, R.sign, R.sail].forEach((m) => (m.visible = !night)); // gece uzaktaki tekil mesh'lerin kenar çizgisi yapıların üstüne düşmesin
  const potAt = (p, yaw, up, heat) => { R.pot.visible = true; R.pot.position.set(p[0] + 0.45 * Math.sin(yaw), up, p[2] + 0.45 * Math.cos(yaw)); R.pot.rotation.y = yaw;
    R.melt.material.emissiveIntensity = 1.8 * heat; R.melt.material.color.set(heat > 0.3 ? "#ffb040" : "#e8d49a"); R.potL.intensity = 3 * heat; R.potL.position.set(R.pot.position.x, up + 0.6, R.pot.position.z); };
  const tableAt = (x, z, k) => { R.table.visible = true; R.table.position.set(x, 0.74, z); R.legs.forEach((l) => { l.visible = true; l.position.set(x + l.userData.d[0], 0.35, z + l.userData.d[1]); });
    R.frame.visible = true; R.frame.position.set(x, 0.81, z); R.pane.visible = true; R.pane.position.set(x, 0.84, z); R.pane.material.emissiveIntensity = 1.4 * (1 - k); R.pane.material.opacity = 0.95 - 0.45 * k; R.pane.material.color.set(k > 0.5 ? "#cfe8ff" : "#ffb060"); };
  const BAG = { kind: "bag", hand: "r", text: "", col: "#e4cf94" };
  const ex = vx + 1.0, ez = vz + 4.6; // villanın ön terası (kapının önü), y = B
  switch (sh.name) {
    case "hook": selim({ face: "smug", arms: "present" }, [SX, 0, SZ], WEST + 0.8); R.pile.visible = true;
      FX.push({ kind: "question", pos: [SX - 0.3, 2.3, SZ], size: 0.5, t: (t % 30) / 30 }); FX.push({ kind: "sparkle", pos: [SX - 0.35, 1.2, SZ + 0.25], size: 0.5, t: (t % 24) / 24 });
      cam = C([SX - 2.6, 1.6, SZ + 3.8], [SX - 0.2, 1.1, SZ + 0.1], 50, [SX - 2.3, 1.55, SZ + 3.3]); overlay = title("KUM CAMA\nDÖNÜŞÜR MÜ?", 200, 100, "#ffd86a"); break;
    case "recap": elif({ face: "sad", arms: "hang" }, [ex, B, ez], NORTH + 0.3); FX.push({ kind: "question", pos: [ex, 3.2, ez], size: 0.5, t: (t % 30) / 30 });
      cam = C([vx + 3.2, 2.8, vz + 12.4], [vx + 0.4, 3.6, vz + 3.6], 60, [vx + 3.0, 2.7, vz + 11.6]); overlay = title("ÖNCEKİ BÖLÜM:\nCAMSIZ VİLLA", 200, 84, "#ffffff"); break;
    case "sand": { const c = t % 30 < 15; selim({ face: "happy", arms: c ? "reach" : "hold", prop: BAG }, [SX, 0, SZ], WEST + 0.6); can({ face: "laugh", arms: "hold", prop: BAG }, [SX - 1.0, 0, SZ + 0.6], EAST - 0.6); kiz({ face: "laugh", arms: c ? "hold" : "reach", prop: BAG }, [SX - 0.4, 0, SZ + 1.3], NORTH + 1.2);
      FX.push({ kind: "dust", pos: [SX - 0.5, 0.4, SZ - 0.6], size: 0.5, t: (t % 15) / 15 });
      cam = C([SX - 3.4, 1.7, SZ + 4.6], [SX - 0.5, 1.0, SZ + 0.5], 54, [SX - 3.0, 1.65, SZ + 4.0]); overlay = title("KOVA KOVA\nİNCE KUM!", 200, 104, "#ffd86a"); } break;
    case "oven": anne({ face: "determined", arms: t % 20 < 10 ? "reach" : "hold" }, [fx + 0.9, 0, fz + 2.9], 0.5); FX.push({ kind: "puff", pos: [fx, 1.6, fz + 2.2], size: 0.7, t: (t % 20) / 20 });
      cam = C([fx + 2.6, 1.6, fz + 6.4], [fx + 0.4, 1.2, fz + 2.3], 52, [fx + 2.3, 1.55, fz + 5.8]); overlay = both(tag("ZEHRA"), title("FIRIN\nKIZIŞIYOR!", 200, 104, "#ffd86a")); break;
    case "pot": { const sp = [fx - 0.5, 0, fz + 3.0], sy = NORTH - 0.3, k = s(f0 + 20, f1); selim({ face: "determined", arms: "hold" }, [sp[0], 0, sp[2] - 0.35 * k], sy); potAt([sp[0], 0, sp[2] - 0.35 * k], sy, 0.95, 0.2 * k);
      anne({ face: "wow", arms: "hang" }, [fx + 0.9, 0, fz + 2.9], NORTH + 0.6);
      cam = C([fx + 1.0, 1.5, fz + 6.4], [fx - 0.1, 1.1, fz + 2.5], 52, [fx + 0.9, 1.45, fz + 5.8]); overlay = title("TOPRAK BİR KAP\nATEŞE!", 200, 92, "#ffffff"); } break;
    case "melt": { const sp = [fx - 0.4, 0, fz + 3.4], sy = 0.3; selim({ face: "wow", arms: "hold" }, sp, sy); potAt(sp, sy, 0.95, 0.3 + 0.7 * s(f0, f0 + 50));
      FX.push({ kind: "sparkle", pos: [R.pot.position.x, 1.12, R.pot.position.z + 0.1], size: 0.45, t: (t % 24) / 24 });
      cam = C([sp[0] + 0.8, 1.6, sp[2] + 3.0], [sp[0] + 0.15, 1.2, sp[2] + 0.4], 48, [sp[0] + 0.7, 1.55, sp[2] + 2.6]); overlay = title("TURUNCU\nBİR BAL GİBİ!", 200, 100, "#ffd86a"); } break;
    case "pour": { const tx = fx + 0.6, tz = fz + 4.6, k = s(f0 + 40, f1 - 10); tableAt(tx, tz, k);
      selim({ face: k > 0.5 ? "laugh" : "determined", arms: k > 0.5 ? "cheer" : "hold" }, [tx - 1.0, 0, tz + 0.3], EAST - 0.2); can({ face: "wow", arms: "hang" }, [tx + 1.0, 0, tz + 0.4], WEST + 0.2);
      if (k > 0.5) FX.push({ kind: "sparkle", pos: [tx, 1.2, tz], size: 0.7, t: (t % 30) / 30 });
      cam = C([tx + 0.2, 2.1, tz + 3.4], [tx, 0.9, tz + 0.2], 54, [tx + 0.2, 2.0, tz + 2.9]); overlay = title(k > 0.5 ? "ŞEFFAF\nCAM!" : "KALIPLARA\nDÖKÜLÜYOR!", 200, 104, "#ffd86a"); } break;
    case "install": { const c = t % 30 < 15; usta({ face: "determined", arms: c ? "reach" : "up" }, [vx + 2.7, B, vz + 4.5], NORTH + 0.4); selim({ face: "happy", arms: "hold" }, [vx + 3.9, B, vz + 5.0], NORTH - 0.6);
      cam = C([vx + 3.8, 2.4, vz + 9.6], [vx + 2.8, 2.4, vz + 4.2], 56, [vx + 3.6, 2.35, vz + 9.0]); overlay = both(tag("KEMAL USTA"), title("CAMLAR\nYERİNE!", 200, 104, "#ffffff")); } break;
    case "night": // kamera (−11.7, 25.2) m'deki ağaçtan uzak
      elif({ face: "laugh", arms: "cheer" }, [ex, B, ez + 0.4], 0); usta({ face: "happy", arms: "hip" }, [ex + 1.2, B, ez + 0.6], -0.2); selim({ face: "happy", arms: "hang" }, [ex - 1.2, B, ez + 0.6], 0.2);
      anne({ face: "laugh", arms: "cheer" }, [ex + 2.4, B, ez + 0.4], -0.3); can({ face: "wow", arms: "point" }, [ex - 2.4, B, ez + 0.4], 0.3); kiz({ face: "laugh", arms: "cheer" }, [ex - 3.3, B, ez + 0.6], 0.3);
      FX.push({ kind: "stars", pos: [vx, 9.6, vz], size: 1.4, t: (t % 40) / 40 });
      cam = C([vx - 2.2, 3.0, vz + 16.4], [vx + 0.0, 6.0, vz + 3.0], 62, [vx - 1.9, 3.0, vz + 15.4]); overlay = title("BİR MÜCEVHER\nGİBİ!", 200, 100, "#ffd86a"); break;
    case "elif": elif({ face: "happy", talk: t > 50 ? E.talk(f) : 0, arms: "chin" }, [ex, B, ez + 0.4], 0.15); usta({ face: "smile", arms: "hip" }, [ex + 1.2, B, ez + 0.6], -0.4);
      FX.push({ kind: "hearts", pos: [ex + 0.2, 3.3, ez + 0.4], size: 0.5, t: (t % 40) / 40 });
      cam = C([ex + 0.6, 2.4, ez + 4.0], [ex + 0.5, 2.0, ez + 0.4], 50, [ex + 0.6, 2.35, ez + 3.5]); overlay = both(t > 50 ? tag("ELİF") : null, title("HAYALİM\nGERÇEK OLDU!", 200, 96, "#ffd86a")); break;
    case "pool": elif({ face: "think", arms: "hang" }, [vx + 3.9, B, vz + 6.6], WEST + 0.3); can({ face: "sad", arms: "hang" }, [vx + 3.9, B, vz + 7.6], WEST);
      cam = C([vx + 6.4, 3.4, vz + 10.6], [vx + 2.0, 1.0, vz + 6.8], 56, [vx + 6.0, 3.2, vz + 10.0]); overlay = title("HAVUZ\nKUPKURU!", 200, 104, "#ffffff"); break;
    case "water": usta({ face: "think", arms: "chin" }, [vx + 3.9, B, vz + 6.4], WEST + 0.5); elif({ face: "nervous", arms: "shrug" }, [vx + 3.9, B, vz + 7.6], EAST - 0.5);
      FX.push({ kind: "question", pos: [vx + 3.9, 3.3, vz + 7.0], size: 0.6, t: (t % 30) / 30 });
      cam = C([vx + 7.0, 2.5, vz + 9.4], [vx + 3.9, 2.0, vz + 7.0], 52, [vx + 6.6, 2.45, vz + 8.9]); overlay = title("SU NASIL\nGELECEK?", 200, 104, "#ffd86a"); break;
    case "cta": usta({ face: "think", arms: "chin" }, [vx + 3.9, B, vz + 6.4], WEST + 0.5); elif({ face: "determined", arms: "hip" }, [vx + 3.9, B, vz + 7.6], EAST - 0.5); can({ face: "wow", arms: "point" }, [vx + 4.6, B, vz + 7.1], WEST - 0.3);
      cam = C([vx + 8.0, 2.7, vz + 9.8], [vx + 4.0, 2.0, vz + 7.0], 54, [vx + 7.6, 2.65, vz + 9.3]); overlay = title("DEVAMI\nYARIN 10:00'DA!", 220, 100, "#ffd86a"); break;
  }
  R.pile.visible = ["hook", "sand"].includes(sh.name) || !night;
  const o0 = overlay, cta = followCTA(f, meta.anchors[meta.anchors.length - 1], "DEVAMI YARIN 10:00"), bd = badge(25);
  overlay = (g, w, h, x) => { if (o0) o0(g, w, h, x); bd(g, w, h, x); cta(g, w, h, x); };
  const dof = { focus: A.length ? A[0].pos.map((v, i) => (i === 1 ? v + 1.2 : v)) : cam.look, amount: A.length ? 2 : 0, range: 2.5 };
  return { cam, light, dof, actors: A, fx: FX, flash: 0, overlay, focusPt: cam.look };
}
