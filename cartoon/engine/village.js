// cizgi-short · "Blok Köy" dünyası (özgün blok/voksel köy; meta.style = "voxel" ile kullanılır).
// Kullanım (story.js):  import { Village } from "./engine/village.js";
//   build(E):  R.V = new Village(E, { done: ["ev1", "kopru"], building: "kuyu" });
//   frame(f):  R.V.progress("kuyu", 0..1)   // inşaatı blok blok gösterir (alttan üste)
//              R.V.at("kuyu") -> [x, y, z] yapı merkezi (metre);  R.V.B = blok boyu (m)
// Yapı kimlikleri ve yerleri aşağıdaki PLOTS tablosundadır. Yeni yapı eklerken yalnızca sona ekle; eski yapıların yerini değiştirme
// (önceki bölümlerdeki köy görünümü bozulmasın).
import * as THREE from "three";

export const B = 0.9; // 1 blok = 0.9 m (karakter ~2 blok boyunda)
const hsh = (x, y, z) => { let h = (x * 374761393 + y * 668265263 + z * 2147483647) | 0; h = (h ^ (h >>> 13)) * 1274126177; return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };

// ---------- 16x16 piksel dokular (özgün, kodla) ----------
function tex16(draw, o = {}) {
  const c = document.createElement("canvas"); c.width = c.height = 16; const g = c.getContext("2d");
  const px = (x, y, col) => { g.fillStyle = col; g.fillRect(x, y, 1, 1); };
  draw(px, g);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.magFilter = t.minFilter = THREE.NearestFilter; t.generateMipmaps = false;
  t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}
