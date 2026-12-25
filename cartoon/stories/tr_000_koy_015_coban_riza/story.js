// Blok Köy 15. bölüm (15:00) — ormanda çıngıraklı beyaz koyun dikenli çalıya takılmış; Kemal Usta kurtarır. Yaşlı çoban Rıza ortaya çıkar (CAST'a riza eklendi), teşekkür eder, yün ve süt sözü verir; ormanın ötesindeki eski değirmen taşından bahseder. Blok/voksel stili köy dizisi (kurgu), cizgi-short, Türkçe sesli. A/B yok; sonunda "devamı" saati.
import { Village } from "./engine/village.js";
export const meta = { fps: 30, style: "voxel", frames: 1660, anchors: [14, 166, 370, 475, 631, 726, 878, 1050, 1183, 1396, 1586] };
const SHOTS = [[0, "hook"], [162, "recap"], [366, "enter"], [471, "sheep"], [627, "stuck"], [722, "free"], [874, "riza"], [1046, "name"], [1179, "thanks"], [1392, "stone"], [1582, "cta"]];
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
  for (const [list, mt] of [[L, V.mats.log], [Lv, V.mats.leaves]]) { const im = new THREE.InstancedMesh(geo, mt, list.length); list.forEach(([x, y, z], i) => { m4.makeTranslation(x * B, (y + 0.5) * B, z * B); im.setMatrixAt(i, m4); }); im.castShadow = true; im.receiveShadow = true; im.frustumCulled = false; E.scene.add(im); } };
