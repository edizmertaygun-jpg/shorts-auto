// Blok Köy 12. bölüm (15:00) — Selim'in sandığı pazarda açılır: kumaşlar, çiviler, pusula; köyün ilk takası. Akşam Selim'in salının çatladığı görülür, köyde kalmak ister. Blok/voksel stili köy dizisi (kurgu), cizgi-short, Türkçe sesli. A/B yok; sonunda "devamı" saati.
import { Village } from "./engine/village.js";
export const meta = { fps: 30, style: "voxel", frames: 1508, anchors: [14, 140, 296, 427, 586, 669, 820, 929, 1131, 1295, 1435] };
const SHOTS = [[0, "hook"], [136, "recap"], [292, "lid"], [423, "items"], [582, "trade"], [665, "zehra"], [816, "can"], [925, "ayse"], [1127, "evening"], [1291, "ask"], [1431, "cta"]];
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
  R.V = new Village(E, { done: ["ev1", "kulube", "kopru", "kuyu", "tarla", "ev2", "firin", ...FEN, "pazar"] });
  castAll(E, ["usta", "elif", "can", "baba", "anne", "kiz", "ayse", "selim"]);
  const B = R.V.B;
  // fener direklerinin altındaki kütük kazıklar (9. bölümden)
  FEN.forEach((id) => { const [x, , z] = R.V.at(id), m = new THREE.Mesh(new THREE.BoxGeometry(B, B, B), R.V.mats.log); m.position.set(x, B / 2, z); m.castShadow = true; E.scene.add(m); });
  R.lamps = FEN.map((id) => { const [x, , z] = R.V.at(id), l = new THREE.PointLight(new THREE.Color("#ffc060"), 0, 11, 1.3); l.position.set(x, 4.3, z); E.scene.add(l); return l; });
  // tarladaki filizler
  const [fx, , fz] = R.V.at("tarla"), sp = [];
  for (let z = -2; z <= 2; z++) for (let x = -4; x <= 4; x++) if (x !== 0) sp.push([fx + x * B, fz + z * B]);
  const SP = new THREE.InstancedMesh(new THREE.BoxGeometry(0.16, 0.3, 0.16), new THREE.MeshStandardMaterial({ color: "#5ac83a", roughness: 0.9 }), sp.length * 2), m4 = new THREE.Matrix4();
  sp.forEach(([x, z], i) => { for (let k = 0; k < 2; k++) { m4.makeTranslation(x + (k ? 0.18 : -0.18), 1.07, z + (k ? -0.15 : 0.15)); SP.setMatrixAt(i * 2 + k, m4); } }); E.scene.add(SP);
  // tezgâh üstü mallar (10. bölümden); takas edilenler sonradan kaybolur
  const [px, , pz] = R.V.at("pazar"), top = B + 0.01, mk = (col) => new THREE.MeshStandardMaterial({ color: col, roughness: 0.9 });
  const goods = (cx, col, w, h, dd, k) => Array.from({ length: k }, (_, i) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, dd), mk(col)); m.position.set(cx - 0.6 + i * (1.2 / (k - 1)), top + h / 2, pz + B - 0.05); m.castShadow = true; E.scene.add(m); return m; });
  R.bread = goods(px, "#d89a4a", 0.32, 0.2, 0.22, 4); R.greens = goods(px - 3 * B, "#4ab83a", 0.22, 0.3, 0.22, 4); R.seeds = goods(px + 3 * B, "#c8a868", 0.26, 0.28, 0.26, 3);
  // Selim'in sandığı (kapaklı) — pazarın önünde
  const chestMat = new THREE.MeshStandardMaterial({ color: "#6a4a2a", roughness: 0.95 }), gold = new THREE.MeshStandardMaterial({ color: "#e8b828", roughness: 0.5, metalness: 0.3 });
  const c = new THREE.Group(), b = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.55, 0.55), chestMat); b.position.y = 0.275; b.castShadow = true; c.add(b);
  for (const x of [-0.25, 0.25]) { const s = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.56, 0.57), gold); s.position.set(x, 0.28, 0); c.add(s); }
  const hinge = new THREE.Group(); hinge.position.set(0, 0.55, -0.29); c.add(hinge);
  const lid = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.14, 0.59), new THREE.MeshStandardMaterial({ color: "#4a3018", roughness: 0.95 })); lid.position.set(0, 0.07, 0.29); hinge.add(lid);
  const lk = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.16, 0.06), gold); lk.position.set(0, 0.0, 0.6); hinge.add(lk);
  R.cx = px, R.cz = pz + 2.4; c.position.set(R.cx, 0, R.cz); E.scene.add(c); R.hinge = hinge;
  // sandıktan çıkan mallar: kırmızı/mavi/sarı kumaş topları, çivi kesesi, pusula
  const item = (geo, col, o = {}) => { const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: col, roughness: o.r ?? 0.85, metalness: o.m ?? 0 })); m.castShadow = true; m.visible = false; E.scene.add(m); return m; };
  R.items = [item(new THREE.BoxGeometry(0.42, 0.16, 0.3), "#c8342e"), item(new THREE.BoxGeometry(0.42, 0.16, 0.3), "#2a5fa8"), item(new THREE.BoxGeometry(0.42, 0.16, 0.3), "#e8b828"),
    item(new THREE.BoxGeometry(0.22, 0.24, 0.22), "#a8aab0", { r: 0.4, m: 0.6 }), item(new THREE.CylinderGeometry(0.13, 0.13, 0.06, 16), "#e8c45a", { r: 0.35, m: 0.6 })];
  R.itemHome = [[-0.42, 0.95, 0.15], [0, 1.05, 0.2], [0.42, 0.95, 0.15], [-0.2, 1.12, 0.3], [0.22, 1.14, 0.3]];
  // Selim'in salı: bir tahtası çatlak (akşam görülür)
  const raft = new THREE.Group(), pl = new THREE.MeshStandardMaterial({ color: "#8a6238", roughness: 0.95 }); R.planks = [];
  for (let i = 0; i < 4; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.3, 2.4), pl); m.position.set(-0.75 + i * 0.5, 0.1, 0); m.castShadow = true; raft.add(m); R.planks.push(m); }
  const crack = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.32, 1.1), new THREE.MeshStandardMaterial({ color: "#1d1410", roughness: 1 })); crack.position.set(-0.25, 0.11, 0.2); raft.add(crack); R.crack = crack;
  const pole = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.6, 0.14), pl); pole.position.set(0.5, 0.9, 0.7); raft.add(pole);
  const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.34, 0.34), new THREE.MeshStandardMaterial({ color: "#ffc860", emissive: new THREE.Color("#ffb040"), emissiveIntensity: 1.2 })); lamp.position.set(0.5, 1.8, 0.7); raft.add(lamp);
  raft.position.set(RX, 0, RZ); E.scene.add(raft); R.raft = raft;
  const post = new THREE.Mesh(new THREE.BoxGeometry(0.3, 1.0, 0.3), R.V.mats.log); post.position.set(14.0, 0.5, -7.9); post.castShadow = true; E.scene.add(post);
  const a = [14.0, 0.85, -7.9], bb = [RX - 0.8, 0.4, RZ - 0.9], L = Math.hypot(bb[0] - a[0], bb[2] - a[2]);
  const rope = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, L), new THREE.MeshStandardMaterial({ color: "#d8c08a", roughness: 1 })); rope.position.set((a[0] + bb[0]) / 2, (a[1] + bb[1]) / 2, (a[2] + bb[2]) / 2); rope.rotation.y = Math.atan2(bb[0] - a[0], bb[2] - a[2]); E.scene.add(rope);
}
export function frame(f, E) {
  const X = E.X, sh = shotAt(f), { t, d, f0, f1 } = sh, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const C = (p0, l0, v0, p1, l1, v1) => E.camAt(f, [{ f: f0, pos: p0, look: l0, fov: v0 }, { f: f1, pos: p1 || p0, look: l1 || l0, fov: v1 || v0 }], { creep: 0.03 });
  const put = (id, seed, pos, o, yaw) => A.push({ id, pos, st: st(seed, o), ...(yaw !== undefined ? { yaw } : {}) });
  let cam, light = "day", overlay = null;
  const usta = (o, p, y) => put("usta", 7, p, o, y), elif = (o, p, y) => put("elif", 3, p, o, y), can = (o, p, y) => put("can", 5, p, o, y), selim = (o, p, y) => put("selim", 19, p, o, y);
  const baba = (o, p, y) => put("baba", 11, p, o, y), anne = (o, p, y) => put("anne", 12, p, o, y), kiz = (o, p, y) => put("kiz", 13, p, o, y), ayse = (o, p, y) => put("ayse", 17, p, o, y);
  const { cx, cz } = R, [px, , pz] = R.V.at("pazar");
  // kapak: kancada aralık, "lid"de gıcırdayarak açılır
  const LD = SF("lid"), IT = SF("items"), open = f < SF("recap") ? 0.25 + 0.1 * Math.sin(f / 6) : f < LD ? 0 : Math.min(1, X.smooth(X.span(f, LD + 30, LD + 110)));
  R.hinge.rotation.x = -1.9 * open;
  // mallar: "items"te tek tek sandıktan yükselir; takasla tezgâha/ele geçer
  const Z0 = SF("zehra"), CN = SF("can"), AY = SF("ayse");
  R.items.forEach((m, i) => { const k = X.smooth(X.span(f, IT + 20 + i * 22, IT + 40 + i * 22)), [hx, hy, hz] = R.itemHome[i];
    let vis = f >= IT + 20 + i * 22 || (f < SF("recap") && false);
    if (i === 0 && f >= Z0 + 70) vis = false; if (i === 4 && f >= CN + 60) vis = false; if (i === 3 && f >= AY + 70) vis = false;
    m.visible = vis; m.position.set(cx + hx, 0.4 + (hy - 0.4) * k + 0.03 * Math.sin(f / 10 + i), cz + hz); m.rotation.y = i === 4 ? 0 : 0.2 * Math.sin(f / 30 + i); });
  // takasla tezgâhtan giden mallar
  R.bread.forEach((m, i) => (m.visible = !(f >= Z0 + 40)));
  R.greens.forEach((m, i) => (m.visible = !(f >= CN + 40 && i < 2)));
  R.seeds.forEach((m, i) => (m.visible = !(f >= AY + 40 && i < 2)));
  // akşam
  const EV = SF("evening");
  if (f >= EV) light = ["day", "golden", Math.min(1, X.span(f, EV - 20, EV + 60))];
  R.lamps.forEach((l) => (l.intensity = f >= SF("ask") ? 4 * X.span(f, SF("ask"), SF("ask") + 60) : 0));
  R.raft.position.y = 0.03 * Math.sin(f / 9); R.raft.rotation.y = 0.03 * Math.sin(f / 30);
  const BREAD = { kind: "bag", hand: "r", text: "", col: "#d89a4a" }, CLOTH = { kind: "bag", hand: "r", text: "", col: "#c8342e" }, GRN = { kind: "bag", hand: "r", text: "", col: "#4ab83a" };
  const COMP = { kind: "coin", hand: "r" }, NAIL = { kind: "bag", hand: "r", text: "", col: "#a8aab0" }, SEED = { kind: "bag", hand: "r", text: "", col: "#c8a868" };
  const SEL = [cx, 0, cz - 0.75]; // sandığın arkasında Selim
  switch (sh.name) {
    case "hook": selim({ face: "sly", arms: "reach" }, SEL, 0); can({ face: "wow", arms: "hang" }, [cx - 1.0, 0, cz + 0.4], 0.7); kiz({ face: "wow", arms: "hang" }, [cx + 1.0, 0, cz + 0.4], -0.7);
      FX.push({ kind: "sparkle", pos: [cx, 0.9, cz], size: 0.6, t: (f % 40) / 40 });
      cam = C([cx, 1.5, cz + 4.6], [cx, 0.9, cz], 50, [cx, 1.4, cz + 4.0]); overlay = title("SANDIK\nAÇILIYOR!", 200, 108, "#ffd86a"); break;
    case "recap": selim({ face: "happy", arms: "wave" }, [13.4, 0, -6.1], 0.35);
      cam = C([12.6, 1.7, -2.8], [13.8, 1.2, -6.2], 50, [12.7, 1.7, -3.2]); overlay = title(t < 90 ? "ÖNCEKİ BÖLÜM:\nTÜCCAR SELİM" : "SANDIKTA\nNE VAR?", 200, 88, t < 90 ? "#ffffff" : "#ffd86a"); break;
    case "lid": selim({ face: open > 0.5 ? "grin" : "sly", arms: "reach" }, SEL, 0);
      usta({ face: "wow", arms: "hang", tilt: 8 }, [cx - 1.25, 0, cz + 0.2], 0.9); anne({ face: "wow", arms: "hang", tilt: -8 }, [cx + 1.25, 0, cz + 0.2], -0.9);
      can({ face: "wow", arms: "hang" }, [cx - 0.7, 0, cz + 0.9], 0.6); kiz({ face: "wow", arms: "hang" }, [cx + 0.7, 0, cz + 0.9], -0.6);
      cam = C([cx, 2.0, cz + 5.4], [cx, 1.0, cz], 52, [cx, 1.9, cz + 4.8]); overlay = title("GICIRRR…", 200, 108, "#ffffff"); break;
    case "items": selim({ face: "laugh", arms: "present" }, SEL, 0);
      FX.push({ kind: "sparkle", pos: [cx + 0.7, 1.0, cz + 0.4], size: 0.5, t: (t % 40) / 40 });
      cam = C([cx, 1.5, cz + 3.4], [cx, 1.05, cz], 50, [cx, 1.5, cz + 3.0]); overlay = title(t < 50 ? "KUMAŞLAR!" : t < 95 ? "ÇİVİLER!" : "PUSULA!", 200, 112, ["#ff8a7a", "#d8dce8", "#ffd86a"][t < 50 ? 0 : t < 95 ? 1 : 2]); break;
    case "trade": selim({ face: "happy", arms: "wave" }, SEL, 0); anne({ face: "happy", arms: "hold", prop: BREAD }, [cx + 1.3, 0, cz + 0.4], -0.6);
      can({ face: "grin", arms: "hold", prop: GRN }, [cx - 1.3, 0, cz + 0.4], 0.6); ayse({ face: "smile", arms: "hold", prop: SEED }, [cx + 2.2, 0, cz + 0.1], -0.5); usta({ face: "happy", arms: "hang" }, [cx - 2.2, 0, cz + 0.1], 0.5);
      cam = C([cx, 2.4, cz + 6.2], [cx, 1.1, cz + 0.2], 54, [cx, 2.3, cz + 5.7]); overlay = title("İLK\nTAKAS!", 200, 116, "#ffd86a"); break;
    case "zehra": { const got = t > 70; selim({ face: "happy", arms: got ? "hang" : "reach" }, [cx + 0.3, 0, cz - 0.75], -0.3);
      anne({ face: got ? "laugh" : "happy", arms: got ? "hold" : "present", prop: got ? CLOTH : BREAD }, [cx + 1.15, 0, cz + 0.2], -0.7); kiz({ face: got ? "laugh" : "grin", arms: got ? "cheer" : "hang" }, [cx + 1.6, 0, cz + 0.9], -0.6);
      if (got) FX.push({ kind: "hearts", pos: [cx + 1.6, 1.6, cz + 0.9], size: 0.5, t: ((t - 70) % 45) / 45 });
      cam = C([cx + 0.9, 1.6, cz + 4.4], [cx + 0.9, 1.1, cz + 0.1], 50, [cx + 0.9, 1.6, cz + 4.0]); overlay = title(got ? "KIRMIZI\nKUMAŞ!" : "DÖRT\nEKMEK", 200, 108, got ? "#ff8a7a" : "#ffd86a"); } break;
    case "can": { const got = t > 55; selim({ face: "smile", arms: got ? "hang" : "reach" }, [cx - 0.3, 0, cz - 0.75], 0.3);
      can({ face: got ? "laugh" : "grin", arms: got ? "up" : "present", prop: got ? COMP : GRN }, [cx - 1.1, 0, cz + 0.3], 0.6);
      if (got) FX.push({ kind: "stars", pos: [cx - 1.1, 1.6, cz + 0.3], size: 0.5, t: ((t - 55) % 40) / 40 });
      cam = C([cx - 0.7, 1.3, cz + 4.0], [cx - 0.7, 0.95, cz + 0.1], 50, [cx - 0.7, 1.3, cz + 3.6]); overlay = title(got ? "PUSULA\nCAN'IN!" : "YEŞİLLİĞE\nPUSULA", 200, 104, "#ffd86a"); } break;
    case "ayse": { const got = t > 70; selim({ face: "happy", arms: got ? "hang" : "reach" }, [cx + 0.3, 0, cz - 0.75], -0.2);
      ayse({ face: "smile", arms: got ? "hang" : "present", prop: got ? undefined : SEED }, [cx + 1.15, 0, cz + 0.2], -0.6);
      usta({ face: got ? "laugh" : "happy", arms: got ? "cheer" : "hang", prop: got ? NAIL : undefined }, [cx - 0.8, 0, cz + 0.5], 0.5);
      cam = C([cx + 0.2, 1.7, cz + 4.8], [cx + 0.2, 1.15, cz + 0.1], 50, [cx + 0.2, 1.7, cz + 4.3]); overlay = title(got ? "BİR KESE\nÇİVİ!" : "TOHUMA\nÇİVİ", 200, 104, got ? "#d8dce8" : "#ffd86a"); } break;
    case "evening": selim({ face: "sad", arms: "hang", look: 0.3 }, [13.3, 0, -6.3], 0.7);
      FX.push({ kind: "sweat", pos: [13.3, 2.25, -6.3], size: 0.45, t: (t % 50) / 50 });
      cam = t < 90 ? C([14.6, 1.7, -3.0], [13.4, 1.3, -6.2], 48, [14.5, 1.7, -3.4]) : E.camAt(f, [{ f: f0 + 90, pos: [12.9, 2.8, -3.2], look: [RX - 0.2, 0.3, RZ], fov: 54 }, { f: f1, pos: [13.1, 2.6, -3.6], look: [RX - 0.2, 0.3, RZ], fov: 48 }], { creep: 0.03 });
      overlay = title(t < 90 ? "SELİM\nİÇ ÇEKİYOR" : "TAHTALAR\nÇATLAMIŞ!", 200, 100, t < 90 ? "#ffffff" : "#ff9a8a"); break;
    case "ask": selim({ face: "nervous", talk: E.talk(f), arms: "present" }, [cx, 0, cz + 0.9], 0);
      usta({ face: "think", arms: "chin" }, [cx - 1.2, 0, cz + 1.6], 0.8); elif({ face: "happy", arms: "hang" }, [cx + 1.2, 0, cz + 1.6], -0.8);
      FX.push({ kind: "question", pos: [cx, 2.5, cz + 0.9], size: 0.6, t: Math.min(1, t / 20) });
      cam = C([cx, 1.7, cz + 6.0], [cx, 1.3, cz + 1.1], 50, [cx, 1.7, cz + 5.4]); overlay = both(tag("SELİM"), title("KALABİLİR\nMİYİM?", 200, 108, "#ffd86a")); break;
    case "cta": light = ["day", "golden", 1]; selim({ face: "nervous", arms: "hang" }, [cx, 0, cz + 0.9], 0);
      cam = C([cx + 6, 6.5, cz + 11], [cx, 1.2, cz - 1], 52, [cx + 5.4, 6.0, cz + 10]); overlay = title("DEVAMI\nSAAT 20:00'DE!", 220, 100, "#ffd86a"); break;
  }
  const o0 = overlay, cta = followCTA(f, meta.anchors[meta.anchors.length - 1], "DEVAMI BUGÜN 20:00"), bd = badge(12);
  overlay = (g, w, h, x) => { if (o0) o0(g, w, h, x); bd(g, w, h, x); cta(g, w, h, x); };
  const dof = { focus: A.length ? A[0].pos.map((v, i) => (i === 1 ? 1.2 : v)) : cam.look, amount: A.length ? 2 : 0, range: 2.5 };
  return { cam, light, dof, actors: A, fx: FX, flash: 0, overlay, focusPt: cam.look };
}
