// Blok Köy 9. bölüm (15:00) — Kemal Usta'nın sürprizi: kuyunun çevresine dört fener (fener1–4), ilk ortak köy akşamı; Zehra fazla ekmeği kime satacağını düşünür. Blok/voksel stili köy dizisi (kurgu), cizgi-short, Türkçe sesli. A/B yok; sonunda "devamı" saati.
import { Village } from "./engine/village.js";
export const meta = { fps: 30, style: "voxel", frames: 1596, anchors: [14, 174, 346, 459, 607, 750, 901, 1010, 1167, 1335, 1522] };
const SHOTS = [[0, "hook"], [170, "recap"], [342, "stakes"], [455, "posts"], [603, "lamps"], [746, "light"], [897, "glow"], [1006, "bread"], [1163, "ayse"], [1331, "zehra"], [1518, "cta"]];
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
};
const castAll = (E, ids) => ids.forEach((id) => E.actor(id, CAST[id]));
// kamp ateşi / fener: ışıklı blok + nokta ışık
const glowBlock = (E, THREE, pos, s = 0.35, col = "#ffb040", I = 6, dist = 8) => { const m = new THREE.Mesh(new THREE.BoxGeometry(s, s, s), new THREE.MeshStandardMaterial({ color: col, emissive: new THREE.Color(col), emissiveIntensity: 1.6 })); m.position.set(...pos); E.scene.add(m); const l = new THREE.PointLight(new THREE.Color(col), I, dist, 1.4); l.position.set(pos[0], pos[1] + 0.4, pos[2]); E.scene.add(l); return { m, l }; };
const FEN = ["fener1", "fener2", "fener3", "fener4"], LIT = [845, 856, 872, 884];
export function build(E) {
  const { THREE } = E;
  R.V = new Village(E, { done: ["ev1", "kulube", "kopru", "kuyu", "tarla", "ev2", "firin"], building: FEN });
  castAll(E, ["usta", "elif", "can", "baba", "anne", "kiz", "ayse"]);
  // tarladaki filizler
  const B = R.V.B, [fx, , fz] = R.V.at("tarla"), sp = [];
  for (let z = -2; z <= 2; z++) for (let x = -4; x <= 4; x++) if (x !== 0) sp.push([fx + x * B, fz + z * B]);
  const SP = new THREE.InstancedMesh(new THREE.BoxGeometry(0.16, 0.3, 0.16), new THREE.MeshStandardMaterial({ color: "#5ac83a", roughness: 0.9 }), sp.length * 2), m4 = new THREE.Matrix4();
  sp.forEach(([x, z], i) => { for (let k = 0; k < 2; k++) { m4.makeTranslation(x + (k ? 0.18 : -0.18), 1.07, z + (k ? -0.15 : 0.15)); SP.setMatrixAt(i * 2 + k, m4); } }); E.scene.add(SP);
  // kazıklar (zemindeki ilk blok; direkler bunun üstüne çıkar)
  R.stakes = FEN.map((id) => { const [x, , z] = R.V.at(id), m = new THREE.Mesh(new THREE.BoxGeometry(B, B, B), R.V.mats.log || R.V.mats.planks); m.position.set(x, B / 2, z); m.castShadow = true; m.visible = false; E.scene.add(m); return m; });
  // fener ışıkları (tek tek yanar)
  R.lights = FEN.map((id) => { const [x, , z] = R.V.at(id), l = new THREE.PointLight(new THREE.Color("#ffc060"), 0, 11, 1.3); l.position.set(x, 4.3, z); E.scene.add(l); return l; });
  // fırının bacasından ince duman
  R.puffs = []; for (let i = 0; i < 6; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.5, 0.5), new THREE.MeshStandardMaterial({ color: "#e4e4e8", emissive: new THREE.Color("#6a6a70"), roughness: 1, transparent: true, opacity: 0.6, depthWrite: false })); E.scene.add(m); R.puffs.push(m); }
}
export function frame(f, E) {
  const X = E.X, sh = shotAt(f), { t, d, f0, f1 } = sh, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const C = (p0, l0, v0, p1, l1, v1) => E.camAt(f, [{ f: f0, pos: p0, look: l0, fov: v0 }, { f: f1, pos: p1 || p0, look: l1 || l0, fov: v1 || v0 }], { creep: 0.03 });
  const put = (id, seed, pos, o, yaw) => A.push({ id, pos, st: st(seed, o), ...(yaw !== undefined ? { yaw } : {}) });
  let cam, light = "golden", overlay = null;
  // fenerler: kazık (1 blok) → direk (3 blok) → fener taşı (4. blok)
  const K0 = SF("stakes"), P0 = SF("posts"), L0 = SF("lamps");
  FEN.forEach((id, i) => { let p = 0;
    if (f >= L0 + 20 + i * 25) p = 1; else if (f >= P0) p = 0.75 * X.smooth(X.span(f, P0 + 15 + i * 8, L0 - 30 + i * 4));
    R.V.progress(id, f < SF("recap") ? 0 : p); R.stakes[i].visible = f >= K0 + 25 + i * 18 || f < SF("recap"); });
  R.lights.forEach((l, i) => (l.intensity = f >= LIT[i] ? 7 * Math.min(1, (f - LIT[i]) / 6) * (1 + 0.04 * Math.sin(f / 4 + i)) : 0));
  const G0 = SF("light");
  if (f >= G0) light = ["golden", "night", 0.45 * X.smooth(X.span(f, G0, SF("glow") + 20))];
  // duman
  const ch = [-3.6, 8.1, 2.7];
  R.puffs.forEach((m, i) => { const ph = ((f + i * 23) % 140) / 140; m.position.set(ch[0] + ph * 2.0, ch[1] + 0.3 + ph * 3.8, ch[2] - ph * 0.4); m.scale.setScalar(0.5 + ph * 1.1); m.material.opacity = 0.6 * (1 - ph); });
  const usta = (o, p, y) => put("usta", 7, p, o, y), elif = (o, p, y) => put("elif", 3, p, o, y), can = (o, p, y) => put("can", 5, p, o, y);
  const baba = (o, p, y) => put("baba", 11, p, o, y), anne = (o, p, y) => put("anne", 12, p, o, y), kiz = (o, p, y) => put("kiz", 13, p, o, y), ayse = (o, p, y) => put("ayse", 17, p, o, y);
  const PAP = { kind: "paper", hand: "r" }, LOG = { kind: "bag", hand: "r", text: "", col: "#6a4a2a" }, LAMP = { kind: "bag", hand: "r", text: "", col: "#ffc860" }, BREAD = { kind: "bag", hand: "r", text: "", col: "#d89a4a" }, BASKET = { kind: "bag", hand: "r", text: "", col: "#a8783a" };
  switch (sh.name) {
    case "hook": usta({ face: "laugh", arms: t < 80 ? "hold" : "point", prop: t < 80 ? PAP : undefined }, [0.9, 0, 3.4], -0.2);
      cam = C([1.0, 1.6, 8.2], [0.6, 1.3, 3.0], 48, [0.9, 1.7, 7.4]); overlay = title(t < 80 ? "KEMAL USTA'NIN\nSÜRPRİZİ" : "DÖRT\nFENER!", 200, t < 80 ? 88 : 110, "#ffd86a"); break;
    case "recap": cam = C([3, 9, 17], [-2, 1, 3], 52, [2.4, 8.4, 15.6]); overlay = title(t < 90 ? "ÖNCEKİ BÖLÜM:\nİLK EKMEK" : "İLK KÖY\nAKŞAMI", 200, 88, t < 90 ? "#ffffff" : "#ffd86a"); break;
    case "stakes": usta({ face: "determined", arms: t % 36 < 18 ? "up" : "reach", look: -0.3 }, [3.8, 0, 2.3], -0.9);
      cam = C([2.4, 1.7, 7.6], [3.1, 0.9, 2.6], 48, [2.3, 1.8, 7.1]); overlay = title("DÖRT\nKAZIK", 200, 104, "#ffffff"); break;
    case "posts": elif({ face: "happy", arms: "up" }, [3.65, 0, 3.4], -0.5); baba({ face: "determined", arms: "hold", prop: LOG }, [1.75, 0, 3.5], 0.5);
      cam = C([2.7, 1.9, 8.8], [2.7, 1.5, 2.8], 50, [2.7, 2.0, 8.2]); overlay = title("DİREKLER\nYÜKSELİYOR", 200, 96, "#ffffff"); break;
    case "lamps": can({ face: "grin", arms: t % 50 < 30 ? "up" : "hold", prop: t % 50 < 30 ? undefined : LAMP }, [1.7, 0, 3.4], -0.4);
      cam = C([2.1, 2.0, 8.8], [2.3, 1.8, 2.8], 54, [2.1, 2.3, 8.4], [2.3, 2.1, 2.8]); overlay = title("FENER\nTAŞLARI", 200, 104, "#ffd86a"); break;
    case "light": { const n = LIT.filter((x) => f >= x).length;
      cam = C([0, 9.0, 15.5], [0, 1.6, 0.2], 56, [0, 8.4, 14.6]); overlay = title(n ? ["BİR!", "İKİ!", "ÜÇ!", "DÖRT!"][n - 1] : "GÜN\nBATIYOR", 200, 110, n ? "#ffd86a" : "#ffffff");
      if (n) FX.push({ kind: "sparkle", pos: [...R.V.at(FEN[n - 1], 4.6)], size: 1.4, t: Math.min(1, (f - LIT[n - 1]) / 20) }); } break;
    case "glow": usta({ face: "laugh", arms: "cheer" }, [-0.8, 0, 2.6], 0.2); elif({ face: "wow", arms: "cheer" }, [0.8, 0, 2.6], -0.2);
      cam = C([0, 2.1, 8.0], [0, 1.6, 1.6], 52, [0, 2.3, 7.4]); overlay = title("ALTIN\nMEYDAN!", 200, 108, "#ffd86a"); break;
    case "bread": anne({ face: "laugh", arms: "present", prop: BREAD }, [0, 0, 2.9]); baba({ face: "happy", arms: "cheer" }, [-1.25, 0, 2.5], 0.4); elif({ face: "happy", arms: "reach" }, [1.25, 0, 2.5], -0.4); can({ face: "grin", arms: "cheer" }, [0.7, 0, 3.7], -0.3);
      cam = C([0, 2.3, 8.4], [0, 1.2, 2.6], 52, [0, 2.2, 7.8]); overlay = title("İLK ORTAK\nSOFRA!", 200, 100, "#ffd86a"); break;
    case "ayse": ayse({ face: "smile", talk: E.talk(f), arms: t % 80 < 40 ? "point" : "wave" }, [0, 0, 2.3]); can({ face: "laugh", arms: "cheer" }, [-0.95, 0, 3.2], 0.5); kiz({ face: "laugh", arms: "cheer" }, [0.95, 0, 3.2], -0.5);
      cam = C([0, 1.5, 7.6], [0, 1.2, 2.6], 48, [0, 1.4, 7.0]); overlay = both(tag("AYŞE NİNE"), title("ESKİ BİR\nMASAL", 200, 100, "#ffffff")); break;
    case "zehra": anne({ face: t < 60 ? "think" : "nervous", talk: t > 60 ? E.talk(f) : 0, arms: t < 60 ? "hold" : "chin", prop: t < 60 ? BASKET : undefined }, [0.4, 0, 3.0], -0.15);
      cam = C([0.4, 1.5, 7.6], [0.4, 1.3, 3.0], 46, null, null, 42); overlay = both(tag("ZEHRA"), title(t < 60 ? "AMA..." : "KİME\nSATACAĞIZ?", 200, 104, t < 60 ? "#ffffff" : "#ff9a8a")); break;
    case "cta": light = ["golden", "night", 0.45]; cam = C([4, 8, 18], [-1, 1, 2], 52, [3, 7.4, 17]); overlay = title("DEVAMI\nSAAT 20:00'DE!", 220, 100, "#ffd86a"); break;
  }
  const o0 = overlay, cta = followCTA(f, meta.anchors[meta.anchors.length - 1], "DEVAMI BUGÜN 20:00"), bd = badge(9);
  overlay = (g, w, h, x) => { if (o0) o0(g, w, h, x); bd(g, w, h, x); cta(g, w, h, x); };
  const dof = { focus: A.length ? A[0].pos.map((v, i) => (i === 1 ? 1.2 : v)) : cam.look, amount: A.length ? 2 : 0, range: 2.5 };
  return { cam, light, dof, actors: A, fx: FX, flash: 0, overlay, focusPt: cam.look };
}
