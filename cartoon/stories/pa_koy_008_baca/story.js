// Blok Köy 8. bölüm (10:00) — kırmızı kilden tuğla, fırının bacası blok blok yükselir, ilk duman ve ilk ekmek; Kemal Usta akşama sürpriz hazırlar. Blok/voksel stili köy dizisi (kurgu), cizgi-short, Türkçe sesli. A/B yok; sonunda "devamı" saati.
import { Village } from "./engine/village.js";
export const meta = { fps: 30, style: "voxel", frames: 1634, anchors: [14, 190, 403, 524, 671, 802, 915, 1063, 1141, 1267, 1366, 1557] };
const SHOTS = [[0, "hook"], [186, "recap"], [399, "clay"], [520, "molds"], [667, "stack"], [798, "rise"], [911, "fire"], [1059, "smoke"], [1137, "smell"], [1263, "bread"], [1362, "usta"], [1553, "cta"]];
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
  R.V = new Village(E, { done: ["ev1", "kulube", "kopru", "kuyu", "tarla", "ev2", "firin"] });
  castAll(E, ["usta", "elif", "can", "baba", "anne", "kiz", "ayse"]);
  R.nb = R.V.ims.brick ? R.V.ims.brick.userData.list.length : 0; // fırın bacası: 8 tuğla
  // tarladaki filizler
  const B = R.V.B, [fx, , fz] = R.V.at("tarla"), sp = [];
  for (let z = -2; z <= 2; z++) for (let x = -4; x <= 4; x++) if (x !== 0) sp.push([fx + x * B, fz + z * B]);
  const SP = new THREE.InstancedMesh(new THREE.BoxGeometry(0.16, 0.3, 0.16), new THREE.MeshStandardMaterial({ color: "#5ac83a", roughness: 0.9 }), sp.length * 2), m4 = new THREE.Matrix4();
  sp.forEach(([x, z], i) => { for (let k = 0; k < 2; k++) { m4.makeTranslation(x + (k ? 0.18 : -0.18), 1.07, z + (k ? -0.15 : 0.15)); SP.setMatrixAt(i * 2 + k, m4); } }); E.scene.add(SP);
  // güneşte kuruyan kil tuğlalar (2 sıra x 5)
  const bm = new THREE.MeshStandardMaterial({ color: "#b8553c", roughness: 0.95 }); R.molds = [];
  for (let r = 0; r < 2; r++) for (let c = 0; c < 5; c++) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.24, 0.62), bm); m.position.set(-1.6 + c * 0.55, 0.12, 5.3 + r * 0.8); m.castShadow = true; E.scene.add(m); R.molds.push(m); }
  // fırın ağzındaki ateş
  R.fire = glowBlock(E, THREE, [-5.4, 0.45, 7.75], 0.4, "#ff8a30", 5, 6);
  // bacadan çıkan duman blokları
  R.puffs = []; for (let i = 0; i < 10; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.55, 0.55), new THREE.MeshStandardMaterial({ color: "#e4e4e8", emissive: new THREE.Color("#9a9aa0"), roughness: 1, transparent: true, opacity: 0.7, depthWrite: false })); m.visible = false; E.scene.add(m); R.puffs.push(m); }
}
export function frame(f, E) {
  const X = E.X, sh = shotAt(f), { t, d, f0, f1 } = sh, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const C = (p0, l0, v0, p1, l1, v1) => E.camAt(f, [{ f: f0, pos: p0, look: l0, fov: v0 }, { f: f1, pos: p1 || p0, look: l1 || l0, fov: v1 || v0 }], { creep: 0.03 });
  const put = (id, seed, pos, o, yaw) => A.push({ id, pos, st: st(seed, o), ...(yaw !== undefined ? { yaw } : {}) });
  let cam, light = "day", overlay = null;
  // baca: istif (0→3 tuğla) → yükseliş (3→8)
  const S0 = SF("stack"), S1 = SF("rise"), S2 = SF("fire");
  const nb = f < S0 ? 0 : f < S1 ? Math.floor(3 * X.span(f, S0 + 20, S1 - 10) + 1e-6) : Math.min(R.nb, 3 + Math.floor((R.nb - 3) * X.span(f, S1 + 5, S2 - 20) + 1e-6));
  if (R.V.ims.brick) R.V.ims.brick.count = f < SF("recap") ? R.nb : nb;
  // kuruyan tuğlalar: kalıp çekiminde belirir, istifte azalır
  const M0 = SF("molds"); R.molds.forEach((m, i) => (m.visible = f >= M0 + 20 + i * 10 && f < S1 + 30 && f >= SF("recap")));
  // ateş
  const fireOn = f >= S2 + 70; R.fire.m.visible = fireOn; R.fire.l.intensity = fireOn ? 4 + 1.5 * Math.sin(f / 3) + Math.sin(f / 1.7) : 0;
  // duman
  const D0 = SF("smoke") - 10, ch = [-3.6, 8.1, 2.7];
  R.puffs.forEach((m, i) => { const a = f - D0 - i * 14; if (a < 0 || f < D0) { m.visible = false; return; } const ph = (a % 140) / 140; m.visible = true;
    m.position.set(ch[0] + ph * 2.2 + 0.25 * Math.sin(i + f / 20), ch[1] + 0.3 + ph * 4.2, ch[2] - ph * 0.5); m.scale.setScalar(0.6 + ph * 1.3); m.rotation.y = i * 0.7 + ph; m.material.opacity = 0.75 * (1 - ph); });
  const U0 = SF("usta");
  if (f >= U0) light = ["golden", "night", Math.min(0.4, 0.4 * X.span(f, U0, U0 + 60))];
  const [hx, , hz] = R.V.at("firin"), fz = hz + 3.4;
  const usta = (o, p, y) => put("usta", 7, p, o, y), elif = (o, p, y) => put("elif", 3, p, o, y), can = (o, p, y) => put("can", 5, p, o, y);
  const baba = (o, p, y) => put("baba", 11, p, o, y), anne = (o, p, y) => put("anne", 12, p, o, y), kiz = (o, p, y) => put("kiz", 13, p, o, y), ayse = (o, p, y) => put("ayse", 17, p, o, y);
  const CLAY = { kind: "bag", hand: "r", text: "", col: "#b8553c" }, WOOD = { kind: "bag", hand: "r", text: "", col: "#7a5230" }, BREAD = { kind: "bag", hand: "r", text: "", col: "#d89a4a" };
    switch (sh.name) {
    case "hook": ayse({ face: "smile", arms: "point" }, [hx - 0.6, 0, fz]); anne({ face: "determined", arms: "cheer" }, [hx + 0.6, 0, fz + 0.2]);
      cam = C([hx, 1.6, fz + 5.2], [hx, 1.2, fz - 0.2], 48, [hx, 1.7, fz + 4.6]); overlay = title("BACA\nZAMANI!", 200, 110, "#ff9a7a"); break;
    case "recap": anne({ face: "happy", talk: E.talk(f), arms: "cheer" }, [hx + 0.5, 0, fz + 0.2]); usta({ face: "smile", arms: "hang" }, [hx - 0.9, 0, fz]);
      cam = C([hx + 1.5, 4.5, fz + 8.5], [hx, 0.8, hz + 0.5], 50, [hx + 0.8, 4.0, fz + 7.6]); overlay = title(t < 100 ? "ÖNCEKİ BÖLÜM:\nBACASIZ FIRIN" : "İLK EKMEK\nİÇİN!", 200, 88, t < 100 ? "#ffffff" : "#ffd86a"); break;
    case "clay": { const k = X.span(f, f0, f1), x0 = 13.2 - 3.2 * k, yw = -Math.PI / 2 + 0.35;
      can({ face: "grin", arms: "hold", prop: CLAY, legs: "walk", phase: f / 14 }, [x0, 0, 4.4], yw); kiz({ face: "happy", arms: "hold", prop: CLAY, legs: "walk", phase: f / 14 + 0.5 }, [x0 + 1.1, 0, 4.9], yw);
      cam = C([x0 - 0.6, 1.5, 9.4], [x0 + 0.5, 0.8, 4.6], 50); overlay = title("KIRMIZI\nKİL", 200, 104, "#ff9a7a"); } break;
    case "molds": elif({ face: t < 70 ? "determined" : "happy", arms: t % 40 < 20 ? "reach" : "hold", look: -0.3 }, [-0.3, 0, 6.9], 0.1);
      cam = C([-0.4, 2.3, 11.0], [-0.4, 0.7, 6.0], 48, [-0.2, 2.1, 10.4]); overlay = title("TUĞLALAR\nKURUYOR", 200, 100, "#ffd86a"); break;
    case "stack": usta({ face: "determined", arms: t % 44 < 22 ? "up" : "reach", look: -0.4 }, [-2.6, 0, 1.6], 1.1);
      cam = C([2.4, 2.0, 2.3], [-3.0, 1.6, 2.2], 50, [2.2, 2.2, 2.4], [-3.1, 1.9, 2.3]); overlay = title("TEK TEK\nDİZİYORUZ", 200, 96, "#ffffff"); break;
    case "rise": { const n = R.V.ims.brick ? R.V.ims.brick.count : 0, done8 = n >= R.nb;
      usta({ face: done8 ? "laugh" : "determined", arms: done8 ? "cheer" : "up" }, [-2.5, 0, 1.4], -0.9);
      cam = C([hx + 7.8, 3.6, hz + 1.2], [-3.4, 3.6, 2.4], 56, [hx + 8.4, 4.4, hz + 1.6], [-3.4, 4.8, 2.4]); overlay = title(done8 ? "SEKİZ\nBLOK!" : ["BİR...", "İKİ...", "ÜÇ...", "DÖRT...", "BEŞ...", "ALTI...", "YEDİ..."][Math.max(0, Math.min(6, n - 1))], 200, 110, done8 ? "#8ae05a" : "#ffffff"); } break;
    case "fire": { const lit = t >= 70; baba({ face: lit ? "happy" : "determined", arms: lit ? "cheer" : "hold", prop: lit ? undefined : WOOD }, [hx - 0.9, 0, fz - 0.2], 0.3); anne({ face: lit ? "laugh" : "think", arms: lit ? "cheer" : "point" }, [hx + 0.8, 0, fz], -0.3);
      cam = C([hx, 1.4, fz + 5.0], [hx, 1.0, fz - 0.6], 50, [hx, 1.3, fz + 4.4]); overlay = title(lit ? "ATEŞ\nYANDI!" : "KURU\nODUN", 200, 104, lit ? "#ffb040" : "#ffffff"); } break;
    case "smoke": cam = C([hx + 7.0, 5.0, hz + 2.6], [-3.4, 7.0, 2.4], 56, [hx + 7.4, 5.4, hz + 2.8], [-3.0, 8.0, 2.2]); overlay = title("İLK\nDUMAN!", 200, 110, "#e8e8f0"); break;
    case "smell": ayse({ face: "happy", arms: "chin" }, [hx - 0.5, 0, fz + 1.4], 0.2); can({ face: "wow", arms: "cheer" }, [hx + 0.55, 0, fz + 1.7], -0.2);
      FX.push({ kind: "hearts", pos: [hx + 0.1, 2.6, fz + 1.5], size: 1.0, t: (t % 40) / 40 });
      cam = C([hx + 0.4, 1.9, fz + 6.4], [hx + 0.1, 1.5, fz + 1.2], 50, [hx + 0.3, 2.1, fz + 6.0]); overlay = title("SICAK EKMEK\nKOKUSU!", 200, 96, "#ffd86a"); break;
    case "bread": anne({ face: "laugh", arms: "present", prop: BREAD }, [hx - 0.1, 0, fz + 0.6]); kiz({ face: "grin", arms: "reach" }, [hx + 1.0, 0, fz + 1.2], -0.5); usta({ face: "happy", arms: "cheer" }, [hx - 1.1, 0, fz + 1.1], 0.5);
      cam = C([hx, 1.7, fz + 6.0], [hx, 1.1, fz + 0.8], 52, [hx, 1.6, fz + 5.5]); overlay = title("İLK\nSOMUN!", 200, 110, "#ffd86a"); break;
    case "usta": usta({ face: t < 50 ? "think" : "smile", talk: t > 40 ? E.talk(f) : 0, arms: t < 50 ? "chin" : "point" }, [1.6, 0, 2.6], 0.15);
      cam = C([1.6, 1.5, 7.4], [1.6, 1.3, 2.6], 46, null, null, 42); overlay = both(tag("KEMAL USTA"), title(t < 50 ? "AMA..." : "BİR SÜRPRİZ!", 200, 104, t < 50 ? "#ffffff" : "#ffd86a")); break;
    case "cta": light = ["golden", "night", 0.4]; cam = C([4, 8, 18], [-4, 1, 4], 52, [3, 7.4, 17]); overlay = title("DEVAMI\nSAAT 15:00'TE!", 220, 100, "#ffd86a"); break;
  }
  const o0 = overlay, cta = followCTA(f, meta.anchors[meta.anchors.length - 1], "DEVAMI BUGÜN 15:00"), bd = badge(8);
  overlay = (g, w, h, x) => { if (o0) o0(g, w, h, x); bd(g, w, h, x); cta(g, w, h, x); };
  const dof = { focus: A.length ? A[0].pos.map((v, i) => (i === 1 ? 1.2 : v)) : cam.look, amount: A.length && sh.name !== "clay" ? 2 : 0, range: 2.5 };
  return { cam, light, dof, actors: A, fx: FX, flash: 0, overlay, focusPt: cam.look };
}