const shadeC = (hex, k) => { const c = new THREE.Color(hex); c.r = Math.min(1, c.r * k); c.g = Math.min(1, c.g * k); c.b = Math.min(1, c.b * k); return "#" + c.getHexString(); };
const noise = (base, amt = 0.12, seed = 1) => (px) => { for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) px(x, y, shadeC(base, 1 - amt + 2 * amt * hsh(x, y, seed))); };
const TEX = {};
function makeTex() {
  if (TEX.ready) return TEX;
  TEX.grassTop = tex16((px) => noise("#6fae3e", 0.16, 1)(px));
  TEX.grassSide = tex16((px) => { noise("#8a5f3a", 0.14, 2)(px); for (let x = 0; x < 16; x++) { const d = 3 + Math.floor(hsh(x, 0, 3) * 2.5); for (let y = 0; y < d; y++) px(x, y, shadeC("#6fae3e", 0.85 + 0.3 * hsh(x, y, 4))); } });
  TEX.dirt = tex16((px) => noise("#8a5f3a", 0.15, 5)(px));
  TEX.planks = tex16((px) => { for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const row = y >> 2, seam = (y & 3) === 3 || ((x + row * 5) % 16 === 0); px(x, y, seam ? "#7a5530" : shadeC("#b8864e", 0.9 + 0.2 * hsh(x >> 1, y, 6))); } });
  TEX.planksDark = tex16((px) => { for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const row = y >> 2, seam = (y & 3) === 3 || ((x + row * 5) % 16 === 0); px(x, y, seam ? "#3a2416" : shadeC("#6a4428", 0.9 + 0.2 * hsh(x >> 1, y, 7))); } });
  TEX.log = tex16((px) => { for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) px(x, y, x % 4 === 0 ? "#4a3018" : shadeC("#6b4a2a", 0.85 + 0.3 * hsh(x, y >> 2, 8))); });
  TEX.logTop = tex16((px) => { for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const r = Math.max(Math.abs(x - 7.5), Math.abs(y - 7.5)); px(x, y, r > 6.5 ? "#6b4a2a" : Math.floor(r) % 2 ? "#c89a5e" : "#a87a44"); } });
  TEX.stone = tex16((px) => { noise("#8e8e92", 0.12, 9)(px); for (let i = 0; i < 6; i++) px(Math.floor(hsh(i, 1, 10) * 16), Math.floor(hsh(i, 2, 10) * 16), "#6e6e72"); });
  TEX.cobble = tex16((px) => { for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const cx = (x + (y >> 2) * 3) % 5, edge = cx === 0 || y % 4 === 0; px(x, y, edge ? "#5a5a5e" : shadeC("#9a9aa0", 0.85 + 0.3 * hsh(x >> 1, y >> 1, 11))); } });
  TEX.leaves = tex16((px) => { for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const v = hsh(x, y, 12); px(x, y, v < 0.12 ? "#2a4a1a" : shadeC("#3f8a2e", 0.8 + 0.4 * v)); } });
  TEX.glass = tex16((px) => { for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const e = x === 0 || y === 0 || x === 15 || y === 15; px(x, y, e ? "#dfe8ee" : (x - y === 3 || x - y === 4) ? "#ffffff" : "#a8d4ee"); } });
  TEX.roof = tex16((px) => { for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) px(x, y, (y & 3) === 3 ? "#6a2418" : shadeC("#a8402a", 0.88 + 0.24 * hsh(x >> 1, y, 13))); });
  TEX.white = tex16((px) => { for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) px(x, y, (x === 0 || y === 0) ? "#d8d2c6" : shadeC("#f2eee4", 0.96 + 0.06 * hsh(x, y, 14))); });
  TEX.water = tex16((px) => { for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) px(x, y, shadeC("#3a78c8", 0.85 + 0.3 * hsh(x >> 1, y, 15))); });
  TEX.path = tex16((px) => noise("#b89a62", 0.14, 16)(px));
  TEX.sand = tex16((px) => noise("#e2d29a", 0.08, 17)(px));
  TEX.farm = tex16((px) => { for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) px(x, y, y % 4 === 0 ? "#3e2814" : shadeC("#5e3e22", 0.85 + 0.3 * hsh(x, y, 18))); });
  TEX.door = tex16((px) => { for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const fr = x < 2 || x > 13 || y < 1; px(x, y, fr ? "#4a2e16" : (x > 4 && x < 11 && y > 3 && y < 7) ? "#a8d4ee" : shadeC("#8a5a30", 0.9 + 0.2 * hsh(x >> 2, y, 19))); } px(11, 9, "#e8c45a"); });
  TEX.woolR = tex16((px) => noise("#c8342e", 0.08, 20)(px));
  TEX.woolW = tex16((px) => noise("#eeeeea", 0.05, 21)(px));
  TEX.woolY = tex16((px) => noise("#e8b828", 0.08, 22)(px));
  TEX.woolB = tex16((px) => noise("#2a5fa8", 0.08, 23)(px));
  TEX.lamp = tex16((px) => { for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const e = x < 2 || y < 2 || x > 13 || y > 13; px(x, y, e ? "#4a3a2a" : shadeC("#ffd870", 0.9 + 0.2 * hsh(x, y, 24))); } });
  TEX.brick = tex16((px) => { for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const row = y >> 2, m = (y & 3) === 3 || ((x + (row % 2) * 4) & 7) === 7; px(x, y, m ? "#c8bcae" : shadeC("#a84a36", 0.9 + 0.2 * hsh(x >> 1, y, 25))); } });
  TEX.wheat = tex16((px) => { for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) if ((x % 4 === 1 || x % 4 === 2) && y > 3 + (x % 3)) px(x, y, y < 7 ? "#d8b848" : "#6aa83a"); });
  TEX.ready = true; return TEX;
}

// blok tipleri: [yan, üst, alt] dokular
const TYPES = {
  grass: ["grassSide", "grassTop", "dirt"], dirt: ["dirt"], planks: ["planks"], dark: ["planksDark"], log: ["log", "logTop", "logTop"], stone: ["stone"], cobble: ["cobble"],
  leaves: ["leaves"], glass: ["glass"], roof: ["roof"], white: ["white"], water: ["water"], path: ["path"], sand: ["sand"], farm: ["dirt", "farm", "dirt"], door: ["door", "planks", "planks"],
  woolR: ["woolR"], woolW: ["woolW"], woolY: ["woolY"], woolB: ["woolB"], lamp: ["lamp"], brick: ["brick"],
};

