// cizgi-short · 3D cel-shaded karakter iskeleti.
// cast.js'deki 2D karakterle aynı spec/st alanlarını ve aynı ölçüleri kullanır (tasarım alanı 600 x 1000, taban y = 975),
// ama gövde, kollar, bacaklar, kafa, saç ve şapkalar gerçek 3D toon malzemeli modellerdir. Yüz ifadesi kafaya
// sarılan bir çıkartma dokusudur (gözler, kaşlar, ağız cast.js çizim kodundan). Mürekkep çizgisini motorun
// normal+derinlik geçişi çizer; sert 2 tonlu ışık + ince rim ışık cel görünümünü verir.
import * as THREE from "three";
import { FACES, ARMS, INK, Pen, drawEye, drawMouth, taper, drawProp, shade, mix } from "./cast.js";

const rad = (d) => (d * Math.PI) / 180;
const GRAD = (() => { const d = new Uint8Array([96, 96, 96, 255, 172, 172, 172, 255, 214, 214, 214, 255]); const t = new THREE.DataTexture(d, 3, 1); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; return t; })();
const RIM = { value: new THREE.Color(0.16, 0.15, 0.13) };
const UNIT_CYL = new THREE.CylinderGeometry(1, 1, 1, 14, 1, true);
const UNIT_SPH = new THREE.SphereGeometry(1, 22, 16);
const Y = new THREE.Vector3(0, 1, 0);
// ters kabuk kontur: arka yüzler ekran uzayında sabit piksel kalınlığında dışa itilir (klasik cel-shading çizgisi)
export const OUTLINE = { uW: { value: 5 }, uRes: { value: new THREE.Vector2(1080, 1920) }, uCol: { value: new THREE.Color(INK) } };
const OL_MAT = new THREE.ShaderMaterial({
  uniforms: OUTLINE, side: THREE.BackSide,
  vertexShader: `uniform float uW; uniform vec2 uRes;
    void main(){ vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0); vec3 n = normalize(normalMatrix * normal);
      vec2 d = (projectionMatrix * vec4(n, 0.0)).xy; float l = length(d); if (l > 1e-5) p.xy += d / l * uW * 2.0 / uRes * p.w; gl_Position = p; }`,
  fragmentShader: `uniform vec3 uCol; void main(){ gl_FragColor = vec4(uCol, 1.0); }`,
});

