// Blok Köy 18. bölüm (15:00) — Selim'in kumaşı dört kola gerilir, kanatlar değirmenin önüne çakılır (story.js'te dönen mesh); hava durgun, sonra nehirden esen rüzgârla kanatlar döner, ilk un çıkar; Zehra köyün ilk kocaman somununu pişirir, taştaki söz hatırlanıp ekmek paylaşılır; Can taşın kenarında okuyamadığı bir satır bulur. Blok/voksel stili köy dizisi (kurgu), cizgi-short, Türkçe sesli. A/B yok; sonunda "devamı" saati.
import { Village } from "./engine/village.js";
export const meta = { fps: 30, style: "voxel", frames: 1548, anchors: [14, 106, 300, 422, 561, 664, 738, 915, 1041, 1167, 1302, 1474] };
const SHOTS = [[0, "hook"], [102, "recap"], [296, "cloth"], [418, "mount"], [557, "calm"], [660, "wait"], [734, "wind"], [911, "flour"], [1037, "bread"], [1163, "share"], [1298, "line"], [1470, "cta"]];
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
const HUB = [-19.8, 5.4, -8.2], LAY = [-14.4, 0.14, -7.6]; // kanat göbeği (değirmenin ön yüzü, +z) · kumaşın gerildiği yer (çayırda, yere yatık)
export function build(E) {
  const { THREE } = E;
  R.V = new Village(E, { done: ["ev1", "kulube", "kopru", "kuyu", "tarla", "ev2", "firin", ...FEN, "pazar", "selimev", "degirmen"] });
  castAll(E, ["usta", "elif", "can", "baba", "anne", "kiz", "riza", "ayse", "selim"]);
  const B = R.V.B;
  forest(E, R.V);
  FEN.forEach((id) => { const [x, , z] = R.V.at(id), m = new THREE.Mesh(new THREE.BoxGeometry(B, B, B), R.V.mats.log); m.position.set(x, B / 2, z); m.castShadow = true; E.scene.add(m); });
  R.st = stone(E, R.V);
  // değirmen kanatları (18. bölüm): göbek + 4 kol (kütük) + beyaz kumaş; düzlem xy, değirmenin önüne bakar
  const wood = new THREE.MeshStandardMaterial({ color: "#7a5230", roughness: 0.95 }), cloth = new THREE.MeshStandardMaterial({ color: "#f4f0e4", roughness: 0.9, side: THREE.DoubleSide });
  R.sail = new THREE.Group(); R.spin = new THREE.Group(); R.sail.add(R.spin); E.scene.add(R.sail); R.cloth = [];
  const hub = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.5, 0.5), wood); hub.castShadow = true; R.sail.add(hub);
  for (let k = 0; k < 4; k++) { const arm = new THREE.Group(); arm.rotation.z = k * Math.PI / 2 + Math.PI / 4; R.spin.add(arm);
    const beam = new THREE.Mesh(new THREE.BoxGeometry(0.16, 3.3, 0.16), wood); beam.position.y = 1.65; beam.castShadow = true; arm.add(beam);
    for (const yy of [1.0, 2.0, 3.0]) { const r = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.08, 0.08), wood); r.position.set(0.45, yy, 0.02); arm.add(r); }
    const c = new THREE.Mesh(new THREE.BoxGeometry(0.82, 2.4, 0.03), cloth); c.position.set(0.47, 2.0, 0.05); c.castShadow = true; arm.add(c); R.cloth.push(c); }
  // un çuvalları (kapının yanında) ve fırının önünde masa + kocaman somun
  const sack = new THREE.MeshStandardMaterial({ color: "#efe8d8", roughness: 1 });
  R.sacks = [[-18.3, 0, -7.6], [-17.75, 0, -7.7], [-18.05, 0.55, -7.65]].map(([x, y, z]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.55, 0.42), sack); m.position.set(x, y + 0.275, z); m.castShadow = true; E.scene.add(m); return m; });
  const [bx, , bz] = R.V.at("firin"); R.BT = [bx + 1.3, bz + 3.5];
  const tbl = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.75, 0.7), R.V.mats.planks || R.V.mats.log); tbl.position.set(R.BT[0], 0.375, R.BT[1]); tbl.castShadow = true; E.scene.add(tbl);
  R.loaf = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.34, 0.46), new THREE.MeshStandardMaterial({ color: "#c8823a", roughness: 0.9 })); R.loaf.position.set(R.BT[0], 0.92, R.BT[1]); R.loaf.castShadow = true; E.scene.add(R.loaf);
  R.smoke = R.V.at("firin");
}
export function frame(f, E) {
  const X = E.X, sh = shotAt(f), { t, d, f0, f1 } = sh, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const C = (p0, l0, v0, p1, l1, v1) => E.camAt(f, [{ f: f0, pos: p0, look: l0, fov: v0 }, { f: f1, pos: p1 || p0, look: l1 || l0, fov: v1 || v0 }], { creep: 0.03 });
  const put = (id, seed, pos, o, yaw) => A.push({ id, pos, st: st(seed, o), ...(yaw !== undefined ? { yaw } : {}) });
  let cam, light = "day", overlay = null;
  const usta = (o, p, y) => put("usta", 7, p, o, y), elif = (o, p, y) => put("elif", 3, p, o, y), can = (o, p, y) => put("can", 5, p, o, y), baba = (o, p, y) => put("baba", 11, p, o, y), anne = (o, p, y) => put("anne", 12, p, o, y), kiz = (o, p, y) => put("kiz", 13, p, o, y), riza = (o, p, y) => put("riza", 23, p, o, y), ayse = (o, p, y) => put("ayse", 17, p, o, y), selim = (o, p, y) => put("selim", 19, p, o, y);
  const WEST = -Math.PI / 2, EAST = Math.PI / 2, NORTH = Math.PI;
  const s = (a, b) => X.smooth(X.span(f, a, b)), CL = SF("cloth"), MO = SF("mount"), WI = SF("wind"), FL = SF("flour"), LN = SF("line");
  // kanatlar: kancada değirmende (hafif sallanır); "cloth"ta yerde, kumaş kol kol gerilir; "mount"ta kalkıp değirmene çakılır; "wind"de döner
  const hook = sh.name === "hook", lay = !hook && f < MO, rise = hook ? 1 : f < MO ? 0 : s(MO + 10, MO + 80);
  R.cloth.forEach((c, i) => { const k = hook || f >= MO ? 1 : f < CL ? 0 : s(CL + 10 + i * 22, CL + 30 + i * 22); c.visible = k > 0.02; c.scale.y = Math.max(0.02, k); c.position.y = 0.8 + 1.2 * k; });
  R.sail.visible = hook || f >= CL;
  const lp = (a, b) => a + (b - a) * rise;
  R.sail.position.set(lp(LAY[0], HUB[0]), lp(LAY[1], HUB[1]) + Math.sin(rise * Math.PI) * 1.2, lp(LAY[2], HUB[2])); R.sail.rotation.set(-Math.PI / 2 * (1 - rise), 0, 0);
  const u = Math.max(0, (f - WI) / 30), ang = hook ? 0.06 * Math.sin(f / 9) : f < WI ? 0 : u < 3 ? 0.25 * u * u : 2.25 + 1.5 * (u - 3);
  R.spin.rotation.z = -ang;
  // un çuvalları ve somun
  R.sacks.forEach((m, i) => (m.visible = f >= FL + 30 + i * 25));
  R.loaf.visible = f >= SF("bread") + 40 && f < LN; R.loaf.scale.setScalar(f < SF("share") ? 0.6 + 0.4 * s(SF("bread") + 40, SF("bread") + 110) : 1);
  if (f >= SF("share")) R.loaf.visible = false;
  // ışık: gün → (paylaşım) altın saat → akşam
  if (f >= SF("share")) light = ["day", "golden", 0.6];
  if (f >= LN) light = ["day", "golden", 0.9];
  const [mx, , mz] = R.V.at("degirmen"), fz = RB[1] + 1.6, BREAD = { kind: "bag", hand: "r", text: "", col: "#c8823a" }, FLOUR = { kind: "bag", hand: "r", text: "UN", col: "#efe8d8" }, [hx, , hz] = R.V.at("selimev");
  const front = mz + 7.2; // değirmen önünde duran sıra (z)
  switch (sh.name) {
    case "hook": { const o = { face: "nervous", arms: "hang" };
      usta(o, [mx - 1.1, 0, front], NORTH + 0.15); elif({ ...o, arms: "chin", face: "think" }, [mx + 0.1, 0, front + 0.5], NORTH); can({ face: "wow", arms: "hang" }, [mx + 1.1, 0, front + 0.2], NORTH - 0.2);
      FX.push({ kind: "question", pos: [mx + 0.1, 2.4, front + 0.5], size: 0.5, t: (t % 40) / 40 });
      cam = C([mx + 0.6, 2.0, mz + 13.2], [mx + 0.1, 2.4, mz + 2.0], 64, [mx + 0.5, 2.0, mz + 12.6]); overlay = title("DÖNECEK Mİ?", 200, 112, "#ffd86a"); } break;
    case "recap": selim({ face: "happy", arms: "hold", prop: { kind: "bag", hand: "r", text: "", col: "#f4f0e4" } }, [hx + 0.4, 0, hz + 4.2], 0.2); can({ face: "wow", arms: "hang" }, [hx + 1.6, 0, hz + 4.4], WEST + 0.3);
      cam = C([hx + 1.1, 2.0, hz + 10.0], [hx + 1.0, 1.3, hz + 4.2], 50, [hx + 1.0, 1.95, hz + 9.4]); overlay = title("ÖNCEKİ BÖLÜM:\nKOCA KUMAŞ", 200, 84, "#ffffff"); break;
    case "cloth": { const w = t % 30 < 15; elif({ face: "determined", arms: w ? "reach" : "hold", tilt: 14 }, [LAY[0] - 0.9, 0, LAY[2] - 2.6], 0.2); anne({ face: "happy", arms: w ? "hold" : "reach", tilt: 14 }, [LAY[0] + 0.9, 0, LAY[2] - 2.7], -0.2);
      cam = C([LAY[0] + 0.4, 6.0, LAY[2] + 5.8], [LAY[0], 0.6, LAY[2] - 1.2], 56, [LAY[0] + 0.4, 5.6, LAY[2] + 5.2]); overlay = title("KUMAŞI\nGERİYORUZ", 200, 100, "#ffffff"); } break;
    case "mount": { const o = { face: "determined", arms: rise < 0.95 ? "up" : "cheer" };
      usta(o, [mx - 1.0, 0, front - 0.4], NORTH + 0.2); baba(o, [mx + 1.2, 0, front - 0.3], NORTH - 0.2);
      if (rise > 0.95) FX.push({ kind: "burst", pos: [HUB[0], HUB[1], HUB[2] + 0.3], size: 0.8, t: Math.min(1, (t - 80) / 20) });
      cam = C([mx + 0.6, 2.0, mz + 13.2], [mx + 0.1, 2.4, mz + 2.0], 64, [mx + 0.5, 2.0, mz + 12.6]); overlay = title(rise < 0.95 ? "KANATLARI\nÇAKIYORUZ" : "TAK TAK!", 200, 100, "#ffffff"); } break;
    case "calm": { const o = { face: "angry", arms: "hip" };
      usta(o, [mx - 1.1, 0, front], NORTH + 0.15); baba({ face: "nervous", arms: "hip" }, [mx + 1.2, 0, front + 0.1], NORTH - 0.2); elif({ face: "think", arms: "chin" }, [mx + 0.1, 0, front + 0.6], NORTH);
      cam = C([mx + 0.6, 2.0, mz + 13.2], [mx + 0.1, 2.4, mz + 2.0], 64, [mx + 0.5, 2.0, mz + 12.6]); overlay = title("RÜZGÂR YOK!", 200, 108, "#ff9a8a"); } break;
    case "wait": { const o = { face: "nervous", arms: "hang" };
      can(o, [mx - 0.5, 0, mz + 6.6], NORTH + 0.2); kiz(o, [mx + 0.4, 0, mz + 6.8], NORTH - 0.1); anne({ face: "nervous", arms: "chin" }, [mx + 1.2, 0, mz + 7.4], NORTH - 0.3); riza({ face: "think", arms: "hip" }, [mx - 1.3, 0, mz + 7.3], NORTH + 0.4);
      cam = C([mx + 0.6, 1.8, mz + 3.4], [mx, 1.2, mz + 7.0], 54, [mx + 0.6, 1.75, mz + 3.8]); overlay = title("BEKLİYORUZ…", 200, 104, "#ffffff"); } break;
    case "wind": { const o = { face: "laugh", arms: "cheer", jump: Math.abs(Math.sin(f / 7)) * 0.25 };
      if (t > 50) { usta(o, [mx - 1.1, 0, front], NORTH + 0.15); can({ ...o, jump: Math.abs(Math.sin(f / 6 + 1)) * 0.3 }, [mx + 0.1, 0, front + 0.6], NORTH); kiz({ ...o, jump: Math.abs(Math.sin(f / 6 + 2)) * 0.3 }, [mx + 1.1, 0, front + 0.3], NORTH - 0.2); }
      else { usta({ face: "wow", arms: "hang" }, [mx - 1.1, 0, front], NORTH + 0.15); can({ face: "wow", arms: "hang" }, [mx + 0.1, 0, front + 0.6], NORTH); kiz({ face: "wow", arms: "hang" }, [mx + 1.1, 0, front + 0.3], NORTH - 0.2); }
      FX.push({ kind: "lines", pos: [HUB[0] + 2.5, 4.2, HUB[2] + 1.5], size: 1.0, t: (t % 30) / 30 });
      cam = C([mx + 0.6, 2.0, mz + 13.2], [mx + 0.1, 2.4, mz + 2.0], 64, [mx + 0.5, 2.0, mz + 12.2]); overlay = title(t < 50 ? "RÜZGÂR!" : "DÖNÜYOR!", 200, 112, "#ffd86a"); } break;
    case "flour": baba({ face: "happy", arms: "hold", prop: FLOUR }, [mx + 1.6, 0, mz + 3.9], WEST + 0.6); can({ face: "laugh", arms: "cheer" }, [mx + 0.66, 0, mz + 3.1], 0.6);
      FX.push({ kind: "puff", pos: [mx + 1.9, 0.9, mz + 3.2], size: 0.7, t: (t % 30) / 30 });
      cam = C([mx - 2.4, 2.0, mz + 8.4], [mx + 1.5, 1.1, mz + 3.6], 54, [mx - 2.2, 1.95, mz + 7.8]); overlay = title("İLK UN!", 200, 116, "#ffffff"); break;
    case "bread": { const sh2 = t > 40; anne({ face: "happy", arms: sh2 ? "present" : "hold", prop: sh2 ? undefined : BREAD }, [R.BT[0] - 0.95, 0, R.BT[1] + 0.3], EAST - 0.5); kiz({ face: "wow", arms: "hang" }, [R.BT[0] + 0.95, 0, R.BT[1] + 0.5], WEST + 0.5);
      FX.push({ kind: "sparkle", pos: [R.BT[0], 1.2, R.BT[1]], size: 0.6, t: (t % 30) / 30 });
      cam = C([R.BT[0] + 0.1, 1.9, R.BT[1] + 6.6], [R.BT[0], 1.1, R.BT[1]], 50, [R.BT[0] + 0.1, 1.85, R.BT[1] + 6.0]); overlay = title("KOCAMAN\nSOMUN!", 200, 108, "#ffd86a"); } break;
    case "share": { const z0 = -4.6, N = NORTH, o = (i) => ({ face: i % 2 ? "laugh" : "happy", arms: "hold", prop: BREAD });
      ayse(o(0), [1.6, 0, z0], N + 0.3); anne({ face: "happy", arms: "present" }, [0.5, 0, z0 + 0.3], N + 0.1); usta(o(1), [-0.6, 0, z0 + 0.3], N - 0.1); selim(o(0), [-1.6, 0, z0], N - 0.3); can(o(1), [1.0, 0, z0 - 1.0], N + 0.2); kiz(o(0), [-0.2, 0, z0 - 1.1], N); elif(o(1), [-1.2, 0, z0 - 0.9], N - 0.2);
      FX.push({ kind: "hearts", pos: [0, 2.4, z0], size: 0.8, t: (t % 40) / 40 });
      cam = C([-0.1, 2.3, z0 - 7.4], [0, 1.1, z0 - 0.3], 54, [-0.1, 2.25, z0 - 6.8]); overlay = title("HERKESLE\nPAYLAŞIYORUZ", 200, 96, "#ffffff"); } break;
    case "line": can({ face: "think", arms: "point" }, [RB[0] + 1.4, 0, fz + 0.3], NORTH - 2.2); kiz({ face: "wow", arms: "hang" }, [RB[0] + 2.0, 0, fz - 0.9], 0.4);
      FX.push({ kind: "question", pos: [RB[0] + 1.4, 1.9, fz + 0.3], size: 0.5, t: (t % 40) / 40 });
      cam = C([RB[0] + 2.6, 1.3, fz + 4.6], [RB[0] + 1.3, 0.9, fz - 0.6], 54, [RB[0] + 2.4, 1.25, fz + 4.0]); overlay = title("OKUYAMIYORUM…", 200, 96, "#ffffff"); break;
    case "cta": can({ face: "sad", arms: "hang" }, [RB[0] + 1.4, 0, fz + 0.3], 0.3); kiz({ face: "think", arms: "chin" }, [RB[0] + 2.6, 0, fz + 0.2], -0.3);
      cam = C([RB[0] + 2.4, 1.3, fz + 5.4], [RB[0] + 1.6, 0.8, fz - 0.4], 54, [RB[0] + 2.3, 1.25, fz + 4.8]); overlay = title("DEVAMI\nSAAT 20:00'DE!", 220, 100, "#ffd86a"); break;
  }
  const o0 = overlay, cta = followCTA(f, meta.anchors[meta.anchors.length - 1], "DEVAMI BUGÜN 20:00"), bd = badge(18);
  overlay = (g, w, h, x) => { if (o0) o0(g, w, h, x); bd(g, w, h, x); cta(g, w, h, x); };
  const dof = { focus: A.length ? A[0].pos.map((v, i) => (i === 1 ? 1.2 : v)) : cam.look, amount: A.length ? 2 : 0, range: 2.5 };
  return { cam, light, dof, actors: A, fx: FX, flash: 0, overlay, focusPt: cam.look };
}