// ---------- yapılar (blok listesi üreticiler; koordinatlar blok biriminde, y = 0 zeminin üstü) ----------
function box(L, x0, y0, z0, x1, y1, z1, t) { for (let y = y0; y <= y1; y++) for (let z = z0; z <= z1; z++) for (let x = x0; x <= x1; x++) L.push([x, y, z, t]); }
function house(o = {}) { // w x d taban, h duvar yüksekliği; kapı önde (+z)
  const { w = 5, d = 5, h = 3, wall = "planks", corner = "log", roof = "roof", floor = "planks" } = o, L = [], X = Math.floor(w / 2), Z = Math.floor(d / 2);
  box(L, -X, 0, -Z, X, 0, Z, floor === "cobble" ? "cobble" : floor);
  for (let y = 1; y <= h; y++) for (let z = -Z; z <= Z; z++) for (let x = -X; x <= X; x++) {
    const edge = Math.abs(x) === X || Math.abs(z) === Z; if (!edge) continue;
    const cor = Math.abs(x) === X && Math.abs(z) === Z;
    const doorHere = z === Z && x === 0 && y <= 2, win = y === 2 && !cor && ((Math.abs(z) === Z && Math.abs(x) === 2 && X >= 3) || (Math.abs(x) === X && Math.abs(z) === 1));
    L.push([x, y, z, cor ? corner : doorHere ? (y === 1 ? "door" : "door") : win ? "glass" : wall]);
  }
  for (let k = 0; k <= Z + 1; k++) { const y = h + 1 + k, zz = Z + 1 - k; if (zz < 0) break; for (let x = -X - 1; x <= X + 1; x++) { L.push([x, y, zz, roof]); if (zz !== 0) L.push([x, y, -zz, roof]); } if (zz > 0) for (let z = -zz + 1; z <= zz - 1; z++) for (const x of [-X, X]) L.push([x, y, z, wall]); }
  return L;
}
function villa() {
  const L = [], X = 5, Z = 4;
  box(L, -X - 1, 0, -Z - 1, X + 1, 0, Z + 4, "stone"); // taban + teras
  for (let fl = 0; fl < 2; fl++) for (let y = 1 + fl * 4; y <= 4 + fl * 4; y++) for (let z = -Z; z <= Z; z++) for (let x = -X; x <= X; x++) {
    const edge = Math.abs(x) === X || Math.abs(z) === Z; if (!edge) { if (y === 4 + fl * 4) L.push([x, y, z, "white"]); continue; }
    const cor = Math.abs(x) === X && Math.abs(z) === Z, door = fl === 0 && z === Z && Math.abs(x) <= 0 && y <= 3;
    const win = !cor && y >= 2 + fl * 4 && y <= 3 + fl * 4 && ((z === Z && Math.abs(x) >= 1 && Math.abs(x) <= 4) || (Math.abs(x) === X && Math.abs(z) <= 2));
    L.push([x, y, z, door ? "door" : win ? "glass" : cor ? "stone" : y === 4 + fl * 4 ? "stone" : "white"]);
  }
  for (let x = -X - 1; x <= X + 1; x++) for (const z of [-Z - 1, Z + 1]) L.push([x, 9, z, "white"]); for (let z = -Z; z <= Z; z++) for (const x of [-X - 1, X + 1]) L.push([x, 9, z, "white"]);
  box(L, -3, 0, Z + 2, 3, 0, Z + 4, "water"); // havuz
  for (const x of [-X - 1, X + 1]) L.push([x, 1, Z + 3, "lamp"]);
  return L;
}
function well() { const L = []; for (let z = -1; z <= 1; z++) for (let x = -1; x <= 1; x++) L.push([x, 0, z, x === 0 && z === 0 ? "water" : "cobble"]); for (const x of [-1, 1]) box(L, x, 1, 0, x, 2, 0, "log"); box(L, -1, 3, -1, 1, 3, 1, "dark"); return L; }
function farm() { const L = []; for (let z = -2; z <= 2; z++) for (let x = -4; x <= 4; x++) L.push([x, 0, z, x === 0 ? "water" : "farm"]); for (let x = -5; x <= 5; x++) for (const z of [-3, 3]) L.push([x, 0, z, "log"]); return L; }
function bridge() { const L = []; for (let x = -4; x <= 4; x++) { const y = Math.abs(x) <= 2 ? 1 : 0; for (let z = -1; z <= 1; z++) L.push([x, y, z, "planks"]); for (const z of [-2, 2]) if (Math.abs(x) === 4) L.push([x, y + 1, z, "log"]); } L.push([-4, 2, -2, "lamp"]); L.push([4, 2, 2, "lamp"]); return L; }
function bakery() { const L = house({ w: 5, d: 5, h: 3, wall: "cobble", corner: "log", roof: "dark", floor: "cobble" }); for (let y = 1; y <= 8; y++) L.push([2, y, -3, "brick"]); return L; }
function market() { const L = []; for (const [cx, col] of [[-3, "woolR"], [0, "woolY"], [3, "woolB"]]) { for (const x of [cx - 1, cx + 1]) for (const z of [-1, 1]) box(L, x, 0, z, x, 2, z, "log"); box(L, cx, 0, 1, cx, 0, 1, "planks"); for (let x = cx - 1; x <= cx + 1; x++) for (let z = -1; z <= 1; z++) L.push([x, 3, z, (x + z) % 2 ? col : "woolW"]); } return L; }
function tower() { const L = []; for (let y = 1; y <= 10; y++) for (let z = -1; z <= 1; z++) for (let x = -1; x <= 1; x++) if (Math.abs(x) === 1 || Math.abs(z) === 1) L.push([x, y, z, y === 7 && x === 0 && z === 1 ? "woolW" : "stone"]); box(L, -2, 0, -2, 2, 0, 2, "cobble"); box(L, -2, 11, -2, 2, 11, 2, "roof"); box(L, -1, 12, -1, 1, 12, 1, "roof"); L.push([0, 13, 0, "roof"]); return L; }
function windmill() { // 16. bölümde yeniden tasarlandı (önceden hiç kullanılmamıştı): taş temel, 5x5 taş gövde, kapı ve pencereler, ahşap kuşak ve çatı; kanatlar story.js'te dönen mesh (sıra karışmasın diye burada yok)
  const L = []; box(L, -2, 0, -2, 2, 0, 2, "cobble");
  for (let y = 1; y <= 6; y++) for (let z = -2; z <= 2; z++) for (let x = -2; x <= 2; x++) { if (Math.abs(x) !== 2 && Math.abs(z) !== 2) continue; const cor = Math.abs(x) === 2 && Math.abs(z) === 2, door = z === 2 && x === 0 && y <= 2, win = y === 4 && !cor && ((Math.abs(x) === 2 && z === 0) || (z === -2 && x === 0)); L.push([x, y, z, door ? "door" : win ? "glass" : cor ? "log" : "cobble"]); }
  for (let z = -2; z <= 2; z++) for (let x = -2; x <= 2; x++) if (Math.abs(x) === 2 || Math.abs(z) === 2) L.push([x, 7, z, "dark"]);
  box(L, -1, 8, -1, 1, 8, 1, "dark"); L.push([0, 9, 0, "dark"]); return L; }
