// cizgi-short · blok/voksel karakter iskeleti — meta.style = "voxel" iken E.actor(...) bunu kullanır.
// Küp kafa, dikdörtgen gövde/kol/bacak, piksel dokular (NearestFilter). Özgün tasarım: renkler spec'ten gelir.
// Rig ile aynı arayüz: root, k, update(st, tint). Desteklenen spec: skin, hair (short/spiky/long/bun/yok), hairCol, hat, hatCol,
// shirt, jacket, pants, shoes, tie, buttons, apron, dress, belt, glasses, moustache, beard, build (kid/stout).
import * as THREE from "three";
import { FACES, ARMS, drawProp, Pen } from "./cast.js";

const rad = (d) => (d * Math.PI) / 180;
const DOWN = new THREE.Vector3(0, -1, 0);
const C = (c) => new THREE.Color(c);
const hex = (c) => "#" + c.getHexString();
const jit = (col, i, amt = 0.07) => { const c = C(col); const k = 1 + amt * (((i * 7919) % 11) / 5 - 1); c.r = Math.min(1, c.r * k); c.g = Math.min(1, c.g * k); c.b = Math.min(1, c.b * k); return hex(c); };

function pixTex(w, h, draw) {
  const c = document.createElement("canvas"); c.width = w; c.height = h; const g = c.getContext("2d"); g.imageSmoothingEnabled = false; draw(g, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestFilter; t.generateMipmaps = false; t.userData.canvas = c; t.userData.g = g; return t;
}
// dokulu düz renk: hafif piksel gürültüsü
const fillNoise = (g, x, y, w, h, col, seed = 1, amt = 0.07) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { g.fillStyle = jit(col, (i + 3) * 31 + (j + 5) * 17 + seed, amt); g.fillRect(x + i, y + j, 1, 1); } };