export class Rig {
  constructor(spec, h) {
    this.spec = spec; this.h = h; this.k = h / 1000; this.mats = [];
    const build = spec.build || "adult", kid = build === "kid", stout = build === "stout";
    Object.assign(this, { kid, stout, legLen: kid ? 230 : 330, torsoH: kid ? 170 : stout ? 230 : 215, torsoW: kid ? 118 : stout ? 190 : 150, headA: kid ? 142 : 156, headB: kid ? 134 : 144 });
    this.depth = this.torsoW * 0.78;
    this.skin = spec.skin || "#fbf5ea";
    this.root = new THREE.Group(); this.body = new THREE.Group(); this.root.add(this.body);
    this.meshes = [];
    const M = (c) => this.mat(c);
    // ---- bacaklar ----
    const legCol = mix(spec.pants || "#3b3f52", INK, 0.25), shoe = spec.shoes || "#2a2430";
    this.legs = [0, 1].map(() => ({ a: this.cyl(M(legCol)), b: this.cyl(M(legCol)), hip: this.sph(M(legCol)), knee: this.sph(M(legCol)), shoe: this.sph(M(shoe)) }));
    // ---- gövde (fasulye, lathe) ----
    const W = this.torsoW, H = this.torsoH, pts = [];
    for (let i = 0; i <= 24; i++) {
      const s = 1 - (2 * i) / 24, wy = s > 0 ? 1 + 0.12 * s : 1 - 0.08 * -s, c = Math.sqrt(Math.max(0, 1 - s * s));
      pts.push(new THREE.Vector2(Math.max(0.01, (W / 2) * wy * Math.pow(c, 0.8)), -(H / 2 + (H / 2) * Math.sign(s) * Math.pow(Math.abs(s), 0.9))));
    }
    const shirt = spec.shirt || "#3f6fb5";
    this.torso = this.add(new THREE.Mesh(new THREE.LatheGeometry(pts, 28), M(spec.jacket || shirt)));
    this.torso.scale.z = this.depth / W;
    this.deco = new THREE.Group(); this.body.add(this.deco); // gövdeyle birlikte kayan süsler (yerel y: 0 = gövde tepesi, aşağı negatif)
    const D2 = this.depth / 2;
    if (spec.jacket) { // açık ceket: önde gömlek şeridi
      const f = this.add(new THREE.Mesh(UNIT_SPH, M(shirt)), this.deco); f.scale.set(W * 0.17, H * 0.34, 10); f.position.set(0, -H * 0.3, D2 * 0.93);
    }
    if (spec.dress) { const d = this.add(new THREE.Mesh(new THREE.CylinderGeometry(W * 0.5, W * 0.84, (this.hipOff() + 70) - 80, 24, 1, true), M(spec.dress)), this.deco); d.material.side = THREE.DoubleSide; d.scale.z = this.depth / W * 1.05; d.position.y = -80 - ((this.hipOff() + 70) - 80) / 2; }
    if (spec.apron) { const a = this.add(new THREE.Mesh(new THREE.BoxGeometry(W * 0.64, this.hipOff() + 30 - 40, 4), M(spec.apron)), this.deco); a.position.set(0, -40 - (this.hipOff() - 10) / 2, D2 + 3); }
    if (spec.tie) { const sh = new THREE.Shape(); sh.moveTo(-9, 0); sh.lineTo(9, 0); sh.lineTo(13, -64); sh.lineTo(0, -82); sh.lineTo(-13, -64); sh.closePath(); const t = this.add(new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 5, bevelEnabled: false }), M(spec.tie)), this.deco); t.position.set(0, -6, D2 * 0.96); t.rotation.x = -0.18; }
    if (spec.buttons) for (let i = 0; i < 3; i++) { const b = this.add(new THREE.Mesh(UNIT_SPH, M(spec.buttons)), this.deco); b.scale.setScalar(6); b.position.set(0, -60 - i * 38, D2 * (1 - i * 0.02) + 1); }
    if (spec.belt) { const b = this.add(new THREE.Mesh(new THREE.CylinderGeometry(W * 0.47, W * 0.47, 20, 24), M(spec.belt)), this.deco); b.scale.z = this.depth / W; b.position.y = -(this.hipOff() - 20); }
    if (spec.wings) { this.wings = [-1, 1].map((sd) => { const w = this.add(new THREE.Mesh(UNIT_SPH, M(spec.wingCol || "#efe3cc")), this.deco); w.userData.side = sd; return w; }); }
    // ---- kollar ----
    const armCol = spec.jacket ? mix(spec.jacket, INK, 0.12) : mix(shirt, INK, 0.12);
    this.arms = [0, 1].map(() => ({ a: this.cyl(M(armCol)), b: this.cyl(M(armCol)), sh: this.sph(M(armCol)), el: this.sph(M(armCol)), hand: this.sph(M(this.skin)) }));
    // ---- kafa ----
    this.head = new THREE.Group(); this.body.add(this.head);
    const a = this.headA, b = this.headB, c = a * 0.9; this.hc = b - 16; // kafa merkezi, boyun pivotunun üstünde
    Object.assign(this, { ha: a, hb: b, hcz: c });
    const hm = this.add(new THREE.Mesh(UNIT_SPH, M(this.skin)), this.head); hm.scale.set(a, b, c); hm.position.y = this.hc;
    // yüz çıkartması (ön yarım küre, düzlemsel UV)
    this.fc = document.createElement("canvas"); this.fc.width = this.fc.height = 512; this.fg = this.fc.getContext("2d");
    this.ftex = new THREE.CanvasTexture(this.fc); this.ftex.colorSpace = THREE.SRGBColorSpace; this.ftex.anisotropy = 8;
    const fgeo = new THREE.SphereGeometry(1, 48, 32, 0, Math.PI); const P = fgeo.attributes.position, UV = fgeo.attributes.uv;
    for (let i = 0; i < P.count; i++) UV.setXY(i, 0.5 + P.getX(i) / 2, 0.5 + P.getY(i) / 2);
    const fmat = this.mat("#ffffff", { map: this.ftex, transparent: true, alphaTest: 0.35 }); fmat.depthWrite = false;
    this.face = new THREE.Mesh(fgeo, fmat); this.face.scale.set(a * 1.012, b * 1.012, c * 1.012); this.face.position.y = this.hc; this.face.userData.noink = true; this.face.renderOrder = 2; this.head.add(this.face);
    this.buildHair(); this.buildHat();
    // ---- eldeki obje (kart) ----
    this.pc = document.createElement("canvas"); this.pc.width = this.pc.height = 256; this.pg = this.pc.getContext("2d");
    this.ptex = new THREE.CanvasTexture(this.pc); this.ptex.colorSpace = THREE.SRGBColorSpace;
    this.prop = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: this.ptex, alphaTest: 0.5, side: THREE.DoubleSide })); this.prop.userData.card = true; this.prop.castShadow = true; this.body.add(this.prop);
    this.prop.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: this.ptex, alphaTest: 0.5 });
    this.fkey = this.pkey = "";
  }
  hipOff() { return this.torsoH; } // gövde tepesinden kalçaya
  mat(col, o = {}) {
    const m = new THREE.MeshToonMaterial({ color: new THREE.Color(col), gradientMap: GRAD, map: o.map || null, transparent: !!o.transparent, alphaTest: o.alphaTest || 0 });
    if (o.map) m.color.set("#ffffff");
    m.userData.base = m.color.clone();
    m.onBeforeCompile = (sh) => {
      sh.uniforms.uRim = RIM;
      sh.fragmentShader = sh.fragmentShader.replace("void main() {", "uniform vec3 uRim;\nvoid main() {")
        .replace("#include <opaque_fragment>", "outgoingLight += uRim * step(0.76, 1.0 - abs(dot(normal, normalize(vViewPosition)))) * diffuseColor.a;\n#include <opaque_fragment>");
    };
    this.mats.push(m); return m;
  }
  add(m, parent = this.body, ol = true) {
    m.castShadow = true; m.receiveShadow = false; parent.add(m); this.meshes.push(m);
    if (ol) { const o = new THREE.Mesh(m.geometry, OL_MAT); o.userData.noink = true; o.castShadow = false; o.renderOrder = -0.5; m.add(o); }
    return m;
  }
  cyl(m) { return this.add(new THREE.Mesh(UNIT_CYL, m)); }
  sph(m) { return this.add(new THREE.Mesh(UNIT_SPH, m)); }
  seg(mesh, p, q, r) { const v = new THREE.Vector3(q[0] - p[0], q[1] - p[1], q[2] - p[2]), L = v.length() || 0.001; mesh.position.set((p[0] + q[0]) / 2, (p[1] + q[1]) / 2, (p[2] + q[2]) / 2); mesh.scale.set(r, L, r); mesh.quaternion.setFromUnitVectors(Y, v.normalize()); }
  ball(mesh, p, rx, ry = rx, rz = rx) { mesh.position.set(p[0], p[1], p[2]); mesh.scale.set(rx, ry, rz); }

  buildHair() {
    const s = this.spec, a = this.ha, b = this.hb, c = this.hcz, col = s.hairCol || "#3a2a20", M = this.mat(col), hc = this.hc;
    const cap = (th0, th1, ph0 = 0, ph1 = Math.PI * 2, sc = 1.045) => { const m = this.add(new THREE.Mesh(new THREE.SphereGeometry(1, 36, 20, ph0, ph1, th0, th1), M), this.head); m.material.side = THREE.DoubleSide; m.scale.set(a * sc, b * sc, c * sc); m.position.y = hc; return m; };
    if (!s.hair) return;
    if (s.hat && ["tophat", "bowler", "fedora", "helmet", "hardhat", "police", "chef", "kavuk", "turban"].includes(s.hat) && s.hair !== "long") { cap(Math.PI * 0.32, 0.36, Math.PI, Math.PI); return; } // şapka altında sadece ense
    cap(0, Math.acos(0.42)); cap(0, 1.95, Math.PI, Math.PI); // tepe + ense
    if (s.hair === "long") { const m = this.add(new THREE.Mesh(UNIT_SPH, M), this.head); m.scale.set(a * 1.06, b * 1.05, c * 0.55); m.position.set(0, hc - b * 0.45, -c * 0.45); }
    if (s.hair === "bun") { const m = this.add(new THREE.Mesh(UNIT_SPH, M), this.head); m.scale.set(26, 22, 26); m.position.set(0, hc + b * 1.04 + 10, -c * 0.1); }
    if (s.hair === "spiky") for (let i = 0; i < 7; i++) {
      const ang = -1.05 + (2.1 * i) / 6, back = i % 2 ? -0.3 : 0.05, m = this.add(new THREE.Mesh(new THREE.ConeGeometry(50, 150, 6), M), this.head);
      const dir = new THREE.Vector3(Math.sin(ang) * 0.85, Math.cos(ang), back).normalize();
      m.position.set(dir.x * a * 1.0, hc + dir.y * b * 1.0, dir.z * c * 1.0); m.quaternion.setFromUnitVectors(Y, dir);
    }
  }
  buildHat() {
    const s = this.spec; if (!s.hat) return;
    const a = this.ha, b = this.hb, c = this.hcz, hc = this.hc, col = s.hatCol, band = s.hatBand || "#9b2c3a";
    const g = new THREE.Group(); this.head.add(g);
    const P = (mesh, x, y, z) => { mesh.position.set(x, y, z); this.add(mesh, g); return mesh; };
    const baseY = (R) => hc + b * Math.sqrt(Math.max(0, 1 - Math.pow(Math.min(0.98, R / a), 2))); // kafa kesiti R olan yükseklik
    const cylM = (rt, rb, hh, m, seg = 28) => new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, hh, seg), m);
    const dome = (R, sy, m, th = Math.PI / 2) => { const d = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 16, 0, Math.PI * 2, 0, th), m); d.scale.set(R, R * sy, R * c / a); return d; };
    const zs = c / a;
    switch (s.hat) {
      case "fedora": { const M = this.mat(col || "#2b2633"), R = a * 0.8, y0 = baseY(R) - 10; const br = P(cylM(a * 1.28, a * 1.28, 8, M), 0, y0, 0); br.scale.z = zs; const cr = P(cylM(R * 0.86, R, 0.52 * a, M), 0, y0 + 0.26 * a, 0); cr.scale.z = zs; const bd = P(cylM(R * 0.99, R * 1.01, 16, this.mat(band)), 0, y0 + 14, 0); bd.scale.z = zs * 1.02; break; }
      case "tophat": { const M = this.mat(col || "#2b2633"), R = a * 0.62, y0 = baseY(R) - 8; P(cylM(a * 1.0, a * 1.0, 10, M), 0, y0, 0).scale.z = zs; P(cylM(R, R * 0.95, a * 1.0, M), 0, y0 + a * 0.5, 0).scale.z = zs; P(cylM(R * 0.97, R * 0.97, 22, this.mat(band)), 0, y0 + 18, 0).scale.z = zs * 1.04; break; }
      case "bowler": { const M = this.mat(col || "#2b2633"), R = a * 0.84, y0 = baseY(R) - 6; P(dome(R, 0.95, M), 0, y0, 0); P(cylM(a * 1.06, a * 1.06, 9, M), 0, y0, 0).scale.z = zs; P(cylM(R * 1.01, R * 1.01, 12, this.mat(band)), 0, y0 + 9, 0).scale.z = zs * 1.02; break; }
      case "cap": { const M = this.mat(col || "#2b2633"); const d = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 16, 0, Math.PI * 2, 0, 1.2), M); d.scale.set(a * 1.06, b * 1.06, c * 1.06); P(d, 0, hc, 0);
        const br = P(new THREE.Mesh(new THREE.CylinderGeometry(a * 0.62, a * 0.62, 7, 24, 1, false, -Math.PI / 2, Math.PI), M), 0, hc + b * 0.36, c * 0.62); br.scale.set(1.15, 1, 1.25); br.rotation.x = -0.12;
        P(new THREE.Mesh(UNIT_SPH, this.mat(shade(col || "#2b2633", 0.7))), 0, hc + b * 1.06, 0).scale.setScalar(9); break; }
      case "beret": { const m = P(new THREE.Mesh(UNIT_SPH, this.mat(col || "#2b2633")), -8, hc + b * 0.82, -4); m.scale.set(a * 1.0, 30, c * 1.0); m.rotation.z = 0.14; P(new THREE.Mesh(UNIT_SPH, this.mat(INK)), -6, hc + b * 0.82 + 30, 0).scale.setScalar(7); break; }
      case "crown": { const M = this.mat(col || "#f2c23a"), R = a * 0.7, y0 = baseY(R) - 8; const r = P(cylM(R, R, 44, M), 0, y0 + 22, 0); r.scale.z = zs; r.material.side = THREE.DoubleSide;
        for (let i = 0; i < 7; i++) { const t = (i / 7) * Math.PI * 2, cn = P(new THREE.Mesh(new THREE.ConeGeometry(14, 52, 8), M), Math.sin(t) * R, y0 + 70, Math.cos(t) * R * zs); P(new THREE.Mesh(UNIT_SPH, this.mat("#e04848")), cn.position.x, y0 + 100, cn.position.z).scale.setScalar(8); } break; }
      case "helmet": { const M = this.mat(col || "#5d6b3a"); const d = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 16, 0, Math.PI * 2, 0, 1.45), M); d.scale.set(a * 1.1, b * 1.08, c * 1.1); P(d, 0, hc, 0); const r = P(cylM(a * 1.2, a * 1.2, 10, M), 0, hc + b * 0.14, 0); r.scale.z = zs; break; }
      case "hardhat": { const M = this.mat(col || "#f4b62c"); const d = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 16, 0, Math.PI * 2, 0, 1.35), M); d.scale.set(a * 1.06, b * 1.04, c * 1.06); P(d, 0, hc + 6, 0); P(cylM(a * 1.18, a * 1.18, 10, M), 0, hc + b * 0.24, 0).scale.z = zs * 1.1; break; }
      case "chef": { const M = this.mat("#ffffff"), R = a * 0.66, y0 = baseY(R) - 8; P(cylM(R, R, a * 0.45, M), 0, y0 + a * 0.22, 0).scale.z = zs; for (const [dx, r] of [[-0.42, 0.42], [0, 0.5], [0.42, 0.42]]) P(new THREE.Mesh(UNIT_SPH, M), dx * R, y0 + a * 0.55, 0).scale.set(r * a, r * a * 0.85, r * a * zs); break; }
      case "fez": { const M = this.mat(col || "#b8262e"), R = a * 0.5, y0 = baseY(R) - 6; P(cylM(R * 0.8, R, a * 0.55, M), 0, y0 + a * 0.27, 0).scale.z = zs; const t = P(cylM(3, 3, 60, this.mat(INK), 6), R * 0.5, y0 + a * 0.45, 0); t.rotation.z = -0.5; break; }
      case "turban": { const M = this.mat(col || "#f4efe4"); const m = P(new THREE.Mesh(UNIT_SPH, M), 0, hc + b * 0.62, 0); m.scale.set(a * 1.16, b * 0.62, c * 1.16); P(new THREE.Mesh(UNIT_SPH, this.mat(band === "#9b2c3a" ? "#b8262e" : band)), 0, hc + b * 0.72, c * 1.08).scale.setScalar(13); break; }
      case "kavuk": { const M = this.mat(col || "#f4efe4"), R = a * 0.56, y0 = baseY(R) - 8; P(new THREE.Mesh(new THREE.CapsuleGeometry(R, a * 0.75, 8, 24), M), 0, y0 + a * 0.55, 0).scale.z = zs; const bd = P(new THREE.Mesh(UNIT_SPH, this.mat(s.hatBand || "#c9a24a")), 0, y0 + 14, 0); bd.scale.set(R * 1.25, 24, R * 1.25 * zs); P(new THREE.Mesh(UNIT_SPH, this.mat("#b8262e")), 0, y0 + a * 1.5, 0).scale.setScalar(14); break; }
      case "police": { const M = this.mat(col || "#22305a"), R = a * 0.76, y0 = baseY(R) - 8; P(cylM(R * 1.12, R, a * 0.36, M), 0, y0 + a * 0.18, 0).scale.z = zs; const v = P(new THREE.Mesh(new THREE.CylinderGeometry(R * 0.9, R * 0.9, 6, 20, 1, false, -Math.PI / 2, Math.PI), this.mat(INK)), 0, y0 + 4, c * 0.2); v.scale.z = 1.3; v.rotation.x = 0.15; P(new THREE.Mesh(UNIT_SPH, this.mat("#e8c45a")), 0, y0 + a * 0.2, R * zs * 1.02).scale.set(12, 12, 4); break; }
    }
  }

  drawFace(st) {
    const s = this.spec, F = FACES[st.face || "neutral"] || FACES.neutral, look = st.look ?? F.look ?? 0;
    const key = [st.face, Math.round(look * 20), st.blink ? 1 : 0, Math.round((st.talk || 0) * 10), st.sweat ? 1 : 0, st.blush ? 1 : 0].join("|");
    if (key === this.fkey) return; this.fkey = key;
    const g = this.fg, a = this.headA, b = this.headB, cx = 300, hc = 500; g.clearRect(0, 0, 512, 512);
    g.save(); g.scale(512 / (2 * a), 512 / (2 * b)); g.translate(-(cx - a), -(hc - b));
    const p = new Pen(g), uu = a / 50, ey = hc + 6 * uu, ex = 17 * uu, mx = cx + look * 5 * uu, my = hc + 30 * uu;
    if (s.beard) { const pts = []; for (let i = 0; i <= 20; i++) { const t = (i / 20) * Math.PI; pts.push([cx + a * 0.8 * Math.cos(t), hc + 22 * uu + b * 0.62 * Math.sin(t)]); } pts.push([cx - a * 0.8, hc + 22 * uu]); p.poly(pts, s.beard, 0); }
    drawEye(p, F.eye, cx - ex, ey, uu, -1, look, st.blink || 0); drawEye(p, F.eye, cx + ex, ey, uu, 1, look, st.blink || 0);
    const [bi, bo] = F.brow;
    for (const side of [-1, 1]) taper(p, [cx + side * (ex - 7 * uu) + look * 3 * uu, ey - 13 * uu + bi * uu * 0.6], [cx + side * (ex + 8 * uu) + look * 3 * uu, ey - 14 * uu + bo * uu * 0.6], 4 * uu, 2.6 * uu);
    if (s.glasses) { for (const side of [-1, 1]) p.ell(cx + side * ex + look * 3 * uu, ey, 11 * uu, 10 * uu, null, 2.4 * uu); p.stroke([[cx - ex + 11 * uu, ey], [cx + ex - 11 * uu, ey]], 2.4 * uu); }
    if (s.moustache) { taper(p, [mx - 2 * uu, my - 8 * uu], [mx - 16 * uu, my - 4 * uu], 6 * uu, 2.6 * uu, s.moustache); taper(p, [mx + 2 * uu, my - 8 * uu], [mx + 16 * uu, my - 4 * uu], 6 * uu, 2.6 * uu, s.moustache); }
    drawMouth(p, F.mouth, mx, my + (s.beard ? -4 * uu : 0), uu, st.talk || 0);
    if (st.blush) for (const side of [-1, 1]) p.ell(cx + side * 34 * uu, my - 6 * uu, 9 * uu, 5 * uu, "#f4a3a3", 0);
    if (st.sweat) p.poly([[cx + a * 0.75, hc - 40], [cx + a * 0.86, hc - 8], [cx + a * 0.64, hc - 8]], "#8fd0ff", 4);
    g.restore(); this.ftex.needsUpdate = true;
  }
  drawPropCard(pr, x, y) {
    const key = JSON.stringify(pr); this.pcen = [x, y];
    if (key === this.pkey) return; this.pkey = key;
    const g = this.pg; g.clearRect(0, 0, 256, 256); g.save(); g.scale(256 / 300, 256 / 300); g.translate(150 - x, 130 - y);
    drawProp(new Pen(g), pr.kind, x, y, 1.15, pr); g.restore(); this.ptex.needsUpdate = true;
  }

  /** st: cast.js durum alanları; tint: sahne kart tonu (karanlık sahnede karakteri tamamen karartmamak için) */
  update(st = {}, tint) {
    const k0 = this.k, W = this.torsoW, legs = st.legs || "stand", sit = legs === "sit", ph = (st.phase || 0) * Math.PI * 2, kid = this.kid;
    const sole = 975, bob = legs === "walk" ? 10 * Math.abs(Math.sin(ph)) : legs === "run" ? 22 * Math.abs(Math.sin(ph)) : 0;
    const hipY = (sit ? sole - 150 : sole - this.legLen) - bob + (st.bob || 0), cx = 300, top = hipY - this.torsoH, shoulderY = top + 38;
    const X = (x) => x - cx, YY = (y) => sole - y, D2 = this.depth / 2;
    this.body.rotation.z = -rad(st.tilt || 0) * 0.35;
    // bacaklar
    const hipL = [cx - W * 0.22, hipY - 6], hipR = [cx + W * 0.22, hipY - 6];
    let fL, fR;
    if (sit) { fL = [cx - 70, sole - 150]; fR = [cx + 70, sole - 150]; }
    else if (legs === "walk" || legs === "run") { const amp = legs === "run" ? 70 : 42, lift = legs === "run" ? 60 : 26; fL = [hipL[0] + amp * Math.sin(ph), sole - Math.max(0, lift * Math.sin(ph + Math.PI))]; fR = [hipR[0] + amp * Math.sin(ph + Math.PI), sole - Math.max(0, lift * Math.sin(ph))]; }
    else { fL = [hipL[0] - 8, sole]; fR = [hipR[0] + 8, sole]; }
    const lr = kid ? 12 : 13;
    [[hipL, fL, -1], [hipR, fR, 1]].forEach(([hp, f, side], i) => {
      const L = this.legs[i], H3 = [X(hp[0]), YY(hp[1]), 0];
      if (sit) { const kn = [X(f[0]), YY(hp[1] + 10), 70], ft = [X(f[0]), YY(sole - 8), 76]; this.seg(L.a, H3, kn, lr); this.seg(L.b, kn, ft, lr); this.ball(L.knee, kn, lr); this.ball(L.shoe, [ft[0] + side * 6, 10, ft[2] + 16], 24, 13, 32); }
      else { const kn = [X((hp[0] + f[0]) / 2 + side * 6), YY((hp[1] + f[1]) / 2), 4], ft = [X(f[0]), YY(f[1]), 0]; this.seg(L.a, H3, kn, lr); this.seg(L.b, kn, ft, lr); this.ball(L.knee, kn, lr); this.ball(L.shoe, [ft[0] + side * 12, ft[1] + 9, 14], 26, 13, 34); }
      this.ball(L.hip, H3, lr * 1.6);
    });
    // gövde
    this.torso.position.set(X(cx), YY(top), 0); this.deco.position.set(0, YY(top), 0);
    if (this.wings) { const flap = st.flap ?? 20; this.wings.forEach((w) => { const sd = w.userData.side; w.scale.set(170, 46, 12); w.position.set(sd * (W * 0.28 + 140), 20 + Math.sin(rad(flap)) * 60 - 34, -D2 * 0.8); w.rotation.z = sd * rad(flap * 0.6 + 10); }); }
    // kollar (2D pozla aynı açılar; gövdenin önüne düşen eklemler öne alınır)
    const arms = st.arms || "hang", sway = legs === "walk" ? 16 * Math.sin(ph) : legs === "run" ? 34 * Math.sin(ph) : 0;
    const U = kid ? 96 : 112, Lf = kid ? 86 : 100, ar = kid ? 11 : 12, hands = [];
    const zIn = (x, y) => (Math.abs(x - cx) < W * 0.52 && y > top - 2 * this.headB && y < hipY + 40 ? D2 + ar * 1.4 : 0);
    const place = (i, s3, e3, h3) => { const A = this.arms[i]; this.seg(A.a, s3, e3, ar); this.seg(A.b, e3, h3, ar); this.ball(A.sh, s3, ar * 1.25); this.ball(A.el, e3, ar); this.ball(A.hand, h3, 15); hands.push(h3); };
    if (arms === "cross") {
      const s1 = [cx - W * 0.42, shoulderY], s2 = [cx + W * 0.42, shoulderY];
      place(0, [X(s1[0]), YY(s1[1]), 0], [X(cx - W * 0.25), YY(shoulderY + 90), D2 * 0.6], [X(cx + W * 0.3), YY(shoulderY + 70), D2 + ar * 1.4]);
      place(1, [X(s2[0]), YY(s2[1]), 0], [X(cx + W * 0.25), YY(shoulderY + 90), D2 * 0.6], [X(cx - W * 0.3), YY(shoulderY + 76), D2 + ar * 2.6]);
    } else {
      const A = typeof arms === "string" ? ARMS[arms] || ARMS.hang : arms;
      [[-1, A[0], sway], [1, A[1], -sway]].forEach(([side, [ua, la], sw], i) => {
        const sx = cx + side * W * 0.44, sy = shoulderY, wave = arms === "wave" && side === 1 ? 18 * Math.sin((st.phase || 0) * Math.PI * 6) : 0;
        const a1 = rad(ua + sw * 0.4 * side), a2 = rad(ua + la + wave + sw * 0.2 * side);
        const e = [sx + side * U * Math.sin(a1), sy + U * Math.cos(a1)], h = [e[0] + side * Lf * Math.sin(a2), e[1] + Lf * Math.cos(a2)];
        const ez = zIn(e[0], e[1]) * 0.7, hz = Math.max(zIn(h[0], h[1]), ez * 0.8);
        place(i, [X(sx), YY(sy), 0], [X(e[0]), YY(e[1]), ez], [X(h[0]), YY(h[1]), hz]);
      });
    }
    // kafa
    const F = FACES[st.face || "neutral"] || FACES.neutral, look = st.look ?? F.look ?? 0;
    this.head.position.set(0, YY(top + 10), 0);
    this.head.rotation.set(0, look * 0.32, -(rad(st.headTilt || 0) + rad(st.tilt || 0) * 0.3));
    this.drawFace(st);
    // obje
    if (st.prop && hands.length) {
      const hd = st.prop.hand === "l" ? hands[0] : hands[hands.length - 1];
      const x = cx + hd[0] + (st.prop.dx || 0), y = sole - hd[1] - 24 + (st.prop.dy || 0);
      this.drawPropCard(st.prop, x, y); this.prop.visible = true; this.prop.scale.set(300, 300, 1); this.prop.position.set(X(x), YY(y + 20), hd[2] + 16);
    } else this.prop.visible = false;
    // sahne tonu: karanlıkta da okunur kalsın
    const tc = new THREE.Color(tint || "#ffffff");
    for (const m of this.mats) m.emissive.copy(m.userData.base).multiply(tc).multiplyScalar(0.12);
  }
}
