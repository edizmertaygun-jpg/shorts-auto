// Blok Köy 6. bölüm (15:00) — köy birlikte ev2'nin çatısını onarır; Zehra fırın hayalini anlatır, Ayşe Nine eski bir fırın çizimiyle gelir. Blok/voksel stili köy dizisi (kurgu), cizgi-short, Türkçe sesli. A/B yok; sonunda "devamı" saati.
import { Village } from "./engine/village.js";
export const meta = { fps: 30, style: "voxel", frames: 1558, anchors: [14, 153, 347, 481, 632, 791, 951, 1214, 1317, 1484] };
const SHOTS = [[0, "hook"], [149, "recap"], [343, "idea"], [477, "kids"], [628, "lift"], [787, "last"], [947, "zehra"], [1210, "ayse"], [1313, "paper"], [1480, "cta"]];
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
  castAll(E, ["usta", "elif", "can", "baba", "anne", "kiz", "ayse"]);
  R.n2 = R.V.blocks.find((b) => b[4] === "ev2")[6];
  // tarladaki filizler
  const B = R.V.B, [fx, , fz] = R.V.at("tarla"), sp = [];
  for (let z = -2; z <= 2; z++) for (let x = -4; x <= 4; x++) if (x !== 0) sp.push([fx + x * B, fz + z * B]);
  const SP = new THREE.InstancedMesh(new THREE.BoxGeometry(0.16, 0.3, 0.16), new THREE.MeshStandardMaterial({ color: "#5ac83a", roughness: 0.9 }), sp.length * 2), m4 = new THREE.Matrix4();
  sp.forEach(([x, z], i) => { for (let k = 0; k < 2; k++) { m4.makeTranslation(x + (k ? 0.18 : -0.18), 1.07, z + (k ? -0.15 : 0.15)); SP.setMatrixAt(i * 2 + k, m4); } }); E.scene.add(SP);
  // çimenlere savrulmuş üç çatı bloğu
  const [hx, , hz] = R.V.at("ev2");
  R.lost = [[hx + 3.2, hz + 4.6, 0.4], [hx + 4.6, hz + 4.0, 1.1], [hx + 1.8, hz + 3.9, 2.2]].map(([x, z, r]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(B, B, B), R.V.mats.dark); m.position.set(x, B / 2, z); m.rotation.y = r; m.castShadow = true; E.scene.add(m); return m; });
  // çamur birikintileri
  for (const [x, z, w] of [[hx + 3.6, hz + 5.2, 2.2], [hx - 2.5, hz + 5.6, 1.5], [1.5, 2.6, 1.8]]) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.02, w * 0.6), new THREE.MeshStandardMaterial({ color: "#5a4128", roughness: 0.6 })); m.position.set(x, 0.02, z); E.scene.add(m); }
}
export function frame(f, E) {
  const X = E.X, sh = shotAt(f), { t, d, f0, f1 } = sh, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const C = (p0, l0, v0, p1, l1, v1) => E.camAt(f, [{ f: f0, pos: p0, look: l0, fov: v0 }, { f: f1, pos: p1 || p0, look: l1 || l0, fov: v1 || v0 }], { creep: 0.03 });
  const put = (id, seed, pos, o, yaw) => A.push({ id, pos, st: st(seed, o), ...(yaw !== undefined ? { yaw } : {}) });
  let cam, light = "day", overlay = null;
  // çatı: 3 blok eksik → kaldırma sahnesinde 2'si, son sahnede sonuncusu yerine
  const n = R.n2, L1 = SF("lift"), L2 = SF("last");
  const miss = f < L1 + 50 ? 3 : f < L1 + 100 ? 2 : f < L2 + 60 ? 1 : 0;
  R.V.progress("ev2", f >= SF("hook") && f < SF("recap") ? 1 : (n - miss) / n);
  // kayıp bloklar: çocuklar buldukça kalkar
  const K = SF("kids");
  R.lost.forEach((m, i) => { m.visible = f < K + 40 + i * 30 && !(f < SF("recap")); });
  const [hx, , hz] = R.V.at("ev2"), fz = hz + 3.4, [ax, , az] = R.V.at("kopru");
  const usta = (o, p, y) => put("usta", 7, p, o, y), elif = (o, p, y) => put("elif", 3, p, o, y), can = (o, p, y) => put("can", 5, p, o, y);
  const baba = (o, p, y) => put("baba", 11, p, o, y), anne = (o, p, y) => put("anne", 12, p, o, y), kiz = (o, p, y) => put("kiz", 13, p, o, y), ayse = (o, p, y) => put("ayse", 17, p, o, y);
  const BLK = { kind: "bag", hand: "r", text: "", col: "#3a2a22" };
  switch (sh.name) {
    case "hook": { const tt = Math.max(0, Math.min(1, (t - 20) / 60)); R.V.progress("ev2", (n - 3) / n);
      usta({ face: "determined", arms: "point" }, [hx - 1.6, 0, fz + 0.6], 0.3); baba({ face: "happy", arms: "cheer" }, [hx - 0.5, 0, fz + 0.9]); elif({ face: "happy", arms: "cheer" }, [hx + 0.6, 0, fz + 0.9]); anne({ face: "smile", arms: "hang" }, [hx + 1.6, 0, fz + 0.6], -0.3);
      cam = C([hx, 1.7, fz + 7.2], [hx, 1.8 + 0.4 * tt, hz + 0.8], 58, [hx + 0.4, 1.9, fz + 7.6]); overlay = title("ÇATIYI\nONARIYORUZ!", 200, 100, "#ffd86a"); } break;
    case "recap": cam = C([hx + 4, 9.5, fz + 9], [hx + 0.8, 5.2, hz], 50, [hx + 3.4, 9.0, fz + 8.6]); overlay = title(t < 95 ? "ÖNCEKİ BÖLÜM:\nFIRTINA" : "ÇATIDA\nDELİK!", 200, 90, t < 95 ? "#ffffff" : "#ff9a8a"); break;
    case "idea": usta({ face: "happy", talk: E.talk(f), arms: t < 60 ? "point" : "cheer" }, [hx - 0.4, 0, fz + 0.4]); can({ face: "wow", arms: "hang", look: -0.4 }, [hx + 0.75, 0, fz + 0.9]);
      cam = C([hx + 0.2, 1.5, fz + 5.8], [hx + 0.2, 1.2, fz + 0.4], 46, null, null, 43); overlay = both(tag("KEMAL USTA"), title("HERKES BİR\nBLOK TAŞIYACAK!", 200, 86, "#ffd86a")); break;
    case "kids": { const [bx, , bz] = [R.lost[0].position.x, 0, R.lost[0].position.z];
      can({ face: "grin", arms: t < 60 ? "reach" : "hold", prop: t >= 40 ? BLK : undefined }, [bx - 0.65, 0, bz + 1.0], 0.5); kiz({ face: "happy", arms: t < 90 ? "point" : "cheer" }, [bx + 0.7, 0, bz + 1.1], -0.5);
      cam = C([bx, 1.9, bz + 5.6], [bx, 0.9, bz + 0.4], 48, [bx + 0.2, 1.8, bz + 5.1]); overlay = title("KAYIP\nBLOKLAR!", 200, 104, "#9ac8ff"); } break;
    case "lift": baba({ face: "determined", arms: "up" }, [hx - 0.9, 0, fz + 0.2]); elif({ face: "happy", arms: t < 80 ? "hold" : "up", prop: t < 80 ? BLK : undefined }, [hx + 0.6, 0, fz + 0.4]);
      cam = C([hx + 0.6, 2.6, fz + 8.0], [hx + 0.4, 3.4, hz + 0.2], 54, [hx + 0.8, 3.2, fz + 8.6]); overlay = title("BLOK BLOK\nYUKARI!", 200, 100, "#ffffff"); break;
    case "last": { const ok = t >= 60;
      usta({ face: ok ? "laugh" : "determined", arms: ok ? "cheer" : "up" }, [hx - 1.4, 0, fz + 0.6]); baba({ face: ok ? "laugh" : "happy", arms: ok ? "cheer" : "hang" }, [hx - 0.4, 0, fz + 1.0]); elif({ face: "happy", arms: ok ? "cheer" : "hang" }, [hx + 0.6, 0, fz + 1.0]);
      kiz({ face: "grin", arms: "cheer" }, [hx + 1.5, 0, fz + 1.5]); can({ face: "grin", arms: ok ? "cheer" : "hang" }, [hx - 0.9, 0, fz + 2.0]);
      if (ok && t < 90) FX.push({ kind: "stars", pos: [hx + 1.6, 6.4, hz + 0.6], size: 1.6, t: (t - 60) / 30 });
      cam = C([hx, 3.0, fz + 9.0], [hx + 0.4, 3.0, hz + 0.4], 56, [hx, 2.8, fz + 8.4]); overlay = title(ok ? "ÇATI\nSAĞLAM!" : "SON BLOK...", 200, 104, ok ? "#8ae05a" : "#ffffff"); } break;
    case "zehra": anne({ face: t < 120 ? "sad" : "smile", talk: E.talk(f), arms: t < 120 ? "hang" : "chin" }, [0.0, 0, 1.75]); usta({ face: "smile", arms: "hang", look: 0.4 }, [-1.25, 0, 2.15], 0.7); kiz({ face: "happy", arms: "hang", look: -0.4 }, [1.15, 0, 2.15], -0.7);
      cam = C([0, 1.6, 6.4], [0, 1.25, 1.6], 46, null, null, 43); overlay = both(tag("ZEHRA"), title(t < 120 ? "KEŞKE BİR\nFIRINIM OLSA..." : "SICAK\nEKMEK!", 200, 90, "#ffd86a")); break;
    case "ayse": { const k = X.span(f, f0, f1), x0 = ax - 5.6 - 1.6 * k;
      ayse({ face: "smile", arms: "hold", legs: "walk", phase: f / 16, prop: { kind: "scroll", hand: "r" } }, [x0, 0, az + 0.4], -Math.PI / 2 + 0.5);
      cam = C([x0 - 0.6, 1.6, az + 5.2], [x0 - 0.2, 1.15, az + 0.4], 48); overlay = title("AYŞE NİNE\nGELİYOR!", 200, 100, "#e0b8ff"); } break;
    case "paper": { const x0 = ax - 7.0; ayse({ face: t < 60 ? "smile" : "happy", arms: "hold", prop: { kind: "paper", hand: "r" } }, [x0, 0, az + 0.4]); anne({ face: "wow", arms: "hang", look: 0.4 }, [x0 - 1.15, 0, az + 0.7], 0.5);
      cam = C([x0 - 0.55, 1.5, az + 5.8], [x0 - 0.55, 1.15, az + 0.5], 46, null, null, 43); overlay = title(t < 60 ? "ESKİ BİR\nKÂĞIT..." : "TAŞ FIRIN\nÇİZİMİ!", 200, 100, t < 60 ? "#ffffff" : "#ffd86a"); } break;
    case "cta": cam = C([-1, 8, 14], [-4, 1, 2], 52, [-2, 7.4, 13]); overlay = title("DEVAMI\nSAAT 20:00'DE!", 220, 100, "#ffd86a"); break;
  }
  const o0 = overlay, cta = followCTA(f, meta.anchors[meta.anchors.length - 1], "DEVAMI BUGÜN 20:00"), bd = badge(6);
  overlay = (g, w, h, x) => { if (o0) o0(g, w, h, x); bd(g, w, h, x); cta(g, w, h, x); };
  const dof = { focus: A.length ? A[0].pos.map((v, i) => (i === 1 ? 1.2 : v)) : cam.look, amount: A.length && sh.name !== "ayse" ? 2 : 0, range: 2.5 };
  return { cam, light, dof, actors: A, fx: FX, flash: 0, overlay, focusPt: cam.look };
}
