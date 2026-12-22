// Blok Köy 5. bölüm (10:00) — gece fırtınası; rüzgâr ev2'nin çatısından üç blok koparır, Demir ailesi Kemal Usta'nın evine sığınır. Blok/voksel stili köy dizisi (kurgu), cizgi-short, Türkçe sesli. A/B yok; sonunda "devamı" saati.
import { Village } from "./engine/village.js";
export const meta = { fps: 30, style: "voxel", frames: 1586, anchors: [14, 126, 302, 436, 574, 716, 850, 1058, 1189, 1345, 1508] };
const SHOTS = [[0, "hook"], [122, "recap"], [298, "rain"], [432, "wind"], [570, "ece"], [712, "run"], [846, "usta"], [1054, "blanket"], [1185, "dawn"], [1341, "idea"], [1504, "cta"]];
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
  R.n2 = R.V.blocks.find((b) => b[4] === "ev2")[6];
  // tarladaki filizler
  const B = R.V.B, [fx, , fz] = R.V.at("tarla"), sp = [];
  for (let z = -2; z <= 2; z++) for (let x = -4; x <= 4; x++) if (x !== 0) sp.push([fx + x * B, fz + z * B]);
  const SP = new THREE.InstancedMesh(new THREE.BoxGeometry(0.16, 0.3, 0.16), new THREE.MeshStandardMaterial({ color: "#5ac83a", roughness: 0.9 }), sp.length * 2), m4 = new THREE.Matrix4();
  sp.forEach(([x, z], i) => { for (let k = 0; k < 2; k++) { m4.makeTranslation(x + (k ? 0.18 : -0.18), 1.07, z + (k ? -0.15 : 0.15)); SP.setMatrixAt(i * 2 + k, m4); } }); E.scene.add(SP);
  // kopan üç çatı bloğu (ayrı mesh, rüzgârla uçar)
  R.fly = [1, 2, 3].map((x) => { const m = new THREE.Mesh(new THREE.BoxGeometry(B, B, B), R.V.mats.dark || new THREE.MeshStandardMaterial({ color: "#6a3a2a" })); m.castShadow = true; m.userData.home = [(6 + x) * B, 7.5 * B, -5 * B]; E.scene.add(m); return m; });
  // yağmur: ince çizgiler
  const N = 1400; R.rain = new THREE.InstancedMesh(new THREE.BoxGeometry(0.025, 0.55, 0.025), new THREE.MeshBasicMaterial({ color: "#b8c8ff", transparent: true, opacity: 0.55, fog: false }), N); R.rain.userData.noink = true; R.rain.frustumCulled = false; E.scene.add(R.rain);
  let s = 11; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647); R.drops = Array.from({ length: N }, () => [-14 + rnd() * 30, rnd() * 14, -12 + rnd() * 26]);
  // kara bulutlar
  const cg = new THREE.Group(); E.scene.add(cg); R.clouds = cg; const cm = new THREE.MeshBasicMaterial({ color: "#23222e", fog: false }), cm2 = new THREE.MeshBasicMaterial({ color: "#34324a", fog: false });
  for (let i = 0; i < 60; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(5 + rnd() * 9, 2 + rnd() * 3, 5 + rnd() * 7), rnd() < 0.5 ? cm : cm2); m.position.set(-60 + rnd() * 120, 22 + rnd() * 8, -70 + rnd() * 50); m.userData.noink = true; cg.add(m); }
  // şimşek (voksel zikzak)
  R.bolt = new THREE.Group(); E.scene.add(R.bolt); const bm = new THREE.MeshBasicMaterial({ color: "#f4f6ff", fog: false });
  let bx = 0, by = 22; for (let i = 0; i < 14; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.6, 0.9), bm); m.position.set(bx, by, 0); m.userData.noink = true; R.bolt.add(m); by -= 1.5; bx += i % 3 === 2 ? -1.2 : 0.8; }
  R.bolt.position.set(-12, 0, -55);
  // Kemal Usta'nın feneri
  R.lamp = glowBlock(E, THREE, [0, 0, 0], 0.3, "#ffb040", 7, 9);
  // Can'in battaniyesi (Ece'nin omzunda)
  R.blk = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.3, 0.34), new THREE.MeshStandardMaterial({ color: "#3a6ab8", roughness: 1, map: E.noiseTex() })); R.blk.castShadow = true; E.scene.add(R.blk); R.blkY = 0.7;
}
export function frame(f, E) {
  const X = E.X, sh = shotAt(f), { t, d, f0, f1 } = sh, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const C = (p0, l0, v0, p1, l1, v1) => E.camAt(f, [{ f: f0, pos: p0, look: l0, fov: v0 }, { f: f1, pos: p1 || p0, look: l1 || l0, fov: v1 || v0 }], { creep: 0.03 });
  const put = (id, seed, pos, o, yaw) => A.push({ id, pos, st: st(seed, o), ...(yaw !== undefined ? { yaw } : {}) });
  let cam, light = ["golden", "night", 0.7], overlay = null;
  const storm = !["recap", "dawn", "idea", "cta"].includes(sh.name);
  // çatı: rüzgâr sahnesine kadar tam; sonra üç blok eksik
  const wf = SF("wind") + 34, gone = f >= wf;
  R.V.progress("ev2", gone ? (R.n2 - 3) / R.n2 : 1);
  R.fly.forEach((m, i) => { const k = (f - wf - i * 5) / 40; const [x, y, z] = m.userData.home; m.visible = gone && k < 1 && sh.name === "wind";
    if (k > 0) { m.position.set(x + 9 * k, y + 3 * k - 2 * k * k, z + 6 * k); m.rotation.set(5 * k + i, 4 * k, 3 * k); } else { m.position.set(x, y, z); m.rotation.set(0, 0, 0); } });
  // yağmur
  R.rain.visible = storm; if (storm) { const m4 = new E.THREE.Matrix4(), lt = sh.name === "blanket" ? 0.6 : 1; R.drops.forEach(([x, y0, z], i) => { const y = 14 - ((y0 + f * 0.7 * lt) % 14); m4.makeTranslation(x, y, z); R.rain.setMatrixAt(i, m4); }); R.rain.instanceMatrix.needsUpdate = true; }
  R.clouds.visible = storm;
  // şimşek: kısa, yumuşak aydınlanma (tam ekran flaş yok)
  const bolts = [SF("hook") + 40, SF("rain") + 30, SF("rain") + 100, SF("wind") + 28];
  const bk = Math.max(0, ...bolts.map((b) => (f >= b && f < b + 7 ? 1 - (f - b) / 7 : 0)));
  R.bolt.visible = bk > 0.3; if (bk > 0) light = ["night", "day", 0.22 * bk];
  const [hx, , hz] = R.V.at("ev2"), fz = hz + 3.4, [ux, , uz] = R.V.at("ev1"), uf = uz + 2.6;
  R.lamp.m.visible = R.lamp.l.visible = ["usta", "blanket", "run"].includes(sh.name);
  R.lamp.m.position.set(ux - 1.0, 2.3, uz + 2.75); R.lamp.l.position.set(ux - 0.6, 2.4, uz + 3.4); R.blk.visible = sh.name === "blanket" && f >= SF("blanket") + 45;
  const usta = (o, p, y) => put("usta", 7, p, o, y), elif = (o, p, y) => put("elif", 3, p, o, y), can = (o, p, y) => put("can", 5, p, o, y);
  const baba = (o, p, y) => put("baba", 11, p, o, y), anne = (o, p, y) => put("anne", 12, p, o, y), kiz = (o, p, y) => put("kiz", 13, p, o, y);
  switch (sh.name) {
    case "hook": cam = C([1.5, 7, 15], [1.5, 1.5, -3], 52, [1.2, 6.2, 13]); overlay = title("GECE YARISI\nFIRTINA!", 200, 100, "#b8c8ff"); break;
    case "recap": light = "day"; baba({ face: "happy", arms: "cheer" }, [hx - 0.9, 0, fz + 0.4]); anne({ face: "laugh", arms: "cheer" }, [hx, 0, fz + 0.6]); kiz({ face: "grin", arms: "wave", phase: f / 30 }, [hx + 0.9, 0, fz + 0.8]);
      cam = C([hx, 2.6, fz + 7.6], [hx, 2.0, hz + 0.4], 54, [hx, 2.4, fz + 7.0]); overlay = title(t < 90 ? "ÖNCEKİ BÖLÜM:\nYENİ KOMŞULAR" : "YENİ EV\nHAZIRDI...", 200, 86, t < 90 ? "#ffffff" : "#ffd86a"); break;
    case "rain": cam = C([hx - 3, 1.8, fz + 9], [hx - 1, 3.5, hz - 4], 56, [hx - 2.4, 2.0, fz + 8]); overlay = title("SİCİM GİBİ\nYAĞMUR!", 200, 100, "#b8c8ff"); break;
    case "wind": cam = C([hx + 4, 9.5, fz + 9], [hx + 0.8, 5.2, hz], 50, [hx + 4.4, 9.8, fz + 8.4]); overlay = title(gone ? "ÇATI\nUÇTU!" : "RÜZGÂR\nSERTLEŞİYOR", 200, 100, gone ? "#ff9a8a" : "#ffffff"); break;
    case "ece": kiz({ face: "shock", talk: E.talk(f), arms: "up" }, [hx - 0.35, 0, fz - 0.6]); anne({ face: "scared", arms: "hang", look: -0.4 }, [hx + 0.6, 0, fz - 0.8]);
      cam = C([hx + 0.15, 1.5, fz + 4.3], [hx + 0.2, 1.05, fz - 0.6], 46, null, null, 43); overlay = both(tag("ECE"), title("SU\nDAMLIYOR!", 200, 104, "#9ac8ff")); break;
    case "run": { const k = X.span(f, f0, f1), x0 = hx - 1 - 6.5 * k, yw = -Math.PI / 2;
      baba({ face: "determined", arms: "hold", legs: "run", phase: f / 12 }, [x0, 0, fz + 4.6], yw); kiz({ face: "scared", arms: "hang", legs: "run", phase: f / 11 + 0.3 }, [x0 - 0.75, 0, fz + 4.9], yw); anne({ face: "scared", arms: "hang", legs: "run", phase: f / 12 + 0.5 }, [x0 + 0.75, 0, fz + 5.0], yw);
      cam = C([x0 - 0.3, 1.8, fz + 10.6], [x0 - 0.3, 1.1, fz + 4.8], 54); overlay = title("YAĞMURUN\nALTINDA!", 200, 100, "#ffffff"); } break;
    case "usta": usta({ face: "happy", talk: E.talk(f), arms: t < 70 ? "up" : "wave", phase: f / 30 }, [ux - 0.1, 0, uf]); baba({ face: "smile", arms: "hang", look: -0.5 }, [ux + 1.5, 0, uf + 0.4]);
      cam = C([ux + 1.0, 1.6, uf + 5.4], [ux + 0.7, 1.2, uf + 0.2], 48, null, null, 45); overlay = both(tag("KEMAL USTA"), title("GELİN, HEPİMİZ\nSIĞARIZ!", 200, 88, "#ffd86a")); break;
    case "blanket": can({ face: "smile", arms: "present" }, [ux - 0.2, 0, uf + 0.6], 0.9); kiz({ face: t < 50 ? "sad" : "happy", arms: t < 50 ? "cross" : "hang" }, [ux + 0.75, 0, uf + 0.8], -0.9); R.blk.position.set(ux + 0.75, R.blkY, uf + 0.8); R.blk.rotation.y = -0.9;
      cam = C([ux + 0.3, 1.3, uf + 3.9], [ux + 0.3, 0.9, uf + 0.6], 44, null, null, 41); overlay = title("SICACIK\nBİR İYİLİK", 200, 100, "#ffd86a"); break;
    case "dawn": light = ["night", "golden", Math.min(1, t / 50)]; cam = C([hx + 4, 9.5, fz + 9], [hx + 0.8, 5.2, hz], 50, [hx + 3.4, 9.0, fz + 8.6]); overlay = title("SABAH OLDU\nAMA...", 200, 100, "#ffd86a"); break;
    case "idea": light = "golden"; usta({ face: t < 60 ? "think" : "grin", arms: t < 60 ? "chin" : "point" }, [hx - 0.2, 0, fz + 0.6], 0.3);
      if (t >= 60) FX.push({ kind: "idea", pos: [hx - 0.2, 2.75, fz + 0.6], size: 0.85, t: (t - 60) / 30 });
      cam = C([hx + 0.4, 1.6, fz + 5.4], [hx + 0.1, 1.55, fz + 0.6], 46, null, null, 43); overlay = title(t < 60 ? "KEMAL USTA\nDÜŞÜNÜYOR" : "BİR FİKİR!", 200, 96, t < 60 ? "#ffffff" : "#ffe066"); break;
    case "cta": light = "day"; cam = C([12, 8, 14], [6, 1, -2], 52, [13, 7.4, 13]); overlay = title("DEVAMI\nSAAT 15:00'TE!", 220, 100, "#ffd86a"); break;
  }
  const o0 = overlay, cta = followCTA(f, meta.anchors[meta.anchors.length - 1], "DEVAMI BUGÜN 15:00"), bd = badge(5);
  overlay = (g, w, h, x) => { if (o0) o0(g, w, h, x); bd(g, w, h, x); cta(g, w, h, x); };
  const dof = { focus: A.length ? A[0].pos.map((v, i) => (i === 1 ? 1.2 : v)) : cam.look, amount: A.length && sh.name !== "run" ? 2 : 0, range: 2.5 };
  return { cam, light, dof, actors: A, fx: FX, flash: 0, overlay, focusPt: cam.look };
}
