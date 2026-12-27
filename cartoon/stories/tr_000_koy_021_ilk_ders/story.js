// Blok Köy 21. bölüm (15:00) — köprüden gelen kitaplı kadın öğretmen Nur Hanım çıkar; Ayşe Nine'nin gizli mektubu ona yazılmış, Nur Hanım yıllar önce Ayşe Nine'nin öğrencisiymiş; sarılırlar. Okulun önüne kara tahta kurulur, ilk ders: A harfi; Can ile Ece deftere yazar; akşamüstü Can ilk kelimeyi okur: KÖY. Herkes alkışlar. Nur Hanım Elif'in defterinde gizli bir çizim (villa) fark eder. Blok/voksel stili köy dizisi (kurgu), cizgi-short, Türkçe sesli. A/B yok; sonunda "devamı" saati.
import { Village } from "./engine/village.js";
export const meta = { fps: 30, style: "voxel", frames: 1623, anchors: [14, 88, 266, 422, 535, 660, 734, 890, 1002, 1123, 1271, 1383, 1549] };
const SHOTS = [[0, "hook"], [84, "recap"], [262, "intro"], [418, "letter"], [531, "student"], [656, "hug"], [730, "board"], [886, "A"], [998, "write"], [1119, "read"], [1267, "clap"], [1379, "sketch"], [1545, "cta"]];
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
  R.V = new Village(E, { done: ["ev1", "kulube", "kopru", "kuyu", "tarla", "ev2", "firin", ...FEN, "pazar", "selimev", "degirmen", "okul"], building: [] });
  castAll(E, ["usta", "elif", "can", "baba", "anne", "kiz", "ayse", "nur"]);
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
  // kara tahta (okulun önünde, güneye bakar) — yazısı karede değişir
  const c = document.createElement("canvas"); c.width = 512; c.height = 256; R.bg = c.getContext("2d"); R.btex = new THREE.CanvasTexture(c); R.btex.colorSpace = THREE.SRGBColorSpace; R.bstage = null;
  const fr = new THREE.MeshStandardMaterial({ color: "#6b4a2a", roughness: 1 }); R.board = new THREE.Group();
  const bd = new THREE.Mesh(new THREE.BoxGeometry(2.0, 1.0, 0.08), [fr, fr, fr, fr, new THREE.MeshStandardMaterial({ map: R.btex, roughness: 1 }), fr]); bd.position.y = 1.45; bd.castShadow = true; R.board.add(bd);
  for (const x of [-0.9, 0.9]) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.9, 0.1), fr); l.position.set(x, 0.95, -0.05); l.castShadow = true; R.board.add(l); }
  R.board.position.set(ox - 1.6, 0, oz + 3.3); E.scene.add(R.board);
  // öğrenci sırası (kütük bank)
  R.bench = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.45, 0.5), R.V.mats.log); R.bench.position.set(ox - 1.6, 0.225, oz + 5.6); R.bench.castShadow = true; E.scene.add(R.bench);
}
const BOARD = (stage) => { if (R.bstage === stage) return; R.bstage = stage; const g = R.bg; g.fillStyle = "#24463a"; g.fillRect(0, 0, 512, 256); g.strokeStyle = "rgba(255,255,255,0.08)"; g.lineWidth = 3; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(30 + i * 80, 40 + (i % 3) * 50); g.lineTo(90 + i * 80, 70 + (i % 3) * 50); g.stroke(); }
  g.fillStyle = "#f4f4ec"; g.textAlign = "center"; g.textBaseline = "middle";
  if (stage === "A") { g.font = `900 190px ${ff}`; g.fillText("A", 256, 140); }
  if (stage === "ABC") { g.font = `900 120px ${ff}`; g.fillText("A  B  C", 256, 135); }
  if (stage === "KOY") { g.font = `900 150px ${ff}`; g.fillText("KÖY", 256, 140); }
  R.btex.needsUpdate = true; };
