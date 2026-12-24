// Blok Köy 11. bölüm (10:00) — gece gelen ışıklı sal kıyıya yanaşır; tüccar Selim tanışır, Zehra'nın ekmeğini tadar, sabah pazarda sandığını açacağını söyler. Blok/voksel stili köy dizisi (kurgu), cizgi-short, Türkçe sesli. A/B yok; sonunda "devamı" saati.
import { Village } from "./engine/village.js";
export const meta = { fps: 30, style: "voxel", frames: 1633, anchors: [14, 158, 352, 436, 568, 716, 931, 1079, 1174, 1338, 1555] };
const SHOTS = [[0, "hook"], [154, "recap"], [348, "run"], [432, "man"], [564, "rope"], [712, "selim"], [927, "lights"], [1075, "bread"], [1170, "bite"], [1334, "chest"], [1551, "cta"]];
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
const RX = 15.4, RZ = -6.0; // salın yanaştığı yer (nehrin batı kıyısı, köprünün kuzeyi)
export function build(E) {
  const { THREE } = E;
  R.V = new Village(E, { done: ["ev1", "kulube", "kopru", "kuyu", "tarla", "ev2", "firin", ...FEN, "pazar"] });
  castAll(E, ["usta", "elif", "can", "baba", "anne", "kiz", "ayse", "selim"]);
  const B = R.V.B;
  // fener direklerinin altındaki kütük kazıklar (9. bölümden)
  FEN.forEach((id) => { const [x, , z] = R.V.at(id), m = new THREE.Mesh(new THREE.BoxGeometry(B, B, B), R.V.mats.log); m.position.set(x, B / 2, z); m.castShadow = true; E.scene.add(m); });
  R.lamps = FEN.map((id) => { const [x, , z] = R.V.at(id), l = new THREE.PointLight(new THREE.Color("#ffc060"), 6, 11, 1.3); l.position.set(x, 4.3, z); E.scene.add(l); return l; });
  // tarladaki filizler
  const [fx, , fz] = R.V.at("tarla"), sp = [];
  for (let z = -2; z <= 2; z++) for (let x = -4; x <= 4; x++) if (x !== 0) sp.push([fx + x * B, fz + z * B]);
  const SP = new THREE.InstancedMesh(new THREE.BoxGeometry(0.16, 0.3, 0.16), new THREE.MeshStandardMaterial({ color: "#5ac83a", roughness: 0.9 }), sp.length * 2), m4 = new THREE.Matrix4();
  sp.forEach(([x, z], i) => { for (let k = 0; k < 2; k++) { m4.makeTranslation(x + (k ? 0.18 : -0.18), 1.07, z + (k ? -0.15 : 0.15)); SP.setMatrixAt(i * 2 + k, m4); } }); E.scene.add(SP);
  // tezgâh üstü mallar (10. bölümden)
  const [px, , pz] = R.V.at("pazar"), top = B + 0.01, mk = (col) => new THREE.MeshStandardMaterial({ color: col, roughness: 0.9 });
  const goods = (cx, col, w, h, dd, k) => { for (let i = 0; i < k; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, dd), mk(col)); m.position.set(cx - 0.6 + i * (1.2 / (k - 1)), top + h / 2, pz + B - 0.05); m.castShadow = true; E.scene.add(m); } };
  goods(px, "#d89a4a", 0.32, 0.2, 0.22, 4); goods(px - 3 * B, "#4ab83a", 0.22, 0.3, 0.22, 4); goods(px + 3 * B, "#c8a868", 0.26, 0.28, 0.26, 3);
  // fenerli sal (10. bölümdeki)
  const raft = new THREE.Group(), pl = new THREE.MeshStandardMaterial({ color: "#8a6238", roughness: 0.95 });
  for (let i = 0; i < 4; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.3, 2.4), pl); m.position.set(-0.75 + i * 0.5, 0.1, 0); m.castShadow = true; raft.add(m); }
  const pole = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.6, 0.14), pl); pole.position.set(0.5, 0.9, 0.7); raft.add(pole);
  const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.34, 0.34), new THREE.MeshStandardMaterial({ color: "#ffc860", emissive: new THREE.Color("#ffb040"), emissiveIntensity: 1.8 })); lamp.position.set(0.5, 1.8, 0.7); raft.add(lamp);
  const chestMat = new THREE.MeshStandardMaterial({ color: "#6a4a2a", roughness: 0.95 }), gold = new THREE.MeshStandardMaterial({ color: "#e8b828", roughness: 0.5, metalness: 0.3 });
  const mkChest = () => { const c = new THREE.Group(), b = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.55, 0.55), chestMat); b.position.y = 0.275; b.castShadow = true; c.add(b);
    const lid = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.14, 0.59), new THREE.MeshStandardMaterial({ color: "#4a3018", roughness: 0.95 })); lid.position.y = 0.6; c.add(lid);
    for (const x of [-0.25, 0.25]) { const s = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.7, 0.6), gold); s.position.set(x, 0.33, 0); c.add(s); }
    const lk = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.16, 0.06), gold); lk.position.set(0, 0.45, 0.29); c.add(lk); return c; };
  R.rchest = mkChest(); R.rchest.position.set(0.35, 0.25, -0.55); raft.add(R.rchest);
  const rl = new THREE.PointLight(new THREE.Color("#ffb040"), 6, 10, 1.3); rl.position.set(0.5, 2.2, 0.7); raft.add(rl);
  raft.position.set(RX, 0, -16); E.scene.add(raft); R.raft = raft;
  // kıyıdaki kazık ve ip
  const post = new THREE.Mesh(new THREE.BoxGeometry(0.3, 1.0, 0.3), R.V.mats.log); post.position.set(14.0, 0.5, -7.9); post.castShadow = true; E.scene.add(post);
  R.rope = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 1), new THREE.MeshStandardMaterial({ color: "#d8c08a", roughness: 1 })); E.scene.add(R.rope);
  // kıyıya indirilen sandık
  R.chest = mkChest(); R.chest.position.set(14.0, 0, -6.9); R.chest.rotation.y = -0.4; E.scene.add(R.chest);
  // kıyıdaki gruba sıcak dolgu ışığı (elde taşınan fenerler)
  R.fill = new THREE.PointLight(new THREE.Color("#ffc878"), 9, 12, 1.2); E.scene.add(R.fill);
}
export function frame(f, E) {
  const X = E.X, sh = shotAt(f), { t, d, f0, f1 } = sh, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const C = (p0, l0, v0, p1, l1, v1) => E.camAt(f, [{ f: f0, pos: p0, look: l0, fov: v0 }, { f: f1, pos: p1 || p0, look: l1 || l0, fov: v1 || v0 }], { creep: 0.03 });
  const put = (id, seed, pos, o, yaw) => A.push({ id, pos, st: st(seed, o), ...(yaw !== undefined ? { yaw } : {}) });
  let cam, light = ["golden", "night", 0.55], overlay = null;
  // sal: kancada yaklaşır, sonra yanaşır
  const rz = f < SF("recap") ? -16 + (RZ + 16) * X.smooth(X.span(f, 0, SF("recap") - 4)) : RZ;
  R.raft.position.set(RX, 0.03 * Math.sin(f / 9), rz); R.raft.rotation.y = f < SF("recap") ? 0.08 * Math.sin(f / 25) : 0.03 * Math.sin(f / 30);
  // ip: halat atıldıktan sonra kazıktan sala
  const RP = SF("rope"), roped = f >= RP + 40;
  R.rope.visible = roped; if (roped) { const a = [14.0, 0.85, -7.9], b = [RX - 0.8, 0.4, RZ - 0.9], L = Math.hypot(b[0] - a[0], b[2] - a[2]); R.rope.scale.z = L; R.rope.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); R.rope.rotation.y = Math.atan2(b[0] - a[0], b[2] - a[2]); }
  // sandık: "chest" çekiminde kıyıda
  const CH = SF("chest"); R.chest.visible = f >= CH; R.rchest.visible = f < CH;
  R.fill.position.set(12.6, 2.8, -4.2); R.fill.intensity = f < SF("run") ? 0 : 9;
  const usta = (o, p, y) => put("usta", 7, p, o, y), elif = (o, p, y) => put("elif", 3, p, o, y), can = (o, p, y) => put("can", 5, p, o, y), selim = (o, p, y) => put("selim", 19, p, o, y);
  const baba = (o, p, y) => put("baba", 11, p, o, y), anne = (o, p, y) => put("anne", 12, p, o, y), kiz = (o, p, y) => put("kiz", 13, p, o, y), ayse = (o, p, y) => put("ayse", 17, p, o, y);
  const BREAD = { kind: "bag", hand: "r", text: "", col: "#d89a4a" };
  const onRaft = [RX - 0.3, 0.25, RZ - 0.1];
  const [px, , pz] = R.V.at("pazar");
  switch (sh.name) {
    case "hook": cam = C([12.3, 1.9, -2.6], [15.6, 1.2, -10], 50, [12.5, 1.8, -3.0], [15.0, 1.3, -6.4]); selim({ face: "happy", arms: "wave" }, [RX - 0.3, 0.25, rz - 0.1], -0.6);
      overlay = title("GECE GELEN\nIŞIKLI SAL!", 200, 104, "#ffd86a"); break;
    case "recap": anne({ face: "think", arms: "chin" }, [px, 0, pz + 2.2]); usta({ face: "nervous", arms: "hang" }, [px - 1.1, 0, pz + 2.5], 0.3);
      cam = C([px, 2.0, pz + 8.4], [px, 1.4, pz + 1.6], 50, [px, 1.9, pz + 7.6]); overlay = title(t < 100 ? "ÖNCEKİ BÖLÜM:\nALICI YOK!" : "AMA NEHİRDE\nBİR IŞIK VAR!", 200, 88, t < 100 ? "#ffffff" : "#ffd86a"); break;
    case "run": { const k = X.span(f, f0, f1), x0 = 9.2 + 2.6 * k, yw = Math.PI / 2 - 0.35, ph = f / 9;
      usta({ face: "determined", arms: "hang", legs: "run", phase: ph }, [x0, 0, -4.9], yw); can({ face: "wow", arms: "hang", legs: "run", phase: ph + 0.3 }, [x0 - 0.8, 0, -4.2], yw);
      elif({ face: "happy", arms: "hang", legs: "run", phase: ph + 0.6 }, [x0 - 1.4, 0, -5.4], yw); kiz({ face: "grin", arms: "hang", legs: "run", phase: ph + 0.1 }, [x0 - 2.0, 0, -4.4], yw);
      R.fill.position.set(x0 - 0.8, 2.8, -3.6);
      cam = C([x0 - 0.6, 1.5, 1.0], [x0 - 0.7, 1.0, -4.8], 50); overlay = title("NEHRE\nKOŞUYORUZ!", 200, 104, "#ffffff"); } break;
    case "man": selim({ face: "happy", arms: t < 60 ? "wave" : "hang" }, onRaft, -0.75);
      cam = C([12.4, 1.6, -3.0], [15.1, 1.3, -6.1], 46, [12.6, 1.6, -3.4]); overlay = title("ŞAPKALI\nBİR ADAM!", 200, 104, "#ffd86a"); break;
    case "rope": usta({ face: "determined", arms: t < 40 ? "reach" : t % 30 < 15 ? "hold" : "reach" }, [13.3, 0, -6.6], 0.5); selim({ face: "smile", arms: "hang" }, onRaft, -0.9);
      cam = C([12.0, 1.7, -2.4], [14.2, 1.0, -6.8], 50, [12.2, 1.7, -2.8]); overlay = title("SALI\nBAĞLIYORUZ", 200, 104, "#ffffff"); break;
    case "selim": selim({ face: "laugh", talk: E.talk(f), arms: t < 80 ? "wave" : "present" }, [13.3, 0, -6.1], 0.35);
      cam = C([12.7, 1.6, -2.7], [13.3, 1.3, -6.1], 46, [12.8, 1.6, -3.0]); overlay = both(tag("SELİM"), title(t < 80 ? "MERHABA!" : "TÜCCAR\nSELİM!", 200, 108, "#ffd86a")); break;
    case "lights": cam = C([13.5, 6.5, 2.5], [1.0, 1.0, -0.5], 50, [12.8, 6.0, 2.2]); overlay = title("FENERLERİ\nGÖRMÜŞ!", 200, 104, "#ffd86a"); break;
    case "bread": anne({ face: "happy", arms: "present", prop: BREAD }, [12.75, 0, -5.5], 0.6); selim({ face: "wow", arms: t < 50 ? "hang" : "reach" }, [13.65, 0, -6.0], -1.1);
      cam = C([13.0, 1.6, -2.8], [13.2, 1.2, -5.8], 52, [13.1, 1.6, -3.1]); overlay = title("SICACIK\nEKMEK", 200, 108, "#ffd86a"); break;
    case "bite": selim({ face: t % 40 < 20 ? "laugh" : "happy", arms: "hold", prop: BREAD }, [13.45, 0, -6.0], 0.2); kiz({ face: "laugh", arms: "cheer" }, [12.75, 0, -5.4], 0.5);
      FX.push({ kind: "stars", pos: [13.45, 2.35, -6.0], size: 0.7, t: (t % 45) / 45 });
      cam = C([12.9, 1.5, -2.8], [13.1, 1.15, -5.8], 52, [13.1, 1.5, -3.1]); overlay = title("ÇOK\nLEZZETLİ!", 200, 108, "#ffffff"); break;
    case "chest": selim({ face: t < 90 ? "sly" : "grin", talk: E.talk(f), arms: t % 50 < 25 && t < 90 ? "reach" : "present" }, [13.2, 0, -6.4], 0.5);
      FX.push({ kind: "question", pos: [14.0, 1.35, -6.9], size: 0.55, t: Math.min(1, t / 20) });
      cam = C([12.4, 1.5, -2.6], [13.6, 1.1, -6.6], 44, [12.6, 1.5, -3.0]); overlay = both(tag("SELİM"), title("SANDIKTA\nNE VAR?", 200, 108, "#ffd86a")); break;
    case "cta": cam = C([19.5, 6.0, 3.5], [14.5, 0.5, -6], 52, [19.2, 5.6, 2.8]); overlay = title("DEVAMI\nSAAT 15:00'TE!", 220, 100, "#ffd86a"); break;
  }
  const o0 = overlay, cta = followCTA(f, meta.anchors[meta.anchors.length - 1], "DEVAMI BUGÜN 15:00"), bd = badge(11);
  overlay = (g, w, h, x) => { if (o0) o0(g, w, h, x); bd(g, w, h, x); cta(g, w, h, x); };
  const dof = { focus: A.length ? A[0].pos.map((v, i) => (i === 1 ? 1.2 : v)) : cam.look, amount: A.length ? 2 : 0, range: 2.5 };
  return { cam, light, dof, actors: A, fx: FX, flash: 0, overlay, focusPt: cam.look };
}
