// Blok Köy 2. bölüm (15:00) — köprü ve Ayşe Nine. Blok/voksel stili köy dizisi (kurgu), cizgi-short, Türkçe sesli. A/B yok; sonunda "devamı" saati.
import { Village } from "./engine/village.js";
export const meta = { fps: 30, style: "voxel", frames: 1343, anchors: [14, 152, 346, 488, 618, 725, 919, 997, 1153, 1269] };
const SHOTS = [[0, "hook"], [148, "recap"], [342, "work"], [484, "grow"], [614, "hut"], [721, "ayse"], [915, "seeds"], [993, "whisper"], [1149, "nowater"], [1265, "cta"]];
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
export function build(E) {
  R.V = new Village(E, { done: ["ev1", "kulube"], building: ["kopru"] });
  castAll(E, ["usta", "elif", "ayse"]);
}
export function frame(f, E) {
  const X = E.X, sh = shotAt(f), { t, d, f0, f1 } = sh, A = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const C = (p0, l0, v0, p1, l1, v1) => E.camAt(f, [{ f: f0, pos: p0, look: l0, fov: v0 }, { f: f1, pos: p1 || p0, look: l1 || l0, fov: v1 || v0 }], { creep: 0.03 });
  const put = (id, seed, pos, o) => A.push({ id, pos, st: st(seed, o) });
  let cam, light = "day", overlay = null;
  R.V.progress("kopru", f < SF("grow") ? 0 : X.smooth(X.span(f, SF("grow") + 5, SF("hut") - 10)));
  const usta = (o, p) => put("usta", 7, p, o), elif = (o, p) => put("elif", 3, p, o), ayse = (o, p = [22.5, 0, -0.6]) => put("ayse", 9, p, o);
  const BAG = { kind: "bag", hand: "r", text: "", col: "#b8c878" };
  switch (sh.name) {
    case "hook": usta({ face: "think", arms: "chin", look: 0.6 }, [11.8, 0, 2.4]); elif({ face: "determined", arms: "point", look: 0.6 }, [12.9, 0, 1.8]);
      cam = C([11.4, 2.0, 7.8], [13.2, 1.3, 0.6], 46, [11.7, 2.0, 7.3]); overlay = title("KARŞI KIYIYA\nKÖPRÜ LAZIM!", 200, 90, "#ffd86a"); break;
    case "recap": cam = t < 100 ? C([-1, 9, 9], [-5.4, 1.0, -3.6], 50, [-1.5, 8, 8]) : C([10, 9, 10], [20, 0, -2], 50, [11, 8, 9]); overlay = title(t < 100 ? "ÖNCEKİ BÖLÜM:\nİLK EV" : "NEHRİN ÖTESİNDE\nBİR FENER", 200, 84, t < 100 ? "#ffffff" : "#ffd86a"); break;
    case "work": usta({ face: "determined", arms: Math.floor(t / 10) % 2 ? "reach" : "up", look: 0.4 }, [11.6, 0, 1.6]); elif({ face: "happy", arms: "hold", look: 0.3 }, [12.8, 0, 2.4]);
      cam = C([10.6, 1.8, 6.6], [12.2, 1.2, 1.8], 46, [10.9, 1.8, 6.2]); overlay = title("KALAS VE\nKÜTÜK", 200, 96, "#ffffff"); break;
    case "grow": cam = C([12.5, 6.5, 9.5], [16.2, 0.4, 0], 50, [13.5, 6.0, 9.0]); overlay = title("KÖPRÜ\nUZUYOR!", 200, 100, "#8ae05a"); break;
    case "hut": usta({ face: "wow", arms: "hang", look: -0.4 }, [20.8, 0, 1.2]); elif({ face: "think", arms: "hang", look: -0.4 }, [21.9, 0, 1.6]);
      cam = C([19.4, 2.2, 5.6], [22.3, 1.3, -1.6], 48, [19.8, 2.1, 5.0]); overlay = title("ESKİ BİR\nKULÜBE", 200, 96, "#ffffff"); break;
    case "ayse": ayse({ face: t > 40 ? "talk" : "happy", talk: t > 40 ? E.talk(f) : 0, arms: t > 40 ? "present" : "hang" });
      cam = C([22.5, 1.6, 3.4], [22.5, 1.3, -0.6], 44, null, null, 41); overlay = both(tag("AYŞE NİNE"), title(t < 100 ? "BEN AYŞE NİNE" : "YILLARDIR\nYALNIZIM", 200, 92, t < 100 ? "#ffd86a" : "#ffffff")); break;
    case "seeds": ayse({ face: "happy", arms: "holdR", prop: BAG, look: -0.5 }, [22.9, 0, -0.5]); elif({ face: "wow", arms: "reach", look: 0.5 }, [21.8, 0, 0.3]);
      cam = C([22.2, 1.7, 4.2], [22.3, 1.2, -0.1], 46, [22.3, 1.7, 3.8]); overlay = title("BİR KESE\nTOHUM", 200, 96, "#8ae05a"); break;
    case "whisper": ayse({ face: "think", talk: E.talk(f), arms: "whisper", look: -0.3 }, [22.9, 0, -0.5]); elif({ face: "nervous", arms: "hold", prop: BAG, look: 0.5 }, [21.8, 0, 0.3]);
      cam = C([22.4, 1.6, 3.4], [22.5, 1.3, -0.2], 44, null, null, 41); overlay = both(tag("AYŞE NİNE"), title("SADECE TEMİZ\nKUYU SUYU!", 200, 88, "#9ac8ff")); break;
    case "nowater": usta({ face: "think", arms: "chin", look: 0.4 }, [-6.0, 0, 1.4]); elif({ face: "sad", arms: "hold", prop: BAG, look: -0.4 }, [-4.6, 0, 1.6]);
      cam = C([-5.3, 1.8, 6.6], [-5.3, 1.3, 1.4], 46, [-5.3, 1.8, 6.0]); overlay = title("TEK DAMLA\nSU YOK!", 200, 100, "#ff6a5a"); break;
    case "cta": cam = C([4, 12, 16], [6, 0, -2], 50, [5, 11, 14.5]); overlay = title("DEVAMI\nSAAT 20:00'DE!", 220, 100, "#ffd86a"); break;
  }
  const o0 = overlay, cta = followCTA(f, meta.anchors[meta.anchors.length - 1], "DEVAMI BUGÜN 20:00"), bd = badge(2);
  overlay = (g, w, h, x) => { if (o0) o0(g, w, h, x); bd(g, w, h, x); cta(g, w, h, x); };
  const dof = { focus: A.length ? A[0].pos.map((v, i) => (i === 1 ? 1.2 : v)) : cam.look, amount: A.length ? 2 : 0, range: 2.5 };
  return { cam, light, dof, actors: A, fx: [], flash: 0, overlay, focusPt: cam.look };
}
