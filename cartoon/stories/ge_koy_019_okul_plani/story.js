// Blok Köy 19. bölüm (20:00) — Can taştaki son satırı okuyamaz; Ece de Can da harfleri bilmez; Ayşe Nine satırı okumaz: "Bir gün kendiniz okuyacaksınız". Elif okul fikrini bulur; kuyunun ötesinde arsa (okul) seçilir, kazık ve iple plan çizilir; akşama ahşap taban ve ilk duvar sırası biter. Gece Ayşe Nine kulübesinin önünde fener ışığında gizli bir mektup yazar. Blok/voksel stili köy dizisi (kurgu), cizgi-short, Türkçe sesli. A/B yok; sonunda "devamı" saati.
import { Village } from "./engine/village.js";
export const meta = { fps: 30, style: "voxel", frames: 1533, anchors: [14, 142, 307, 397, 601, 762, 908, 1056, 1204, 1338, 1451] };
const SHOTS = [[0, "hook"], [138, "recap"], [303, "letters"], [393, "ayse"], [597, "idea"], [758, "plot"], [904, "plan"], [1052, "floor"], [1200, "night"], [1334, "secret"], [1447, "cta"]];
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
  for (const [list, mt] of [[L, V.mats.log], [Lv, V.mats.leaves]]) { const im = new THREE.InstancedMesh(geo, mt, list.length); list.forEach(([x, y, z], i) => { m4.makeTranslation(x * B, (y + 0.5) * B, z * B); im.setMatrixAt(i, m4); }); im.castShadow = true; im.receiveShadow = true; im.frustumCulled = false; E.scene.add(im); } };const RB = [-16.6, -15.4], RAD = 1.78, ROLL = -(RB[0] - -36.6) / RAD; // değirmen taşı (16. bölümde yuvarlandı; dik durur, yazılı yüzü +z'ye bakar)
const stone = (E, V) => { const { THREE } = E, h = V.B / 2, sc = ["#b4b0a6", "#a8a49a", "#bcb8ae"].map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 1 })), mo = new THREE.MeshStandardMaterial({ color: "#5a8a3a", roughness: 1 }), dk = new THREE.MeshStandardMaterial({ color: "#2a2622", roughness: 1 }), gr = new THREE.MeshStandardMaterial({ color: "#7a766e", roughness: 1 });
  const SG = new THREE.Group(), SI = new THREE.Group(); SG.add(SI); E.scene.add(SG);
  for (let z = -4; z <= 4; z++) for (let x = -4; x <= 4; x++) { const r = Math.hypot(x, z); if (r > 3.9) continue; const c = r < 0.8, groove = !c && (x === 0 || z === 0) && r > 1.5, moss = !c && (x * 5 + z * 3 + 40) % 9 === 0 && x < 0;
    const m = new THREE.Mesh(new THREE.BoxGeometry(h, c ? 0.06 : groove ? h * 0.9 : h, h), c ? dk : moss ? mo : groove ? gr : sc[(x * 7 + z * 13 + 50) % 3]); m.position.set(x * h, c ? h * 0.45 : groove ? -h * 0.05 : 0, z * h); m.castShadow = true; m.receiveShadow = true; SI.add(m); }
  const carv = new THREE.MeshStandardMaterial({ color: "#3a3226", emissive: new THREE.Color("#ffcf70"), emissiveIntensity: 0, roughness: 1 }), moss = [];
  for (const [x, z, w, d] of [[1.05, -0.9, 0.5, 0.06], [1.05, -0.65, 0.06, 0.5], [1.3, -0.7, 0.06, 0.4], [-1.1, 0.75, 0.55, 0.06], [-1.25, 1.0, 0.06, 0.45], [-0.85, 1.0, 0.06, 0.45], [0.95, 0.95, 0.45, 0.06], [1.05, 1.15, 0.25, 0.06], [-1.05, -0.95, 0.06, 0.5], [-0.8, -0.8, 0.4, 0.06]]) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.03, d), carv); m.position.set(x, h / 2 + 0.01, z); SI.add(m); }
  SG.position.set(RB[0], RAD, RB[1]); SG.rotation.set(0, 0, ROLL); SI.rotation.x = Math.PI / 2; return { SG, carv }; };
