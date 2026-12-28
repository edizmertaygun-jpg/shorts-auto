// Blok Köy 24. bölüm (15:00) — villanın doğusuna ahşap iskele kurulur; Hasan blokları iple yukarı çeker, Can sayar ("Yüz bir, yüz iki, yüz üç!"); ikinci kat (y5–8) pencere boşluklarıyla yükselir, en üstte beyaz korkuluk (y9) tamamlanır. Çatıdan bütün köy görünür; Elif "Bu kadar pencereye cam nereden bulacağız?" der; Selim: "Nehrin kumu bize cam olacak!". Blok/voksel köy dizisi (kurgu), Türkçe sesli. A/B yok; sonunda "devamı" saati.
import { Village } from "./engine/village.js";
export const meta = { fps: 30, style: "voxel", frames: 1439, anchors: [14, 106, 274, 336, 482, 603, 704, 826, 947, 1074, 1151, 1252, 1365] };
const SHOTS = [[0, "hook"], [102, "recap"], [270, "scaffold"], [332, "rope"], [478, "count"], [599, "rise"], [700, "windows"], [822, "rail"], [943, "roof"], [1070, "missing"], [1147, "glass"], [1248, "selim"], [1361, "cta"]];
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
  castAll(E, ["usta", "elif", "can", "baba", "selim"]);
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
  const VB = R.V.blocks.filter((b) => b[4] === "villa"), n = VB[0][6]; R.pr = (y) => VB.filter((b) => b[1] <= y).length / n;
  const [vx, , vz] = R.V.at("villa");
  R.pit = new THREE.Mesh(new THREE.BoxGeometry(7 * B - 0.02, 0.04, 3 * B - 0.02), new THREE.MeshStandardMaterial({ color: "#5e3e22", roughness: 1 })); R.pit.position.set(vx, B + 0.02, vz + 7 * B); R.pit.receiveShadow = true; E.scene.add(R.pit);
  // ahşap iskele (villanın doğu duvarı boyunca): direkler, iki kat platform, üstte makara kirişi
  const pole = new THREE.MeshStandardMaterial({ color: "#8a6238", roughness: 1 }), sx = vx + 6.5;
  R.scaf = new THREE.Group(); E.scene.add(R.scaf);
  for (const dz of [-2.8, 0, 2.8]) for (const dx of [-0.45, 0.45]) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.14, 8.6, 0.14), pole); p.position.set(sx + dx, 4.3, vz + dz); p.castShadow = true; R.scaf.add(p); }
  for (const y of [4.5, 8.1]) { const pl = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.1, 5.9), wood); pl.position.set(sx, y - 0.05, vz); pl.castShadow = true; pl.receiveShadow = true; R.scaf.add(pl); }
  const beam = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.16, 0.16), pole); beam.position.set(sx + 0.6, 8.7, vz); R.scaf.add(beam);
  R.rope = new THREE.Mesh(new THREE.BoxGeometry(0.03, 1, 0.03), new THREE.MeshStandardMaterial({ color: "#d8c49a", roughness: 1 })); E.scene.add(R.rope);
  R.lift = new THREE.Mesh(new THREE.BoxGeometry(B * 0.9, B * 0.9, B * 0.9), R.V.mats.white); R.lift.castShadow = true; E.scene.add(R.lift);
  R.PX = sx + 1.5; // ipin indiği yer (iskelenin doğusu)
  // Selim'in avucundaki kum
  R.sand = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.12, 0.22), new THREE.MeshStandardMaterial({ color: "#e8d49a", emissive: new THREE.Color("#ffe8a0"), emissiveIntensity: 0.25, roughness: 1 })); E.scene.add(R.sand);
}
export function frame(f, E) {
  const X = E.X, sh = shotAt(f), { t, d, f0, f1 } = sh, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const C = (p0, l0, v0, p1, l1, v1) => E.camAt(f, [{ f: f0, pos: p0, look: l0, fov: v0 }, { f: f1, pos: p1 || p0, look: l1 || l0, fov: v1 || v0 }], { creep: 0.03 });
  const put = (id, seed, pos, o, yaw) => A.push({ id, pos, st: st(seed, o), ...(yaw !== undefined ? { yaw } : {}) });
  let cam, light = "day", overlay = null;
  const usta = (o, p, y) => put("usta", 7, p, o, y), elif = (o, p, y) => put("elif", 3, p, o, y), can = (o, p, y) => put("can", 5, p, o, y), baba = (o, p, y) => put("baba", 11, p, o, y), selim = (o, p, y) => put("selim", 19, p, o, y);
  const WEST = -Math.PI / 2, EAST = Math.PI / 2, NORTH = Math.PI;
  const s = (a, b) => X.smooth(X.span(f, a, b)), SC = SF("scaffold"), RI = SF("rise"), RA = SF("rail"), RF = SF("roof");
  R.spin.rotation.z = -f / 40;
  const pv = f < SF("rope") ? R.pr(4) : f < RA ? R.pr(4) + (R.pr(8) - R.pr(4)) * s(SF("rope") + 20, RA - 5) : R.pr(8) + (1 - R.pr(8)) * s(RA + 10, RF - 15);
  R.V.progress("villa", pv); vHide("glass", 0); vHide("water", 0);
  const B = R.V.B, [vx, , vz] = R.V.at("villa"), TOP = 9 * B, MID = 5 * B, sx = vx + 6.5, gx = vx + 8.2;
  R.scaf.visible = f >= SC && f < RF; [...R.posts, R.st.SG, R.sign, R.pit].forEach((m) => (m.visible = f < RF)); // çatıdan bakarken uzaktaki kazıkların kenar çizgisi çatının üstüne düşmesin R.scaf.scale.y = f < SC + 90 ? Math.max(0.02, s(SC + 5, SC + 85)) : 1;
  if (f >= RA) light = ["day", "golden", 0.35 * X.span(f, RA, meta.frames)];
  R.rope.visible = false; R.lift.visible = false; R.sand.visible = false;
  const lift = (h) => { R.lift.visible = true; R.lift.position.set(R.PX, h, vz); R.rope.visible = true; R.rope.position.set(R.PX, (8.7 + h) / 2, vz); R.rope.scale.y = Math.max(0.1, 8.7 - h); };
  switch (sh.name) {
    case "hook": usta({ face: "think", arms: "chin" }, [vx + 3.0, B, vz + 4.6], 0.5); elif({ face: "wow", arms: "point" }, [vx + 4.1, B, vz + 5.0], 0.2);
      FX.push({ kind: "question", pos: [vx + 3.5, 3.1, vz + 4.8], size: 0.5, t: (t % 30) / 30 });
      cam = C([vx + 5.0, 2.4, vz + 9.8], [vx + 3.4, 2.1, vz + 4.6], 54, [vx + 4.8, 2.35, vz + 9.2]); overlay = title("İKİNCİ KATA\nNASIL ÇIKILIR?", 200, 92, "#ffd86a"); break;
    case "recap": elif({ face: "laugh", arms: "cheer", jump: Math.abs(Math.sin(f / 6)) * 0.25 }, [vx, B, vz + 4.6], 0); usta({ face: "happy", arms: "hip" }, [vx + 1.2, B, vz + 4.8], -0.3);
      cam = C([vx + 0.6, 2.2, vz + 9.0], [vx + 0.5, 1.9, vz + 4.6], 54, [vx + 0.6, 2.15, vz + 8.4]); overlay = title("ÖNCEKİ BÖLÜM:\nBİRİNCİ KAT", 200, 84, "#ffffff"); break;
    case "scaffold": usta({ face: "determined", arms: "point" }, [gx, 0, vz + 3.6], -0.8); baba({ face: "happy", arms: "hold" }, [gx + 1.0, 0, vz + 3.9], -0.5);
      cam = C([gx + 1.4, 2.6, vz + 11.0], [sx + 0.6, 3.2, vz + 1.6], 60, [gx + 1.3, 2.5, vz + 10.2]); overlay = title("İSKELE\nKURULUYOR!", 200, 104, "#ffd86a"); break;
    case "rope": { const k = (t % 60) / 60; lift(0.45 + 7.2 * X.smooth(k));
      baba({ face: "determined", arms: k < 0.9 ? (t % 16 < 8 ? "up" : "reach") : "hang" }, [R.PX + 0.5, 0, vz + 0.5], WEST - 0.4);
      usta({ face: "happy", arms: "reach" }, [sx, 8.1, vz - 0.5], EAST - 0.3);
      cam = C([R.PX + 1.4, 2.8, vz + 10.0], [R.PX - 0.6, 4.4, vz], 62, [R.PX + 1.3, 3.0, vz + 9.4]); overlay = both(tag("HASAN"), title("İPLE\nYUKARI!", 200, 104, "#ffffff")); } break;
    case "count": { const k = (t % 50) / 50; lift(0.45 + 7.2 * X.smooth(k));
      can({ face: "laugh", talk: E.talk(f), arms: "count" }, [R.PX + 0.6, 0, vz + 2.6], 0.2);
      cam = C([R.PX + 1.0, 1.4, vz + 6.6], [R.PX + 0.3, 1.6, vz + 2.0], 54, [R.PX + 0.95, 1.4, vz + 6.0]); overlay = both(tag("CAN"), title("YÜZ BİR,\nYÜZ İKİ, YÜZ ÜÇ!", 200, 88, "#ffd86a")); } break;
    case "rise": { const c = t % 30 < 15; usta({ face: "determined", arms: c ? "reach" : "up" }, [vx + 2.0, MID, vz + 1.0], 0.4); elif({ face: "happy", arms: "hold" }, [vx - 1.6, MID, vz + 0.6], 0.2);
      FX.push({ kind: "dust", pos: [vx + 2.4, MID + 1.0, vz + 3.0], size: 0.7, t: (t % 15) / 15 });
      cam = C([vx + 13.0, 10.5, vz + 16.0], [vx, 5.0, vz + 1.0], 56, [vx + 12.0, 9.8, vz + 15.0]); overlay = title("KÖY AŞAĞIDA\nKÜÇÜLÜYOR!", 200, 96, "#ffffff"); } break;
    case "windows": elif({ face: "happy", arms: "point" }, [vx + 0.6, MID, vz + 1.6], NORTH - 0.5); usta({ face: "smug", arms: "hip" }, [vx + 1.8, MID, vz + 1.4], NORTH + 0.3);
      cam = C([vx + 1.4, MID + 1.6, vz - 2.6], [vx + 1.1, MID + 1.2, vz + 1.6], 56, [vx + 1.3, MID + 1.55, vz - 2.1]); overlay = title("YİNE PENCERE\nBOŞLUKLARI!", 200, 92, "#ffd86a"); break;
    case "rail": usta({ face: "laugh", arms: "reach" }, [vx + 2.0, TOP, vz + 2.6], 0.3);
      FX.push({ kind: "sparkle", pos: [vx + 2.2, TOP + 0.6, vz + 4.5], size: 0.9, t: (t % 30) / 30 });
      cam = C([vx + 9.0, TOP + 2.4, vz + 12.0], [vx + 1.4, TOP - 0.4, vz + 2.6], 54, [vx + 8.4, TOP + 2.2, vz + 11.2]); overlay = title("BEYAZ\nKORKULUK!", 200, 104, "#ffd86a"); break;
    case "roof": { const R0 = TOP; elif({ face: "laugh", arms: "cheer" }, [vx + 2.6, R0, vz - 2.2], NORTH - 0.7); can({ face: "wow", arms: "point" }, [vx + 3.6, R0, vz - 1.4], NORTH - 0.9); usta({ face: "happy", arms: "hip" }, [vx + 1.6, R0, vz - 1.2], NORTH - 0.5);
      cam = C([vx - 0.6, R0 + 3.4, vz + 3.0], [vx + 12.0, 0.0, vz - 13.0], 62, [vx - 0.2, R0 + 3.2, vz + 2.4], [vx + 15.0, 0.0, vz - 15.0]); overlay = title("BÜTÜN KÖY\nAYAĞIMIZIN ALTINDA!", 200, 80, "#ffd86a"); } break;
    case "missing": { const R0 = TOP; elif({ face: "think", arms: "chin" }, [vx + 0.6, R0, vz - 1.0], 0.3); can({ face: "happy", arms: "hang" }, [vx + 1.6, R0, vz - 1.4], -0.2);
      cam = C([vx + 1.6, R0 + 1.5, vz + 2.8], [vx + 1.0, R0 + 1.1, vz - 1.0], 50, [vx + 1.5, R0 + 1.45, vz + 2.3]); overlay = title("BİR ŞEY\nEKSİK…", 200, 104, "#ffffff"); } break;
    case "glass": { const R0 = TOP; elif({ face: "nervous", talk: E.talk(f), arms: "shrug" }, [vx + 0.6, R0, vz - 1.0], 0.3); usta({ face: "think", arms: "chin" }, [vx + 1.8, R0, vz - 1.3], -0.3);
      FX.push({ kind: "question", pos: [vx + 1.2, R0 + 2.3, vz - 1.1], size: 0.5, t: (t % 30) / 30 });
      cam = C([vx + 1.6, R0 + 1.5, vz + 2.8], [vx + 1.2, R0 + 1.1, vz - 1.1], 50, [vx + 1.5, R0 + 1.45, vz + 2.3]); overlay = both(tag("ELİF"), title("CAM NEREDEN\nBULACAĞIZ?", 200, 96, "#ffd86a")); } break;
    case "selim": { const R0 = TOP, sp = [vx + 1.4, R0, vz - 0.6], sy = 0.2; selim({ face: "smug", talk: t > 20 ? E.talk(f) : 0, arms: "present" }, sp, sy); elif({ face: "wow", arms: "hang" }, [vx + 0.3, R0, vz - 1.3], EAST - 0.6);
      R.sand.visible = true; R.sand.position.set(sp[0] + 0.45 * Math.sin(sy), R0 + 1.0, sp[2] + 0.45 * Math.cos(sy)); FX.push({ kind: "sparkle", pos: [R.sand.position.x, R0 + 1.3, R.sand.position.z], size: 0.5, t: (t % 30) / 30 });
      cam = C([vx + 1.3, R0 + 1.5, vz + 3.2], [vx + 1.0, R0 + 1.1, vz - 0.8], 50, [vx + 1.25, R0 + 1.45, vz + 2.7]); overlay = both(tag("SELİM"), title("NEHRİN KUMU\nCAM OLACAK!", 200, 96, "#ffd86a")); } break;
    case "cta": { const R0 = TOP, sp = [vx + 1.4, R0, vz - 0.6], sy = 0.2; selim({ face: "happy", arms: "present" }, sp, sy); elif({ face: "laugh", arms: "cheer" }, [vx + 0.3, R0, vz - 1.3], 0.3); can({ face: "wow", arms: "hang" }, [vx + 2.4, R0, vz - 1.2], -0.4);
      R.sand.visible = true; R.sand.position.set(sp[0] + 0.45 * Math.sin(sy), R0 + 1.0, sp[2] + 0.45 * Math.cos(sy));
      cam = C([vx + 1.4, R0 + 1.6, vz + 3.6], [vx + 1.3, R0 + 1.1, vz - 0.9], 52, [vx + 1.35, R0 + 1.55, vz + 3.1]); overlay = title("DEVAMI\nSAAT 20:00'DE!", 220, 100, "#ffd86a"); } break;
  }
  const o0 = overlay, cta = followCTA(f, meta.anchors[meta.anchors.length - 1], "DEVAMI BUGÜN 20:00"), bd = badge(24);
  overlay = (g, w, h, x) => { if (o0) o0(g, w, h, x); bd(g, w, h, x); cta(g, w, h, x); };
  const dof = { focus: A.length ? A[0].pos.map((v, i) => (i === 1 ? v + 1.2 : v)) : cam.look, amount: A.length ? 2 : 0, range: 2.5 };
  return { cam, light, dof, actors: A, fx: FX, flash: 0, overlay, focusPt: cam.look };
}