function school() { const L = house({ w: 9, d: 5, h: 3, wall: "brick", corner: "stone", roof: "dark", floor: "planks" }); return L; }
function lampPost() { const L = []; box(L, 0, 1, 0, 0, 3, 0, "log"); L.push([0, 4, 0, "lamp"]); return L; }

// Köy planı: yapı kimliği -> { at: [x, z] blok, gen, rot }. YENİ YAPILARI SONA EKLE.
export const PLOTS = {
  ev1: { at: [-6, -4], gen: () => house({}) },
  kopru: { at: [18, 0], gen: bridge },
  kuyu: { at: [0, 0], gen: well },
  tarla: { at: [-14, -2], gen: farm },
  ev2: { at: [6, -5], gen: () => house({ wall: "planks", roof: "dark" }) },
  firin: { at: [-6, 6], gen: bakery },
  pazar: { at: [5, 7], gen: market },
  ev3: { at: [11, 8], gen: () => house({ w: 5, d: 5, h: 3, wall: "white", corner: "log", roof: "roof" }) },
  villa: { at: [-17, 12], gen: villa },
  okul: { at: [0, 17], gen: school },
  degirmen: { at: [-22, -12], gen: windmill },
  kule: { at: [0, -13], gen: tower },
  fener1: { at: [3, 3], gen: lampPost }, fener2: { at: [-3, 3], gen: lampPost }, fener3: { at: [3, -3], gen: lampPost }, fener4: { at: [-3, -3], gen: lampPost },
  ev4: { at: [12, -12], gen: () => house({ w: 7, d: 5, h: 3, wall: "cobble", corner: "log", roof: "roof" }) },
  ev5: { at: [-12, -14], gen: () => house({ w: 5, d: 5, h: 4, wall: "brick", corner: "stone", roof: "dark" }) },
  kulube: { at: [25, -3], gen: () => { const L = house({ w: 3, d: 3, h: 2, wall: "dark", corner: "log", roof: "roof" }); L.push([2, 1, 2, "log"]); L.push([2, 2, 2, "lamp"]); return L; } },
  selimev: { at: [12, 12], gen: () => house({ w: 5, d: 5, h: 3, wall: "white", corner: "log", roof: "roof" }) }, // 13. bölüm: tüccar Selim'in beyaz evi (ev3 arsası pazarla çakıştığı için)
};
const RIVER_X = 18; // nehir (x = 16..20 blok), kuzey-güney akar

