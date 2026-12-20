// Blok Köy 1. bölüm (20:00) — boş çayır, ilk ev. Blok/voksel stili köy dizisi (kurgu), cizgi-short, Türkçe sesli. A/B yok; sonunda "devamı" saati.
import { Village } from "./engine/village.js";
export const meta = { fps: 30, style: "voxel", frames: 1461, anchors: [14, 158, 344, 486, 587, 737, 862, 1018, 1140, 1274, 1379] };
const SHOTS = [[0, "hook"], [154, "plan"], [340, "site"], [482, "chop"], [583, "floor"], [733, "walls"], [858, "roof"], [1014, "evening"], [1136, "light"], [1270, "who"], [1375, "cta"]];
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
const TREE = "agac-2_-8";
export function build(E) {
  const { THREE } = E;
  R.V = new Village(E, { done: [], building: ["ev1"] });
  castAll(E, ["usta", "elif", "can"]);
  R.fire = glowBlock(E, THREE, [-3.6, 0.18, 0.9], 0.36, "#ff9a30", 0, 7);
  R.far = glowBlock(E, THREE, [22.5, 1.3, -1.2], 0.6, "#ffd070", 0, 14);
  // ateşin etrafındaki kütükler
  R.logs = []; for (const [x, z, r] of [[-4.6, 0.9, 0], [-2.6, 0.9, 0], [-3.6, 1.9, Math.PI / 2]]) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.35, 0.4), new THREE.MeshStandardMaterial({ color: "#6b4a2a", roughness: 1 })); m.position.set(x, 0.17, z); m.rotation.y = r; E.scene.add(m); R.logs.push(m); }
}
export function frame(f, E) {
  const X = E.X, sh = shotAt(f), { t, d, f0, f1 } = sh, A = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const C = (p0, l0, v0, p1, l1, v1) => E.camAt(f, [{ f: f0, pos: p0, look: l0, fov: v0 }, { f: f1, pos: p1 || p0, look: l1 || l0, fov: v1 || v0 }], { creep: 0.03 });
  const put = (id, seed, pos, o) => A.push({ id, pos, st: st(seed, o) });
  let cam, light = "day", overlay = null;
  // inşaat ilerlemesi (ev1) ve ağaç
  const pr = f < SF("floor") ? 0 : f < SF("walls") ? 0.2 * X.smooth(X.span(f, SF("floor") + 10, SF("walls") - 5)) : f < SF("roof") ? 0.2 + 0.45 * X.smooth(X.span(f, SF("walls"), SF("roof") - 5)) : 0.65 + 0.35 * X.smooth(X.span(f, SF("roof"), SF("roof") + 90));
  R.V.progress("ev1", pr);
  if (f >= SF("chop") + 55) R.V.chop(TREE, 1); else R.V.progress(TREE, 1);
  const night = f >= SF("evening"), nk = X.smooth(X.span(f, SF("evening"), SF("evening") + 60));
  R.fire.l.intensity = night ? 7 * nk : 0; R.fire.m.visible = night; R.logs.forEach((m) => (m.visible = night));
  R.far.l.intensity = f >= SF("light") + 10 ? 10 : 0; R.far.m.visible = f >= SF("light") + 10;
  if (night) light = ["golden", "night", Math.min(1, 0.35 + nk * 0.45)];
  const usta = (o, p = [-6.2, 0, 1.4]) => put("usta", 7, p, o), elif = (o, p = [-5.0, 0, 1.7]) => put("elif", 3, p, o), can = (o, p = [-3.9, 0, 1.5]) => put("can", 5, p, o);
  switch (sh.name) {
    case "hook": cam = C([2, 20, 30], [-3, 0, -2], 50, [1, 15, 23], null, 48); overlay = title(t < 70 ? "BLOK KÖY" : "SIFIRDAN\nBİR KÖY!", 200, t < 70 ? 120 : 100, t < 70 ? "#8ae05a" : "#ffffff"); break;
    case "plan": usta({ face: "happy", arms: "hang", look: 0.2 }); elif({ face: "grin", arms: "hold", prop: { kind: "paper", hand: "r" } }); can({ face: "wow", arms: "cheer" });
      cam = C([-5.0, 1.8, 8.0], [-5.0, 1.1, 1.6], 46, [-5.0, 1.7, 7.4]); overlay = title("HER BÖLÜM\nKÖY BÜYÜYOR", 200, 86, "#ffd86a"); break;
    case "site": usta({ face: "talk", talk: E.talk(f), arms: "point", look: 0.6 }); elif({ face: "happy", arms: "hang", look: 0.6 });
      cam = C([-5.4, 1.7, 5.0], [-5.6, 1.3, 1.5], 44, null, null, 41); overlay = both(tag("KEMAL USTA"), title("NEHRİN KIYISI", 200, 92, "#ffffff")); break;
    case "chop": { const hit = t < 55; elif({ face: hit ? "determined" : "happy", arms: hit ? (Math.floor(t / 8) % 2 ? "up" : "point") : "cheer", look: 0.5 }, [-3.3, 0, -6.4]);
      cam = C([1.0, 2.6, 0.2], [-2.2, 2.0, -7.0], 50, [0.6, 2.4, -0.4]); overlay = title(hit ? "AĞAÇ\nKESİMİ" : "KÜTÜKLER\nHAZIR!", 200, 96, hit ? "#ffffff" : "#8ae05a"); } break;
    case "floor": elif({ face: "determined", arms: "reach", look: -0.4 }, [-3.0, 0, -1.0]);
      cam = C([-2.0, 6.5, 5.5], [-5.4, 0.3, -3.6], 50, [-2.6, 6.0, 5.0]); overlay = title("TEMEL\nATILIYOR", 200, 96, "#ffffff"); break;
    case "walls": usta({ face: "determined", arms: "reach", look: -0.6 }, [-2.4, 0, -2.6]); elif({ face: "happy", arms: "hold", look: -0.3 }, [-4.2, 0, 0.6]);
      cam = C([0.6, 4.6, 5.0], [-5.4, 1.4, -3.6], 52, [-0.6, 4.2, 6.0]); overlay = title("BLOK BLOK!", 200, 110, "#ffd86a"); break;
    case "roof": { const talk = t > d * 0.55; usta({ face: talk ? "laugh" : "determined", talk: talk ? E.talk(f) : 0, arms: talk ? "cheer" : "up" }, [-6.2, 0, 1.0]); elif({ face: "grin", arms: "cheer" }, [-4.4, 0, 1.3]); can({ face: "wow", arms: "cheer" }, [-3.3, 0, 1.1]);
      cam = C([-5.0, 2.8, 8.0], [-5.2, 2.0, -2.0], 54, [-5.0, 2.6, 7.4]); overlay = talk ? both(tag("KEMAL USTA"), title("İLK EV\nHAZIR!", 200, 104, "#8ae05a")) : title("ÇATI\nKAPANIYOR", 200, 96, "#ffffff"); } break;
    case "evening": usta({ face: "happy", arms: "hang", legs: "sit", look: 0.4 }, [-4.6, 0, 0.9]); elif({ face: "happy", arms: "hang", legs: "sit", look: -0.4 }, [-2.6, 0, 0.9]); can({ face: "sleep", arms: "hang", legs: "sit" }, [-3.6, 0, 1.9]);
      cam = C([-3.6, 2.6, 7.8], [-3.6, 0.7, 0.9], 50, [-3.6, 2.4, 7.0]); overlay = title("İLK AKŞAM", 200, 100, "#ffd86a"); break;
    case "light": cam = C([1.0, 2.2, 1.0], [22.5, 1.2, -1.2], 26, null, null, 18); overlay = title("KARŞI KIYIDA\nBİR IŞIK!", 200, 92, "#ffd86a"); break;
    case "who": elif({ face: "shock", arms: "hang", look: 0.8 }, [-2.6, 0, 1.0]); usta({ face: "think", arms: "chin", look: 0.8 }, [-4.0, 0, 1.0]);
      cam = C([-3.3, 1.8, 6.4], [-3.3, 1.2, 1.0], 46, null, null, 43); overlay = title("KİM\nOLABİLİR?", 200, 100, "#ffffff"); break;
    case "cta": cam = C([-1, 9, 12], [-4.5, 0.5, -1.5], 50, [0, 8, 10.5]); overlay = title("DEVAMI\nYARIN 10:00'DA!", 220, 100, "#ffd86a"); break;
  }
  const o0 = overlay, cta = followCTA(f, meta.anchors[meta.anchors.length - 1], "DEVAMI YARIN 10:00"), bd = badge(1);
  overlay = (g, w, h, x) => { if (o0) o0(g, w, h, x); bd(g, w, h, x); cta(g, w, h, x); };
  const dof = { focus: A.length ? A[0].pos.map((v, i) => (i === 1 ? 1.2 : v)) : cam.look, amount: A.length ? 2 : 0, range: 2.5 };
  return { cam, light, dof, actors: A, fx: [], flash: 0, overlay, focusPt: cam.look };
}
