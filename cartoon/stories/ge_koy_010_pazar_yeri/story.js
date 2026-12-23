// Blok Köy 10. bölüm (20:00) — fırının karşısına üç tezgâhlı pazar yeri (pazar): direkler, tezgâhlar, kırmızı-sarı-mavi tenteler; alıcı yok, ama nehirden ışıklı bir sal gelir. Blok/voksel stili köy dizisi (kurgu), cizgi-short, Türkçe sesli. A/B yok; sonunda "devamı" saati.
import { Village } from "./engine/village.js";
export const meta = { fps: 30, style: "voxel", frames: 1557, anchors: [14, 148, 347, 472, 585, 668, 806, 889, 980, 1196, 1306, 1475] };
const SHOTS = [[0, "hook"], [144, "recap"], [343, "plan"], [468, "posts"], [581, "counters"], [664, "colors"], [802, "canopy"], [885, "bread"], [976, "goods"], [1192, "nobuyer"], [1302, "raft"], [1471, "cta"]];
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
const FEN = ["fener1", "fener2", "fener3", "fener4"];
export function build(E) {
  const { THREE } = E;
  R.V = new Village(E, { done: ["ev1", "kulube", "kopru", "kuyu", "tarla", "ev2", "firin", ...FEN], building: ["pazar"] });
  castAll(E, ["usta", "elif", "can", "baba", "anne", "kiz", "ayse"]);
  const B = R.V.B;
  // fener direklerinin altındaki kütük kazıklar (9. bölümden)
  FEN.forEach((id) => { const [x, , z] = R.V.at(id), m = new THREE.Mesh(new THREE.BoxGeometry(B, B, B), R.V.mats.log); m.position.set(x, B / 2, z); m.castShadow = true; E.scene.add(m); });
  R.lamps = FEN.map((id) => { const [x, , z] = R.V.at(id), l = new THREE.PointLight(new THREE.Color("#ffc060"), 0, 11, 1.3); l.position.set(x, 4.3, z); E.scene.add(l); return l; });
  // pazar inşaat oranları (kat kat)
  const PB = R.V.blocks.filter((b) => b[4] === "pazar"), n = PB[0][6]; R.pr = (y) => PB.filter((b) => b[1] <= y).length / n;
  // tarladaki filizler
  const [fx, , fz] = R.V.at("tarla"), sp = [];
  for (let z = -2; z <= 2; z++) for (let x = -4; x <= 4; x++) if (x !== 0) sp.push([fx + x * B, fz + z * B]);
  const SP = new THREE.InstancedMesh(new THREE.BoxGeometry(0.16, 0.3, 0.16), new THREE.MeshStandardMaterial({ color: "#5ac83a", roughness: 0.9 }), sp.length * 2), m4 = new THREE.Matrix4();
  sp.forEach(([x, z], i) => { for (let k = 0; k < 2; k++) { m4.makeTranslation(x + (k ? 0.18 : -0.18), 1.07, z + (k ? -0.15 : 0.15)); SP.setMatrixAt(i * 2 + k, m4); } }); E.scene.add(SP);
  // tezgâh üstü mallar: ekmek (sarı), yeşillik (kırmızı), tohum keseleri (mavi)
  const [px, , pz] = R.V.at("pazar"), top = B + 0.01, mk = (col, w, h, d) => new THREE.MeshStandardMaterial({ color: col, roughness: 0.9 });
  const goods = (cx, col, w, h, dd, k) => Array.from({ length: k }, (_, i) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, dd), mk(col)); m.position.set(cx - 0.6 + i * (1.2 / (k - 1)), top + h / 2, pz + B - 0.05); m.castShadow = true; m.visible = false; E.scene.add(m); return m; });
  R.bread = goods(px, "#d89a4a", 0.32, 0.2, 0.22, 4); R.greens = goods(px - 3 * B, "#4ab83a", 0.22, 0.3, 0.22, 4); R.seeds = goods(px + 3 * B, "#c8a868", 0.26, 0.28, 0.26, 3);
  // nehirden gelen sal (fenerli)
  const raft = new THREE.Group(), pl = new THREE.MeshStandardMaterial({ color: "#8a6238", roughness: 0.95 });
  for (let i = 0; i < 4; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.3, 2.4), pl); m.position.set(-0.75 + i * 0.5, 0.1, 0); m.castShadow = true; raft.add(m); }
  const pole = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.6, 0.14), pl); pole.position.set(0, 0.9, 0.6); raft.add(pole);
  const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.34, 0.34), new THREE.MeshStandardMaterial({ color: "#ffc860", emissive: new THREE.Color("#ffb040"), emissiveIntensity: 1.8 })); lamp.position.set(0, 1.8, 0.6); raft.add(lamp);
  const box = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.5, 0.6), new THREE.MeshStandardMaterial({ color: "#6a4a2a", roughness: 0.95 })); box.position.set(0.3, 0.5, -0.5); raft.add(box);
  const rl = new THREE.PointLight(new THREE.Color("#ffb040"), 5, 9, 1.3); rl.position.set(0, 2.2, 0.6); raft.add(rl);
  raft.position.set(16.2, 0, -40); E.scene.add(raft); R.raft = raft;
}
export function frame(f, E) {
  const X = E.X, sh = shotAt(f), { t, d, f0, f1 } = sh, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const C = (p0, l0, v0, p1, l1, v1) => E.camAt(f, [{ f: f0, pos: p0, look: l0, fov: v0 }, { f: f1, pos: p1 || p0, look: l1 || l0, fov: v1 || v0 }], { creep: 0.03 });
  const put = (id, seed, pos, o, yaw) => A.push({ id, pos, st: st(seed, o), ...(yaw !== undefined ? { yaw } : {}) });
  let cam, light = "day", overlay = null;
  // pazar inşaatı: direk dipleri + tezgâhlar → direk üstleri → tenteler
  const s = (a, b) => X.smooth(X.span(f, a, b)), P0 = SF("posts"), Q0 = SF("counters"), T0 = SF("canopy");
  const p = f < P0 ? 0 : f < Q0 ? R.pr(1) * s(P0 + 15, Q0 - 5) : f < T0 ? R.pr(1) + (R.pr(2) - R.pr(1)) * s(Q0 + 5, SF("colors") + 40) : R.pr(2) + (1 - R.pr(2)) * s(T0 + 5, T0 + 75); // y0 direk dipleri+tezgâh, y1–2 direkler, y3 tente
  R.V.progress("pazar", f < SF("recap") ? 1 : p);
  const B0 = SF("bread"), G0 = SF("goods"), hook = f < SF("recap");
  R.bread.forEach((m, i) => (m.visible = hook || f >= B0 + 20 + i * 14)); R.greens.forEach((m, i) => (m.visible = hook || f >= G0 + 30 + i * 12)); R.seeds.forEach((m, i) => (m.visible = hook || f >= G0 + 130 + i * 12));
  const N0 = SF("nobuyer"), RF = SF("raft");
  if (f >= N0) light = ["day", "golden", Math.min(1, X.span(f, N0, N0 + 60))];
  if (f >= RF) light = ["golden", "night", 0.4 * X.smooth(X.span(f, RF, RF + 70))];
  R.lamps.forEach((l, i) => (l.intensity = f >= RF ? 6 * X.span(f, RF + 20, RF + 60) : 0));
  R.raft.position.z = f < RF ? -40 : -24 + 12 * X.span(f, RF, meta.frames); R.raft.rotation.y = 0.08 * Math.sin(f / 25); R.raft.position.y = 0.03 * Math.sin(f / 9);
  const [px, , pz] = R.V.at("pazar"), fr = pz + 2.0;
  const usta = (o, p, y) => put("usta", 7, p, o, y), elif = (o, p, y) => put("elif", 3, p, o, y), can = (o, p, y) => put("can", 5, p, o, y);
  const baba = (o, p, y) => put("baba", 11, p, o, y), anne = (o, p, y) => put("anne", 12, p, o, y), kiz = (o, p, y) => put("kiz", 13, p, o, y), ayse = (o, p, y) => put("ayse", 17, p, o, y);
  const PAP = { kind: "paper", hand: "r" }, BREAD = { kind: "bag", hand: "r", text: "", col: "#d89a4a" }, GRN = { kind: "bag", hand: "r", text: "", col: "#4ab83a" }, SEED = { kind: "bag", hand: "r", text: "", col: "#c8a868" }, LOG = { kind: "bag", hand: "r", text: "", col: "#6a4a2a" };
  switch (sh.name) {
    case "hook": anne({ face: "laugh", arms: "present", prop: BREAD }, [px, 0, fr]); kiz({ face: "grin", arms: "cheer" }, [px + 1.0, 0, fr + 0.4], -0.4);
      cam = C([px, 2.3, fr + 6.0], [px, 1.6, pz + 0.6], 52, [px, 2.2, fr + 5.3]); overlay = title("KÖYÜN İLK\nPAZARI!", 200, 104, "#ffd86a"); break;
    case "recap": anne({ face: "happy", talk: E.talk(f), arms: t < 100 ? "hold" : "cheer", prop: t < 100 ? BREAD : undefined }, [-5.0, 0, 9.4], 0.3);
      cam = C([-4.6, 1.7, 14.4], [-5.2, 1.4, 8.6], 48, [-4.6, 1.8, 13.6]); overlay = title(t < 90 ? "ÖNCEKİ BÖLÜM:\nKİME SATACAĞIZ?" : "SEPETLER\nTAŞIYOR!", 200, 86, t < 90 ? "#ffffff" : "#ffd86a"); break;
    case "plan": elif({ face: t < 60 ? "think" : "happy", arms: t < 60 ? "hold" : "point", prop: t < 60 ? PAP : undefined }, [px - 0.3, 0, fr + 0.6], 0.15);
      cam = C([px, 1.7, fr + 5.4], [px - 0.1, 1.3, fr], 48, [px, 1.8, fr + 4.8]); overlay = title("ÜÇ\nTEZGÂH", 200, 104, "#ffffff"); break;
    case "posts": usta({ face: "determined", arms: t % 40 < 20 ? "up" : "reach" }, [px - 1.3, 0, fr + 0.2], 0.3); baba({ face: "happy", arms: "hold", prop: LOG }, [px + 1.3, 0, fr + 0.2], -0.3);
      cam = C([px, 2.4, fr + 6.6], [px, 1.3, pz + 0.4], 52, [px, 2.3, fr + 6.0]); overlay = title("KÜTÜK\nDİREKLER", 200, 100, "#ffffff"); break;
    case "counters": usta({ face: "happy", arms: t % 30 < 15 ? "up" : "reach", look: -0.4 }, [px - 3 * 0.9 + 1.3, 0, fr - 0.1], -0.5);
      cam = C([px - 2.2, 1.9, fr + 4.8], [px - 2.4, 1.3, pz + 0.6], 50, [px - 2.1, 1.8, fr + 4.3]); overlay = title("TAHTA\nTEZGÂHLAR", 200, 100, "#ffd86a"); break;
    case "colors": { const k = Math.min(2, Math.floor(t / 46)); kiz({ face: "grin", arms: "point", talk: E.talk(f) * 0 }, [px, 0, fr + 0.6], 0.1);
      cam = C([px, 1.3, fr + 4.6], [px, 1.0, fr + 0.4], 46, [px, 1.4, fr + 4.0]); overlay = title(["KIRMIZI!", "SARI!", "MAVİ!"][k], 220, 120, ["#ff6a5a", "#ffd84a", "#6aaaff"][k]); } break;
    case "canopy": cam = C([px, 5.6, pz + 13.5], [px, 1.8, pz], 54, [px + 0.4, 5.0, pz + 12.4]); overlay = title("ÇİZGİLİ\nTENTELER", 200, 100, "#ffffff"); break;
    case "bread": anne({ face: "happy", arms: t % 28 < 14 ? "reach" : "hold", prop: t % 28 < 14 ? undefined : BREAD }, [px + 1.05, 0, pz + 1.6], -0.5);
      cam = C([px + 0.4, 1.7, pz + 6.4], [px + 0.4, 1.2, pz + 1.0], 50, [px + 0.4, 1.7, pz + 5.8]); overlay = title("SARI TEZGÂH:\nEKMEK", 200, 92, "#ffd86a"); break;
    case "goods": { const a = t < d * 0.5, cx = a ? px - 2.7 : px + 2.7;
      if (a) can({ face: "grin", arms: t % 40 < 20 ? "reach" : "hold", prop: t % 40 < 20 ? undefined : GRN }, [cx + 1.05, 0, pz + 1.6], -0.5); else ayse({ face: "smile", arms: (t - d / 2) % 40 < 20 ? "reach" : "hold", prop: (t - d / 2) % 40 < 20 ? undefined : SEED }, [cx + 1.05, 0, pz + 1.6], -0.5);
      cam = E.camAt(f, [{ f: a ? f0 : f0 + d / 2, pos: [cx + 0.4, 1.7, pz + 6.4], look: [cx + 0.4, 1.2, pz + 1.0], fov: 50 }, { f: a ? f0 + d / 2 : f1, pos: [cx + 0.4, 1.7, pz + 5.8], look: [cx + 0.4, 1.2, pz + 1.0], fov: 50 }], { creep: 0.03 });
      overlay = title(a ? "KIRMIZI TEZGÂH:\nYEŞİLLİK" : "MAVİ TEZGÂH:\nTOHUM", 200, 88, a ? "#ff8a7a" : "#8ab8ff"); } break;
    case "nobuyer": anne({ face: "think", arms: "chin" }, [px, 0, fr + 0.3]); usta({ face: "nervous", arms: "hang", look: 0.3 }, [px - 1.1, 0, fr + 0.6], 0.3); elif({ face: "think", arms: "chin" }, [px + 1.1, 0, fr + 0.6], -0.3);
      FX.push({ kind: "question", pos: [px, 2.75, fr + 0.3], size: 0.8, t: Math.min(1, t / 20) });
      cam = C([px, 2.0, fr + 6.4], [px, 1.5, fr], 50, [px, 1.9, fr + 5.8]); overlay = title("ALICI\nYOK!", 200, 110, "#ff9a8a"); break;
    case "raft": { const a = t < 75;
      if (a) { can({ face: "wow", talk: E.talk(f), arms: "point" }, [11.4, 0, 2.4], 0.5); cam = E.camAt(f, [{ f: f0, pos: [10.6, 1.5, 7.2], look: [11.3, 1.2, 2.4], fov: 46 }, { f: f0 + 75, pos: [10.7, 1.5, 6.7], look: [11.3, 1.2, 2.4], fov: 44 }], { creep: 0.03 }); overlay = both(tag("CAN"), title("BAKIN!", 200, 110, "#ffffff")); }
      else { cam = E.camAt(f, [{ f: f0 + 75, pos: [12.0, 2.4, -5.0], look: [16.2, 0.8, -18], fov: 48 }, { f: f1, pos: [12.3, 2.3, -6.0], look: [16.2, 0.8, -17], fov: 44 }], { creep: 0.03 }); overlay = title("IŞIKLI\nBİR SAL!", 200, 108, "#ffd86a"); } } break;
    case "cta": light = ["golden", "night", 0.4]; cam = C([24, 7, 10], [15, 1, -8], 52, [23, 6.6, 9]); overlay = title("DEVAMI\nYARIN 10:00'DA!", 220, 100, "#ffd86a"); break;
  }
  const o0 = overlay, cta = followCTA(f, meta.anchors[meta.anchors.length - 1], "DEVAMI YARIN 10:00"), bd = badge(10);
  overlay = (g, w, h, x) => { if (o0) o0(g, w, h, x); bd(g, w, h, x); cta(g, w, h, x); };
  const dof = { focus: A.length ? A[0].pos.map((v, i) => (i === 1 ? 1.2 : v)) : cam.look, amount: A.length ? 2 : 0, range: 2.5 };
  return { cam, light, dof, actors: A, fx: FX, flash: 0, overlay, focusPt: cam.look };
}