export function frame(f, E) {
  const X = E.X, sh = shotAt(f), { t, d, f0, f1 } = sh, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const C = (p0, l0, v0, p1, l1, v1) => E.camAt(f, [{ f: f0, pos: p0, look: l0, fov: v0 }, { f: f1, pos: p1 || p0, look: l1 || l0, fov: v1 || v0 }], { creep: 0.03 });
  const put = (id, seed, pos, o, yaw) => A.push({ id, pos, st: st(seed, o), ...(yaw !== undefined ? { yaw } : {}) });
  let cam, light = "day", overlay = null;
  const usta = (o, p, y) => put("usta", 7, p, o, y), elif = (o, p, y) => put("elif", 3, p, o, y), can = (o, p, y) => put("can", 5, p, o, y), baba = (o, p, y) => put("baba", 11, p, o, y), anne = (o, p, y) => put("anne", 9, p, o, y), kiz = (o, p, y) => put("kiz", 13, p, o, y), ayse = (o, p, y) => put("ayse", 17, p, o, y), nur = (o, p, y) => put("nur", 23, p, o, y);
  const WEST = -Math.PI / 2, EAST = Math.PI / 2, NORTH = Math.PI;
  R.spin.rotation.z = -f / 40;
  const AF = SF("A"), RD = SF("read");
  BOARD(f < AF + 30 ? "" : f < SF("write") + 40 ? "A" : f < RD + 20 ? "ABC" : "KOY");
  if (["read", "clap", "sketch", "cta"].includes(sh.name)) light = ["day", "golden", 0.75];
  const [ox, , oz] = R.V.at("okul"), bx = R.V.at("kopru")[0] - 4.6, bz = 2.6; // bx: köprünün batı ucu (karşılama yeri)
  const kx = ox - 2.1, kz = oz + 5.6, sit = (o) => ({ legs: "sit", ...o }); // bank: öğrenciler oturur, tahtaya (kuzeye) bakar
  const PAP = { kind: "paper", hand: "r" }, nb = [ox - 1.6, 0, oz + 3.3];
  switch (sh.name) {
    case "hook": nur({ face: "happy", arms: "hold", legs: "walk", phase: f / 16 }, [bx + 1.8 - 1.0 * X.smooth(t / d), 0, bz], WEST);
      ayse({ face: "smug", arms: "hang" }, [bx - 0.9, 0, bz + 0.2], EAST); can({ face: "wow", arms: "hang" }, [bx - 0.5, 0, bz + 1.1], EAST - 0.3);
      cam = C([bx + 0.2, 1.5, bz + 6.4], [bx + 0.2, 1.0, bz + 0.4], 52, [bx + 0.2, 1.45, bz + 5.6]); overlay = title("BU YABANCI\nKİM?", 200, 100, "#ffd86a"); break;
    case "recap": nur({ face: "happy", arms: "hold" }, [bx + 0.8, 0, bz], WEST + 0.3); can({ face: "think", arms: "chin" }, [bx - 0.6, 0, bz + 1.0], EAST - 0.4); kiz({ face: "wow", arms: "hang" }, [bx - 1.0, 0, bz + 0.1], EAST);
      cam = C([bx - 0.2, 1.5, bz + 6.0], [bx - 0.2, 1.0, bz + 0.4], 52, [bx - 0.15, 1.45, bz + 5.3]); overlay = title("ÖNCEKİ BÖLÜM:\nOKULUMUZ HAZIR", 200, 80, "#ffffff"); break;
    case "intro": nur({ face: "laugh", talk: E.talk(f), arms: "present" }, [bx + 0.8, 0, bz], WEST + 0.5); can({ face: "wow", arms: "hang" }, [bx - 0.8, 0, bz + 0.8], EAST - 0.4);
      cam = C([bx + 0.6, 1.5, bz + 4.8], [bx + 0.4, 1.1, bz + 0.3], 50, [bx + 0.55, 1.45, bz + 4.2]); overlay = both(tag("NUR HANIM"), title("BEN NUR,\nÖĞRETMENİNİZİM!", 200, 84, "#ffd86a")); break;
    case "letter": nur({ face: "happy", arms: "hold", prop: { kind: "letter", hand: "r" } }, [bx + 0.8, 0, bz], WEST + 0.6); ayse({ face: "smug", arms: "hip" }, [bx - 0.6, 0, bz + 0.3], EAST - 0.5);
      FX.push({ kind: "hearts", pos: [bx + 0.1, 2.0, bz + 0.2], size: 0.5, t: (t % 40) / 40 });
      cam = C([bx + 0.1, 1.5, bz + 5.0], [bx + 0.1, 1.1, bz + 0.2], 50, [bx + 0.1, 1.45, bz + 4.4]); overlay = title("GİZLİ MEKTUP\nONAYMIŞ!", 200, 92, "#ffffff"); break;
    case "student": nur({ face: "happy", arms: "hang" }, [bx + 0.6, 0, bz], WEST + 0.6); ayse({ face: "happy", talk: E.talk(f), arms: "present" }, [bx - 0.6, 0, bz + 0.3], EAST - 0.5);
      cam = C([bx, 1.5, bz + 4.6], [bx, 1.1, bz + 0.2], 48, [bx, 1.45, bz + 4.1]); overlay = title("ESKİ\nÖĞRENCİSİ!", 200, 104, "#ffd86a"); break;
    case "hug": nur({ face: "laugh", arms: "hold" }, [bx + 0.3, 0, bz], WEST); ayse({ face: "laugh", arms: "hold" }, [bx - 0.3, 0, bz + 0.05], EAST);
      FX.push({ kind: "hearts", pos: [bx, 2.0, bz], size: 0.6, t: (t % 40) / 40 });
      cam = C([bx + 0.3, 1.4, bz + 4.2], [bx, 1.1, bz], 48, [bx + 0.25, 1.4, bz + 3.6]); overlay = title("KOCAMAN\nBİR SARILMA", 200, 96, "#ffffff"); break;
    case "board": { const u = X.smooth(X.span(f, f0, f0 + 60)); R.board.scale.set(1, Math.max(0.01, u), 1);
      usta({ face: "determined", arms: "reach" }, [nb[0] + 1.25, 0, nb[2] + 0.6], WEST + 0.6); nur({ face: "happy", arms: "present" }, [nb[0] - 1.2, 0, nb[2] + 0.7], EAST - 0.6);
      cam = C([nb[0] + 0.6, 2.0, oz + 10.4], [nb[0], 1.2, nb[2]], 52, [nb[0] + 0.5, 1.9, oz + 9.4]); overlay = title("İLK DERS\nBAŞLIYOR!", 200, 104, "#ffd86a"); } break;
    case "A": nur({ face: "happy", arms: t < 40 ? "up" : "present", talk: t > 40 ? E.talk(f) : 0 }, [nb[0] + 1.35, 0, nb[2] + 0.5], WEST + 0.5);
      if (t > 30) FX.push({ kind: "sparkle", pos: [nb[0], 1.5, nb[2] + 0.2], size: 0.9, t: ((t - 30) % 30) / 30 });
      cam = C([nb[0] + 0.7, 1.5, nb[2] + 4.8], [nb[0] + 0.6, 1.3, nb[2]], 52, [nb[0] + 0.65, 1.45, nb[2] + 4.3]); overlay = both(t > 40 ? tag("NUR HANIM") : null, title("A HARFİ!", 200, 110, "#ffffff")); break;
    case "write": can({ face: "determined", arms: "hold", prop: PAP }, [kx + 0.2, 0, kz], 2.3); kiz({ face: "happy", arms: "hold", prop: PAP }, [kx + 1.2, 0, kz + 0.4], 2.1);
      FX.push({ kind: "pen", pos: [kx + 0.5, 1.4, kz - 0.4], size: 0.35, t: (t % 24) / 24 });
      cam = C([kx + 3.6, 1.4, kz - 1.6], [kx + 0.8, 0.9, kz + 0.1], 52, [kx + 3.2, 1.35, kz - 1.4]); overlay = title("HARF HARF\nYAZIYORUZ", 200, 96, "#ffd86a"); break;
    case "read": can({ face: t < 60 ? "think" : "laugh", arms: t < 60 ? "point" : "cheer", talk: t < 80 ? E.talk(f) : 0, jump: t > 80 ? Math.abs(Math.sin(f / 6)) * 0.3 : 0 }, [nb[0] + 1.3, 0, nb[2] + 0.9], WEST + 0.7);
      cam = C([nb[0] + 0.6, 1.4, nb[2] + 5.0], [nb[0] + 0.5, 1.2, nb[2] + 0.4], 54, [nb[0] + 0.55, 1.35, nb[2] + 4.4]); overlay = both(tag("CAN"), title(t < 80 ? "K… Ö… Y…" : "KÖY!", 200, 116, "#ffd86a")); break;
    case "clap": { const ap = (k) => ({ face: "laugh", arms: (f + k) % 16 < 8 ? "cheer" : "up" });
      usta(ap(0), [ox - 0.6, 0, oz + 9.4], NORTH + 0.3); anne(ap(4), [ox + 0.2, 0, oz + 9.7], NORTH + 0.1); baba(ap(8), [ox + 1.0, 0, oz + 9.5], NORTH - 0.1); elif(ap(12), [ox + 1.8, 0, oz + 9.2], NORTH - 0.4);
      const g = t < 50; if (!g) { ayse({ face: "happy", arms: "hold" }, [ox + 0.6, 0, oz + 8.2], NORTH); FX.push({ kind: "sparkle", pos: [ox + 0.6, 1.75, oz + 8.2], size: 0.45, t: (t % 30) / 30 }); }
      cam = g ? C([ox + 0.5, 1.8, oz + 4.4], [ox + 0.5, 1.0, oz + 9.0], 58, [ox + 0.5, 1.75, oz + 4.8]) : E.camAt(f, [{ f: f0 + 50, pos: [ox + 0.6, 1.5, oz + 3.8], look: [ox + 0.6, 1.25, oz + 8.2], fov: 46 }, { f: f1, pos: [ox + 0.6, 1.5, oz + 4.4], look: [ox + 0.6, 1.25, oz + 8.2], fov: 46 }], { creep: 0.03 });
      overlay = title(g ? "HERKES\nALKIŞLIYOR!" : "AYŞE NİNE'NİN\nGÖZLERİ DOLUYOR", 200, g ? 100 : 84, g ? "#ffffff" : "#ffd86a"); } break;
    case "sketch": elif({ face: "nervous", arms: "hold", prop: { kind: "paper", hand: "r" } }, [ox + 1.4, 0, oz + 6.0], WEST + 0.6); nur({ face: "wow", arms: "point" }, [ox + 0.4, 0, oz + 6.2], EAST - 0.5);
      FX.push({ kind: "exclaim", pos: [ox + 0.4, 2.0, oz + 6.2], size: 0.5, t: (t % 30) / 30 });
      cam = C([ox + 0.9, 1.5, oz + 10.6], [ox + 0.9, 1.1, oz + 6.0], 50, [ox + 0.9, 1.45, oz + 9.9]); overlay = title("GİZLİ BİR\nÇİZİM?", 200, 104, "#ffd86a"); break;
    case "cta": elif({ face: "smug", arms: "whisper" }, [ox + 1.4, 0, oz + 6.0], 0.2);
      cam = C([ox + 1.6, 1.6, oz + 10.2], [ox + 1.4, 1.1, oz + 6.0], 50, [ox + 1.6, 1.55, oz + 9.6]); overlay = title("DEVAMI\nSAAT 20:00'DE!", 220, 100, "#ffd86a"); break;
  }
  if (sh.name !== "board") R.board.scale.set(1, f < SF("board") ? 0.001 : 1, 1); R.board.visible = f >= SF("board"); R.bench.visible = false;
  const o0 = overlay, cta = followCTA(f, meta.anchors[meta.anchors.length - 1], "DEVAMI BUGÜN 20:00"), bd = badge(21);
  overlay = (g, w, h, x) => { if (o0) o0(g, w, h, x); bd(g, w, h, x); cta(g, w, h, x); };
  const dof = { focus: A.length ? A[0].pos.map((v, i) => (i === 1 ? 1.2 : v)) : cam.look, amount: A.length ? 2 : 0, range: 2.5 };
  return { cam, light, dof, actors: A, fx: FX, flash: 0, overlay, focusPt: cam.look };
}