const SH = [-28.3, -4.6], MS = [-38.6, -12.6]; // koyunun takıldığı çalı · eski değirmen taşı (ormanın ötesi)
// blok koyun (15. bölümden): beyaz yün gövde, açık yüz, koyu bacaklar, boynunda kırmızı tasma ve sarı çıngırak; yüzü +z yönünde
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
export function build(E) {
  const { THREE } = E;
  R.V = new Village(E, { done: ["ev1", "kulube", "kopru", "kuyu", "tarla", "ev2", "firin", ...FEN, "pazar", "selimev"] });
  castAll(E, ["usta", "can", "baba", "riza"]);
  const B = R.V.B;
  forest(E, R.V);
  // toynak izleri (orman kenarına kadar)
  const pm = new THREE.MeshStandardMaterial({ color: "#2a1a0e", roughness: 1 });
  for (let i = 20; i < 46; i++) { const u = i / 45, [x, z] = trail(u), off = (i % 2 ? 0.14 : -0.14); for (const dz of [-0.05, 0.05]) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.025, 0.1), pm); m.position.set(x + off * 0.6 + dz, 0.014, z + off + dz * 1.4); E.scene.add(m); } }
  // dikenli çalı (koyunun arkasında ve yanlarında)
  const bm = R.V.mats.leaves, th = new THREE.MeshStandardMaterial({ color: "#5a3a1e", roughness: 1 });
  for (const [dx, dy, dz, s] of [[-0.55, 0.35, 0, 0.7], [-0.35, 0.3, -0.6, 0.6], [-0.3, 0.28, 0.62, 0.56], [-0.8, 0.6, 0.3, 0.5], [0.05, 0.2, -0.75, 0.4]]) { const m = new THREE.Mesh(new THREE.BoxGeometry(s, s, s), bm); m.position.set(SH[0] + dx, dy, SH[1] + dz); m.castShadow = true; E.scene.add(m); }
  for (let i = 0; i < 9; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.04, 0.32), th); m.position.set(SH[0] - 0.25 + (i % 3) * 0.08, 0.35 + (i % 4) * 0.12, SH[1] - 0.45 + i * 0.11); m.rotation.set(0.3 * (i % 3), 0.6 * i, 0); E.scene.add(m); }
  R.sheep = makeSheep(E);
  // eski değirmen taşı: yere yatık, yarı gömülü, ortası delik, oluklu ve yosunlu yuvarlak taş (yarım bloklarla)
  const h = B / 2, sc = ["#b4b0a6", "#a8a49a", "#bcb8ae"].map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 1 })), mo = new THREE.MeshStandardMaterial({ color: "#5a8a3a", roughness: 1 }), dk = new THREE.MeshStandardMaterial({ color: "#2a2622", roughness: 1 }), gr = new THREE.MeshStandardMaterial({ color: "#7a766e", roughness: 1 });
  R.stone = new THREE.Group();
  for (let z = -4; z <= 4; z++) for (let x = -4; x <= 4; x++) { const r = Math.hypot(x, z); if (r > 3.9) continue; const c = r < 0.8, groove = !c && (x === 0 || z === 0) && r > 1.5, moss = !c && (x * 5 + z * 3 + 40) % 9 === 0 && x < 0;
    const m = new THREE.Mesh(new THREE.BoxGeometry(h, c ? 0.06 : groove ? h * 0.9 : h, h), c ? dk : moss ? mo : groove ? gr : sc[(x * 7 + z * 13 + 50) % 3]); m.position.set(x * h, c ? h * 0.45 : groove ? -h * 0.05 : 0, z * h); m.castShadow = true; m.receiveShadow = true; R.stone.add(m); }
  R.stone.position.set(MS[0], 0.12, MS[1]); R.stone.rotation.set(0.08, 0.3, -0.06); E.scene.add(R.stone);
}
export function frame(f, E) {
  const X = E.X, sh = shotAt(f), { t, d, f0, f1 } = sh, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const C = (p0, l0, v0, p1, l1, v1) => E.camAt(f, [{ f: f0, pos: p0, look: l0, fov: v0 }, { f: f1, pos: p1 || p0, look: l1 || l0, fov: v1 || v0 }], { creep: 0.03 });
  const put = (id, seed, pos, o, yaw) => A.push({ id, pos, st: st(seed, o), ...(yaw !== undefined ? { yaw } : {}) });
  let cam, light = "day", overlay = null;
  const usta = (o, p, y) => put("usta", 7, p, o, y), can = (o, p, y) => put("can", 5, p, o, y), baba = (o, p, y) => put("baba", 11, p, o, y), riza = (o, p, y) => put("riza", 23, p, o, y);
  const WEST = -Math.PI / 2, EAST = Math.PI / 2;
  // koyun: takılıyken kıpırdanır; kurtulunca zıplar, sonra Rıza'nın yanında durur
  const FR = SF("free"), RZ0 = SF("riza"), S = R.sheep, hd = S.userData.head;
  S.position.set(SH[0] + 0.05, 0, SH[1]); S.rotation.set(0, EAST, 0); hd.rotation.set(0, 0, 0);
  if (f < FR + 50) { S.rotation.z = 0.06 * Math.sin(f / 2.2) * (f > SF("sheep") ? 1 : 0.4); hd.rotation.y = 0.35 * Math.sin(f / 7); }
  else if (f < RZ0) { const k = f - FR - 50; S.position.x = SH[0] + 0.05 + Math.min(0.9, k * 0.02); S.position.y = k < 60 ? 0.28 * Math.abs(Math.sin(k / 6)) : 0; hd.rotation.x = -0.2; }
  else { S.position.set(-27.2, 0, -4.4); S.rotation.y = EAST + 0.3; hd.rotation.x = 0.1 * Math.sin(f / 11); }
  S.userData.bell.rotation.z = 0.5 * Math.sin(f / 3);
  const RUB = { kind: "bag", hand: "r", text: "", col: "#f4f2ec" };
  switch (sh.name) {
    case "hook": cam = C([SH[0] + 4.0, 1.3, SH[1] + 0.9], [SH[0], 0.7, SH[1]], 46, [SH[0] + 3.4, 1.2, SH[1] + 0.8]);
      overlay = title("ÇINGIRAĞIN\nSAHİBİ!", 200, 110, "#ffd86a"); break;
    case "recap": can({ face: "think", arms: "hang" }, [-22.6, 0, -4.4], WEST); usta({ face: "think", arms: "hip" }, [-21.8, 0, -3.6], WEST); baba({ face: "neutral", arms: "hang" }, [-21.9, 0, -5.2], WEST);
      cam = C([-17.4, 3.6, -1.2], [-22.2, 1.2, -4.4], 54, [-17.8, 3.5, -1.5]); overlay = title("ÖNCEKİ BÖLÜM:\nORMANDAN BİR SES!", 200, 80, "#ffffff"); break;
    case "enter": { const k = X.span(f, f0, f1), x0 = -23.0 - 2.0 * k;
      can({ face: "determined", arms: "hang", legs: "walk", phase: f / 13 }, [x0, 0, -4.4], WEST + 0.2); usta({ face: "think", arms: "hang", legs: "walk", phase: f / 15 }, [x0 + 0.9, 0, -3.8], WEST + 0.2); baba({ face: "determined", arms: "hang", legs: "walk", phase: f / 15 + 0.5 }, [x0 + 0.9, 0, -5.1], WEST + 0.2);
      cam = C([x0 - 2.6, 1.8, -5.9], [x0 + 0.3, 1.0, -4.4], 52); overlay = title("AĞAÇLARIN\nARASINA…", 200, 104, "#ffffff"); } break;
    case "sheep": can({ face: "wow", arms: "point" }, [-26.6, 0, -3.5], WEST - 0.5); usta({ face: "wow", arms: "hang" }, [-26.4, 0, -4.9], WEST + 0.5);
      cam = C([-23.4, 1.9, -3.0], [-27.4, 0.9, -4.4], 54, [-23.8, 1.8, -3.2]); overlay = title("BEYAZ\nBİR KOYUN!", 200, 110, "#ffffff"); break;
    case "stuck": cam = C([SH[0] + 3.6, 1.3, SH[1] + 1.1], [SH[0] - 0.1, 0.65, SH[1]], 46, [SH[0] + 3.0, 1.25, SH[1] + 0.9]);
      FX.push({ kind: "sweat", pos: [SH[0] + 0.2, 1.3, SH[1] + 0.3], size: 0.3, t: (t % 30) / 30 }); overlay = title("DİKENLERE\nTAKILMIŞ!", 200, 104, "#ff9a8a"); break;
    case "free": { const ok = t >= 50; usta({ face: ok ? "laugh" : "determined", arms: ok ? "cheer" : "reach", tilt: ok ? 0 : 14 }, [SH[0] + 1.1, 0, SH[1] + 0.75], WEST + 0.5); can({ face: ok ? "laugh" : "nervous", arms: ok ? "cheer" : "hang" }, [SH[0] + 1.9, 0, SH[1] - 0.6], WEST - 0.3);
      if (ok) FX.push({ kind: "hearts", pos: [S.position.x, 1.5, SH[1]], size: 0.45, t: ((t - 50) % 45) / 45 });
      cam = C([SH[0] + 5.8, 1.8, SH[1] + 1.9], [SH[0] + 0.9, 0.95, SH[1] + 0.1], 48, [SH[0] + 5.4, 1.75, SH[1] + 1.7]); overlay = title(ok ? "KURTULDU!" : "YAVAŞÇA…", 200, 112, ok ? "#ffd86a" : "#ffffff"); } break;
    case "riza": { const k = X.smooth(X.span(f, f0, f0 + 110)), x0 = -31.0 + 3.4 * k;
      riza({ face: "happy", arms: "hang", legs: k < 1 ? "walk" : "stand", phase: f / 16 }, [x0, 0, -3.4], EAST);
      cam = C([-24.2, 1.7, -3.2], [-28.4, 1.15, -3.6], 50, [-24.5, 1.7, -3.3]); overlay = title("BU DA\nKİM?", 200, 112, "#ffffff"); } break;
    case "name": riza({ face: "happy", arms: "wave" }, [-27.6, 0, -3.4], EAST + 0.1);
      cam = C([-24.6, 1.6, -3.1], [-27.6, 1.3, -3.5], 48, [-24.9, 1.6, -3.2]); overlay = title("ÇOBAN\nRIZA", 200, 116, "#ffd86a"); break;
    case "thanks": { const a = t < 80; riza({ face: a ? "happy" : "grin", talk: a ? 0 : E.talk(f), arms: a ? "reach" : "present", tilt: a ? 12 : 0 }, [-27.6, 0, -3.4], a ? EAST + 0.9 : EAST);
      cam = C([-24.0, 1.6, -3.2], [-27.4, 1.1, -3.9], 50, [-24.3, 1.6, -3.3]); overlay = both(a ? null : tag("ÇOBAN RIZA"), title(a ? "TEŞEKKÜRLER!" : "YÜN VE SÜT\nGETİRECEĞİM!", 200, a ? 100 : 96, a ? "#ffffff" : "#ffd86a")); } break;
    case "stone": { const a = t < 110; if (a) { riza({ face: "grin", talk: E.talk(f), arms: "point" }, [-27.6, 0, -3.4], EAST - 0.6); can({ face: "wow", arms: "hang" }, [-26.3, 0, -4.2], WEST + 0.4);
        cam = C([-23.8, 1.6, -3.0], [-27.0, 1.2, -3.8], 50); overlay = both(tag("ÇOBAN RIZA"), title("ORMANIN\nÖTESİNDE…", 200, 104, "#ffffff")); }
      else { cam = E.camAt(f, [{ f: f0 + 110, pos: [MS[0] + 2.2, 3.9, MS[1] + 5.6], look: [MS[0], 0.2, MS[1] + 0.2], fov: 52 }, { f: f1, pos: [MS[0] + 1.7, 3.1, MS[1] + 3.9], look: [MS[0], 0.2, MS[1] + 0.2], fov: 50 }], { creep: 0.03 });
        FX.push({ kind: "sparkle", pos: [MS[0] + 0.9, 0.8, MS[1] + 0.6], size: 0.7, t: ((t - 110) % 40) / 40 }); overlay = title("ESKİ BİR\nDEĞİRMEN TAŞI!", 200, 96, "#ffd86a"); } } break;
    case "cta": cam = C([MS[0] + 3.0, 4.6, MS[1] + 6.2], [MS[0], 0.4, MS[1]], 54, [MS[0] + 2.6, 4.2, MS[1] + 5.4]);
      FX.push({ kind: "question", pos: [MS[0], 1.9, MS[1]], size: 0.9, t: (t % 40) / 40 }); overlay = title("DEVAMI\nSAAT 20:00'DE!", 220, 100, "#ffd86a"); break;
  }
  const o0 = overlay, cta = followCTA(f, meta.anchors[meta.anchors.length - 1], "DEVAMI BUGÜN 20:00"), bd = badge(15);
  overlay = (g, w, h, x) => { if (o0) o0(g, w, h, x); bd(g, w, h, x); cta(g, w, h, x); };
  const dof = { focus: A.length ? A[0].pos.map((v, i) => (i === 1 ? 1.2 : v)) : cam.look, amount: A.length ? 2 : 0, range: 2.5 };
  return { cam, light, dof, actors: A, fx: FX, flash: 0, overlay, focusPt: cam.look };
}
