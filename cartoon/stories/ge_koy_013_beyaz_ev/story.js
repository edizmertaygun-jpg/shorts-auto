// Blok Köy 13. bölüm (20:00) — tüccar Selim'e pazarın arkasında beyaz ev (selimev): taban, beyaz duvarlar, camlar, kırmızı çatı; Selim'in ilk evi. Gece Can tarlada kemirilmiş filizler ve toynak izleri bulur. Blok/voksel stili köy dizisi (kurgu), cizgi-short, Türkçe sesli. A/B yok; sonunda "devamı" saati.
import { Village } from "./engine/village.js";
export const meta = { fps: 30, style: "voxel", frames: 1606, anchors: [14, 164, 363, 476, 605, 718, 860, 1011, 1115, 1283, 1524] };
const SHOTS = [[0, "hook"], [160, "recap"], [359, "plot"], [472, "floor"], [601, "walls"], [714, "windows"], [856, "roof"], [1007, "sunset"], [1111, "door"], [1279, "tracks"], [1520, "cta"]];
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
export function build(E) {
  const { THREE } = E;
  R.V = new Village(E, { done: ["ev1", "kulube", "kopru", "kuyu", "tarla", "ev2", "firin", ...FEN, "pazar"], building: ["selimev"] });
  castAll(E, ["usta", "elif", "can", "baba", "anne", "kiz", "ayse", "selim"]);
  const B = R.V.B;
  // fener direklerinin altındaki kütük kazıklar (9. bölümden)
  FEN.forEach((id) => { const [x, , z] = R.V.at(id), m = new THREE.Mesh(new THREE.BoxGeometry(B, B, B), R.V.mats.log); m.position.set(x, B / 2, z); m.castShadow = true; E.scene.add(m); });
  R.lamps = FEN.map((id) => { const [x, , z] = R.V.at(id), l = new THREE.PointLight(new THREE.Color("#ffc060"), 0, 11, 1.3); l.position.set(x, 4.3, z); E.scene.add(l); return l; });
  // selimev inşaat oranları (kat kat)
  const HB = R.V.blocks.filter((b) => b[4] === "selimev"), n = HB[0][6]; R.pr = (y) => HB.filter((b) => b[1] <= y).length / n;
  // tarladaki filizler (izin geçtiği yerdekiler kemirilmiş)
  const [fx, , fz] = R.V.at("tarla"), sp = [];
  for (let z = -2; z <= 2; z++) for (let x = -4; x <= 4; x++) if (x !== 0) sp.push([fx + x * B, fz + z * B]);
  const SP = new THREE.InstancedMesh(new THREE.BoxGeometry(0.16, 0.3, 0.16), new THREE.MeshStandardMaterial({ color: "#5ac83a", roughness: 0.9 }), sp.length * 2), m4 = new THREE.Matrix4();
  sp.forEach(([x, z], i) => { for (let k = 0; k < 2; k++) { m4.makeTranslation(x + (k ? 0.18 : -0.18), 1.07, z + (k ? -0.15 : 0.15)); SP.setMatrixAt(i * 2 + k, m4); } }); E.scene.add(SP);
  R.SP = SP; R.sp = sp;
  // iz yolu: tarlanın doğusundan kuzeybatıya, ormana doğru
  R.trail = (u) => [-10.4 - 5.6 * u, -0.2 - 3.9 * u];
  R.nibbled = sp.map(([x, z], i) => { let dm = 9; for (let u = 0; u <= 1; u += 0.02) { const [tx, tz] = R.trail(u); dm = Math.min(dm, Math.hypot(x - tx, z - tz)); } return dm < 0.75; });
  // toynak izleri: çift küçük koyu bloklar
  const pm = new THREE.MeshStandardMaterial({ color: "#2a1a0e", roughness: 1 }); R.prints = [];
  for (let i = 0; i < 16; i++) { const u = i / 15, [x, z] = R.trail(u), off = (i % 2 ? 0.14 : -0.14); if (Math.abs(x - fx) < 0.55) continue;
    for (const dz of [-0.05, 0.05]) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.025, 0.1), pm); m.position.set(x + off * 0.6 + dz, B + 0.012, z + off + dz * 1.4); m.visible = false; E.scene.add(m); R.prints.push(m); } }
  // Can'ın elindeki fener
  R.lan = glowBlock(E, THREE, [0, -5, 0], 0.26, "#ffc860", 7, 9);
  // Selim'in çatlak salı (iskelede bağlı)
  const raft = new THREE.Group(), pl = new THREE.MeshStandardMaterial({ color: "#8a6238", roughness: 0.95 });
  for (let i = 0; i < 4; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.3, 2.4), pl); m.position.set(-0.75 + i * 0.5, 0.1, 0); m.castShadow = true; raft.add(m); }
  const crack = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.32, 1.1), new THREE.MeshStandardMaterial({ color: "#1d1410", roughness: 1 })); crack.position.set(-0.25, 0.11, 0.2); raft.add(crack);
  const pole = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.6, 0.14), pl); pole.position.set(0.5, 0.9, 0.7); raft.add(pole);
  const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.34, 0.34), new THREE.MeshStandardMaterial({ color: "#ffc860", emissive: new THREE.Color("#ffb040"), emissiveIntensity: 1.2 })); lamp.position.set(0.5, 1.8, 0.7); raft.add(lamp);
  raft.position.set(RX, 0, RZ); E.scene.add(raft); R.raft = raft;
  const post = new THREE.Mesh(new THREE.BoxGeometry(0.3, 1.0, 0.3), R.V.mats.log); post.position.set(14.0, 0.5, -7.9); post.castShadow = true; E.scene.add(post);
  // tezgâh üstü mallar (10. bölümden)
  const [px, , pz] = R.V.at("pazar"), top = B + 0.01;
  const goods = (cx, col, w, h, dd, k) => { for (let i = 0; i < k; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, dd), new THREE.MeshStandardMaterial({ color: col, roughness: 0.9 })); m.position.set(cx - 0.6 + i * (1.2 / (k - 1)), top + h / 2, pz + B - 0.05); m.castShadow = true; E.scene.add(m); } };
  goods(px, "#d89a4a", 0.32, 0.2, 0.22, 2); goods(px - 3 * B, "#4ab83a", 0.22, 0.3, 0.22, 2); goods(px + 3 * B, "#c8a868", 0.26, 0.28, 0.26, 2);
}
export function frame(f, E) {
  const X = E.X, sh = shotAt(f), { t, d, f0, f1 } = sh, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const C = (p0, l0, v0, p1, l1, v1) => E.camAt(f, [{ f: f0, pos: p0, look: l0, fov: v0 }, { f: f1, pos: p1 || p0, look: l1 || l0, fov: v1 || v0 }], { creep: 0.03 });
  const put = (id, seed, pos, o, yaw) => A.push({ id, pos, st: st(seed, o), ...(yaw !== undefined ? { yaw } : {}) });
  let cam, light = "day", overlay = null;
  const usta = (o, p, y) => put("usta", 7, p, o, y), elif = (o, p, y) => put("elif", 3, p, o, y), can = (o, p, y) => put("can", 5, p, o, y), selim = (o, p, y) => put("selim", 19, p, o, y);
  const baba = (o, p, y) => put("baba", 11, p, o, y), anne = (o, p, y) => put("anne", 12, p, o, y), kiz = (o, p, y) => put("kiz", 13, p, o, y), ayse = (o, p, y) => put("ayse", 17, p, o, y);
  // inşaat: taban (y0) → ilk duvar sırası (y1) → pencere katları (y2–3) → çatı
  const s = (a, b) => X.smooth(X.span(f, a, b)), FL = SF("floor"), WA = SF("walls"), WI = SF("windows"), RO = SF("roof"), SU = SF("sunset");
  const p = f < FL ? 0 : f < WA ? R.pr(0) * s(FL + 15, WA - 5) : f < WI ? R.pr(0) + (R.pr(1) - R.pr(0)) * s(WA + 5, WI - 5) : f < RO ? R.pr(1) + (R.pr(3) - R.pr(1)) * s(WI + 5, RO - 5) : f < SU ? R.pr(3) + (0.93 - R.pr(3)) * s(RO + 5, SU - 5) : 0.93 + 0.07 * s(SU + 10, SU + 60);
  R.V.progress("selimev", f < SF("recap") ? 1 : p);
  // ışık: gün → gün batımı → gece
  const TR = SF("tracks");
  if (f >= SU) light = ["day", "golden", Math.min(1, X.span(f, SU - 30, SU + 50))];
  if (f >= TR) light = ["golden", "night", 0.5];
  R.lamps.forEach((l) => (l.intensity = f >= SF("door") ? 5 * X.span(f, SF("door"), SF("door") + 60) : 0));
  // izler ve kemirilmiş filizler: yalnızca gece
  const night = f >= TR, m4 = new E.THREE.Matrix4();
  R.prints.forEach((m) => (m.visible = night));
  if (R.lastNight !== night) { R.sp.forEach(([x, z], i) => { for (let k = 0; k < 2; k++) { if (night && R.nibbled[i]) m4.makeScale(0, 0, 0); else m4.makeTranslation(x + (k ? 0.18 : -0.18), 1.07, z + (k ? -0.15 : 0.15)); R.SP.setMatrixAt(i * 2 + k, m4); } }); R.SP.instanceMatrix.needsUpdate = true; R.lastNight = night; }
  R.lan.m.visible = night; R.lan.l.intensity = night ? 7 : 0;
  R.raft.position.y = 0.03 * Math.sin(f / 9);
  const [hx, , hz] = R.V.at("selimev"), fr = hz + 2.9; // evin önü (kapı +z yönünde)
  const HAM = { kind: "bag", hand: "r", text: "", col: "#a8aab0" }, WHT = { kind: "bag", hand: "r", text: "", col: "#f2eee4" }, RED = { kind: "bag", hand: "r", text: "", col: "#a8402a" }, PAP = { kind: "paper", hand: "r" };
  switch (sh.name) {
    case "hook": selim({ face: "laugh", arms: "cheer" }, [hx, 0, fr + 0.3]); can({ face: "grin", arms: "cheer" }, [hx - 0.9, 0, fr + 0.8], 0.3); kiz({ face: "laugh", arms: "cheer" }, [hx + 0.9, 0, fr + 0.8], -0.3);
      cam = C([hx + 2.0, 1.9, fr + 6.6], [hx + 0.1, 0.9, fr - 1.2], 54, [hx + 1.8, 1.9, fr + 6.0]); overlay = title("SELİM'E\nBEYAZ EV!", 200, 108, "#ffffff"); break;
    case "recap": selim({ face: "sad", arms: "hang", look: 0.3 }, [13.3, 0, -6.3], 0.7);
      cam = t < 100 ? C([14.6, 1.7, -3.0], [13.4, 1.3, -6.2], 48, [14.5, 1.7, -3.4]) : E.camAt(f, [{ f: f0 + 100, pos: [12.9, 2.8, -3.2], look: [RX - 0.2, 0.3, RZ], fov: 54 }, { f: f1, pos: [13.1, 2.6, -3.6], look: [RX - 0.2, 0.3, RZ], fov: 48 }], { creep: 0.03 });
      overlay = title(t < 100 ? "ÖNCEKİ BÖLÜM:\nKALABİLİR MİYİM?" : "SAL\nÇATLADI!", 200, 86, t < 100 ? "#ffffff" : "#ff9a8a"); break;
    case "plot": elif({ face: "happy", arms: t < 50 ? "hold" : "point", prop: t < 50 ? PAP : undefined }, [hx - 1.0, 0, fr + 0.4], 0.5); selim({ face: t < 50 ? "think" : "wow", arms: "hang" }, [hx + 0.6, 0, fr + 0.8], -0.5);
      cam = C([hx - 0.2, 2.2, fr + 6.4], [hx, 1.0, hz + 0.6], 52, [hx - 0.2, 2.1, fr + 5.8]); overlay = title("BOŞ\nARSA", 200, 110, "#ffd86a"); break;
    case "floor": usta({ face: "determined", arms: t % 30 < 15 ? "up" : "reach", prop: HAM, tilt: 10 }, [hx - 0.6, 0, fr - 0.1], 0.3); selim({ face: "happy", arms: "hold", prop: { kind: "bag", hand: "r", text: "", col: "#a8aab0" } }, [hx + 1.0, 0, fr + 0.4], -0.4);
      cam = C([hx + 0.2, 2.4, fr + 5.6], [hx + 0.2, 0.9, hz + 0.6], 52, [hx + 0.2, 2.3, fr + 5.0]); overlay = title("TAHTA\nTABAN", 200, 108, "#ffffff"); break;
    case "walls": baba({ face: "happy", arms: t % 36 < 18 ? "reach" : "hold", prop: t % 36 < 18 ? undefined : WHT }, [hx - 0.9, 0, fr + 0.1], 0.4); selim({ face: "grin", arms: t % 36 >= 18 ? "reach" : "hold", prop: t % 36 >= 18 ? undefined : WHT }, [hx + 0.9, 0, fr + 0.1], -0.4);
      cam = C([hx, 2.0, fr + 5.6], [hx, 1.2, hz + 0.8], 52, [hx, 1.9, fr + 5.0]); overlay = title("BEYAZ\nTAŞLAR", 200, 108, "#ffffff"); break;
    case "windows": cam = C([hx + 3.6, 2.4, fr + 6.0], [hx + 0.6, 1.7, hz + 1.0], 52, [hx + 3.2, 2.3, fr + 5.5]); usta({ face: "happy", arms: "point" }, [hx + 2.1, 0, fr + 0.5], -0.6);
      overlay = title(t < 70 ? "KÜTÜK\nDİREKLER" : "CAMLI\nPENCERELER", 200, 100, t < 70 ? "#ffd86a" : "#a8d8ff"); break;
    case "roof": { const up = t % 34 < 17; can({ face: "grin", arms: up ? "up" : "hold", prop: RED }, [hx - 0.7, 0, fr + 0.3], 0.3); kiz({ face: "laugh", arms: up ? "hold" : "up", prop: RED }, [hx + 0.7, 0, fr + 0.3], -0.3);
      cam = C([hx - 2.2, 2.2, fr + 6.6], [hx, 2.2, hz + 0.6], 54, [hx - 1.9, 2.1, fr + 6.0]); overlay = title("KIRMIZI\nÇATI", 200, 110, "#ff8a7a"); } break;
    case "sunset": cam = C([hx + 7.5, 6.5, fr + 9.0], [hx, 2.0, hz], 54, [hx + 6.6, 6.0, fr + 8.2]); selim({ face: "happy", arms: "cheer" }, [hx, 0, fr + 0.4]); usta({ face: "happy", arms: "hang" }, [hx - 1.2, 0, fr + 0.8], 0.3); elif({ face: "happy", arms: "cheer" }, [hx + 1.2, 0, fr + 0.8], -0.3);
      overlay = title(t < 60 ? "SON BLOK!" : "EV HAZIR!", 200, 112, "#ffd86a"); break;
    case "door": selim({ face: t < 60 ? "wow" : "sad", talk: E.talk(f), arms: t < 60 ? "reach" : "present" }, [hx + 0.2, 0, fr - 0.7], 0.1);
      if (t >= 60) FX.push({ kind: "hearts", pos: [hx + 0.2, 2.35, fr - 0.7], size: 0.5, t: ((t - 60) % 50) / 50 });
      cam = C([hx + 0.2, 1.6, fr + 3.2], [hx + 0.2, 1.35, fr - 0.9], 46, [hx + 0.2, 1.6, fr + 2.7]); overlay = both(tag("SELİM"), title(t < 60 ? "KAPIYI\nAÇIYOR…" : "İLK EVİM!", 200, 108, t < 60 ? "#ffffff" : "#ffd86a")); break;
    case "tracks": { const a = t < 110; R.lan.m.position.set(-10.15, 0.13, 2.25); R.lan.l.position.set(-10.3, 1.1, 2.3);
      can({ face: a ? "wow" : "shock", arms: a ? "hang" : "point" }, [-10.8, 0, 1.9], -0.5);
      if (!a) FX.push({ kind: "exclaim", pos: [-10.8, 2.05, 1.9], size: 0.55, t: Math.min(1, (t - 110) / 15) });
      cam = a ? C([-9.6, 1.6, 5.4], [-10.9, 1.0, 1.4], 48, [-9.7, 1.6, 4.9]) : E.camAt(f, [{ f: f0 + 110, pos: [-10.6, 3.2, 1.6], look: [-12.6, 0.8, -1.6], fov: 50 }, { f: f1, pos: [-11.2, 3.0, 1.0], look: [-13.4, 0.8, -2.4], fov: 46 }], { creep: 0.03 });
      overlay = title(a ? "TARLADA\nBİR ŞEY VAR!" : "TOYNAK\nİZLERİ!", 200, 104, a ? "#ffffff" : "#ffd86a"); } break;
    case "cta": light = ["golden", "night", 0.5]; R.lan.m.position.set(-10.15, 0.13, 2.25); R.lan.l.position.set(-10.3, 1.1, 2.3);
      cam = C([-8.0, 7.5, 6.0], [-14.0, 0.6, -3.0], 52, [-8.6, 7.0, 5.2]); overlay = title("DEVAMI\nYARIN 10:00'DA!", 220, 100, "#ffd86a"); break;
  }
  const o0 = overlay, cta = followCTA(f, meta.anchors[meta.anchors.length - 1], "DEVAMI YARIN 10:00"), bd = badge(13);
  overlay = (g, w, h, x) => { if (o0) o0(g, w, h, x); bd(g, w, h, x); cta(g, w, h, x); };
  const dof = { focus: A.length ? A[0].pos.map((v, i) => (i === 1 ? 1.2 : v)) : cam.look, amount: A.length ? 2 : 0, range: 2.5 };
  return { cam, light, dof, actors: A, fx: FX, flash: 0, overlay, focusPt: cam.look };
}
