// Blok Köy 20. bölüm (10:00) — sabah bütün köy okul arsasına koşar; Kemal Usta ve Hasan tuğla duvarları örer, Elif camları takar, öğlene duvarlar Can'ın boyunu geçer, koyu tahtalardan çatı çatılır; Ece kapının yanına "OKUL" tabelası diker. Can sorar: "Öğretmenimiz kim?" Ayşe Nine gülümseyip köprüye bakar; köprünün öbür ucunda kitaplı biri (Nur Hanım) belirir. Blok/voksel stili köy dizisi (kurgu), cizgi-short, Türkçe sesli. A/B yok; sonunda "devamı" saati.
import { Village } from "./engine/village.js";
export const meta = { fps: 30, style: "voxel", frames: 1506, anchors: [14, 115, 271, 367, 510, 615, 732, 871, 1005, 1153, 1290, 1429] };
const SHOTS = [[0, "hook"], [111, "recap"], [267, "morning"], [363, "bricks"], [506, "glass"], [611, "noon"], [728, "roof"], [867, "sign"], [1001, "question"], [1149, "ayse"], [1286, "bridge"], [1425, "cta"]];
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
  R.V = new Village(E, { done: ["ev1", "kulube", "kopru", "kuyu", "tarla", "ev2", "firin", ...FEN, "pazar", "selimev", "degirmen"], building: ["okul"] });
  castAll(E, ["usta", "elif", "can", "baba", "kiz", "ayse", "selim", "nur"]);
  const B = R.V.B;
  forest(E, R.V);
  FEN.forEach((id) => { const [x, , z] = R.V.at(id), m = new THREE.Mesh(new THREE.BoxGeometry(B, B, B), R.V.mats.log); m.position.set(x, B / 2, z); m.castShadow = true; E.scene.add(m); });
  R.st = stone(E, R.V);
  const HB = R.V.blocks.filter((b) => b[4] === "okul"), n = HB[0][6]; R.pr = (y) => HB.filter((b) => b[1] <= y).length / n;
  const wood = new THREE.MeshStandardMaterial({ color: "#7a5230", roughness: 0.95 }), cloth = new THREE.MeshStandardMaterial({ color: "#f4f0e4", roughness: 0.9, side: THREE.DoubleSide });
  R.sail = new THREE.Group(); R.spin = new THREE.Group(); R.sail.add(R.spin); E.scene.add(R.sail); R.sail.position.set(...HUB);
  const hub = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.5, 0.5), wood); R.sail.add(hub);
  for (let k = 0; k < 4; k++) { const arm = new THREE.Group(); arm.rotation.z = k * Math.PI / 2 + Math.PI / 4; R.spin.add(arm);
    const beam = new THREE.Mesh(new THREE.BoxGeometry(0.16, 3.3, 0.16), wood); beam.position.y = 1.65; beam.castShadow = true; arm.add(beam);
    for (const yy of [1.0, 2.0, 3.0]) { const r = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.08, 0.08), wood); r.position.set(0.45, yy, 0.02); arm.add(r); }
    const c = new THREE.Mesh(new THREE.BoxGeometry(0.82, 2.4, 0.03), cloth); c.position.set(0.47, 2.0, 0.05); c.castShadow = true; arm.add(c); }
  // okul tabelası (Ece diker; kapının sağında, güney yüzde)
  const [ox, , oz] = R.V.at("okul"); R.sign = SIGN(E, "OKUL"); R.sign.position.set(ox + 2.0, 0, oz + 3.3);
  // tuğla yığını (arsanın güneyinde)
  const brick = R.V.mats.brick || new THREE.MeshStandardMaterial({ color: "#a8402a" }); R.pile = [];
  // Nur Hanım'ın kucağındaki kitaplar
  R.books = new THREE.Group(); ["#b83a3a", "#2a6ab0", "#e8b828"].forEach((c, i) => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.42 - i * 0.04, 0.09, 0.3 - i * 0.02), new THREE.MeshStandardMaterial({ color: c, roughness: 0.9 })); m.position.y = i * 0.09; m.rotation.y = (i - 1) * 0.12; m.castShadow = true; R.books.add(m); }); E.scene.add(R.books); R.books.visible = false;
  for (let i = 0; i < 6; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(B * 0.9, B * 0.9, B * 0.9), brick); m.position.set(ox - 4.6 + (i % 3) * 0.82, 0.41 + Math.floor(i / 3) * 0.82, oz + 4.0); m.castShadow = true; E.scene.add(m); R.pile.push(m); }
}
export function frame(f, E) {
  const X = E.X, sh = shotAt(f), { t, d, f0, f1 } = sh, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const C = (p0, l0, v0, p1, l1, v1) => E.camAt(f, [{ f: f0, pos: p0, look: l0, fov: v0 }, { f: f1, pos: p1 || p0, look: l1 || l0, fov: v1 || v0 }], { creep: 0.03 });
  const put = (id, seed, pos, o, yaw) => A.push({ id, pos, st: st(seed, o), ...(yaw !== undefined ? { yaw } : {}) });
  let cam, light = "day", overlay = null;
  const usta = (o, p, y) => put("usta", 7, p, o, y), elif = (o, p, y) => put("elif", 3, p, o, y), can = (o, p, y) => put("can", 5, p, o, y), baba = (o, p, y) => put("baba", 11, p, o, y), kiz = (o, p, y) => put("kiz", 13, p, o, y), ayse = (o, p, y) => put("ayse", 17, p, o, y), selim = (o, p, y) => put("selim", 19, p, o, y), nur = (o, p, y) => put("nur", 23, p, o, y);
  const WEST = -Math.PI / 2, EAST = Math.PI / 2, NORTH = Math.PI;
  const s = (a, b) => X.smooth(X.span(f, a, b)), BR = SF("bricks"), NO = SF("noon"), RF = SF("roof"), SG = SF("sign");
  R.spin.rotation.z = -f / 40;
  // okul: taban + ilk sıra hazır; "bricks"te ikinci sıra (camlar dahil), "noon"da üçüncü sıra, "roof"ta çatı
  const p1 = R.pr(1), p2 = R.pr(2), p3 = R.pr(3);
  R.V.progress("okul", f < BR ? p1 : f < NO ? p1 + (p2 - p1) * s(BR + 10, SF("glass") - 10) : f < RF ? p2 + (p3 - p2) * s(NO + 5, RF - 10) : p3 + (1 - p3) * s(RF + 5, SG - 10));
  R.books.visible = false;
  R.pile.forEach((m, i) => (m.visible = f < RF || i < 2));
  const sg = f < SG + 20 ? 0 : s(SG + 20, SG + 70); R.sign.visible = sg > 0.01; R.sign.scale.set(1, Math.max(0.01, sg), 1);
  if (sh.name === "hook" || sh.name === "recap" || sh.name === "morning") light = ["day", "golden", 0.55];
  if (sh.name === "ayse" || sh.name === "bridge" || sh.name === "cta") light = ["day", "golden", 0.5];
  const [ox, , oz] = R.V.at("okul"), sz = oz + 3.9, GLS = { kind: "paper", hand: "r" }, BRK = { kind: "bag", hand: "r", text: "", col: "#a8402a" };
  const KB = R.V.at("kopru"), bx = KB[0];
  switch (sh.name) {
    case "hook": FX.push({ kind: "question", pos: [ox + 1.2, 2.2, oz + 1.0], size: 0.6, t: (t % 40) / 40 });
      cam = C([ox + 3.2, 3.4, sz + 6.4], [ox, 0.8, oz], 56, [ox + 2.6, 3.0, sz + 5.4]); overlay = title("DUVARLAR\nYÜKSELECEK Mİ?", 200, 92, "#ffd86a"); break;
    case "recap": can({ face: "happy", arms: "point" }, [ox + 0.6, 0, sz], NORTH + 0.6); kiz({ face: "wow", arms: "hang" }, [ox - 0.5, 0, sz + 0.3], NORTH - 0.4);
      cam = C([ox + 0.4, 2.2, sz + 6.0], [ox, 0.9, oz + 1.6], 54, [ox + 0.3, 2.0, sz + 5.2]); overlay = title("ÖNCEKİ BÖLÜM:\nAHŞAP TABAN", 200, 80, "#ffffff"); break;
    case "morning": { const u = s(f0, f1 - 10), r = (k) => ({ face: "laugh", arms: "cheer", legs: "run", phase: f / 9 + k });
      usta(r(0), [ox - 1.6, 0, sz + 4.0 - 3.2 * u], NORTH); baba(r(0.3), [ox - 0.5, 0, sz + 4.6 - 3.4 * u], NORTH); elif(r(0.6), [ox + 0.6, 0, sz + 4.2 - 3.1 * u], NORTH); can(r(0.2), [ox + 1.5, 0, sz + 3.6 - 2.9 * u], NORTH); kiz(r(0.8), [ox + 0.4, 0, sz + 3.2 - 2.6 * u], NORTH);
      cam = C([ox + 0.2, 2.6, sz + 9.6], [ox, 0.9, sz + 1.0], 54, [ox + 0.2, 2.5, sz + 8.4]); overlay = title("BÜTÜN KÖY\nARSADA!", 200, 100, "#ffffff"); } break;
    case "bricks": { const c = t % 34 < 17, o = (k) => ({ face: "determined", arms: k ? "hold" : "reach", prop: k ? BRK : undefined });
      usta(o(c), [ox - 1.2, 0, sz - 0.9], NORTH + 0.5); baba(o(!c), [ox + 1.1, 0, sz - 0.9], NORTH - 0.5);
      FX.push({ kind: "dust", pos: [ox, 1.4, oz + 1.9], size: 0.6, t: (t % 17) / 17 });
      cam = C([ox + 0.6, 2.4, sz + 5.4], [ox, 1.2, oz + 1.2], 56, [ox + 0.5, 2.3, sz + 4.6]); overlay = both(t > 40 ? tag("KEMAL USTA & HASAN") : null, title("TUĞLA\nTUĞLA!", 200, 104, "#ffd86a")); } break;
    case "glass": elif({ face: "happy", arms: t % 50 < 25 ? "hold" : "reach", prop: t % 50 < 25 ? GLS : undefined }, [ox - 1.8, 0, sz - 1.0], NORTH + 0.5);
      FX.push({ kind: "sparkle", pos: [ox - 1.8, 1.9, oz + 1.9], size: 0.6, t: (t % 30) / 30 }); FX.push({ kind: "sparkle", pos: [ox + 1.8, 1.9, oz + 1.9], size: 0.6, t: ((t + 15) % 30) / 30 });
      cam = C([ox - 0.6, 1.9, sz + 4.6], [ox - 1.0, 1.4, oz + 1.6], 52, [ox - 0.5, 1.8, sz + 4.0]); overlay = both(tag("ELİF"), title("PARLAK\nCAMLAR", 200, 104, "#ffffff")); break;
    case "noon": can({ face: "wow", arms: "up", jump: Math.abs(Math.sin(f / 7)) * 0.25 }, [ox + 0.8, 0, sz - 0.6], -0.3); usta({ face: "laugh", arms: "hip" }, [ox - 1.0, 0, sz - 0.4], 0.4);
      cam = C([ox, 2.0, sz + 5.8], [ox, 1.5, oz + 1.6], 54, [ox, 1.9, sz + 5.0]); overlay = title("CAN'IN BOYUNU\nGEÇTİ!", 200, 92, "#ffd86a"); break;
    case "roof": usta({ face: "determined", arms: "reach" }, [ox - 1.4, 0, sz + 0.2], NORTH + 0.4); elif({ face: "happy", arms: "point" }, [ox + 1.4, 0, sz + 0.4], NORTH - 0.4); baba({ face: "happy", arms: "hold", prop: { kind: "bag", hand: "r", text: "", col: "#5a3a22" } }, [ox, 0, sz + 0.9], NORTH);
      FX.push({ kind: "dust", pos: [ox, 3.8, oz + 1.0], size: 0.8, t: (t % 20) / 20 });
      cam = C([ox + 3.6, 5.4, sz + 9.0], [ox, 2.6, oz + 0.4], 56, [ox + 3.0, 5.0, sz + 8.0]); overlay = title("SAĞLAM\nBİR ÇATI!", 200, 104, "#ffffff"); break;
    case "sign": kiz({ face: t < 70 ? "determined" : "laugh", arms: t < 70 ? "reach" : "cheer" }, [ox + 1.3, 0, sz + 0.2], 0.5); can({ face: "happy", arms: "hang" }, [ox + 0.2, 0, sz + 0.5], 0.2);
      if (t > 70) FX.push({ kind: "sparkle", pos: [ox + 2.0, 1.8, oz + 3.3], size: 0.7, t: ((t - 70) % 30) / 30 });
      cam = C([ox + 1.2, 1.7, sz + 5.0], [ox + 1.2, 1.2, sz - 0.4], 52, [ox + 1.1, 1.65, sz + 4.3]); overlay = title("OKULUMUZ\nHAZIR!", 200, 104, "#ffd86a"); break;
    case "question": { const a = t < 40; can({ face: a ? "think" : "nervous", talk: a ? 0 : E.talk(f), arms: a ? "chin" : "shrug" }, [ox + 0.3, 0, sz + 0.6], 0.1); kiz({ face: "think", arms: "hang" }, [ox + 1.4, 0, sz + 0.3], -0.3);
      FX.push({ kind: "question", pos: [ox + 0.3, 1.8, sz + 0.6], size: 0.5, t: (t % 30) / 30 });
      cam = C([ox + 1.2, 1.4, sz + 5.0], [ox + 1.2, 1.0, sz + 0.2], 52, [ox + 1.15, 1.35, sz + 4.4]); overlay = both(a ? null : tag("CAN"), title("ÖĞRETMENİMİZ\nKİM?", 200, 96, "#ffffff")); } break;
    case "ayse": ayse({ face: "smug", arms: "point" }, [ox - 0.4, 0, sz + 0.8], EAST - 0.5); can({ face: "wow", arms: "hang" }, [ox + 0.6, 0, sz + 1.2], EAST - 0.3);
      cam = C([ox - 1.6, 1.5, sz + 5.2], [ox + 0.1, 1.0, sz + 0.9], 50, [ox - 1.4, 1.45, sz + 4.6]); overlay = title("AYŞE NİNE\nGÜLÜMSÜYOR…", 200, 92, "#ffd86a"); break;
    case "bridge": { const u = s(f0, f1); const np = [bx + 6.4 - 1.4 * u, 0, 2.6], ny = WEST + 0.3; nur({ face: "happy", arms: "hold", legs: "walk", phase: f / 16 }, np, ny);
      R.books.visible = true; R.books.position.set(np[0] + 0.34 * Math.sin(ny), 0.98, np[2] + 0.34 * Math.cos(ny)); R.books.rotation.y = ny;
      cam = C([bx - 1.4, 2.2, 7.8], [bx + 5.4, 1.0, 2.6], 42, [bx - 0.8, 2.1, 7.4]); overlay = title("BU KİM?", 200, 120, "#ffd86a"); } break;
    case "cta": nur({ face: "happy", arms: "wave" }, [bx + 5.0, 0, 2.6], WEST + 0.6); R.books.visible = true; R.books.position.set(bx + 5.5, 0.05, 2.0); R.books.rotation.y = 0.3;
      cam = C([bx + 0.2, 1.9, 7.2], [bx + 5.0, 1.0, 2.6], 44, [bx + 0.6, 1.85, 6.7]); overlay = title("DEVAMI\nSAAT 15:00'TE!", 220, 100, "#ffd86a"); break;
  }
  const o0 = overlay, cta = followCTA(f, meta.anchors[meta.anchors.length - 1], "DEVAMI BUGÜN 15:00"), bd = badge(20);
  overlay = (g, w, h, x) => { if (o0) o0(g, w, h, x); bd(g, w, h, x); cta(g, w, h, x); };
  const dof = { focus: A.length ? A[0].pos.map((v, i) => (i === 1 ? 1.2 : v)) : cam.look, amount: A.length ? 2 : 0, range: 2.5 };
  return { cam, light, dof, actors: A, fx: FX, flash: 0, overlay, focusPt: cam.look };
}