const HUB = [-19.8, 5.4, -8.2]; // değirmen kanatları (18. bölümden)
export function build(E) {
  const { THREE } = E;
  R.V = new Village(E, { done: ["ev1", "kulube", "kopru", "kuyu", "tarla", "ev2", "firin", ...FEN, "pazar", "selimev", "degirmen"], building: ["okul"] });
  castAll(E, ["usta", "elif", "can", "baba", "kiz", "ayse"]);
  const B = R.V.B;
  forest(E, R.V);
  FEN.forEach((id) => { const [x, , z] = R.V.at(id), m = new THREE.Mesh(new THREE.BoxGeometry(B, B, B), R.V.mats.log); m.position.set(x, B / 2, z); m.castShadow = true; E.scene.add(m); });
  R.st = stone(E, R.V);
  const HB = R.V.blocks.filter((b) => b[4] === "okul"), n = HB[0][6]; R.pr = (y) => HB.filter((b) => b[1] <= y).length / n;
  // değirmen kanatları (18. bölümdeki mesh, yavaşça döner)
  const wood = new THREE.MeshStandardMaterial({ color: "#7a5230", roughness: 0.95 }), cloth = new THREE.MeshStandardMaterial({ color: "#f4f0e4", roughness: 0.9, side: THREE.DoubleSide });
  R.sail = new THREE.Group(); R.spin = new THREE.Group(); R.sail.add(R.spin); E.scene.add(R.sail); R.sail.position.set(...HUB);
  const hub = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.5, 0.5), wood); R.sail.add(hub);
  for (let k = 0; k < 4; k++) { const arm = new THREE.Group(); arm.rotation.z = k * Math.PI / 2 + Math.PI / 4; R.spin.add(arm);
    const beam = new THREE.Mesh(new THREE.BoxGeometry(0.16, 3.3, 0.16), wood); beam.position.y = 1.65; beam.castShadow = true; arm.add(beam);
    for (const yy of [1.0, 2.0, 3.0]) { const r = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.08, 0.08), wood); r.position.set(0.45, yy, 0.02); arm.add(r); }
    const c = new THREE.Mesh(new THREE.BoxGeometry(0.82, 2.4, 0.03), cloth); c.position.set(0.47, 2.0, 0.05); c.castShadow = true; arm.add(c); }
  // okul arsasının köşe kazıkları ve plan ipi (Elif çizer)
  const [ox, , oz] = R.V.at("okul"), X0 = ox - 4.5 * B, X1 = ox + 4.5 * B, Z0 = oz - 2.5 * B, Z1 = oz + 2.5 * B, rope = new THREE.MeshStandardMaterial({ color: "#e8d8a0", roughness: 1 });
  R.pegs = [[X0, Z0], [X1, Z0], [X1, Z1], [X0, Z1]].map(([x, z]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.6, 0.16), wood); m.position.set(x, 0.3, z); m.castShadow = true; E.scene.add(m); return m; });
  R.ropes = [[X0, Z0, X1, Z0], [X1, Z0, X1, Z1], [X1, Z1, X0, Z1], [X0, Z1, X0, Z0]].map(([a, b, c, d]) => { const L = Math.hypot(c - a, d - b), m = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, L), rope); m.position.set((a + c) / 2, 0.45, (b + d) / 2); m.rotation.y = Math.atan2(c - a, d - b); E.scene.add(m); return m; });
  // Ayşe Nine'nin feneri (gece, kulübesinin önünde) ve meydan fenerleri
  R.lan = glowBlock(E, THREE, [0, -5, 0], 0.26, "#ffc860", 7, 9);
  R.lamps = FEN.map((id) => { const [x, , z] = R.V.at(id), l = new THREE.PointLight(new THREE.Color("#ffc060"), 0, 11, 1.3); l.position.set(x, 4.3, z); E.scene.add(l); return l; });
  const [kx, , kz] = R.V.at("kulube"); R.K = [kx, kz];
  R.tbl = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.7, 0.6), R.V.mats.log); R.tbl.position.set(kx + 0.9, 0.35, kz + 2.6); R.tbl.castShadow = true; E.scene.add(R.tbl);
}
export function frame(f, E) {
  const X = E.X, sh = shotAt(f), { t, d, f0, f1 } = sh, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const C = (p0, l0, v0, p1, l1, v1) => E.camAt(f, [{ f: f0, pos: p0, look: l0, fov: v0 }, { f: f1, pos: p1 || p0, look: l1 || l0, fov: v1 || v0 }], { creep: 0.03 });
  const put = (id, seed, pos, o, yaw) => A.push({ id, pos, st: st(seed, o), ...(yaw !== undefined ? { yaw } : {}) });
  let cam, light = "day", overlay = null;
  const usta = (o, p, y) => put("usta", 7, p, o, y), elif = (o, p, y) => put("elif", 3, p, o, y), can = (o, p, y) => put("can", 5, p, o, y), baba = (o, p, y) => put("baba", 11, p, o, y), kiz = (o, p, y) => put("kiz", 13, p, o, y), ayse = (o, p, y) => put("ayse", 17, p, o, y);
  const WEST = -Math.PI / 2, EAST = Math.PI / 2, NORTH = Math.PI;
  const s = (a, b) => X.smooth(X.span(f, a, b)), PL = SF("plan"), FL = SF("floor"), NI = SF("night");
  R.spin.rotation.z = -f / 40;
  // okul: kazık/ip "plot"tan sonra görünür; taban ve ilk duvar sırası "floor"da
  const staked = f >= SF("plot") + 40; R.pegs.forEach((m) => (m.visible = staked)); R.ropes.forEach((m, i) => (m.visible = f >= PL + 20 + i * 18));
  R.V.progress("okul", f < FL ? 0 : R.pr(0) * s(FL + 5, FL + 80) + (R.pr(1) - R.pr(0)) * s(FL + 80, NI - 8));
  // ışık
  if (sh.name === "recap") light = ["day", "golden", 0.9];
  if (sh.name === "floor") light = ["day", "golden", Math.min(1, X.span(f, FL + 40, NI))];
  const night = f >= NI; if (night) light = ["golden", "night", 0.45];
  R.lamps.forEach((l) => (l.intensity = night ? 5 : 0)); R.lan.m.visible = night; R.lan.l.intensity = night ? 7 : 0;
  R.lan.m.position.set(R.K[0] + 1.15, 0.86, R.K[1] + 2.5); R.lan.l.position.set(R.K[0] + 1.15, 1.4, R.K[1] + 2.9);
  const fz = RB[1] + 1.6, [ox, , oz] = R.V.at("okul"), PAP = { kind: "paper", hand: "r" }, LET = { kind: "letter", hand: "r" }, nz = oz - 3.6; // nz: okul arsasının kuzeyi (karakterlerin durduğu sıra)
  switch (sh.name) {
    case "hook": can({ face: "sad", arms: "hang" }, [RB[0] + 1.4, 0, fz + 0.3], 0.3);
      cam = C([RB[0] + 2.4, 1.3, fz + 4.8], [RB[0] + 1.4, 1.0, fz - 0.4], 52, [RB[0] + 2.2, 1.25, fz + 4.0]); overlay = title("OKUYAMIYORUM…", 200, 96, "#ffffff"); break;
    case "recap": can({ face: "think", arms: "point" }, [RB[0] + 1.4, 0, fz + 0.3], NORTH - 2.2); kiz({ face: "wow", arms: "hang" }, [RB[0] + 2.0, 0, fz - 0.9], 0.4);
      FX.push({ kind: "question", pos: [RB[0] + 1.4, 1.9, fz + 0.3], size: 0.5, t: (t % 40) / 40 });
      cam = C([RB[0] + 2.6, 1.3, fz + 4.6], [RB[0] + 1.3, 0.9, fz - 0.6], 54, [RB[0] + 2.4, 1.25, fz + 4.0]); overlay = title("ÖNCEKİ BÖLÜM:\nOKUNMAYAN SATIR", 200, 80, "#ffffff"); break;
    case "letters": can({ face: "nervous", arms: "chin" }, [RB[0] + 1.2, 0, fz + 0.4], 0.5); kiz({ face: "nervous", arms: "shrug" }, [RB[0] + 2.2, 0, fz + 0.5], -0.4);
      FX.push({ kind: "question", pos: [RB[0] + 1.2, 1.7, fz + 0.4], size: 0.4, t: (t % 30) / 30 }); FX.push({ kind: "question", pos: [RB[0] + 2.2, 1.7, fz + 0.5], size: 0.4, t: ((t + 15) % 30) / 30 });
      cam = C([RB[0] + 1.8, 1.3, fz + 4.4], [RB[0] + 1.7, 0.9, fz + 0.2], 50, [RB[0] + 1.8, 1.25, fz + 3.8]); overlay = title("HARFLERİ\nBİLMİYORUZ", 200, 100, "#ffffff"); break;
    case "ayse": ayse({ face: "happy", talk: E.talk(f), arms: "present" }, [RB[0] + 0.6, 0, fz + 0.9], 0.6); can({ face: "wow", arms: "hang" }, [RB[0] + 1.6, 0, fz + 1.5], WEST - 0.2); kiz({ face: "happy", arms: "hang" }, [RB[0] + 2.3, 0, fz + 1.1], WEST);
      cam = C([RB[0] + 1.6, 1.6, fz + 6.0], [RB[0] + 1.4, 1.1, fz + 1.0], 50, [RB[0] + 1.5, 1.55, fz + 5.4]); overlay = both(tag("AYŞE NİNE"), title("BİR GÜN\nKENDİNİZ\nOKUYACAKSINIZ", 190, 84, "#ffd86a")); break;
    case "idea": { const a = t < 55; elif({ face: a ? "think" : "laugh", talk: a ? 0 : E.talk(f), arms: a ? "chin" : "cheer" }, [RB[0] + 1.0, 0, fz + 1.4], 0.2); can({ face: a ? "wow" : "laugh", arms: a ? "hang" : "cheer", jump: a ? 0 : Math.abs(Math.sin(f / 6)) * 0.3 }, [RB[0] + 2.1, 0, fz + 1.8], -0.3);
      if (a) FX.push({ kind: "idea", pos: [RB[0] + 1.0, 2.35, fz + 1.4], size: 0.55, t: t / 55 });
      cam = C([RB[0] + 1.6, 1.6, fz + 6.4], [RB[0] + 1.5, 1.1, fz + 1.4], 50, [RB[0] + 1.5, 1.55, fz + 5.8]); overlay = both(a ? null : tag("ELİF"), title(a ? "BİR FİKİR!" : "OKUL\nYAPALIM!", 200, 110, "#ffd86a")); } break;
    case "plot": elif({ face: "happy", arms: "point" }, [ox - 0.8, 0, nz], NORTH + 0.4); usta({ face: "happy", arms: "hip" }, [ox + 0.6, 0, nz - 0.3], NORTH - 0.3); can({ face: "laugh", arms: "cheer" }, [ox - 0.1, 0, nz - 0.9], NORTH);
      if (staked) FX.push({ kind: "sparkle", pos: [ox, 0.6, oz], size: 1.2, t: ((t - 40) % 40) / 40 });
      cam = C([ox - 1.2, 1.8, nz - 6.2], [ox, 0.7, nz + 1.6], 54, [ox - 1.1, 1.8, nz - 5.6]); overlay = title("OKULUN\nARSASI", 200, 104, "#ffffff"); break;
    case "plan": elif({ face: "happy", arms: t % 60 < 30 ? "hold" : "point", prop: t % 60 < 30 ? PAP : undefined }, [ox - 0.4, 0, nz + 0.6], NORTH + 0.3); kiz({ face: "wow", arms: "hang" }, [ox + 0.7, 0, nz + 0.2], NORTH - 0.4);
      cam = C([ox - 0.4, 3.6, nz - 5.6], [ox, 0.6, nz + 2.6], 56, [ox - 0.3, 3.5, nz - 5.0]); overlay = title("DOKUZ BLOKLUK\nSINIF!", 200, 96, "#ffd86a"); break;
    case "floor": { const c = t % 34 < 17, o = (k) => ({ face: "determined", arms: k ? "hold" : "reach", prop: k ? { kind: "bag", hand: "r", text: "", col: "#b8864e" } : undefined });
      usta(o(c), [ox - 1.3, 0, nz + 1.0], NORTH + 0.5); baba(o(!c), [ox + 0.9, 0, nz + 1.0], NORTH - 0.5);
      FX.push({ kind: "dust", pos: [ox - 0.3, 0.6, oz - 1.6], size: 0.6, t: (t % 17) / 17 });
      cam = C([ox - 0.6, 3.2, nz - 5.4], [ox - 0.2, 0.8, nz + 2.4], 56, [ox - 0.5, 3.1, nz - 4.8]); overlay = title(t < 80 ? "AHŞAP\nTABAN" : "İLK DUVAR\nSIRASI", 200, 104, t < 80 ? "#ffd86a" : "#ffffff"); } break;
    case "night": ayse({ face: "happy", arms: "hold", prop: LET }, [R.K[0] + 0.2, 0, R.K[1] + 2.8], 0.7);
      FX.push({ kind: "pen", pos: [R.K[0] + 0.75, 1.15, R.K[1] + 2.75], size: 0.35, t: (t % 24) / 24 });
      cam = C([R.K[0] - 0.9, 1.7, R.K[1] + 7.2], [R.K[0] + 0.4, 1.1, R.K[1] + 2.6], 50, [R.K[0] - 0.8, 1.65, R.K[1] + 6.4]); overlay = title("GECE…\nBİR MEKTUP", 200, 100, "#ffd86a"); break;
    case "secret": ayse({ face: "smug", arms: "whisper" }, [R.K[0] + 0.4, 0, R.K[1] + 3.0], -0.2);
      cam = C([R.K[0] - 0.2, 1.6, R.K[1] + 6.6], [R.K[0] + 0.4, 1.2, R.K[1] + 2.8], 50, [R.K[0] - 0.15, 1.55, R.K[1] + 5.9]); overlay = title("KİME?", 200, 120, "#ffd86a"); break;
    case "cta": ayse({ face: "happy", arms: "hold", prop: LET }, [R.K[0] + 0.4, 0, R.K[1] + 3.0], 0.2);
      cam = C([R.K[0] + 1.0, 1.8, R.K[1] + 7.6], [R.K[0] + 0.6, 1.0, R.K[1] + 2.6], 52, [R.K[0] + 0.9, 1.75, R.K[1] + 7.0]); overlay = title("DEVAMI\nYARIN 10:00'DA!", 220, 100, "#ffd86a"); break;
  }
  const o0 = overlay, cta = followCTA(f, meta.anchors[meta.anchors.length - 1], "DEVAMI YARIN 10:00"), bd = badge(19);
  overlay = (g, w, h, x) => { if (o0) o0(g, w, h, x); bd(g, w, h, x); cta(g, w, h, x); };
  const dof = { focus: A.length ? A[0].pos.map((v, i) => (i === 1 ? 1.2 : v)) : cam.look, amount: A.length ? 2 : 0, range: 2.5 };
  return { cam, light, dof, actors: A, fx: FX, flash: 0, overlay, focusPt: cam.look };
}