export class Village {
  constructor(E, o = {}) {
    makeTex(); this.E = E; this.B = B; this.ims = {}; this.mats = {};
    const done = o.done || [], building = [].concat(o.building || []);
    const geo = new THREE.BoxGeometry(B, B, B);
    const mat = (t) => { if (this.mats[t]) return this.mats[t]; const [s, top = s, bot = top === s ? s : s] = TYPES[t];
      const M = (k) => new THREE.MeshStandardMaterial({ map: TEX[k], roughness: 0.95, metalness: 0, transparent: t === "glass" || t === "water", opacity: t === "water" ? 0.85 : t === "glass" ? 0.75 : 1, emissive: new THREE.Color(t === "lamp" ? "#ffc860" : "#000000"), emissiveIntensity: t === "lamp" ? 0.9 : 0, emissiveMap: t === "lamp" ? TEX.lamp : null });
      const ms = [M(s), M(s), M(top), M(t === "grass" ? "dirt" : bot), M(s), M(s)]; this.mats[t] = ms; return ms; };
    // ---- arazi: çimen düzlemi + nehir + patika ----
    const size = 140, gt = TEX.grassTop.clone(); gt.needsUpdate = true; gt.repeat.set(size / B, size / B);
    const g = new THREE.Mesh(new THREE.PlaneGeometry(size, size), new THREE.MeshStandardMaterial({ map: gt, roughness: 1 })); g.rotation.x = -Math.PI / 2; g.position.y = -0.001; g.receiveShadow = true; E.scene.add(g);
    const wt = TEX.water.clone(); wt.needsUpdate = true; wt.repeat.set(5, size / B);
    const w = new THREE.Mesh(new THREE.PlaneGeometry(5 * B, size), new THREE.MeshStandardMaterial({ map: wt, roughness: 0.3, transparent: true, opacity: 0.92 })); w.rotation.x = -Math.PI / 2; w.position.set(RIVER_X * B, 0.012, 0); E.scene.add(w);
    for (const sx of [15.5, 20.5]) { const st = TEX.sand.clone(); st.needsUpdate = true; st.repeat.set(1, size / B); const s = new THREE.Mesh(new THREE.PlaneGeometry(B, size), new THREE.MeshStandardMaterial({ map: st, roughness: 1 })); s.rotation.x = -Math.PI / 2; s.position.set(sx * B, 0.014, 0); E.scene.add(s); }
    const bank = new THREE.Mesh(new THREE.BoxGeometry(4 * B, 0.25 * B, size), new THREE.MeshStandardMaterial({ map: TEX.dirt, roughness: 1 })); bank.position.set(RIVER_X * B, -0.25 * B, 0); E.scene.add(bank);
    // ---- bloklar: köy yapıları ----
    const blocks = []; // [wx, wy, wz, type, id, order]
    const add = (id, L) => { const p = PLOTS[id], [ax, az] = p.at; L.slice().sort((a, b) => a[1] - b[1] || a[2] - b[2] || a[0] - b[0]).forEach((b, i) => blocks.push([ax + b[0], b[1], az + b[2], b[3], id, i, L.length])); };
    for (const id of [...done, ...building]) if (PLOTS[id]) add(id, PLOTS[id].gen());
    // patikalar (yapılmış yapılardan kuyuya)
    const occ = new Set(blocks.map((b) => b[0] + "," + b[2]));
    if (done.length) for (const id of done) { const [ax, az] = PLOTS[id].at; let x = ax, z = az + 3; const tx = 0, tz = 0; let n = 0; while ((x !== tx || z !== tz) && n++ < 60) { if (Math.abs(x - tx) > Math.abs(z - tz)) x += Math.sign(tx - x); else z += Math.sign(tz - z); const k = x + "," + z; if (!occ.has(k) && Math.abs(x - RIVER_X) > 2) { blocks.push([x, -0.98, z, "path", "_path", 0, 1]); occ.add(k); } } }
    // ağaçlar (köy alanı dışında, sabit konumlar)
    for (let i = 0; i < 70; i++) { const x = Math.round((hsh(i, 1, 99) - 0.5) * 120), z = Math.round((hsh(i, 2, 99) - 0.5) * 120); if (Math.abs(x) < 26 && Math.abs(z) < 22) continue; if (Math.abs(x - RIVER_X) < 4) continue;
      const h = 4 + Math.floor(hsh(i, 3, 99) * 3); for (let y = 1; y <= h; y++) blocks.push([x, y, z, "log", "_tree", 0, 1]); for (let y = h - 1; y <= h + 1; y++) for (let dz = -2; dz <= 2; dz++) for (let dx = -2; dx <= 2; dx++) { if (dx === 0 && dz === 0 && y < h + 1) continue; if (Math.abs(dx) + Math.abs(dz) > (y === h + 1 ? 1 : 3)) continue; blocks.push([x + dx, y, z + dz, "leaves", "_tree", 0, 1]); } }
    // köye yakın birkaç ağaç (kesilecek ağaçlar dahil)
    for (const [x, z] of [[-11, -9], [9, -11], [-2, -8]]) { const id = "agac" + x + "_" + z; for (let y = 1; y <= 5; y++) blocks.push([x, y, z, "log", id, y, 1]); for (let y = 4; y <= 6; y++) for (let dz = -2; dz <= 2; dz++) for (let dx = -2; dx <= 2; dx++) if (!(dx === 0 && dz === 0 && y < 6) && Math.abs(dx) + Math.abs(dz) <= (y === 6 ? 1 : 3)) blocks.push([x + dx, y, z + dz, "leaves", id, 0, 1]); }
    // ---- instanced çizim: her tip için, inşaat sırası korunarak ----
    this.blocks = blocks; this.byType = {};
    const m4 = new THREE.Matrix4();
    const types = [...new Set(blocks.map((b) => b[3]))];
    for (const t of types) {
      const list = blocks.filter((b) => b[3] === t).sort((a, b) => (a[4] < b[4] ? -1 : a[4] > b[4] ? 1 : a[5] - b[5]));
      const im = new THREE.InstancedMesh(geo, mat(t), list.length);
      list.forEach((b, i) => { m4.makeTranslation(b[0] * B, (b[1] + 0.5) * B, b[2] * B); im.setMatrixAt(i, m4); });
      im.frustumCulled = false; im.castShadow = t !== "water" && t !== "glass"; im.receiveShadow = true; im.userData.list = list; E.scene.add(im); this.ims[t] = im;
    }
    this.building = building; this.full = {}; for (const t in this.ims) this.full[t] = this.ims[t].count;
    this.prog = {}; for (const id of building) this.progress(id, 0);
  }
  /** inşaat ilerlemesi: id yapısının blokları alttan üste p (0..1) oranında görünür */
  progress(id, p) {
    this.prog[id] = Math.max(0, Math.min(1, p));
    for (const t in this.ims) { const im = this.ims[t], list = im.userData.list; let n = 0;
      // listede: önce yapılar alfabetik id, sonra sıra. Görünmeyenleri sona atmak için matrisi sıfır ölçekle.
      const m4 = new THREE.Matrix4();
      list.forEach((b, i) => { const pr = this.prog[b[4]]; const vis = pr === undefined || b[5] < Math.floor(pr * b[6] + 1e-6);
        if (vis) m4.makeTranslation(b[0] * B, (b[1] + 0.5) * B, b[2] * B); else m4.makeScale(0, 0, 0); im.setMatrixAt(i, m4); n++; });
      im.instanceMatrix.needsUpdate = true; }
  }
  /** ağaç kesme: "agac-11_-9" gibi id'li ağacın kütüğü k (0..1) oranında yok olur */
  chop(id, k) { this.prog[id] = 1 - k; this.progress(id, 1 - k); }
  at(id, dy = 0) { const p = PLOTS[id]; return [p.at[0] * B, dy, p.at[1] * B]; }
}
