// Blok Köy 14. bölüm (10:00) — sabah toynak izlerinin peşinde: Can, Kemal Usta ve Hasan izleri tarladan çayıra, ormanın kenarına kadar takip eder; çalıda beyaz yün tutamı (misafir bir koyun); izler orman kenarında kaybolur, derinden çıngırak sesi. Blok/voksel stili köy dizisi (kurgu), cizgi-short, Türkçe sesli. A/B yok; sonunda "devamı" saati.
import { Village } from "./engine/village.js";
export const meta = { fps: 30, style: "voxel", frames: 1475, anchors: [14, 169, 346, 496, 658, 799, 1010, 1119, 1228, 1398] };
const SHOTS = [[0, "hook"], [165, "recap"], [342, "depart"], [492, "trail"], [654, "wool"], [795, "usta"], [1006, "edge"], [1115, "hasan"], [1224, "bell"], [1394, "cta"]];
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
const BUSH = [-20.9, -3.8], WOOL = [-20.5, -3.1];
export function build(E) {
  const { THREE } = E;
  R.V = new Village(E, { done: ["ev1", "kulube", "kopru", "kuyu", "tarla", "ev2", "firin", ...FEN, "pazar", "selimev"] });
  castAll(E, ["usta", "can", "baba"]);
  const B = R.V.B;
  forest(E, R.V);
  FEN.forEach((id) => { const [x, , z] = R.V.at(id), m = new THREE.Mesh(new THREE.BoxGeometry(B, B, B), R.V.mats.log); m.position.set(x, B / 2, z); m.castShadow = true; E.scene.add(m); });
  // tarladaki filizler (izin geçtiği yerdekiler kemirilmiş)
  const [fx, , fz] = R.V.at("tarla"), sp = [];
  for (let z = -2; z <= 2; z++) for (let x = -4; x <= 4; x++) if (x !== 0) sp.push([fx + x * B, fz + z * B]);
  const near = (x, z, r) => { for (let u = 0; u <= 1; u += 0.005) { const [tx, tz] = trail(u); if (Math.hypot(x - tx, z - tz) < r) return true; } return false; };
  const ok = sp.filter(([x, z]) => !near(x, z, 0.75));
  const SP = new THREE.InstancedMesh(new THREE.BoxGeometry(0.16, 0.3, 0.16), new THREE.MeshStandardMaterial({ color: "#5ac83a", roughness: 0.9 }), ok.length * 2), m4 = new THREE.Matrix4();
  ok.forEach(([x, z], i) => { for (let k = 0; k < 2; k++) { m4.makeTranslation(x + (k ? 0.18 : -0.18), 1.07, z + (k ? -0.15 : 0.15)); SP.setMatrixAt(i * 2 + k, m4); } }); E.scene.add(SP);
  // toynak izleri: çift küçük koyu bloklar (tarlada tabanın üstünde, çayırda zeminde)
  const pm = new THREE.MeshStandardMaterial({ color: "#2a1a0e", roughness: 1 }); R.prints = [];
  const n = 46; for (let i = 0; i < n; i++) { const u = i / (n - 1), [x, z] = trail(u), off = (i % 2 ? 0.14 : -0.14); if (Math.abs(x - fx) < 0.55) continue; const onFarm = x > fx - 4.5 * B && x < fx + 4.5 * B && Math.abs(z - fz) < 2.5 * B;
    for (const dz of [-0.05, 0.05]) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.025, 0.1), pm); m.position.set(x + off * 0.6 + dz, (onFarm ? B : 0) + 0.014, z + off + dz * 1.4); E.scene.add(m); R.prints.push([m, u]); } }
  // çalı ve yün tutamı
  const bm = R.V.mats.leaves; for (const [dx, dy, dz, s] of [[0, 0.3, 0, 0.6], [0.35, 0.22, 0.2, 0.45], [-0.3, 0.2, 0.25, 0.4]]) { const m = new THREE.Mesh(new THREE.BoxGeometry(s, s, s), bm); m.position.set(BUSH[0] + dx, dy, BUSH[1] + dz); m.castShadow = true; E.scene.add(m); }
  const wm = new THREE.MeshStandardMaterial({ color: "#f6f4ee", roughness: 1 }); R.wool = new THREE.Group();
  for (const [dx, dy, dz, s] of [[0, 0.07, 0, 0.16], [0.1, 0.06, 0.06, 0.12], [-0.08, 0.1, 0.05, 0.11]]) { const m = new THREE.Mesh(new THREE.BoxGeometry(s, s, s), wm); m.position.set(dx, dy, dz); R.wool.add(m); }
  R.wool.position.set(WOOL[0], 0, WOOL[1]); E.scene.add(R.wool);
}
export function frame(f, E) {
  const X = E.X, sh = shotAt(f), { t, d, f0, f1 } = sh, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const C = (p0, l0, v0, p1, l1, v1) => E.camAt(f, [{ f: f0, pos: p0, look: l0, fov: v0 }, { f: f1, pos: p1 || p0, look: l1 || l0, fov: v1 || v0 }], { creep: 0.03 });
  const put = (id, seed, pos, o, yaw) => A.push({ id, pos, st: st(seed, o), ...(yaw !== undefined ? { yaw } : {}) });
  let cam, light = "day", overlay = null;
  const usta = (o, p, y) => put("usta", 7, p, o, y), can = (o, p, y) => put("can", 5, p, o, y), baba = (o, p, y) => put("baba", 11, p, o, y);
  R.wool.visible = f < SF("wool") + 45;
  const W = { kind: "bag", hand: "r", text: "", col: "#f6f4ee" }, WEST = -Math.PI / 2;
  switch (sh.name) {
    case "hook": { const k = X.span(f, f0, f1), [x0, z0] = trail(0.5 + 0.06 * k);
      can({ face: "determined", arms: "hang", legs: "walk", phase: f / 13 }, [x0 - 0.3, 0, z0 + 0.3], WEST + 0.3); usta({ face: "determined", arms: "hang", legs: "walk", phase: f / 15 }, [x0 + 0.5, 0, z0 - 0.2], WEST + 0.3); baba({ face: "determined", arms: "hang", legs: "walk", phase: f / 15 + 0.5 }, [x0 + 0.3, 0, z0 + 0.9], WEST + 0.3);
      cam = C([x0 - 5.2, 2.0, z0 + 2.6], [x0 + 0.1, 1.0, z0 + 0.2], 52, [x0 - 4.8, 1.9, z0 + 2.4]); overlay = title("İZLER\nORMANA GİDİYOR!", 200, 96, "#ffd86a"); } break;
    case "recap": can({ face: "sad", arms: "hang", look: -0.3 }, [-11.4, 0, 2.6], 0.2);
      cam = C([-10.6, 2.8, 7.4], [-11.8, 0.9, 0.9], 50, [-10.8, 2.6, 6.8]); overlay = title("ÖNCEKİ BÖLÜM:\nFİLİZLER KEMİRİLDİ!", 200, 80, "#ffffff"); break;
    case "depart": can({ face: "determined", arms: t < 70 ? "hang" : "point" }, [-10.2, 0, 3.3], t < 70 ? 0.1 : WEST + 0.6); usta({ face: "happy", arms: "hip" }, [-9.4, 0, 2.8], -0.2); baba({ face: "determined", arms: "hang" }, [-11.0, 0, 2.8], 0.2);
      cam = C([-10.2, 2.0, 8.6], [-10.2, 1.1, 3.0], 50, [-10.2, 1.9, 8.0]); overlay = title("İZ\nPEŞİNDE!", 200, 112, "#ffd86a"); break;
    case "trail": { const k = X.span(f, f0, f1), [x0, z0] = trail(0.53 + 0.08 * k);
      can({ face: "think", arms: "hang", legs: "walk", phase: f / 13 }, [x0 - 0.6, 0, z0 + 0.4], WEST + 0.3); usta({ face: "happy", arms: "hang", legs: "walk", phase: f / 15 }, [x0 + 0.5, 0, z0 + 0.6], WEST + 0.3); baba({ face: "determined", arms: "hang", legs: "walk", phase: f / 15 + 0.5 }, [x0 + 0.1, 0, z0 - 0.3], WEST + 0.3);
      cam = C([x0 - 3.4, 2.0, z0 + 4.2], [x0, 1.0, z0 + 0.2], 52); overlay = title("KIVRIL KIVRIL\nİZLER", 200, 100, "#ffffff"); } break;
    case "wool": { const got = t >= 45; can({ face: got ? "wow" : "think", arms: got ? "holdR" : "reach", prop: got ? W : undefined, tilt: got ? 0 : 16 }, [WOOL[0] + 0.15, 0, WOOL[1] + 0.75], 0.5);
      if (got) FX.push({ kind: "sparkle", pos: [WOOL[0] + 0.5, 1.4, WOOL[1] + 0.9], size: 0.45, t: ((t - 45) % 40) / 40 });
      cam = C([WOOL[0] + 1.4, 1.4, WOOL[1] + 4.2], [WOOL[0] + 0.1, 0.65, WOOL[1] + 0.4], 46, [WOOL[0] + 1.2, 1.35, WOOL[1] + 3.7]); overlay = title(got ? "BEMBEYAZ\nBİR TUTAM!" : "ÇALININ\nDİBİNDE…", 200, 104, got ? "#ffffff" : "#ffd86a"); } break;
    case "usta": { const a = t < 110; usta({ face: a ? "think" : "laugh", talk: a ? 0 : E.talk(f), arms: "holdR", prop: W }, [WOOL[0] + 0.2, 0, WOOL[1] + 1.1], 0.2); can({ face: a ? "wow" : "grin", arms: a ? "hang" : "cheer" }, [WOOL[0] - 0.7, 0, WOOL[1] + 1.4], 0.5);
      cam = C([WOOL[0] - 0.1, 1.7, WOOL[1] + 4.8], [WOOL[0] - 0.2, 1.25, WOOL[1] + 1.0], 46, [WOOL[0] - 0.1, 1.65, WOOL[1] + 4.3]); overlay = both(a ? null : tag("KEMAL USTA"), title(a ? "BU BİR…\nYÜN!" : "MİSAFİRİMİZ\nBİR KOYUN!", 200, 100, a ? "#ffffff" : "#ffd86a")); } break;
    case "edge": can({ face: "think", arms: "hang" }, [-22.6, 0, -4.2], WEST); usta({ face: "think", arms: "hip" }, [-22.2, 0, -5.2], WEST); baba({ face: "neutral", arms: "hang" }, [-22.0, 0, -3.3], WEST);
      cam = C([-17.6, 2.6, -3.6], [-24.8, 1.0, -5.0], 50, [-18.4, 2.4, -3.8]); overlay = title("İZLER\nKAYBOLDU!", 200, 108, "#ff9a8a"); break;
    case "hasan": baba({ face: "think", arms: "shrug" }, [-22.6, 0, -4.0], WEST - 0.5); can({ face: "sad", arms: "hang" }, [-22.2, 0, -5.0], WEST - 0.9); usta({ face: "think", arms: "hip" }, [-21.4, 0, -3.5], WEST - 0.3);
      cam = C([-25.9, 1.7, -4.9], [-22.2, 1.2, -4.3], 52, [-25.5, 1.7, -4.8]); overlay = title("NEREYE\nGİTTİ?", 200, 112, "#ffffff"); break;
    case "bell": { const a = t < 80; can({ face: "shock", arms: a ? "hang" : "point" }, [-22.6, 0, -4.4], a ? WEST - 0.7 : WEST); usta({ face: "wow", arms: "hang" }, [-21.8, 0, -3.6], WEST - 0.4); baba({ face: "shock", arms: "hang" }, [-21.9, 0, -5.2], WEST - 0.4);
      if (t > 10 && a) FX.push({ kind: "exclaim", pos: [-22.6, 2.05, -4.4], size: 0.55, t: Math.min(1, (t - 10) / 15) });
      if (!a) { A.length = 0; FX.push({ kind: "question", pos: [-29.0, 2.0, -5.0], size: 1.6, t: ((t - 80) % 40) / 40 }); }
      cam = a ? C([-25.6, 1.6, -4.6], [-22.4, 1.25, -4.4], 48) : E.camAt(f, [{ f: f0 + 80, pos: [-20.4, 1.9, -3.8], look: [-30, 1.4, -5.0], fov: 52 }, { f: f1, pos: [-22.2, 1.8, -4.2], look: [-31, 1.4, -5.0], fov: 46 }], { creep: 0.03 });
      overlay = title(a ? "ÇIN… ÇIN…" : "BU SES\nNEREDEN?", 200, 108, "#ffd86a"); } break;
    case "cta": can({ face: "determined", arms: "point" }, [-22.6, 0, -4.4], WEST); usta({ face: "happy", arms: "hip" }, [-21.8, 0, -3.6], WEST); baba({ face: "determined", arms: "hang" }, [-21.9, 0, -5.2], WEST);
      cam = C([-17.4, 3.6, -1.2], [-22.2, 1.2, -4.4], 54, [-17.8, 3.5, -1.5]); overlay = title("DEVAMI\nSAAT 15:00'TE!", 220, 100, "#ffd86a"); break;
  }
  const o0 = overlay, cta = followCTA(f, meta.anchors[meta.anchors.length - 1], "DEVAMI BUGÜN 15:00"), bd = badge(14);
  overlay = (g, w, h, x) => { if (o0) o0(g, w, h, x); bd(g, w, h, x); cta(g, w, h, x); };
  const dof = { focus: A.length ? A[0].pos.map((v, i) => (i === 1 ? 1.2 : v)) : cam.look, amount: A.length ? 2 : 0, range: 2.5 };
  return { cam, light, dof, actors: A, fx: FX, flash: 0, overlay, focusPt: cam.look };
}