export class VoxelRig {
  constructor(spec, h) {
    this.spec = spec; this.k = 1; this.mats = [];
    const kid = spec.build === "kid", stout = spec.build === "stout";
    const P = (h / 2.2) * 0.0545 * (kid ? 0.86 : 1); this.P = P; // 1 piksel (m); yetişkin boyu 32 piksel ≈ 1.75 m
    this.kid = kid; this.bw = stout ? 10 : 8; // gövde genişliği (piksel)
    this.root = new THREE.Group(); this.body = new THREE.Group(); this.root.add(this.body);
    this.pivot = new THREE.Group(); this.body.add(this.pivot);
    const skin = spec.skin || "#e8b48c", pants = spec.pants || "#3b3f52", shoes = spec.shoes || "#2a2430", top = spec.jacket || spec.shirt || "#3f6fb5";
    this.cols = { skin, pants, shoes, top };
    // ---- bacaklar ----
    const legTex = (sd) => pixTex(4, 12, (g) => { fillNoise(g, 0, 0, 4, 12, spec.dress ? skin : pants, sd); fillNoise(g, 0, 10, 4, 2, shoes, sd + 9); });
    this.legs = [-1, 1].map((sd) => { const g = new THREE.Group(); g.position.set(sd * 2 * P, 12 * P, 0); this.body.add(g); this.cube(4, 12, 4, this.texMats(legTex(sd), spec.dress ? skin : pants), [0, -6, 0], g); return g; });
    if (spec.dress) { this.skirt = this.cube(this.bw + 1, 7, 5, this.texMats(pixTex(9, 7, (g) => fillNoise(g, 0, 0, 9, 7, spec.dress, 3)), spec.dress), [0, -3.5, 0], this.pivot); }
    // ---- gövde ----
    const bw = this.bw;
    const front = pixTex(bw, 12, (g) => {
      fillNoise(g, 0, 0, bw, 12, top, 2);
      if (spec.jacket) { fillNoise(g, bw / 2 - 1, 0, 2, 12, spec.shirt || "#f4efe4", 5); g.fillStyle = jit(spec.shirt || "#f4efe4", 2, 0.12); g.fillRect(bw / 2 - 2, 0, 1, 2); g.fillRect(bw / 2 + 1, 0, 1, 2); }
      else { g.fillStyle = jit(top, 4, 0.25); g.fillRect(bw / 2 - 2, 0, 4, 1); }
      if (spec.tie) { g.fillStyle = spec.tie; g.fillRect(bw / 2 - 0.5 | 0, 1, 1, 6); }
      if (spec.buttons) { g.fillStyle = spec.buttons; for (const y of [5, 8, 11]) g.fillRect(spec.jacket ? bw / 2 - 2 : bw / 2, y, 1, 1); }
      if (spec.apron) { fillNoise(g, 1, 5, bw - 2, 7, spec.apron, 8); }
      if (spec.belt) { fillNoise(g, 0, 10, bw, 1, spec.belt, 6); }
    });
    const side = pixTex(4, 12, (g) => fillNoise(g, 0, 0, 4, 12, top, 7));
    const tm = this.mat(top, { map: side }), fm = this.mat(top, { map: front });
    this.cube(bw, 12, 4, [tm, tm, tm, tm, fm, tm], [0, 6, 0], this.pivot); this.torsoTop = 12;
    // ---- kollar ----
    const sleeve = spec.jacket || spec.shirt || top;
    const armTex = (sd) => pixTex(4, 12, (g) => { fillNoise(g, 0, 0, 4, 12, skin, sd + 20, 0.05); fillNoise(g, 0, 0, 4, 5, sleeve, sd + 3); });
    this.arms = [-1, 1].map((sd) => { const g = new THREE.Group(); g.position.set(sd * (bw / 2 + 2) * P, 11 * P, 0); this.pivot.add(g); const tx = armTex(sd); this.cube(4, 12, 4, this.texMats(tx, skin), [0, -5, 0], g); return g; });
    // ---- kafa ----
    this.head = new THREE.Group(); this.head.position.y = 12 * P; this.pivot.add(this.head);
    this.face = pixTex(8, 8, () => {});
    const hair = spec.hair ? spec.hairCol || "#3a2a20" : null, hatted = !!spec.hat;
    const headSide = (kind) => pixTex(8, 8, (g) => {
      fillNoise(g, 0, 0, 8, 8, skin, kind === "back" ? 41 : 43, 0.05);
      if (hair) { if (kind === "top") fillNoise(g, 0, 0, 8, 8, hair, 11); else if (kind === "back") fillNoise(g, 0, 0, 8, spec.hair === "long" ? 8 : 6, hair, 12); else { fillNoise(g, 0, 0, 8, 2, hair, 13); fillNoise(g, kind === "left" ? 4 : 0, 2, 4, spec.hair === "long" ? 6 : 3, hair, 14); } }
      if (kind === "side" || kind === "left") { g.fillStyle = jit(skin, 3, 0.2); g.fillRect(kind === "left" ? 2 : 5, 4, 1, 2); }
    });
    const sideR = headSide("side"), sideL = headSide("left"), topT = headSide("top"), backT = headSide("back");
    const hm = [this.mat(skin, { map: sideR }), this.mat(skin, { map: sideL }), this.mat(skin, { map: topT }), this.mat(skin, { map: topT }), this.mat(skin, { map: this.face, base: skin }), this.mat(skin, { map: backT })];
    this.cube(8, 8, 8, hm, [0, 4, 0], this.head);
    if (hair && !hatted) {
      if (spec.hair === "spiky") for (let i = 0; i < 4; i++) this.cube(2, 2, 2, this.mat(hair, { map: pixTex(2, 2, (g) => fillNoise(g, 0, 0, 2, 2, hair, i)) }), [-3 + i * 2, 8.6 + (i % 2) * 0.5, -1 + (i % 2)], this.head);
      if (spec.hair === "bun") this.cube(3, 3, 3, this.mat(hair, { map: pixTex(3, 3, (g) => fillNoise(g, 0, 0, 3, 3, hair, 5)) }), [0, 9, -2.5], this.head);
      if (spec.hair === "long") this.cube(8.4, 6, 1.4, this.mat(hair, { map: pixTex(8, 6, (g) => fillNoise(g, 0, 0, 8, 6, hair, 6)) }), [0, -1.5, -4.2], this.head);
    }
    if (hatted) this.buildHat();
    // ---- eldeki obje (kart) ----
    this.pc = document.createElement("canvas"); this.pc.width = this.pc.height = 256; this.pg = this.pc.getContext("2d");
    this.ptex = new THREE.CanvasTexture(this.pc); this.ptex.colorSpace = THREE.SRGBColorSpace;
    this.prop = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: this.ptex, alphaTest: 0.5, side: THREE.DoubleSide })); this.prop.userData.card = true; this.prop.castShadow = true; this.root.add(this.prop);
    this.prop.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: this.ptex, alphaTest: 0.5 });
    this.fkey = this.pkey = "";
  }
  texMats(tex, base) { const m = this.mat(base, { map: tex, base }); return m; }
  mat(col, o = {}) {
    const m = new THREE.MeshStandardMaterial({ color: C(o.map ? "#ffffff" : col), roughness: 0.92, metalness: 0, map: o.map || null, emissive: C("#000000") });
    m.userData.base = C(o.base || col); this.mats.push(m); return m;
  }
  cube(w, h, d, m, p, parent) { const P = this.P, b = new THREE.Mesh(new THREE.BoxGeometry(w * P, h * P, d * P), m); b.position.set(p[0] * P, p[1] * P, p[2] * P); b.castShadow = true; b.receiveShadow = true; (parent || this.body).add(b); return b; }
  buildHat() {
    const sp = this.spec, col = sp.hatCol || "#2b2633", band = sp.hatBand || "#9b2c3a", tx = (w, h, c, s) => this.mat(c, { map: pixTex(w, h, (g) => fillNoise(g, 0, 0, w, h, c, s)) });
    const H = this.head;
    switch (sp.hat) {
      case "fedora": case "bowler": this.cube(12, 1, 12, tx(12, 12, col, 1), [0, 8.5, 0], H); this.cube(8.4, 3, 8.4, tx(8, 3, col, 2), [0, 10.5, 0], H); this.cube(8.6, 1, 8.6, tx(8, 1, band, 3), [0, 9.5, 0], H); break;
      case "tophat": this.cube(11, 1, 11, tx(11, 11, col, 1), [0, 8.5, 0], H); this.cube(7, 6, 7, tx(7, 6, col, 2), [0, 12, 0], H); this.cube(7.2, 1, 7.2, tx(7, 1, band, 3), [0, 9.5, 0], H); break;
      case "cap": case "police": this.cube(8.6, sp.hat === "police" ? 3 : 2, 8.6, tx(8, 3, col, 1), [0, sp.hat === "police" ? 9.5 : 9, 0], H); this.cube(8, 0.8, 3, tx(8, 3, col, 4), [0, 8.4, 5], H); if (sp.hat === "police") this.cube(2, 1, 0.4, tx(2, 1, "#e8c45a", 5), [0, 9.6, 4.4], H); break;
      case "helmet": case "hardhat": this.cube(9, 3, 9, tx(9, 3, col || "#f4b62c", 1), [0, 9, 0], H); this.cube(10, 0.8, 10, tx(10, 10, col || "#f4b62c", 2), [0, 7.9, 0.5], H); break;
      case "beret": this.cube(9, 1.5, 9, tx(9, 9, col, 1), [-0.5, 8.8, 0], H); break;
      case "chef": this.cube(8, 4, 8, tx(8, 4, "#ffffff", 1), [0, 10, 0], H); this.cube(9, 2, 9, tx(9, 2, "#ffffff", 2), [0, 12.5, 0], H); break;
      case "crown": for (let i = 0; i < 4; i++) for (const z of [-3.5, 3.5]) this.cube(1.5, 2, 1, tx(1, 2, col || "#f2c23a", i), [-3.25 + i * 2.17, 9, z], H); this.cube(8.2, 1, 8.2, tx(8, 1, col || "#f2c23a", 5), [0, 8.5, 0], H); break;
      case "fez": this.cube(5, 4, 5, tx(5, 4, col || "#b8262e", 1), [0, 10, 0], H); break;
      default: this.cube(8.8, 3, 8.8, tx(8, 3, col, 1), [0, 9, 0], H);
    }
    if (this.spec.hair && this.spec.hair === "long") this.cube(8.4, 6, 1.4, this.mat(this.spec.hairCol || "#3a2a20"), [0, -1.5, -4.2], H);
  }
  drawFace(st) {
    const sp = this.spec, F = FACES[st.face || "neutral"] || FACES.neutral, look = Math.round(st.look ?? F.look ?? 0);
    const talk = st.talk || 0, key = [st.face, look, st.blink ? 1 : 0, Math.round(talk * 3)].join("|");
    if (key === this.fkey) return; this.fkey = key;
    const g = this.face.userData.g, skin = this.cols.skin, hair = sp.hair && !sp.hat ? sp.hairCol || "#3a2a20" : null;
    fillNoise(g, 0, 0, 8, 8, skin, 77, 0.05);
    if (hair) { fillNoise(g, 0, 0, 8, 1, hair, 15); g.fillStyle = hair; g.fillRect(0, 1, 1, 1); g.fillRect(7, 1, 1, 1); if (sp.hair === "spiky") { g.fillRect(2, 1, 1, 1); g.fillRect(5, 1, 1, 1); } }
    const e = F.eye || "normal", m = F.mouth || "smile", [bi, bo] = F.brow || [0, 0];
    // kaşlar
    const browCol = sp.hairCol && sp.hair ? sp.hairCol : "#3a2a20"; g.fillStyle = browCol;
    const angB = bi > 3, sadB = bi < -3 && bo > 0, upB = bi < -3 && bo < -3;
    if (angB) { g.fillRect(1, 2, 1, 1); g.fillRect(6, 2, 1, 1); g.fillRect(2, 3, 1, 1); g.fillRect(5, 3, 1, 1); }
    else if (sadB) { g.fillRect(1, 3, 1, 1); g.fillRect(6, 3, 1, 1); g.fillRect(2, 2, 1, 1); g.fillRect(5, 2, 1, 1); }
    else if (upB) { g.fillRect(1, 1, 2, 1); g.fillRect(5, 1, 2, 1); }
    else { g.fillRect(1, 2, 2, 1); g.fillRect(5, 2, 2, 1); }
    // gözler
    const shut = st.blink > 0.5 || ["closed", "happy"].includes(e);
    const lx = look > 0 ? 1 : look < 0 ? -1 : 0, wide = ["wide", "shock"].includes(e), lid = ["lid", "angry"].includes(e);
    if (shut) { g.fillStyle = "#2a1d16"; g.fillRect(1, 4, 2, 1); g.fillRect(5, 4, 2, 1); }
    else { g.fillStyle = "#ffffff"; g.fillRect(1, 3 + (wide ? 0 : 1), 2, wide ? 2 : 1); g.fillRect(5, 3 + (wide ? 0 : 1), 2, wide ? 2 : 1); if (lid) { g.fillStyle = jit(skin, 5, 0.15); } g.fillStyle = sp.eyeCol || "#3a5a8a"; g.fillRect(lx >= 0 ? 2 : 1, 4, 1, 1); g.fillRect(lx > 0 ? 6 : 5, 4, 1, 1); }
    if (sp.glasses) { g.fillStyle = "#1d1622"; g.fillRect(0, 3, 4, 1); g.fillRect(4, 3, 4, 1); g.fillRect(0, 5, 1, 1); g.fillRect(3, 5, 2, 1); g.fillRect(7, 5, 1, 1); }
    // burun gölgesi
    g.fillStyle = jit(skin, 9, 0.25); g.fillRect(3, 5, 2, 1);
    // ağız
    const open = (m === "talk" ? talk > 0.3 : talk > 0.5) || ["O", "o", "smileOpen"].includes(m);
    g.fillStyle = "#6a2a2a";
    if (open) { g.fillRect(3, 6, 2, 2); }
    else if (m === "frown") { g.fillRect(3, 6, 2, 1); g.fillRect(2, 7, 1, 1); g.fillRect(5, 7, 1, 1); }
    else if (m === "wave") { g.fillRect(2, 7, 1, 1); g.fillRect(3, 6, 1, 1); g.fillRect(4, 7, 1, 1); g.fillRect(5, 6, 1, 1); }
    else if (m === "grin" || m === "laugh") { g.fillRect(2, 6, 4, 2); g.fillStyle = "#ffffff"; g.fillRect(2, 6, 4, 1); }
    else if (m === "smirk" || m === "side") { g.fillRect(3, 6, 3, 1); g.fillRect(6, 5, 1, 1); }
    else if (m === "smile") { g.fillRect(2, 6, 1, 1); g.fillRect(5, 6, 1, 1); g.fillRect(3, 7, 2, 1); }
    else { g.fillRect(3, 6, 2, 1); }
    if (sp.moustache) { g.fillStyle = sp.moustache; g.fillRect(2, 5, 4, 1); }
    if (sp.beard) { g.fillStyle = sp.beard; g.fillRect(0, 6, 2, 2); g.fillRect(6, 6, 2, 2); g.fillRect(2, 7, 1, 1); g.fillRect(5, 7, 1, 1); }
    if (st.blush) { g.fillStyle = "#f08a8a"; g.fillRect(0, 5, 1, 1); g.fillRect(7, 5, 1, 1); }
    this.face.needsUpdate = true;
  }
  drawPropCard(pr) {
    const key = JSON.stringify(pr); if (key === this.pkey) return; this.pkey = key;
    const g = this.pg; g.clearRect(0, 0, 256, 256); g.save(); g.scale(256 / 300, 256 / 300); drawProp(new Pen(g), pr.kind, 150, 130, 1.15, pr); g.restore(); this.ptex.needsUpdate = true;
  }
  update(st = {}, tint) {
    const P = this.P, legs = st.legs || "stand", sit = legs === "sit", ph = (st.phase || 0) * Math.PI * 2;
    const swing = legs === "walk" ? 0.55 : legs === "run" ? 0.95 : 0;
    const hip = sit ? 0.33 * (P / 0.0545) : 12 * P;
    this.legs.forEach((g, i) => { g.position.y = hip; g.rotation.x = sit ? -Math.PI / 2 : swing * Math.sin(ph + i * Math.PI); });
    if (this.skirt) this.skirt.visible = !sit;
    this.pivot.position.y = hip + (st.bob || 0) * 0.002;
    this.body.rotation.z = -rad(st.tilt || 0) * 0.35;
    const arms = st.arms || "hang", hands = [];
    const dirs = arms === "cross" ? [[0.55, -0.55, 0.9], [-0.55, -0.5, 0.9]] : (() => {
      const A = typeof arms === "string" ? ARMS[arms] || ARMS.hang : arms;
      return [[-1, A[0]], [1, A[1]]].map(([side, [ua, la]]) => {
        const a1 = rad(ua), a2 = rad(ua + la), hx = side * (112 * Math.sin(a1) + 100 * Math.sin(a2)), hy = -(112 * Math.cos(a1) + 100 * Math.cos(a2));
        if (la > 60) return [side * 0.1, hy / 212 + 0.1, 0.9];
        if (la < -60) return [side * 0.45, -0.85, 0.05];
        return [hx / 212 * (hy < -150 ? 0.25 : 1), hy / 212, 0.1];
      });
    })();
    this.arms.forEach((g, i) => {
      const side = i ? 1 : -1, d = dirs[i], v = new THREE.Vector3(d[0], d[1], d[2]);
      if (v.y < -0.95 && Math.abs(v.x) < 0.15) v.x = side * 0.03;
      v.normalize(); g.quaternion.setFromUnitVectors(DOWN, v);
      if (swing) g.rotateX(swing * Math.sin(ph + (i ? 0 : Math.PI)));
      hands.push(new THREE.Vector3(0, -10 * P, 0).applyQuaternion(g.quaternion).add(g.position));
    });
    const F = FACES[st.face || "neutral"] || FACES.neutral, look = st.look ?? F.look ?? 0;
    this.head.rotation.set(0, look * 0.32, -(rad(st.headTilt || 0) + rad(st.tilt || 0) * 0.3));
    this.drawFace(st);
    if (st.prop) {
      const hd = (st.prop.hand === "l" ? hands[0] : hands[1]).clone(); this.pivot.updateMatrix(); hd.applyMatrix4(this.pivot.matrix);
      this.drawPropCard(st.prop); this.prop.visible = true; const ps = 0.6 * P / 0.0545;
      this.prop.scale.set(ps, ps, 1); this.prop.position.set(hd.x, hd.y + 0.1, hd.z + 0.14);
    } else this.prop.visible = false;
    const tc = C(tint || "#ffffff");
    for (const m of this.mats) m.emissive.copy(m.userData.base).multiply(tc).multiplyScalar(0.14);
  }
}
