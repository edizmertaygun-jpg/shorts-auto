// Blok Köy 7. bölüm (20:00) — Ayşe Nine'nin eski çizimiyle taş fırının (firin) temeli, duvarları, pencereleri ve çatısı; ama bacası yok. Blok/voksel stili köy dizisi (kurgu), cizgi-short, Türkçe sesli. A/B yok; sonunda "devamı" saati.
import { Village } from "./engine/village.js";
export const meta = { fps: 30, style: "voxel", frames: 1471, anchors: [14, 170, 356, 456, 603, 741, 892, 1026, 1190, 1389] };
const SHOTS = [[0, "hook"], [166, "recap"], [352, "stones"], [452, "carry"], [599, "floor"], [737, "walls"], [888, "windows"], [1022, "roof"], [1186, "ayse"], [1385, "cta"]];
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
  R.V = new Village(E, { done: ["ev1", "kulube", "kopru", "kuyu", "tarla", "ev2"], building: ["firin"] });
  castAll(E, ["usta", "elif", "can", "baba", "anne", "kiz", "ayse"]);
  // fırın: baca (tuğla) bu bölümde yok
  if (R.V.ims.brick) R.V.ims.brick.visible = false;
  const FB = R.V.blocks.filter((b) => b[4] === "firin"), n = FB[0][6];
  R.fr = (y) => FB.filter((b) => b[1] <= y && b[3] !== "brick").length / n + FB.filter((b) => b[1] <= y && b[3] === "brick").length / n;
  // tarladaki filizler
  const B = R.V.B, [fx, , fz] = R.V.at("tarla"), sp = [];
  for (let z = -2; z <= 2; z++) for (let x = -4; x <= 4; x++) if (x !== 0) sp.push([fx + x * B, fz + z * B]);
  const SP = new THREE.InstancedMesh(new THREE.BoxGeometry(0.16, 0.3, 0.16), new THREE.MeshStandardMaterial({ color: "#5ac83a", roughness: 0.9 }), sp.length * 2), m4 = new THREE.Matrix4();
  sp.forEach(([x, z], i) => { for (let k = 0; k < 2; k++) { m4.makeTranslation(x + (k ? 0.18 : -0.18), 1.07, z + (k ? -0.15 : 0.15)); SP.setMatrixAt(i * 2 + k, m4); } }); E.scene.add(SP);
  // nehir kıyısında gri taş yığını
  const sm = R.V.mats.cobble || new THREE.MeshStandardMaterial({ color: "#8a8a8a" }); R.pile = [];
  [[0, 0, 0], [0.9, 0, 0.2], [-0.9, 0, 0.1], [0.4, 0.9, 0.1], [-0.4, 0.9, 0.2], [0.1, 0, 0.95], [1.0, 0, 1.1], [-0.8, 0, 1.0]].forEach(([x, y, z], i) => { const m = new THREE.Mesh(new THREE.BoxGeometry(B * 0.85, B * 0.85, B * 0.85), sm); m.position.set(12.6 + x, 0.38 + y * 0.85, 3.0 + z); m.rotation.y = (i * 0.37) % 0.5; m.castShadow = true; E.scene.add(m); R.pile.push(m); });
}
export function frame(f, E) {
  const X = E.X, sh = shotAt(f), { t, d, f0, f1 } = sh, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const C = (p0, l0, v0, p1, l1, v1) => E.camAt(f, [{ f: f0, pos: p0, look: l0, fov: v0 }, { f: f1, pos: p1 || p0, look: l1 || l0, fov: v1 || v0 }], { creep: 0.03 });
  const put = (id, seed, pos, o, yaw) => A.push({ id, pos, st: st(seed, o), ...(yaw !== undefined ? { yaw } : {}) });
  let cam, light = "day", overlay = null;
  // fırın inşaatı: taban → duvarlar (+köşe kütükleri) → pencereler → çatı
  const s = (a, b) => X.smooth(X.span(f, a, b)), F0 = SF("floor"), W0 = SF("walls"), P0 = SF("windows"), C0 = SF("roof");
  const p = f < F0 ? 0 : f < W0 ? R.fr(0) * s(F0 + 30, W0 - 10) : f < P0 ? R.fr(0) + (R.fr(2) - R.fr(0)) * s(W0, P0 - 10) : f < C0 ? R.fr(2) + (R.fr(3) - R.fr(2)) * s(P0, C0 - 10) : R.fr(3) + (1 - R.fr(3)) * s(C0 + 10, C0 + 120);
  R.V.progress("firin", f < SF("recap") ? 0 : p);
  R.pile.forEach((m, i) => (m.visible = f < SF("stones") + 25 + i * 10 || f < SF("recap")));
  if (f >= C0) light = ["day", "golden", Math.min(1, X.span(f, C0, C0 + 90))];
  if (f >= SF("ayse") && f < SF("cta")) light = "golden";
  const [hx, , hz] = R.V.at("firin"), fz = hz + 3.4;
  const usta = (o, p, y) => put("usta", 7, p, o, y), elif = (o, p, y) => put("elif", 3, p, o, y), can = (o, p, y) => put("can", 5, p, o, y);
  const baba = (o, p, y) => put("baba", 11, p, o, y), anne = (o, p, y) => put("anne", 12, p, o, y), kiz = (o, p, y) => put("kiz", 13, p, o, y), ayse = (o, p, y) => put("ayse", 17, p, o, y);
  const STN = { kind: "bag", hand: "r", text: "", col: "#8a8a92" }, PAP = { kind: "paper", hand: "r" };
  switch (sh.name) {
    case "hook": ayse({ face: "happy", arms: "hold", prop: PAP }, [hx - 0.6, 0, fz]); anne({ face: "wow", arms: "cheer" }, [hx + 0.6, 0, fz + 0.2]);
      cam = C([hx, 1.6, fz + 5.2], [hx, 1.2, fz - 0.2], 48, [hx, 1.7, fz + 4.6]); overlay = title("KÖYÜN İLK\nFIRINI!", 200, 104, "#ffd86a"); break;
    case "recap": usta({ face: "determined", arms: "point" }, [hx - 1.0, 0, fz]); anne({ face: "happy", talk: E.talk(f), arms: "cheer" }, [hx + 0.6, 0, fz + 0.2]);
      cam = C([hx + 1.5, 4.5, fz + 8.5], [hx, 0.6, hz + 0.5], 50, [hx + 0.8, 4.0, fz + 7.6]); overlay = title(t < 90 ? "ÖNCEKİ BÖLÜM:\nESKİ ÇİZİM" : "FIRINCI\nZEHRA", 200, 88, t < 90 ? "#ffffff" : "#ffd86a"); break;
    case "stones": elif({ face: "happy", arms: t % 50 < 25 ? "reach" : "hold", prop: t % 50 < 25 ? undefined : STN }, [11.6, 0, 4.7], 0.7); can({ face: "grin", arms: "hold", prop: STN }, [13.4, 0, 4.9], -0.6);
      cam = C([12.4, 2.4, 10.6], [12.5, 1.0, 3.8], 46, [12.2, 2.2, 10.0]); overlay = title("GRİ\nTAŞLAR", 200, 104, "#d8d8e0"); break;
    case "carry": { const k = X.span(f, f0, f1), x0 = 6.5 - 7 * k, yw = -Math.PI / 2 + 0.25;
      baba({ face: "determined", arms: "hold", prop: STN, legs: "walk", phase: f / 15 }, [x0, 0, 4.2], yw); usta({ face: "happy", arms: "hold", prop: STN, legs: "walk", phase: f / 15 + 0.5 }, [x0 + 1.3, 0, 4.6], yw);
      cam = C([x0 - 1.0, 1.8, 10.2], [x0 + 0.4, 1.0, 4.2], 50); overlay = title("SIRT SIRTA\nTAŞIYORUZ", 200, 96, "#ffffff"); } break;
    case "floor": usta({ face: "determined", arms: t < 70 ? "point" : "reach", look: -0.3 }, [hx - 1.4, 0, fz - 0.4]); baba({ face: "happy", arms: "reach" }, [hx + 1.4, 0, fz - 0.4]);
      cam = C([hx + 0.4, 4.6, fz + 6.4], [hx, 0.4, hz + 0.6], 52, [hx + 0.2, 4.2, fz + 5.8]); overlay = title("TAŞ\nTABAN", 200, 104, "#ffffff"); break;
    case "walls": elif({ face: "determined", arms: "reach", look: -0.4 }, [hx + 1.7, 0, fz - 0.6]); usta({ face: "happy", arms: "up" }, [hx - 1.7, 0, fz - 0.6]);
      cam = C([hx + 2.2, 3.4, fz + 6.8], [hx, 1.4, hz + 0.6], 52, [hx + 1.0, 3.1, fz + 7.0]); overlay = title("TAŞ TAŞ\nYÜKSELİYOR", 200, 96, "#ffd86a"); break;
    case "windows": { const sx = hx + 2.9; can({ face: "happy", arms: "reach", look: -0.6 }, [sx - 0.1, 0, hz + 1.05], -Math.PI / 2 + 0.9); kiz({ face: "grin", arms: t < 70 ? "point" : "cheer" }, [sx + 0.35, 0, hz - 0.05]);
      cam = C([sx + 4.4, 1.0, hz + 0.6], [sx - 0.4, 0.95, hz + 0.5], 52, [sx + 4.0, 1.05, hz + 0.6]); overlay = title("İKİ KÜÇÜK\nPENCERE!", 200, 100, "#9ac8ff"); } break;
    case "roof": { const ok = t > d * 0.6;
      usta({ face: ok ? "laugh" : "determined", arms: ok ? "cheer" : "up" }, [hx - 1.6, 0, fz + 0.4]); anne({ face: ok ? "laugh" : "wow", arms: ok ? "cheer" : "hang" }, [hx - 0.5, 0, fz + 0.7]); baba({ face: "happy", arms: ok ? "cheer" : "hang" }, [hx + 0.6, 0, fz + 0.7]); kiz({ face: "grin", arms: "cheer" }, [hx + 1.5, 0, fz + 1.1]);
      cam = C([hx, 2.6, fz + 7.6], [hx, 2.0, hz + 0.4], 54, [hx, 2.4, fz + 7.0]); overlay = title(ok ? "FIRIN\nHAZIR MI?" : "ÇATI\nKAPANIYOR", 200, 100, ok ? "#8ae05a" : "#ffffff"); } break;
    case "ayse": ayse({ face: t < 60 ? "think" : "smile", talk: t > 45 ? E.talk(f) : 0, arms: t < 60 ? "hold" : "point", prop: t < 60 ? PAP : undefined }, [hx - 0.45, 0, fz + 0.3], 0.2); anne({ face: t < 80 ? "shock" : "nervous", arms: "hang", look: -0.4 }, [hx + 0.65, 0, fz + 0.6], -0.4);
      cam = C([hx + 0.05, 1.5, fz + 5.6], [hx + 0.05, 1.3, fz + 0.3], 46, null, null, 43); overlay = both(tag("AYŞE NİNE"), title(t < 60 ? "AMA..." : "BACA YOK!", 200, 110, t < 60 ? "#ffffff" : "#ff9a8a")); break;
    case "cta": light = "golden"; cam = C([4, 8, 18], [-4, 1, 4], 52, [3, 7.4, 17]); overlay = title("DEVAMI\nYARIN 10:00'DA!", 220, 100, "#ffd86a"); break;
  }
  const o0 = overlay, cta = followCTA(f, meta.anchors[meta.anchors.length - 1], "DEVAMI YARIN 10:00"), bd = badge(7);
  overlay = (g, w, h, x) => { if (o0) o0(g, w, h, x); bd(g, w, h, x); cta(g, w, h, x); };
  const dof = { focus: A.length ? A[0].pos.map((v, i) => (i === 1 ? 1.2 : v)) : cam.look, amount: A.length && sh.name !== "carry" ? 2 : 0, range: 2.5 };
  return { cam, light, dof, actors: A, fx: FX, flash: 0, overlay, focusPt: cam.look };
}
