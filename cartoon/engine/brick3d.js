// cizgi-short · oyuncak tuğla (minifig) karakter iskeleti — meta.style = "brick" iken E.actor(...) bunu kullanır.
// Rig (rig3d.js) ile aynı arayüz: root, k, update(st, tint). Aynı spec/st alanları: face, look, blink, talk, arms, legs,
// phase, tilt, headTilt, prop, hair, hairCol, hat, hatCol, shirt, jacket, pants, tie, buttons, apron, dress, glasses,
// moustache, beard, build (kid/stout). Ölçüler: h = 2.2 olan çizgi karakterle aynı göz hizası (~1.46 m).
import * as THREE from "three";
import { FACES, ARMS, INK, Pen, drawEye, drawMouth, taper, drawProp, shade, mix } from "./cast.js";

const rad = (d) => (d * Math.PI) / 180;
const YEL = "#f6c624";
const DOWN = new THREE.Vector3(0, -1, 0);

export class BrickRig {
  constructor(spec, h) {
    this.spec = spec; this.k = 1; this.mats = [];
    const kid = spec.build === "kid", stout = spec.build === "stout";
    this.s = (h / 2.2) * 0.88 * (kid ? 0.92 : 1); // minifig ölçeği (minifig birim boyu ~1.95)
    this.kid = kid;
    const s = this.s, M = (c, o) => this.mat(c, o);
    this.root = new THREE.Group(); this.body = new THREE.Group(); this.root.add(this.body);
    this.pivot = new THREE.Group(); this.body.add(this.pivot); // kalçanın üstü (oturunca aşağı iner)
    const legLen = kid ? 0.42 : 0.6; this.legLen = legLen;
    // ---- bacaklar / etek ----
    const pants = spec.pants || "#3b3f52", legM = M(pants);
    this.legs = [-1, 1].map((sd) => {
      const g = new THREE.Group(); g.position.set(sd * 0.145 * s, legLen * s, 0); this.body.add(g);
      this.box(0.27, legLen, 0.36, legM, [0, -legLen / 2, 0], g); this.box(0.27, 0.1, 0.44, legM, [0, -legLen + 0.05, 0.04], g);
      return g;
    });
    this.box(0.58, 0.14, 0.36, legM, [0, 0.07, 0], this.pivot);
    if (spec.dress) { const sk = new THREE.Mesh(new THREE.CylinderGeometry(0.3 * s, 0.42 * s, legLen * s, 4, 1), M(spec.dress)); sk.rotation.y = Math.PI / 4; sk.scale.set(1.25, 1, 0.9); sk.position.y = -legLen * s / 2 + 0.07 * s; this.add(sk, this.pivot); this.legs.forEach((g) => (g.visible = false)); this.skirt = sk; }
    // ---- gövde (yamuk) + ön baskı ----
    const tw = stout ? 0.72 : 0.62, top = stout ? 0.52 : 0.46;
    const tg = new THREE.BoxGeometry(tw * s, 0.64 * s, 0.34 * s), tp = tg.attributes.position;
    for (let i = 0; i < tp.count; i++) if (tp.getY(i) > 0) tp.setX(i, tp.getX(i) * (top / tw)); tg.computeVertexNormals();
    const torsoCol = spec.jacket || spec.shirt || "#3f6fb5", torM = M(torsoCol);
    const front = M("#ffffff", { map: this.torsoTex(torsoCol), base: torsoCol });
    this.torso = this.add(new THREE.Mesh(tg, [torM, torM, torM, torM, front, torM]), this.pivot); this.torso.position.y = (0.14 + 0.32) * s;
    this.shoulderY = (0.14 + 0.56) * s; this.tw = tw;
    // ---- kollar ----
    const armM = M(spec.jacket ? mix(spec.jacket, INK, 0.08) : torsoCol), skin = M(YEL);
    this.arms = [-1, 1].map((sd) => {
      const g = new THREE.Group(); g.position.set(sd * (top / 2 + 0.06) * s, this.shoulderY, 0); this.pivot.add(g);
      const a = this.add(new THREE.Mesh(new THREE.CylinderGeometry(0.085 * s, 0.1 * s, 0.44 * s, 16), armM), g); a.position.y = -0.2 * s;
      const sh = this.add(new THREE.Mesh(new THREE.SphereGeometry(0.1 * s, 16, 10), armM), g); sh.position.y = -0.02 * s;
      const hd = this.add(new THREE.Mesh(new THREE.TorusGeometry(0.07 * s, 0.033 * s, 10, 18, Math.PI * 1.55), skin), g); hd.position.set(0, -0.49 * s, 0.02 * s); hd.rotation.set(Math.PI / 2, 0, 1.0);
      this.add(new THREE.Mesh(new THREE.CylinderGeometry(0.04 * s, 0.04 * s, 0.08 * s, 10), skin), g).position.y = -0.43 * s;
      return g;
    });
    // ---- kafa ----
    this.head = new THREE.Group(); this.head.position.y = (0.14 + 0.64) * s; this.pivot.add(this.head);
    this.add(new THREE.Mesh(new THREE.CylinderGeometry(0.1 * s, 0.1 * s, 0.07 * s, 16), skin), this.head).position.y = 0.035 * s;
    this.fc = document.createElement("canvas"); this.fc.width = 1024; this.fc.height = 256; this.fg = this.fc.getContext("2d");
    this.ftex = new THREE.CanvasTexture(this.fc); this.ftex.colorSpace = THREE.SRGBColorSpace; this.ftex.anisotropy = 8;
    const hm = [M("#ffffff", { map: this.ftex, base: YEL }), skin, skin];
    const hr = 0.25 * s, hh = 0.42 * s; this.hr = hr; this.hh = hh;
    const head = this.add(new THREE.Mesh(new THREE.CylinderGeometry(hr, hr, hh, 36), hm), this.head); head.position.y = 0.07 * s + hh / 2; head.rotation.y = Math.PI;
    this.add(new THREE.Mesh(new THREE.CylinderGeometry(0.125 * s, 0.125 * s, 0.08 * s, 20), skin), this.head).position.y = 0.07 * s + hh + 0.04 * s;
    this.headTop = 0.07 * s + hh;
    this.buildHair(); this.buildHat();
    // ---- eldeki obje (kart) ----
    this.pc = document.createElement("canvas"); this.pc.width = this.pc.height = 256; this.pg = this.pc.getContext("2d");
    this.ptex = new THREE.CanvasTexture(this.pc); this.ptex.colorSpace = THREE.SRGBColorSpace;
    this.prop = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: this.ptex, alphaTest: 0.5, side: THREE.DoubleSide })); this.prop.userData.card = true; this.prop.castShadow = true; this.root.add(this.prop);
    this.prop.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: this.ptex, alphaTest: 0.5 });
    this.fkey = this.pkey = "";
  }
  mat(col, o = {}) {
    const m = new THREE.MeshStandardMaterial({ color: new THREE.Color(o.map ? "#ffffff" : col), roughness: o.rough ?? 0.32, metalness: 0, map: o.map || null, emissive: new THREE.Color("#000000") });
    m.userData.base = new THREE.Color(o.base || (o.map ? "#bbbbbb" : col)); this.mats.push(m); return m;
  }
  add(m, parent = this.body) { m.castShadow = true; m.receiveShadow = true; parent.add(m); return m; }
  box(w, h, d, m, p, parent) { const s = this.s, b = this.add(new THREE.Mesh(new THREE.BoxGeometry(w * s, h * s, d * s), m), parent); b.position.set(p[0] * s, p[1] * s, p[2] * s); return b; }
  torsoTex(col) {
    const sp = this.spec, c = document.createElement("canvas"); c.width = c.height = 256; const g = c.getContext("2d");
    g.fillStyle = col; g.fillRect(0, 0, 256, 256);
    if (sp.jacket) { g.fillStyle = sp.shirt || "#f4efe4"; g.beginPath(); g.moveTo(92, 0); g.lineTo(128, 150); g.lineTo(164, 0); g.fill(); g.strokeStyle = "rgba(0,0,0,0.4)"; g.lineWidth = 5; g.beginPath(); g.moveTo(128, 150); g.lineTo(128, 256); g.stroke(); }
    else { g.strokeStyle = "rgba(0,0,0,0.25)"; g.lineWidth = 7; g.beginPath(); g.moveTo(84, 0); g.quadraticCurveTo(128, 50, 172, 0); g.stroke(); }
    if (sp.tie) { g.fillStyle = sp.tie; g.beginPath(); g.moveTo(118, 20); g.lineTo(138, 20); g.lineTo(144, 120); g.lineTo(128, 140); g.lineTo(112, 120); g.fill(); }
    if (sp.buttons) { g.fillStyle = sp.buttons; for (const y of [150, 190, 230]) { g.beginPath(); g.arc(sp.jacket ? 112 : 128, y, 8, 0, 7); g.fill(); } }
    if (sp.apron) { g.fillStyle = sp.apron; g.fillRect(70, 110, 116, 146); g.strokeStyle = sp.apron; g.lineWidth = 8; g.beginPath(); g.moveTo(80, 110); g.lineTo(60, 0); g.moveTo(176, 110); g.lineTo(196, 0); g.stroke(); }
    if (sp.belt) { g.fillStyle = sp.belt; g.fillRect(0, 226, 256, 30); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  }
  buildHair() {
    const sp = this.spec, s = this.s, hr = this.hr, y0 = 0.07 * s, top = this.headTop; if (!sp.hair) return;
    const M = this.mat(sp.hairCol || "#3a2a20", { rough: 0.45 });
    const hatted = sp.hat && sp.hair !== "long";
    if (hatted) { this.add(new THREE.Mesh(new THREE.BoxGeometry(hr * 2.0, this.hh * 0.6, hr * 0.5), M), this.head).position.set(0, y0 + this.hh * 0.5, -hr * 0.8); return; }
    const cap = this.add(new THREE.Mesh(new THREE.SphereGeometry(hr * 1.1, 28, 12, 0, Math.PI * 2, 0, Math.PI / 2), M), this.head); cap.scale.set(1, 0.5, 1.04); cap.position.set(0, top - 0.035 * s, -0.01 * s);
    const ring = this.add(new THREE.Mesh(new THREE.CylinderGeometry(hr * 1.1, hr * 1.1, 0.07 * s, 28), M), this.head); ring.position.y = top - 0.035 * s; ring.scale.z = 1.04;
    this.add(new THREE.Mesh(new THREE.BoxGeometry(hr * 2.1, this.hh * 0.85, hr * 0.7), M), this.head).position.set(0, top - this.hh * 0.42, -hr * 0.68);
    if (sp.hair === "long") { this.add(new THREE.Mesh(new THREE.BoxGeometry(hr * 2.3, this.hh * 1.5, hr * 0.8), M), this.head).position.set(0, top - this.hh * 0.75, -hr * 0.75); for (const sd of [-1, 1]) this.add(new THREE.Mesh(new THREE.BoxGeometry(hr * 0.35, this.hh * 1.2, hr * 1.0), M), this.head).position.set(sd * hr * 1.0, top - this.hh * 0.6, -hr * 0.2); }
    if (sp.hair === "bun") this.add(new THREE.Mesh(new THREE.SphereGeometry(hr * 0.42, 16, 12), M), this.head).position.set(0, top + hr * 0.5, -hr * 0.3);
    if (sp.hair === "spiky") for (let i = 0; i < 7; i++) { const a = -1.1 + i * 0.37, m = this.add(new THREE.Mesh(new THREE.ConeGeometry(hr * 0.26, hr * 0.75, 8), M), this.head); const dir = new THREE.Vector3(Math.sin(a) * 0.8, 1, i % 2 ? -0.35 : 0.05).normalize(); m.position.set(dir.x * hr * 0.9, top + 0.03 * s + dir.y * hr * 0.25, dir.z * hr); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir); }
  }
  buildHat() {
    const sp = this.spec, s = this.s, hr = this.hr, top = this.headTop; if (!sp.hat) return;
    const col = sp.hatCol || "#2b2633", M = this.mat(col, { rough: 0.4 }), band = this.mat(sp.hatBand || "#9b2c3a"), g = new THREE.Group(); this.head.add(g);
    const P = (geo, m, x, y, z) => { const o = this.add(new THREE.Mesh(geo, m), g); o.position.set(x, y, z); return o; };
    const C = (rt, rb, h, seg = 28) => new THREE.CylinderGeometry(rt, rb, h, seg);
    const y = top - 0.05 * s;
    switch (sp.hat) {
      case "fedora": case "bowler": case "tophat": {
        const tall = sp.hat === "tophat" ? 0.5 : 0.28; P(C(hr * 1.7, hr * 1.7, 0.04 * s), M, 0, y, 0);
        if (sp.hat === "bowler") P(new THREE.SphereGeometry(hr * 1.05, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), M, 0, y, 0); else P(C(hr * 0.95, hr * 1.06, tall * s), M, 0, y + tall * s / 2, 0);
        P(C(hr * 1.08, hr * 1.08, 0.06 * s), band, 0, y + 0.05 * s, 0); break; }
      case "cap": case "police": {
        if (sp.hat === "police") P(C(hr * 1.25, hr * 1.08, 0.2 * s), M, 0, y + 0.1 * s, 0); else P(new THREE.SphereGeometry(hr * 1.1, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), M, 0, y - 0.02 * s, 0);
        const v = P(new THREE.CylinderGeometry(hr * 0.9, hr * 0.9, 0.03 * s, 20, 1, false, -Math.PI / 2, Math.PI), this.mat(shade(col, 0.7)), 0, y, hr * 0.55); v.scale.set(1, 1, 0.9); break; }
      case "helmet": case "hardhat": P(new THREE.SphereGeometry(hr * 1.18, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), M, 0, y - 0.04 * s, 0); P(C(hr * 1.35, hr * 1.35, 0.04 * s), M, 0, y - 0.04 * s, 0); break;
      case "beret": { const b = P(new THREE.SphereGeometry(hr * 1.15, 24, 12), M, -0.02 * s, y + 0.04 * s, 0); b.scale.set(1, 0.3, 1); break; }
      case "chef": { const w = this.mat("#ffffff"); P(C(hr * 0.95, hr, 0.22 * s), w, 0, y + 0.11 * s, 0); P(new THREE.SphereGeometry(hr * 1.1, 20, 12), w, 0, y + 0.3 * s, 0).scale.set(1, 0.6, 1); break; }
      case "crown": { const m = this.mat(sp.hatCol || "#f2c23a"); P(C(hr * 1.05, hr * 1.05, 0.14 * s), m, 0, y + 0.07 * s, 0); for (let i = 0; i < 6; i++) { const t = (i / 6) * Math.PI * 2; P(new THREE.ConeGeometry(0.05 * s, 0.12 * s, 6), m, Math.sin(t) * hr, y + 0.2 * s, Math.cos(t) * hr); } break; }
      case "fez": P(C(hr * 0.75, hr * 0.95, 0.24 * s), this.mat(sp.hatCol || "#b8262e"), 0, y + 0.12 * s, 0); break;
      default: P(new THREE.SphereGeometry(hr * 1.2, 24, 12), M, 0, y + 0.02 * s, 0).scale.set(1, 0.55, 1);
    }
  }
  drawFace(st) {
    const sp = this.spec, F = FACES[st.face || "neutral"] || FACES.neutral, look = st.look ?? F.look ?? 0;
    const key = [st.face, Math.round(look * 20), st.blink ? 1 : 0, Math.round((st.talk || 0) * 10), st.sweat ? 1 : 0, st.blush ? 1 : 0].join("|");
    if (key === this.fkey) return; this.fkey = key;
    const g = this.fg; g.fillStyle = YEL; g.fillRect(0, 0, 1024, 256);
    const a = 156, cx = 300, hc = 500, sc = 1.25; // rig3d yüz koordinatları; ön yüz = tuvalin ortası
    g.save(); g.translate(512, 92); g.scale(sc, sc); g.translate(-cx, -hc);
    const p = new Pen(g), uu = a / 50, ey = hc + 6 * uu, ex = 17 * uu, mx = cx + look * 5 * uu, my = hc + 30 * uu;
    if (sp.beard) p.ell(cx, my + 8 * uu, 30 * uu, 20 * uu, sp.beard, 0);
    drawEye(p, F.eye, cx - ex, ey, uu, -1, look, st.blink || 0); drawEye(p, F.eye, cx + ex, ey, uu, 1, look, st.blink || 0);
    const [bi, bo] = F.brow;
    for (const side of [-1, 1]) taper(p, [cx + side * (ex - 7 * uu) + look * 3 * uu, ey - 13 * uu + bi * uu * 0.6], [cx + side * (ex + 8 * uu) + look * 3 * uu, ey - 14 * uu + bo * uu * 0.6], 4 * uu, 2.6 * uu);
    if (sp.glasses) { for (const side of [-1, 1]) p.ell(cx + side * ex + look * 3 * uu, ey, 11 * uu, 10 * uu, null, 2.4 * uu); p.stroke([[cx - ex + 11 * uu, ey], [cx + ex - 11 * uu, ey]], 2.4 * uu); }
    if (sp.moustache) { taper(p, [mx - 2 * uu, my - 8 * uu], [mx - 16 * uu, my - 4 * uu], 6 * uu, 2.6 * uu, sp.moustache); taper(p, [mx + 2 * uu, my - 8 * uu], [mx + 16 * uu, my - 4 * uu], 6 * uu, 2.6 * uu, sp.moustache); }
    drawMouth(p, F.mouth, mx, my + (sp.beard ? -4 * uu : 0), uu, st.talk || 0);
    if (st.blush) for (const side of [-1, 1]) p.ell(cx + side * 34 * uu, my - 6 * uu, 9 * uu, 5 * uu, "#f4a3a3", 0);
    if (st.sweat) p.poly([[cx + a * 0.62, hc - 30], [cx + a * 0.72, hc - 2], [cx + a * 0.52, hc - 2]], "#8fd0ff", 4);
    g.restore(); this.ftex.needsUpdate = true;
  }
  drawPropCard(pr, x, y) {
    const key = JSON.stringify(pr); if (key === this.pkey) return; this.pkey = key;
    const g = this.pg; g.clearRect(0, 0, 256, 256); g.save(); g.scale(256 / 300, 256 / 300); g.translate(150 - x, 130 - y);
    drawProp(new Pen(g), pr.kind, x, y, 1.15, pr); g.restore(); this.ptex.needsUpdate = true;
  }
  update(st = {}, tint) {
    const s = this.s, legs = st.legs || "stand", sit = legs === "sit", ph = (st.phase || 0) * Math.PI * 2;
    const swing = legs === "walk" ? 0.5 : legs === "run" ? 0.9 : 0, bob = swing ? 0.03 * s * Math.abs(Math.sin(ph)) : 0;
    // bacaklar ve kalça
    const hip = sit ? 0.33 * (s / 0.88) : this.legLen * s;
    this.legs.forEach((g, i) => { g.position.y = hip + bob; g.rotation.x = sit ? -Math.PI / 2 : swing * Math.sin(ph + i * Math.PI); });
    if (this.skirt) this.skirt.visible = !sit;
    this.pivot.position.y = hip + bob + (st.bob || 0) * 0.002;
    this.body.rotation.z = -rad(st.tilt || 0) * 0.35;
    // kollar: 2D poz açılarından el yönü → kol yönü
    const arms = st.arms || "hang", sway = legs === "walk" ? 16 * Math.sin(ph) : legs === "run" ? 34 * Math.sin(ph) : 0;
    const hands = [];
    const dirs = arms === "cross" ? [[0.55, -0.55, 0.9], [-0.55, -0.5, 0.9]] : (() => {
      const A = typeof arms === "string" ? ARMS[arms] || ARMS.hang : arms;
      return [[-1, A[0]], [1, A[1]]].map(([side, [ua, la]]) => {
        const a1 = rad(ua), a2 = rad(ua + la), U = 112, L = 100;
        const hx = side * (U * Math.sin(a1) + L * Math.sin(a2)), hy = -(U * Math.cos(a1) + L * Math.cos(a2));
        if (la > 60) return [side * 0.12, hy / 212 + 0.1, 0.9]; // dirsek bükük: el önde (tutma, çene, fısıltı)
        if (la < -60) return [side * 0.55, -0.8, 0.05]; // el belde
        return [hx / 212, hy / 212, 0.12];
      });
    })();
    this.arms.forEach((g, i) => {
      const side = i ? 1 : -1, d = dirs[i], v = new THREE.Vector3(d[0], d[1], d[2]);
      if (v.y < -0.95 && Math.abs(v.x) < 0.2) v.x = side * 0.12;
      v.normalize(); g.quaternion.setFromUnitVectors(DOWN, v);
      if (sway) g.rotateX(rad(sway) * (i ? 1 : -1) * 1.2);
      const hp = new THREE.Vector3(0, -0.49 * s, 0.02 * s).applyQuaternion(g.quaternion).add(g.position); hands.push(hp);
    });
    // kafa
    const F = FACES[st.face || "neutral"] || FACES.neutral, look = st.look ?? F.look ?? 0;
    this.head.rotation.set(0, look * 0.32, -(rad(st.headTilt || 0) + rad(st.tilt || 0) * 0.3));
    this.drawFace(st);
    // obje
    if (st.prop) {
      const hd = (st.prop.hand === "l" ? hands[0] : hands[1]).clone(); this.pivot.updateMatrix(); hd.applyMatrix4(this.pivot.matrix);
      this.drawPropCard(st.prop, 150, 130); this.prop.visible = true; const ps = 0.62 * s / 0.88;
      this.prop.scale.set(ps, ps, 1); this.prop.position.set(hd.x + (st.prop.dx || 0) * 0.002, hd.y + 0.12 * s + (st.prop.dy || 0) * -0.002, hd.z + 0.12 * s);
    } else this.prop.visible = false;
    const tc = new THREE.Color(tint || "#ffffff");
    for (const m of this.mats) m.emissive.copy(m.userData.base).multiply(tc).multiplyScalar(0.14);
  }
}
