// Blok Köy 4. bölüm (20:00) — Demir ailesiyle tanışma, onlara ev (ev2); ufukta kara bulutlar. Blok/voksel stili köy dizisi (kurgu), cizgi-short, Türkçe sesli. A/B yok; sonunda "devamı" saati.
import { Village } from "./engine/village.js";
export const meta = { fps: 30, style: "voxel", frames: 1448, anchors: [14, 140, 283, 454, 613, 794, 921, 1068, 1206, 1365] };
const SHOTS = [[0, "hook"], [136, "recap"], [279, "meet"], [450, "zehra"], [609, "plot"], [790, "walls"], [917, "kids"], [1064, "roof"], [1202, "clouds"], [1361, "cta"]];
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
export function build(E) {
  const { THREE } = E;
  R.V = new Village(E, { done: ["ev1", "kulube", "kopru", "kuyu", "tarla"], building: ["ev2"] });
  castAll(E, ["usta", "elif", "can", "baba", "anne", "kiz"]);
  // tarladaki filizler (3. bölümden; büyümüş halde)
  const B = R.V.B, [fx, , fz] = R.V.at("tarla"), sp = [];
  for (let z = -2; z <= 2; z++) for (let x = -4; x <= 4; x++) if (x !== 0) sp.push([fx + x * B, fz + z * B]);
  const SP = new THREE.InstancedMesh(new THREE.BoxGeometry(0.16, 0.3, 0.16), new THREE.MeshStandardMaterial({ color: "#5ac83a", roughness: 0.9 }), sp.length * 2), m4 = new THREE.Matrix4();
  sp.forEach(([x, z], i) => { for (let k = 0; k < 2; k++) { m4.makeTranslation(x + (k ? 0.18 : -0.18), 1.07, z + (k ? -0.15 : 0.15)); SP.setMatrixAt(i * 2 + k, m4); } }); E.scene.add(SP);
  // at arabası (köyde durdu)
  const g = new THREE.Group(); E.scene.add(g); R.cart = g; const M = (c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.95, map: E.noiseTex() });
  const bx = (w, h, d, c, p) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), M(c)); m.position.set(...p); m.castShadow = true; g.add(m); return m; };
  bx(2.2, 0.25, 1.3, "#8a5a30", [0, 0.75, 0]); for (const z of [-0.65, 0.65]) bx(2.2, 0.45, 0.1, "#6a4428", [0, 1.05, z]);
  for (const x of [-0.7, 0.7]) for (const z of [-0.72, 0.72]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.12, 12), M("#3a2a1a")); w.rotation.x = Math.PI / 2; w.position.set(x, 0.42, z); g.add(w); }
  bx(0.9, 0.1, 0.1, "#6a4428", [-1.5, 0.8, 0.3]); bx(0.9, 0.1, 0.1, "#6a4428", [-1.5, 0.8, -0.3]);
  bx(1.3, 0.6, 0.55, "#7a4a28", [-2.4, 1.15, 0]); R.head = new THREE.Group(); g.add(R.head); R.head.position.set(-3.0, 1.45, 0);
  { const h1 = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.55, 0.4), M("#7a4a28")); h1.position.set(-0.15, 0.15, 0); const h2 = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.3, 0.42), M("#5a3418")); h2.position.set(-0.3, 0.5, 0); R.head.add(h1, h2); }
  for (const x of [-2.9, -1.9]) for (const z of [-0.18, 0.18]) bx(0.16, 0.85, 0.16, "#6a3e20", [x, 0.43, z]);
  g.position.set(11, 0, -0.4);
  // eşyalar: arabada sandık ve çuvallar
  bx(0.6, 0.5, 0.5, "#a8743e", [0.4, 1.12, 0]); bx(0.5, 0.45, 0.45, "#d8c890", [-0.5, 1.1, 0.1]);
  // ufukta kara bulutlar (voksel)
  const cg = new THREE.Group(); E.scene.add(cg); R.clouds = cg;
  const cm = new THREE.MeshBasicMaterial({ color: "#2e2c3a", fog: false }), cm2 = new THREE.MeshBasicMaterial({ color: "#45425a", fog: false });
  let s = 7; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 70; i++) { const w = 4 + rnd() * 9, h = 2 + rnd() * 3.5, d = 4 + rnd() * 6, m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), rnd() < 0.5 ? cm : cm2);
    m.position.set(-40 + rnd() * 75, 16 + rnd() * 12, 85 + rnd() * 25); m.userData.noink = true; cg.add(m); }
}
export function frame(f, E) {
  const X = E.X, sh = shotAt(f), { t, d, f0, f1 } = sh, A = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const C = (p0, l0, v0, p1, l1, v1) => E.camAt(f, [{ f: f0, pos: p0, look: l0, fov: v0 }, { f: f1, pos: p1 || p0, look: l1 || l0, fov: v1 || v0 }], { creep: 0.03 });
  const put = (id, seed, pos, o) => A.push({ id, pos, st: st(seed, o) });
  let cam, light = "day", overlay = null;
  // ev2 inşaatı: ip/temel → duvarlar → pencereler → çatı
  const p = f < SF("plot") ? 0 : f < SF("walls") ? 0.1 * X.smooth(X.span(f, SF("plot") + 40, SF("walls"))) : f < SF("kids") ? 0.1 + 0.5 * X.smooth(X.span(f, SF("walls"), SF("kids") - 6)) :
    f < SF("roof") ? 0.6 + 0.2 * X.smooth(X.span(f, SF("kids"), SF("roof") - 6)) : 0.8 + 0.2 * X.smooth(X.span(f, SF("roof"), SF("roof") + 80));
  R.V.progress("ev2", p);
  R.head.rotation.z = 0.08 * Math.sin(f / 22);
  R.clouds.visible = f >= SF("clouds"); R.clouds.position.x = 0.02 * (f - SF("clouds"));
  if (f >= SF("roof")) light = ["day", "golden", Math.min(0.9, X.span(f, SF("roof"), SF("clouds")) * 0.9)];
  if (f >= SF("clouds")) light = "golden";
  const [hx, , hz] = R.V.at("ev2"), fz = hz + 3.4; // ev2 önü
  const usta = (o, p) => put("usta", 7, p, o), elif = (o, p) => put("elif", 3, p, o), can = (o, p) => put("can", 5, p, o);
  const baba = (o, p) => put("baba", 11, p, o), anne = (o, p) => put("anne", 12, p, o), kiz = (o, p) => put("kiz", 13, p, o);
  const PL = { kind: "bag", hand: "r", text: "", col: "#b8864e" };
  switch (sh.name) {
    case "hook": baba({ face: "happy", arms: "wave", phase: f / 30 }, [9.5, 0, 1.9]); anne({ face: "smile", arms: "hang", look: -0.2 }, [10.4, 0, 1.9]); kiz({ face: "wow", arms: "cheer" }, [11.2, 0, 2.3]);
      cam = C([10.3, 1.6, 8.4], [10.3, 1.1, 1.6], 46, [10.3, 1.5, 7.8]); overlay = title("YENİ\nKOMŞULAR!", 200, 104, "#ffd86a"); break;
    case "recap": cam = C([4, 9, 13], [7, 0.5, 0], 50, [5, 8.5, 12]); overlay = title(t < 90 ? "ÖNCEKİ BÖLÜM:\nİLK KUYU" : "KÖPRÜDEN\nGELEN AİLE", 200, 86, t < 90 ? "#ffffff" : "#ffd86a"); break;
    case "meet": baba({ face: "happy", arms: "hang", look: 0.2 }, [9.5, 0, 1.9]); anne({ face: "smile", arms: "hang" }, [10.4, 0, 1.9]); kiz({ face: "grin", arms: "wave", phase: f / 30 }, [11.2, 0, 2.3]);
      cam = C([10.4, 1.5, 7.2], [10.3, 1.1, 1.8], 48, [10.2, 1.5, 7.6]); overlay = title(t < 60 ? "HASAN" : t < 110 ? "ZEHRA" : "VE ECE", 200, 110, t < 60 ? "#ff9a8a" : t < 110 ? "#ffd86a" : "#ffb0c8"); break;
    case "zehra": anne({ face: "happy", talk: E.talk(f), arms: t > 60 ? "cheer" : "hold" }, [10.3, 0, 1.9]); kiz({ face: "happy", arms: "hang", look: -0.4 }, [11.2, 0, 2.3]);
      cam = C([10.5, 1.65, 5.6], [10.5, 1.35, 1.9], 44, null, null, 41); overlay = both(tag("ZEHRA"), title("FIRINCI\nZEHRA!", 200, 100, "#ffd86a")); break;
    case "plot": usta({ face: "determined", arms: t < 80 ? "point" : "reach", look: -0.4 }, [hx - 1.0, 0, fz]); elif({ face: "happy", arms: "hold", prop: { kind: "paper", hand: "r" } }, [hx + 1.0, 0, fz]);
      cam = C([hx + 0.6, 3.6, fz + 6.0], [hx, 0.8, fz - 1.4], 50, [hx + 0.2, 3.4, fz + 5.4]); overlay = title("YENİ EVİN\nARSASI", 200, 100, "#ffffff"); break;
    case "walls": usta({ face: "determined", arms: "reach", look: -0.5 }, [hx - 1.6, 0, fz - 0.4]); baba({ face: "determined", arms: "hold", prop: PL }, [hx + 0.2, 0, fz + 0.2]); elif({ face: "happy", arms: "reach", look: -0.4 }, [hx + 1.8, 0, fz - 0.4]);
      cam = C([hx + 2.4, 3.6, fz + 6.0], [hx, 1.3, hz + 0.8], 52, [hx + 1.2, 3.3, fz + 6.4]); overlay = title("BLOK BLOK\nDUVARLAR", 200, 98, "#ffd86a"); break;
    case "kids": can({ face: "happy", arms: "reach", look: -0.3 }, [hx - 0.7, 0, fz - 0.4]); kiz({ face: "grin", arms: "reach", look: -0.3 }, [hx + 0.7, 0, fz - 0.4]);
      cam = C([hx, 1.5, fz + 4.2], [hx, 1.1, fz - 1.0], 46, [hx, 1.6, fz + 3.6]); overlay = title("İKİ\nPENCERE!", 200, 104, "#9ac8ff"); break;
    case "roof": { const done = t > d * 0.55;
      usta({ face: done ? "laugh" : "determined", arms: done ? "cheer" : "up" }, [hx - 1.7, 0, fz + 0.3]); baba({ face: done ? "laugh" : "happy", arms: done ? "cheer" : "hang" }, [hx - 0.6, 0, fz + 0.6]);
      anne({ face: done ? "laugh" : "wow", arms: done ? "cheer" : "hang" }, [hx + 0.5, 0, fz + 0.6]); kiz({ face: "wow", arms: "cheer" }, [hx + 1.3, 0, fz + 1.0]); can({ face: "grin", arms: "cheer" }, [hx - 1.0, 0, fz + 1.4]);
      cam = C([hx, 2.6, fz + 7.6], [hx, 2.0, hz + 0.4], 54, [hx, 2.4, fz + 7.0]); overlay = title(done ? "EV HAZIR!" : "ÇATI\nKAPANIYOR", 200, done ? 110 : 96, done ? "#8ae05a" : "#ffffff"); } break;
    case "clouds": { const k = t < 55 ? 0 : 1;
      usta({ face: "think", arms: "chin", look: 0 }, [hx - 0.6, 0, fz + 0.6]); elif({ face: "shock", arms: "hang" }, [hx + 0.6, 0, fz + 0.6]);
      cam = t < 55 ? C([hx, 1.5, fz + 5.0], [hx, 1.25, fz + 0.6], 46, [hx, 1.5, fz + 4.6]) : E.camAt(f, [{ f: f0 + 55, pos: [hx + 0.3, 2.0, fz - 0.6], look: [hx - 2, 14, 100], fov: 56 }, { f: f1, pos: [hx + 0.3, 2.1, fz - 0.5], look: [hx - 6, 18, 100], fov: 52 }], { creep: 0.02 });
      overlay = title(k < 0.5 ? "AMA..." : "KARA\nBULUTLAR!", 200, 104, k < 0.5 ? "#ffffff" : "#b8b8d8"); } break;
    case "cta": cam = C([12, 8, 14], [6, 1, -2], 52, [13, 7.4, 13]); overlay = title("DEVAMI\nYARIN 10:00'DA!", 220, 100, "#ffd86a"); break;
  }
  const o0 = overlay, cta = followCTA(f, meta.anchors[meta.anchors.length - 1], "DEVAMI YARIN 10:00"), bd = badge(4);
  overlay = (g, w, h, x) => { if (o0) o0(g, w, h, x); bd(g, w, h, x); cta(g, w, h, x); };
  const dof = { focus: A.length ? A[0].pos.map((v, i) => (i === 1 ? 1.2 : v)) : cam.look, amount: A.length && sh.name !== "clouds" ? 2 : 0, range: 2.5 };
  return { cam, light, dof, actors: A, fx: [], flash: 0, overlay, focusPt: cam.look };
}
