// Blok Köy 3. bölüm (20:00) — ilk kuyu ve tarla, köprüden gelen aile. Blok/voksel stili köy dizisi (kurgu), cizgi-short, Türkçe sesli. A/B yok; sonunda "devamı" saati.
import { Village } from "./engine/village.js";
export const meta = { fps: 30, style: "voxel", frames: 1316, anchors: [14, 139, 338, 446, 563, 658, 775, 897, 1040, 1234] };
const SHOTS = [[0, "hook"], [135, "recap"], [334, "dig"], [442, "wall"], [559, "sound"], [654, "bucket"], [771, "farm"], [893, "night"], [1036, "cart"], [1230, "cta"]];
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
};
const castAll = (E, ids) => ids.forEach((id) => E.actor(id, CAST[id]));
// kamp ateşi / fener: ışıklı blok + nokta ışık
const glowBlock = (E, THREE, pos, s = 0.35, col = "#ffb040", I = 6, dist = 8) => { const m = new THREE.Mesh(new THREE.BoxGeometry(s, s, s), new THREE.MeshStandardMaterial({ color: col, emissive: new THREE.Color(col), emissiveIntensity: 1.6 })); m.position.set(...pos); E.scene.add(m); const l = new THREE.PointLight(new THREE.Color(col), I, dist, 1.4); l.position.set(pos[0], pos[1] + 0.4, pos[2]); E.scene.add(l); return { m, l }; };
const FAM = { baba: { shirt: "#8a3a3a", pants: "#3a3a42", hair: "short", hairCol: "#2a1d16", moustache: "#2a1d16", skin: "#d8a47c" }, anne: { shirt: "#e8b828", pants: "#5a4a3a", hair: "long", hairCol: "#1d1410", skin: "#e8b48c" }, kiz: { shirt: "#e07a9a", pants: "#3a4a6a", hair: "bun", hairCol: "#6a3a18", skin: "#eac09a", build: "kid" } };
export function build(E) {
  const { THREE } = E;
  R.V = new Village(E, { done: ["ev1", "kulube", "kopru"], building: ["kuyu", "tarla"] });
  castAll(E, ["usta", "elif", "can"]); for (const k in FAM) E.actor(k, FAM[k]);
  // filizler (tarlada küçük yeşil bloklar)
  const B = R.V.B, [fx, , fz] = R.V.at("tarla"), cells = [];
  for (let z = -2; z <= 2; z++) for (let x = -4; x <= 4; x++) if (x !== 0) cells.push([fx + x * B, fz + z * B]);
  R.sprout = new THREE.InstancedMesh(new THREE.BoxGeometry(0.16, 0.3, 0.16), new THREE.MeshStandardMaterial({ color: "#5ac83a", roughness: 0.9 }), cells.length * 2); R.sprout.frustumCulled = false;
  R.cells = cells; E.scene.add(R.sprout);
  // at arabası
  const g = new THREE.Group(); E.scene.add(g); R.cart = g; const M = (c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.95, map: E.noiseTex() });
  const bx = (w, h, d, c, p) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), M(c)); m.position.set(...p); m.castShadow = true; g.add(m); return m; };
  bx(2.2, 0.25, 1.3, "#8a5a30", [0, 0.75, 0]); for (const z of [-0.65, 0.65]) bx(2.2, 0.45, 0.1, "#6a4428", [0, 1.05, z]);
  for (const x of [-0.7, 0.7]) for (const z of [-0.72, 0.72]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.12, 12), M("#3a2a1a")); w.rotation.x = Math.PI / 2; w.position.set(x, 0.42, z); g.add(w); }
  bx(0.9, 0.1, 0.1, "#6a4428", [-1.5, 0.8, 0.3]); bx(0.9, 0.1, 0.1, "#6a4428", [-1.5, 0.8, -0.3]);
  bx(1.3, 0.6, 0.55, "#7a4a28", [-2.4, 1.15, 0]); bx(0.45, 0.55, 0.4, "#7a4a28", [-3.15, 1.6, 0]); bx(0.3, 0.3, 0.42, "#5a3418", [-3.3, 1.95, 0]);
  R.legs = []; for (const x of [-2.9, -1.9]) for (const z of [-0.18, 0.18]) R.legs.push(bx(0.16, 0.85, 0.16, "#6a3e20", [x, 0.43, z]));
}
export function frame(f, E) {
  const X = E.X, sh = shotAt(f), { t, d, f0, f1 } = sh, A = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const C = (p0, l0, v0, p1, l1, v1) => E.camAt(f, [{ f: f0, pos: p0, look: l0, fov: v0 }, { f: f1, pos: p1 || p0, look: l1 || l0, fov: v1 || v0 }], { creep: 0.03 });
  const put = (id, seed, pos, o) => A.push({ id, pos, st: st(seed, o) });
  let cam, light = "day", overlay = null;
  const wk = f < SF("dig") ? 0 : f < SF("wall") ? 0.2 * X.smooth(X.span(f, SF("dig"), SF("wall"))) : 0.2 + 0.8 * X.smooth(X.span(f, SF("wall"), SF("sound") - 8));
  R.V.progress("kuyu", wk); R.V.progress("tarla", f < SF("farm") ? 0 : X.smooth(X.span(f, SF("farm") + 5, SF("night") - 15)));
  // filizler: gece büyür
  const sg = f < SF("night") ? 0 : X.smooth(X.span(f, SF("night") + 10, SF("night") + 70)), m4 = new E.THREE.Matrix4();
  R.cells.forEach(([x, z], i) => { for (let k = 0; k < 2; k++) { const s = Math.max(0.001, sg); m4.compose(new E.THREE.Vector3(x + (k ? 0.18 : -0.18), 0.92 + 0.15 * s, z + (k ? -0.15 : 0.15)), new E.THREE.Quaternion(), new E.THREE.Vector3(s, s, s)); R.sprout.setMatrixAt(i * 2 + k, m4); } });
  R.sprout.instanceMatrix.needsUpdate = true;
  const dusk = f >= SF("night"); if (dusk) light = ["golden", "night", 0.35];
  // araba: köprünün üstünden köye
  const ck = X.smooth(X.span(f, SF("cart"), SF("cta") + 60)), cx = 22 - 11 * ck, dx = Math.abs(cx - 16.2), cy = dx <= 2.5 * 0.9 ? 1.8 : dx <= 4.5 * 0.9 ? 0.9 : 0;
  R.cart.visible = f >= SF("cart"); R.cart.position.set(cx, cy, 0); R.cart.rotation.y = 0;
  R.legs.forEach((l, i) => (l.rotation.z = 0.4 * Math.sin(f / 4 + i * 1.6)));
  const usta = (o, p) => put("usta", 7, p, o), elif = (o, p) => put("elif", 3, p, o), can = (o, p) => put("can", 5, p, o);
  const BAG = { kind: "bag", hand: "r", text: "", col: "#b8c878" };
  if (f >= SF("cart")) { put("baba", 11, [cx + 0.5, cy + 0.55, -0.3], { legs: "sit", face: "happy", arms: "wave", phase: f / 30 }); put("anne", 12, [cx - 0.2, cy + 0.55, 0.35], { legs: "sit", face: "smile", arms: "hang" }); put("kiz", 13, [cx + 0.6, cy + 0.55, 0.4], { legs: "sit", face: "wow", arms: "cheer" }); }
  switch (sh.name) {
    case "hook": elif({ face: "determined", arms: "holdR", prop: BAG, look: 0.3 }, [-1.0, 0, 2.2]); can({ face: "wow", arms: "hang" }, [0.3, 0, 2.4]);
      cam = C([-0.4, 1.5, 6.4], [-0.4, 1.1, 2.2], 46, [-0.4, 1.5, 5.8]); overlay = title("TEMİZ SU\nLAZIM!", 200, 104, "#9ac8ff"); break;
    case "recap": cam = C([8, 9, 12], [16.2, 0.5, 0], 50, [9, 8.5, 11]); overlay = title(t < 100 ? "ÖNCEKİ BÖLÜM:\nKÖPRÜ" : "AYŞE NİNE'NİN\nTOHUMLARI", 200, 86, t < 100 ? "#ffffff" : "#8ae05a"); break;
    case "dig": usta({ face: "determined", arms: Math.floor(t / 9) % 2 ? "up" : "reach", look: -0.3 }, [1.6, 0, 1.4]); can({ face: "happy", arms: "cheer" }, [-1.8, 0, 1.8]);
      cam = C([0, 3.2, 6.0], [0, 0.5, 0], 50, [0.4, 3.0, 5.4]); overlay = title("DERİN BİR\nÇUKUR", 200, 100, "#ffffff"); break;
    case "wall": usta({ face: "determined", arms: "reach", look: -0.5 }, [1.7, 0, 1.2]); elif({ face: "happy", arms: "hold", look: 0.5 }, [-1.7, 0, 1.2]);
      cam = C([2.6, 3.4, 5.4], [0, 1.2, 0], 50, [1.6, 3.2, 5.8]); overlay = title("TAŞ TAŞ\nÖRÜYORUZ", 200, 96, "#ffffff"); break;
    case "sound": usta({ face: "wow", arms: "hang", look: -0.4 }, [1.1, 0, 2.1]); elif({ face: "shock", arms: "hang", look: 0.4 }, [-1.1, 0, 2.1]); can({ face: "wow", arms: "cheer" }, [0, 0, 2.6]);
      cam = C([0, 2.2, 7.4], [0, 1.0, 1.0], 50, [0, 2.1, 6.8]); overlay = title("SU SESİ!", 200, 110, "#9ac8ff"); break;
    case "bucket": elif({ face: t > 30 ? "laugh" : "determined", talk: t > 30 ? E.talk(f) : 0, arms: t > 30 ? "cheer" : "up" }, [-1.5, 0, 1.6]);
      cam = C([-0.4, 1.7, 6.2], [-0.8, 1.2, 1.0], 46, null, null, 43); overlay = both(tag("ELİF"), title("BUZ GİBİ\nTERTEMİZ!", 200, 96, "#9ac8ff")); break;
    case "farm": usta({ face: "happy", arms: "reach", look: 0.3 }, [-11.0, 0, 1.0]); elif({ face: "happy", arms: "hold", prop: BAG }, [-13.8, 0, 1.6]);
      cam = C([-9.0, 5.0, 7.0], [-12.6, 0.3, -1.8], 50, [-9.6, 4.6, 6.4]); overlay = title("İLK TARLA", 200, 104, "#8ae05a"); break;
    case "night": can({ face: "wow", arms: "cheer" }, [-11.4, 0, 1.4]); elif({ face: "shock", arms: "hang", look: 0.4 }, [-13.6, 0, 1.6]);
      cam = C([-11.0, 4.6, 5.2], [-12.6, 0.2, -1.8], 48, [-11.2, 4.2, 4.6]); overlay = title("FİLİZLER\nÇIKTI!", 200, 104, "#8ae05a"); break;
    case "cart": usta({ face: "shock", arms: "hang", look: 0.8 }, [12.6, 0, 3.4]); elif({ face: "wow", arms: "hang", look: 0.8 }, [13.6, 0, 3.0]);
      cam = C([12.0, 6.2, 8.6], [15.8, 0.8, 0.2], 50, [11.8, 5.8, 8.2]); overlay = title("KALABALIK\nBİR AİLE!", 200, 100, "#ffd86a"); break;
    case "cta": cam = C([2, 9, 13], [6, 0.5, 0], 50, [3, 8, 12]); overlay = title("DEVAMI\nYARIN 10:00'DA!", 220, 100, "#ffd86a"); break;
  }
  const o0 = overlay, cta = followCTA(f, meta.anchors[meta.anchors.length - 1], "DEVAMI YARIN 10:00"), bd = badge(3);
  overlay = (g, w, h, x) => { if (o0) o0(g, w, h, x); bd(g, w, h, x); cta(g, w, h, x); };
  const dof = { focus: A.length ? A[0].pos.map((v, i) => (i === 1 ? 1.2 : v)) : cam.look, amount: A.length ? 2 : 0, range: 2.5 };
  return { cam, light, dof, actors: A, fx: [], flash: 0, overlay, focusPt: cam.look };
}
