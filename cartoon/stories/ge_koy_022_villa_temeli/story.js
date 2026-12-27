// Blok Köy 22. bölüm (20:00) — Elif'in gizli çizimi: iki katlı, havuzlu, bembeyaz villa (yarı saydam taslak). Kemal Usta "Neden bir gün? Hemen başlayalım!" der; fırının batısında ormana bakan arsada (villa) Hasan ile Rıza taş taşır, Kemal Usta taş tabanı döşer, Can ile Ece havuzun yerini kazar; gün batarken taş taban ve teras hazır. Can toprakta değirmen taşındakine benzer oymalı eski mavi bir çini bulur. Blok/voksel stili köy dizisi (kurgu), cizgi-short, Türkçe sesli. A/B yok; sonunda "devamı" saati.
import { Village } from "./engine/village.js";
export const meta = { fps: 30, style: "voxel", frames: 1533, anchors: [14, 110, 292, 424, 519, 633, 677, 814, 982, 1077, 1180, 1334, 1451] };
const SHOTS = [[0, "hook"], [106, "recap"], [288, "drawing"], [420, "shy"], [515, "usta1"], [629, "usta2"], [673, "plot"], [810, "stones"], [978, "pool"], [1073, "sunset"], [1176, "tile"], [1330, "carving"], [1447, "cta"]];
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
export function build(E) {
  const { THREE } = E;
  R.V = new Village(E, { done: ["ev1", "kulube", "kopru", "kuyu", "tarla", "ev2", "firin", ...FEN, "pazar", "selimev", "degirmen", "okul"], building: ["villa"] });
  castAll(E, ["usta", "elif", "can", "baba", "kiz", "riza", "nur"]);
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
  // okul tabelası (Ece diker; kapının sağında, güney yüzde)
  const [ox, , oz] = R.V.at("okul"); R.sign = SIGN(E, "OKUL"); R.sign.position.set(ox + 2.0, 0, oz + 3.3);
  // villa: hayal (yarı saydam mavi taslak) + inşaat ilerlemesi (taban y=0)
  const VB = R.V.blocks.filter((b) => b[4] === "villa"), n = VB[0][6]; R.pr = (y) => VB.filter((b) => b[1] <= y).length / n;
  const gm = new THREE.MeshStandardMaterial({ color: "#f4faff", emissive: new THREE.Color("#3a6aa8"), emissiveIntensity: 0.35, roughness: 0.8, transparent: true, opacity: 0.6, depthWrite: true }), m4 = new THREE.Matrix4(), B2 = R.V.B * 0.98;
  R.ghost = new THREE.InstancedMesh(new THREE.BoxGeometry(B2, B2, B2), gm, VB.length); VB.forEach((b, i) => { m4.makeTranslation(b[0] * B, (b[1] + 0.5) * B, b[2] * B); R.ghost.setMatrixAt(i, m4); }); R.ghost.frustumCulled = false; E.scene.add(R.ghost);
  R.ghostE = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(11 * B, 8 * B, 9 * B)), new THREE.LineBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.7 })); const [vx, , vz] = R.V.at("villa"); R.ghostE.position.set(vx, 5 * B, vz); E.scene.add(R.ghostE);
  // havuz çukuru (kazılmış toprak) ve taş yığını
  R.pit = new THREE.Mesh(new THREE.BoxGeometry(7 * B - 0.02, 0.04, 3 * B - 0.02), new THREE.MeshStandardMaterial({ color: "#5e3e22", roughness: 1 })); R.pit.position.set(vx, B + 0.02, vz + 7 * B); R.pit.receiveShadow = true; E.scene.add(R.pit);
  R.pile = []; for (let i = 0; i < 0; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(B * 0.9, B * 0.9, B * 0.9), R.V.mats.stone); m.position.set(vx + 6.2 + (i % 3) * 0.82, 0.41 + Math.floor(i / 3) * 0.82, vz + 3.4); m.castShadow = true; E.scene.add(m); R.pile.push(m); }
  // eski mavi çini (Can bulur): oymalı
  const c = document.createElement("canvas"); c.width = c.height = 64; const g = c.getContext("2d"); g.fillStyle = "#2f6fb8"; g.fillRect(0, 0, 64, 64); g.fillStyle = "#5a9ad8"; g.fillRect(4, 4, 56, 56); g.strokeStyle = "#1a2a4a"; g.lineWidth = 4;
  for (const [a, b2, c2, d] of [[14, 14, 30, 14], [14, 14, 14, 30], [40, 20, 52, 20], [46, 20, 46, 36], [16, 44, 30, 44], [23, 38, 23, 52], [40, 46, 52, 52]]) { g.beginPath(); g.moveTo(a, b2); g.lineTo(c2, d); g.stroke(); }
  const tt = new THREE.CanvasTexture(c); tt.colorSpace = THREE.SRGBColorSpace; tt.magFilter = THREE.NearestFilter; const side = new THREE.MeshStandardMaterial({ color: "#2f6fb8", roughness: 0.6 });
  R.tile = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.06, 0.34), [side, side, new THREE.MeshStandardMaterial({ map: tt, roughness: 0.5 }), side, side, side]); R.tile.castShadow = true; E.scene.add(R.tile);
  R.tileG = glowBlock(E, THREE, [0, -5, 0], 0.01, "#9fd4ff", 0, 3);
}
export function frame(f, E) {
  const X = E.X, sh = shotAt(f), { t, d, f0, f1 } = sh, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const C = (p0, l0, v0, p1, l1, v1) => E.camAt(f, [{ f: f0, pos: p0, look: l0, fov: v0 }, { f: f1, pos: p1 || p0, look: l1 || l0, fov: v1 || v0 }], { creep: 0.03 });
  const put = (id, seed, pos, o, yaw) => A.push({ id, pos, st: st(seed, o), ...(yaw !== undefined ? { yaw } : {}) });
  let cam, light = "day", overlay = null;
  const usta = (o, p, y) => put("usta", 7, p, o, y), elif = (o, p, y) => put("elif", 3, p, o, y), can = (o, p, y) => put("can", 5, p, o, y), baba = (o, p, y) => put("baba", 11, p, o, y), kiz = (o, p, y) => put("kiz", 13, p, o, y), riza = (o, p, y) => put("riza", 21, p, o, y), nur = (o, p, y) => put("nur", 23, p, o, y);
  const WEST = -Math.PI / 2, EAST = Math.PI / 2, NORTH = Math.PI;
  const s = (a, b) => X.smooth(X.span(f, a, b)), ST = SF("stones"), PO = SF("pool"), SU = SF("sunset");
  R.spin.rotation.z = -f / 40;
  const p0 = R.pr(0); R.V.progress("villa", f < ST ? 0 : f < PO ? 0.6 * p0 * s(ST + 10, PO - 5) : f < SU ? p0 * (0.6 + 0.4 * s(PO + 5, SU - 5)) : p0);
  const gh = sh.name === "drawing" ? s(f0 + 5, f0 + 40) : 0; R.ghost.visible = gh > 0.01; R.ghostE.visible = false; R.ghost.material.opacity = 0.7 * gh; R.ghostE.material.opacity = 0.7 * gh;
  R.pit.visible = f >= PO + 20; R.pile.forEach((m, i) => (m.visible = f < SU || i < 2));
  if (sh.name === "sunset") light = ["day", "golden", 0.6 + 0.4 * X.span(f, f0, f1)];
  if (["tile", "carving", "cta"].includes(sh.name)) light = ["golden", "night", 0.3];
  const [ox, , oz] = R.V.at("okul"), [vx, , vz] = R.V.at("villa"), ex = vx + 6.0, PAP = { kind: "paper", hand: "r" }, STN = { kind: "bag", hand: "r", text: "", col: "#8e8e92" };
  const qx = vx + 1.2, qz = vz + 7.9; // havuz çukurunun kenarı (güneyde, terasın önü)
  R.tile.visible = false; R.tileG.l.intensity = 0;
  switch (sh.name) {
    case "hook": elif({ face: "nervous", arms: "hold", prop: PAP }, [ox + 1.4, 0, oz + 6.0], WEST + 0.6); nur({ face: "wow", arms: "point" }, [ox + 0.4, 0, oz + 6.2], EAST - 0.5);
      FX.push({ kind: "question", pos: [ox + 0.9, 2.1, oz + 6.1], size: 0.5, t: (t % 30) / 30 });
      cam = C([ox + 0.9, 1.5, oz + 10.6], [ox + 0.9, 1.1, oz + 6.0], 50, [ox + 0.9, 1.45, oz + 9.9]); overlay = title("GİZLİ\nÇİZİM NE?", 200, 104, "#ffd86a"); break;
    case "recap": elif({ face: "smug", arms: "whisper" }, [ox + 1.4, 0, oz + 6.0], 0.2); nur({ face: "think", arms: "chin" }, [ox + 0.4, 0, oz + 6.2], EAST - 0.3);
      cam = C([ox + 1.0, 1.5, oz + 10.2], [ox + 0.9, 1.1, oz + 6.0], 50, [ox + 1.0, 1.45, oz + 9.6]); overlay = title("ÖNCEKİ BÖLÜM:\nİLK DERS", 200, 80, "#ffffff"); break;
    case "drawing": FX.push({ kind: "sparkle", pos: [vx + 2.0, 5.0, vz + 4.6], size: 1.6, t: (t % 40) / 40 });
      cam = C([vx + 18.0, 9.5, vz + 18.0], [vx, 3.4, vz + 1.6], 50, [vx + 16.6, 9.0, vz + 16.8]); overlay = title("HAYALİ:\nBEMBEYAZ VİLLA!", 200, 88, "#ffd86a"); break;
    case "shy": elif({ face: "nervous", talk: E.talk(f), arms: "chin" }, [ex, 0, vz - 0.4], EAST - 0.4); nur({ face: "happy", arms: "hang" }, [ex + 1.1, 0, vz + 0.2], WEST + 0.6);
      cam = C([ex + 1.4, 1.5, vz + 4.4], [ex + 0.5, 1.1, vz - 0.1], 50, [ex + 1.3, 1.45, vz + 3.9]); overlay = both(tag("ELİF"), title("BELKİ\nBİR GÜN…", 200, 104, "#ffffff")); break;
    case "usta1": usta({ face: "smug", talk: t > 50 ? E.talk(f) : 0, arms: t < 50 ? "chin" : "hip" }, [ex + 0.9, 0, vz + 0.3], WEST + 0.4); elif({ face: "wow", arms: "hang" }, [ex - 0.2, 0, vz - 0.3], EAST - 0.4);
      cam = C([ex + 0.9, 1.5, vz + 4.6], [ex + 0.4, 1.1, vz], 50, [ex + 0.85, 1.45, vz + 4.0]); overlay = both(t > 50 ? tag("KEMAL USTA") : null, title("NEDEN\nBİR GÜN?", 200, 104, "#ffd86a")); break;
    case "usta2": usta({ face: "laugh", talk: E.talk(f), arms: "cheer" }, [ex + 0.9, 0, vz + 0.3], WEST + 0.4); elif({ face: "laugh", arms: "cheer", jump: Math.abs(Math.sin(f / 6)) * 0.3 }, [ex - 0.2, 0, vz - 0.3], EAST - 0.4);
      cam = C([ex + 0.9, 1.5, vz + 4.2], [ex + 0.4, 1.1, vz], 50); overlay = both(tag("KEMAL USTA"), title("HEMEN\nBAŞLAYALIM!", 200, 100, "#ffd86a")); break;
    case "plot": elif({ face: "happy", arms: "point" }, [ex - 0.3, 0, vz + 1.0], WEST + 0.3); usta({ face: "happy", arms: "hip" }, [ex + 0.6, 0, vz + 1.5], 0.9); can({ face: "laugh", arms: "cheer" }, [ex + 0.2, 0, vz + 2.3], 0.6);
      cam = C([ex + 2.6, 2.2, vz + 6.0], [ex - 0.7, 0.9, vz + 0.8], 56, [ex + 2.2, 2.1, vz + 5.4]); overlay = title("ORMANA BAKAN\nARSA", 200, 96, "#ffffff"); break;
    case "stones": { const c = t % 40 < 20, w = { legs: "walk", phase: f / 15 };
      baba({ face: "determined", arms: "hold", prop: STN, ...w }, [ex - 0.7, 0, vz + 3.1], WEST + 0.9); riza({ face: "determined", arms: "hold", prop: STN, ...w, phase: f / 15 + 0.5 }, [ex + 0.2, 0, vz + 2.3], WEST + 0.9);
      usta({ face: "determined", arms: c ? "reach" : "hold" }, [vx + 4.2, 1 * R.V.B, vz + 0.8], WEST + 0.4);
      FX.push({ kind: "dust", pos: [vx + 3.4, 1.2, vz + 0.6], size: 0.6, t: (t % 20) / 20 });
      cam = C([ex + 2.6, 2.2, vz + 6.2], [vx + 4.4, 1.0, vz + 1.0], 56, [ex + 2.2, 2.1, vz + 5.6]); overlay = both(t > 60 ? tag("HASAN & RIZA") : null, title("TAŞ TAŞ\nÜSTÜNE!", 200, 104, "#ffd86a")); } break;
    case "pool": { const c = t % 24 < 12; can({ face: "determined", arms: c ? "reach" : "up" }, [qx - 0.7, 0, qz + 0.6], NORTH + 0.9); kiz({ face: "laugh", arms: c ? "up" : "reach" }, [qx + 0.6, 0, qz + 0.6], NORTH - 0.9);
      FX.push({ kind: "dust", pos: [qx, 1.1, qz - 0.6], size: 0.6, t: (t % 12) / 12 });
      cam = C([qx + 0.4, 2.0, qz + 5.0], [qx, 0.9, qz - 0.2], 52, [qx + 0.35, 1.95, qz + 4.4]); overlay = title("HAVUZUN\nYERİ!", 200, 104, "#ffffff"); } break;
    case "sunset": usta({ face: "happy", arms: "hip" }, [ex + 0.45, 0, vz + 4.1], 1.0); elif({ face: "laugh", arms: "cheer" }, [ex, 0, vz + 4.8], 1.0); riza({ face: "happy", arms: "hang" }, [ex - 0.45, 0, vz + 5.5], 1.0);
      cam = C([ex + 4.6, 3.2, vz + 7.6], [vx + 1.4, 0.8, vz + 2.0], 58, [ex + 4.0, 3.1, vz + 7.0]); overlay = title("TAŞ TABAN\nHAZIR!", 200, 104, "#ffd86a"); break;
    case "tile": { const a = t < 50, cp = [qx - 0.2, 0, qz + 0.7], cy = 0.4;
      can({ face: a ? "think" : "wow", arms: a ? "reach" : "hold" }, cp, a ? NORTH : cy);
      if (a) R.tile.position.set(qx - 0.2, 1 * R.V.B + 0.05, qz - 0.1); else R.tile.position.set(cp[0] + 0.42 * Math.sin(cy), 0.6, cp[2] + 0.42 * Math.cos(cy)); R.tile.rotation.set(a ? 0 : -0.9, cy, 0); R.tile.visible = true;
      R.tileG.l.position.set(R.tile.position.x, R.tile.position.y + 0.5, R.tile.position.z + 0.4); R.tileG.l.intensity = 3;
      if (!a) FX.push({ kind: "sparkle", pos: [R.tile.position.x, 1.25, R.tile.position.z], size: 0.5, t: (t % 30) / 30 });
      cam = C([qx + 1.4, 1.4, qz + 3.8], [qx - 0.1, 0.9, qz + 0.3], 48, [qx + 1.2, 1.35, qz + 3.3]); overlay = title(a ? "TOPRAKTA\nBİR ŞEY VAR!" : "ESKİ MAVİ\nBİR ÇİNİ!", 200, 96, "#ffd86a"); } break;
    case "carving": R.tile.visible = true; R.tile.position.set(qx, 1.4, qz + 0.4); R.tile.rotation.set(1.25, 0, 0); R.tileG.l.position.set(qx, 1.6, qz + 1.4); R.tileG.l.intensity = 4;
      FX.push({ kind: "sparkle", pos: [qx, 1.45, qz + 0.45], size: 0.5, t: (t % 30) / 30 });
      cam = C([qx, 1.42, qz + 1.5], [qx, 1.4, qz + 0.4], 40, [qx, 1.42, qz + 1.2]); overlay = title("DEĞİRMEN TAŞINDAKİ\nOYMANIN AYNISI!", 200, 76, "#ffffff"); break;
    case "cta": { const cp = [qx - 0.2, 0, qz + 0.7], cy = 0.3; can({ face: "wow", arms: "hold" }, cp, cy); kiz({ face: "wow", arms: "hang" }, [qx + 0.8, 0, qz + 0.4], -0.3);
      R.tile.visible = true; R.tile.position.set(cp[0] + 0.42 * Math.sin(cy), 0.6, cp[2] + 0.42 * Math.cos(cy)); R.tile.rotation.set(-0.9, cy, 0); R.tileG.l.position.set(cp[0], 1.4, cp[2] + 0.8); R.tileG.l.intensity = 3;
      cam = C([qx + 0.4, 1.5, qz + 5.2], [qx + 0.2, 1.0, qz + 0.5], 50, [qx + 0.35, 1.45, qz + 4.6]); overlay = title("DEVAMI\nYARIN 10:00'DA!", 220, 100, "#ffd86a"); } break;
  }
  const o0 = overlay, cta = followCTA(f, meta.anchors[meta.anchors.length - 1], "DEVAMI YARIN 10:00"), bd = badge(22);
  overlay = (g, w, h, x) => { if (o0) o0(g, w, h, x); bd(g, w, h, x); cta(g, w, h, x); };
  const dof = { focus: A.length ? A[0].pos.map((v, i) => (i === 1 ? 1.2 : v)) : cam.look, amount: A.length ? 2 : 0, range: 2.5 };
  return { cam, light, dof, actors: A, fx: FX, flash: 0, overlay, focusPt: cam.look };
}
