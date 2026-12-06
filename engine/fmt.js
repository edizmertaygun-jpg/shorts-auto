// "fmt" engine: 10 animated 3D formats (no globe). Data-driven from timeline.json (tools/fmt_plan.py).
// Each video = one format + beats (one voice line each). beat.step drives reveals; captions are word-synced.
import * as THREE from '../vendor/three.module.min.js';

const q = new URLSearchParams(location.search), SC = parseFloat(q.get('scale') || '1');
const tl = await (await fetch('../timeline.json?' + Date.now())).json();
const W = Math.round(1080 * SC), H = Math.round(1920 * SC), k = W / 1080, FPS = tl.fps || 30;
await document.fonts.load('900 100px Inter'); await document.fonts.load('700 40px Inter');
const D = tl.data, BEATS = tl.beats, WORDS = tl.words || [], PHR = tl.phrases || [];
const rad = Math.PI / 180, clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, t) => a + (b - a) * t;
const easeOut = (t) => 1 - Math.pow(1 - clamp(t), 3), easeIO = (t) => { t = clamp(t); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
const back = (t) => { t = clamp(t); const c = 1.9; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
renderer.setSize(W, H); renderer.setPixelRatio(1); renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
const out = document.createElement('canvas'); out.width = W; out.height = H; document.body.appendChild(out); const G = out.getContext('2d');

// ---------------------------------------------------------------- timing
function beatAt(f) { let i = 0; while (i < BEATS.length - 1 && f >= BEATS[i + 1].f0) i++; const b = BEATS[i]; return { i, b, lf: f - b.f0, p: clamp((f - b.f0) / Math.max(1, b.f1 - b.f0)) }; }
const stepAt = (f) => { const { b } = beatAt(f); return b.step; };
function since(f, s) { for (const b of BEATS) if (b.step >= s) return f - b.f0; return -1e9; } // frames since step s first reached
const ap = (f, s, d = 18, delay = 0) => clamp((since(f, s) - delay) / d);                       // 0..1 appear progress
const stepLerp = (f, fn, d = 30) => { const s = stepAt(f); return lerp(fn(s - 1), fn(s), easeIO(ap(f, s, d))); }; // smooth value between steps (stateless)

// ---------------------------------------------------------------- drawing helpers (2D, 1080-space coordinates)
function txt(s, x, y, size, col, o = {}) {
  G.save(); G.globalAlpha = o.alpha ?? 1; G.font = `${o.weight || 900} ${size * k}px Inter`; G.textAlign = o.align || 'center'; G.textBaseline = 'middle'; G.lineJoin = 'round';
  if (o.spacing) G.letterSpacing = o.spacing * k + 'px';
  if (o.maxW) { const m = G.measureText(s).width; if (m > o.maxW * k) { const f = o.maxW * k / m; G.font = `${o.weight || 900} ${size * k * f}px Inter`; } }
  if (o.glow) { G.shadowColor = o.glow; G.shadowBlur = (o.blur || 30) * k; }
  else if (o.shadow !== false) { G.shadowColor = 'rgba(0,0,0,.35)'; G.shadowBlur = 10 * k; G.shadowOffsetY = 3 * k; }
  if (o.stroke) { G.lineWidth = o.sw * k; G.strokeStyle = o.stroke; G.strokeText(s, x * k, y * k); }
  G.fillStyle = col; G.fillText(s, x * k, y * k); G.restore();
}
function pill(x, y, w, h, col, r = 999, alpha = 1) { G.save(); G.globalAlpha = alpha; G.fillStyle = col; G.beginPath(); G.roundRect((x - w / 2) * k, (y - h / 2) * k, w * k, h * k, Math.min(r, h / 2) * k); G.fill(); G.restore(); }
function pop(x, y, t, fn) { const s = back(t); if (t <= 0) return; G.save(); G.translate(x * k, y * k); G.scale(s, s); G.translate(-x * k, -y * k); G.globalAlpha = clamp(t * 3); fn(); G.restore(); }
function tex(cw, ch, draw) { const c = document.createElement('canvas'); c.width = cw; c.height = ch; draw(c.getContext('2d'), cw, ch); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
function sprite(r, col, op = 1) { const t = tex(256, 256, (g) => { const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128); gr.addColorStop(0, col); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256); });
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, opacity: op, blending: THREE.AdditiveBlending, depthWrite: false })); s.scale.setScalar(r); return s; }
const std = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: o.r ?? 0.45, metalness: o.m ?? 0.05, ...(o.x || {}) });
function proj(v, cam) { const p = v.clone().project(cam); return [(p.x + 1) / 2 * 1080, (1 - p.y) / 2 * 1920]; }
function bgGrad(c1, c2, angle = 0) { const gr = angle ? G.createLinearGradient(0, 0, W, H) : G.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, c1); gr.addColorStop(1, c2); G.fillStyle = gr; G.fillRect(0, 0, W, H); }
function stars(scene, n = 1500, r = 900) { const g = new THREE.BufferGeometry(), p = []; for (let i = 0; i < n; i++) { const v = new THREE.Vector3(Math.random() - .5, Math.random() - .5, Math.random() - .5).normalize().multiplyScalar(r * (0.6 + Math.random() * 0.4)); p.push(v.x, v.y, v.z); }
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); scene.add(new THREE.Points(g, new THREE.PointsMaterial({ color: 0xffffff, size: 1.6 * SC * 2, sizeAttenuation: false, transparent: true, opacity: 0.8 }))); }
function lights(scene, shadowSize = 300) { scene.add(new THREE.HemisphereLight(0xffffff, 0x445566, 1.3)); const L = new THREE.DirectionalLight(0xffffff, 2.4); L.position.set(-80, 160, 120); L.castShadow = true; L.shadow.mapSize.set(2048, 2048);
  Object.assign(L.shadow.camera, { left: -shadowSize, right: shadowSize, top: shadowSize, bottom: -shadowSize, far: shadowSize * 4 }); scene.add(L); return L; }
function shadowFloor(scene, op = 0.35) { const f = new THREE.Mesh(new THREE.PlaneGeometry(6000, 6000), new THREE.ShadowMaterial({ opacity: op })); f.rotation.x = -Math.PI / 2; f.receiveShadow = true; scene.add(f); return f; }
function stripes(cols, vertical = false) { return tex(256, 256, (g) => { cols.forEach((c, i) => { g.fillStyle = c; vertical ? g.fillRect(i * 256 / cols.length, 0, 256 / cols.length + 1, 256) : g.fillRect(0, i * 256 / cols.length, 256, 256 / cols.length + 1); }); }); }
function noiseTex(base, cols, n = 900) { return tex(1024, 512, (g, cw, ch) => { g.fillStyle = base; g.fillRect(0, 0, cw, ch); for (let i = 0; i < n; i++) { g.fillStyle = cols[i % cols.length]; g.globalAlpha = 0.25; g.beginPath(); g.ellipse(Math.random() * cw, Math.random() * ch, 10 + Math.random() * 60, 4 + Math.random() * 20, 0, 0, 7); g.fill(); } }); }
function clockFace(bg = '#fff', ink = '#222', accent = '#ff4d4d') { return tex(512, 512, (g) => { g.fillStyle = bg; g.beginPath(); g.arc(256, 256, 250, 0, 7); g.fill(); g.strokeStyle = ink; g.lineCap = 'round';
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; g.lineWidth = i % 3 ? 10 : 22; g.beginPath(); g.moveTo(256 + Math.sin(a) * 205, 256 - Math.cos(a) * 205); g.lineTo(256 + Math.sin(a) * 235, 256 - Math.cos(a) * 235); g.stroke(); }
  g.lineWidth = 26; g.beginPath(); g.moveTo(256, 256); g.lineTo(366, 186); g.stroke(); g.lineWidth = 16; g.strokeStyle = accent; g.beginPath(); g.moveTo(256, 256); g.lineTo(216, 81); g.stroke(); }); }
const rnd = (i) => { const x = Math.sin(i * 127.1 + 31.7) * 43758.5453; return x - Math.floor(x); };

// ---------------------------------------------------------------- 3D object library (≈ 60 units tall)
function obj(name, col) {
  const g = new THREE.Group(), add = (m, x = 0, y = 0, z = 0) => { m.position.set(x, y, z); m.castShadow = true; g.add(m); return m; };
  const c = col || '#c9a46b';
  switch (name) {
    case 'wheel': { add(new THREE.Mesh(new THREE.TorusGeometry(22, 6, 16, 40), std('#8b5a2b')), 0, 28); for (let i = 0; i < 4; i++) { const s = add(new THREE.Mesh(new THREE.BoxGeometry(3, 40, 3), std('#8b5a2b')), 0, 28); s.rotation.z = i * Math.PI / 4; } break; }
    case 'paper': { for (let i = 0; i < 6; i++) { const p = add(new THREE.Mesh(new THREE.BoxGeometry(36, 1.2, 46), std('#fffaf0')), 0, 6 + i * 1.8); p.rotation.y = (i - 3) * 0.08; } break; }
    case 'book': { add(new THREE.Mesh(new THREE.BoxGeometry(40, 10, 52), std(col || '#b33939')), 0, 5); add(new THREE.Mesh(new THREE.BoxGeometry(38, 8, 50), std('#fffaf0')), 1.5, 5); break; }
    case 'press': { add(new THREE.Mesh(new THREE.BoxGeometry(46, 28, 30), std('#6b4423')), 0, 14); add(new THREE.Mesh(new THREE.CylinderGeometry(3, 3, 40, 12), std('#444', { m: 0.8 })), 0, 44); add(new THREE.Mesh(new THREE.BoxGeometry(30, 4, 4), std('#444', { m: .8 })), 0, 62); break; }
    case 'phone': { add(new THREE.Mesh(new THREE.BoxGeometry(34, 18, 28), std('#111')), 0, 9); const r = add(new THREE.Mesh(new THREE.TorusGeometry(15, 3.4, 12, 30, Math.PI), std('#111')), 0, 22); break; }
    case 'smartphone': { add(new THREE.Mesh(new THREE.BoxGeometry(30, 60, 4), std('#111', { r: .2 })), 0, 32); add(new THREE.Mesh(new THREE.BoxGeometry(27, 54, 0.5), new THREE.MeshBasicMaterial({ color: '#3da9fc' })), 0, 32, 2.3); break; }
    case 'internet': case 'globe': { add(new THREE.Mesh(new THREE.SphereGeometry(24, 32, 16), new THREE.MeshBasicMaterial({ color: col || '#7f5af0', wireframe: true })), 0, 30); add(new THREE.Mesh(new THREE.SphereGeometry(22, 32, 16), std(col || '#7f5af0', { x: { transparent: true, opacity: .25 } })), 0, 30); break; }
    case 'bulb': { add(new THREE.Mesh(new THREE.SphereGeometry(18, 32, 24), std('#fff6c8', { x: { emissive: '#ffd24a', emissiveIntensity: .8 } })), 0, 40); add(new THREE.Mesh(new THREE.CylinderGeometry(8, 8, 14, 24), std('#9aa4ae', { m: .8 })), 0, 18); break; }
    case 'rocket': { add(new THREE.Mesh(new THREE.CylinderGeometry(10, 10, 44, 32), std('#f1f1f1')), 0, 30); add(new THREE.Mesh(new THREE.ConeGeometry(10, 18, 32), std('#e63946')), 0, 61); for (let i = 0; i < 3; i++) { const f = add(new THREE.Mesh(new THREE.BoxGeometry(2, 14, 12), std('#e63946')), Math.sin(i * 2.09) * 10, 12, Math.cos(i * 2.09) * 10); f.rotation.y = i * 2.09; } break; }
    case 'plane': { add(new THREE.Mesh(new THREE.CapsuleGeometry(6, 44, 6, 16), std('#f1f1f1')), 0, 30).rotation.z = Math.PI / 2; add(new THREE.Mesh(new THREE.BoxGeometry(14, 2, 60), std('#3a86ff')), 0, 30); add(new THREE.Mesh(new THREE.BoxGeometry(6, 14, 2), std('#3a86ff')), -24, 38); break; }
    case 'car': { add(new THREE.Mesh(new THREE.BoxGeometry(54, 14, 26), std(col || '#e63946')), 0, 14); add(new THREE.Mesh(new THREE.BoxGeometry(30, 12, 24), std(col || '#e63946')), -2, 27); for (const [x, z] of [[-17, 13], [17, 13], [-17, -13], [17, -13]]) { const w = add(new THREE.Mesh(new THREE.CylinderGeometry(6, 6, 4, 20), std('#111')), x, 6, z); w.rotation.x = Math.PI / 2; } break; }
    case 'ship': { add(new THREE.Mesh(new THREE.BoxGeometry(60, 10, 18), std('#6b4423')), 0, 6); add(new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.5, 50, 8), std('#6b4423')), 0, 34); add(new THREE.Mesh(new THREE.PlaneGeometry(30, 30), std('#fffaf0', { x: { side: THREE.DoubleSide } })), 2, 38, 0).rotation.y = Math.PI / 2; break; }
    case 'clock': { const b = add(new THREE.Mesh(new THREE.CylinderGeometry(24, 24, 8, 48), [std('#ffd24a'), std('#fff', { x: { map: clockFace() } }), std('#ffd24a')]), 0, 30); b.rotation.x = Math.PI / 2; break; }
    case 'coin': { const b = add(new THREE.Mesh(new THREE.CylinderGeometry(22, 22, 5, 48), std('#e6c35c', { m: .9, r: .25 })), 0, 30); b.rotation.x = Math.PI / 2; break; }
    case 'crown': { add(new THREE.Mesh(new THREE.CylinderGeometry(22, 20, 18, 32, 1, true), std('#e6c35c', { m: .9, r: .25, x: { side: THREE.DoubleSide } })), 0, 14); for (let i = 0; i < 6; i++) add(new THREE.Mesh(new THREE.ConeGeometry(5, 14, 12), std('#e6c35c', { m: .9, r: .25 })), Math.sin(i * 1.047) * 20, 29, Math.cos(i * 1.047) * 20); break; }
    case 'trophy': { add(new THREE.Mesh(new THREE.CylinderGeometry(18, 8, 26, 32), std('#e6c35c', { m: .9, r: .25 })), 0, 40); add(new THREE.Mesh(new THREE.CylinderGeometry(3, 3, 14, 12), std('#e6c35c', { m: .9 })), 0, 20); add(new THREE.Mesh(new THREE.BoxGeometry(24, 8, 24), std('#3b2b2b')), 0, 6); break; }
    case 'jar': { add(new THREE.Mesh(new THREE.CylinderGeometry(20, 22, 44, 48), new THREE.MeshPhysicalMaterial({ color: col || '#ffb31a', roughness: .08, clearcoat: 1, emissive: '#7a3d00', emissiveIntensity: .25 })), 0, 22); add(new THREE.Mesh(new THREE.CylinderGeometry(21, 21, 7, 48), std('#5c3a1a')), 0, 47); break; }
    case 'castle': { const m = std('#d8c7a1'); add(new THREE.Mesh(new THREE.BoxGeometry(50, 34, 24), m), 0, 17); for (const x of [-22, 22]) { add(new THREE.Mesh(new THREE.CylinderGeometry(7, 7, 56, 16), m), x, 28); add(new THREE.Mesh(new THREE.ConeGeometry(9, 16, 16), std('#5a6b8c')), x, 64); } break; }
    case 'pyramid': { for (let i = 0; i < 5; i++) add(new THREE.Mesh(new THREE.BoxGeometry(60 - i * 12, 9, 60 - i * 12), std(c)), 0, 4.5 + i * 9); add(new THREE.Mesh(new THREE.BoxGeometry(10, 10, 10), std(c)), 0, 50); break; }
    case 'tower': { add(new THREE.Mesh(new THREE.CylinderGeometry(6, 16, 70, 4), std(col || '#8d99ae')), 0, 35); add(new THREE.Mesh(new THREE.CylinderGeometry(.5, 3, 16, 8), std('#8d99ae')), 0, 78); break; }
    case 'tree': { add(new THREE.Mesh(new THREE.CylinderGeometry(3, 4, 20, 10), std('#6b4423')), 0, 10); add(new THREE.Mesh(new THREE.ConeGeometry(18, 40, 10), std('#2f9e5b')), 0, 40); break; }
    case 'animal': case 'fish': { add(new THREE.Mesh(new THREE.SphereGeometry(16, 24, 16), std(col || '#3a86ff')), 0, 26).scale.set(1.6, 1, .7); add(new THREE.Mesh(new THREE.ConeGeometry(10, 16, 4), std(col || '#3a86ff')), -30, 26).rotation.z = Math.PI / 2; break; }
    case 'flag': { add(new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.5, 70, 10), std('#ddd', { m: .6 })), 0, 35); add(new THREE.Mesh(new THREE.BoxGeometry(40, 26, 1), std('#fff', { x: { map: stripes(col ? [].concat(col) : ['#e63946', '#fff', '#e63946']) } })), 21, 56); break; }
    case 'mountain': { add(new THREE.Mesh(new THREE.ConeGeometry(34, 60, 7), std('#8d7b68', { r: .9 })), 0, 30); add(new THREE.Mesh(new THREE.ConeGeometry(12, 18, 7), std('#fff')), 0, 52); break; }
    default: { add(new THREE.Mesh(new THREE.IcosahedronGeometry(24, 0), std(col || '#7f5af0', { r: .2, m: .3, x: { flatShading: true } })), 0, 30); }
  }
  return g;
}

// ---------------------------------------------------------------- country shape (quiz)
let COUNTRIES = null;
async function countryShape(name, size = 100, depth = 8) {
  COUNTRIES ||= await (await fetch('./data/countries50.json')).json();
  const ft = COUNTRIES.features.find((f) => f.properties.name.toLowerCase() === name.toLowerCase()); if (!ft) throw new Error('country not found: ' + name);
  let polys = ft.geometry.type === 'Polygon' ? [ft.geometry.coordinates] : ft.geometry.coordinates;
  const area = (r) => Math.abs(r.reduce((a, p, i) => { const q2 = r[(i + 1) % r.length]; return a + p[0] * q2[1] - q2[0] * p[1]; }, 0) / 2);
  const big = Math.max(...polys.map((p) => area(p[0]))); polys = polys.filter((p) => area(p[0]) > big * 0.03);
  let mnx = 1e9, mxx = -1e9, mny = 1e9, mxy = -1e9; polys.forEach((p) => p[0].forEach(([x, y]) => { mnx = Math.min(mnx, x); mxx = Math.max(mxx, x); mny = Math.min(mny, y); mxy = Math.max(mxy, y); }));
  const cx = (mnx + mxx) / 2, cy = (mny + mxy) / 2, cl = Math.cos(cy * rad), sc = size / Math.max((mxx - mnx) * cl, mxy - mny);
  const shapes = polys.map((p) => { const s = new THREE.Shape(p[0].map(([x, y]) => new THREE.Vector2((x - cx) * cl * sc, (y - cy) * sc))); p.slice(1).forEach((hole) => s.holes.push(new THREE.Path(hole.map(([x, y]) => new THREE.Vector2((x - cx) * cl * sc, (y - cy) * sc))))); return s; });
  return new THREE.ExtrudeGeometry(shapes, { depth, bevelEnabled: true, bevelSize: 0.8, bevelThickness: 1.2, bevelSegments: 3 });
}

// ---------------------------------------------------------------- common overlay
function header(f) { if (!tl.header) return; txt(tl.header, 540, 70, 28, 'rgba(255,255,255,.85)', { weight: 700, spacing: 6, shadow: false });
  const n = BEATS.length, w0 = 600 / n; const { i, p } = beatAt(f); for (let j = 0; j < n; j++) pill(240 + j * w0 + w0 / 2, 108, w0 - 8, 8, j < i ? '#fff' : j === i ? '#ffc933' : 'rgba(255,255,255,.3)'); }
function captions(f, y = 1700, st = {}) {
  let ph = null; for (const p of PHR) if (f >= p.f0 - 2 && f <= p.f1 + 10) ph = p; if (!ph) return;
  const ws = WORDS.slice(ph.w0, ph.w1 + 1), size = st.size || 76; G.save(); G.font = `900 ${size * k}px Inter`;
  const sp = 30 * k, wd = ws.map((x) => G.measureText(x.w).width), tw = wd.reduce((a, b) => a + b, 0) + sp * (wd.length - 1), fit = Math.min(1, 980 * k / tw);
  G.translate(W / 2, y * k); G.scale(fit, fit); let x = -tw / 2; const a = clamp((f - ph.f0 + 2) / 4);
  ws.forEach((wo, j) => { const on = f >= wo.f0 && (j === ws.length - 1 ? f <= ph.f1 + 10 : f < ws[j + 1].f0), done = f >= wo.f0;
    G.textAlign = 'left'; G.textBaseline = 'middle'; G.lineJoin = 'round'; G.globalAlpha = a * (done ? 1 : 0.55);
    const s = on ? 1.12 : 1; G.save(); G.translate(x + wd[j] / 2, 0); G.scale(s, s); G.translate(-wd[j] / 2, 0);
    if (on && st.box) { G.fillStyle = st.box; G.beginPath(); G.roundRect(-12 * k, -size * 0.66 * k, wd[j] + 24 * k, size * 1.32 * k, 16 * k); G.fill(); }
    G.lineWidth = (st.sw ?? 14) * k; G.strokeStyle = st.stroke || 'rgba(0,0,0,.85)'; G.strokeText(wo.w, 0, 0);
    G.fillStyle = on ? (st.hi || '#ffc933') : (st.col || '#fff'); G.fillText(wo.w, 0, 0); G.restore(); x += wd[j] + sp; }); G.restore(); }
function bubble(x, y, text, t, col = '#fff', ink = '#111') { if (t <= 0) return; const wob = Math.sin(t * 12) * 0.03;
  pop(x, y, Math.min(1, t * 1.4), () => { G.font = `900 ${46 * k}px Inter`; const w = G.measureText(text).width / k + 130;
    G.translate(x * k, y * k); G.rotate(-0.04 + wob); G.translate(-x * k, -y * k);
    pill(x, y, w, 100, col, 30); G.fillStyle = col; G.beginPath(); G.moveTo((x - w / 2 + 60) * k, (y + 40) * k); G.lineTo((x - w / 2 + 40) * k, (y + 80) * k); G.lineTo((x - w / 2 + 100) * k, (y + 44) * k); G.fill();
    const ix = x - w / 2 + 52; G.fillStyle = ink; G.beginPath(); G.roundRect((ix - 24) * k, (y - 20) * k, 48 * k, 34 * k, 8 * k); G.fill(); G.beginPath(); G.moveTo((ix - 10) * k, (y + 12) * k); G.lineTo((ix - 16) * k, (y + 26) * k); G.lineTo((ix + 2) * k, (y + 12) * k); G.fill();
    G.fillStyle = col; for (let d = -1; d <= 1; d++) { G.beginPath(); G.arc((ix + d * 11) * k, (y - 3) * k, 3.5 * k, 0, 7); G.fill(); }
    txt(text, x + 34, y + 2, 46, ink, { shadow: false }); }); }
function engagement(f) { const { b, lf, i } = beatAt(f);
  if (b.ask) bubble(540, b.outro ? Math.min(b.askY || 1440, 1440) : (b.askY || 1500), b.ask, lf / 12);
  if (b.outro) { const t = (lf - 10) / 14; pop(540, 1580, t, () => { pill(540, 1580, 380, 100, '#ff3d5a', 50); txt('+ FOLLOW', 540, 1584, 54, '#fff', { shadow: false }); }); } }

// ================================================================ FORMATS
const F = {};

// ---- 1. countdown (top N, rising towers/bars)
F.countdown = async (scene) => {
  const items = D.items, N = items.length, max = Math.max(...items.map((x) => x.value)), Hmax = 820, gap = 130;
  const cols = ['#8aa0c8', '#c9b07a', '#7fb8c9', '#9fc4a8', '#d8dde8', '#e8a0a0'];
  const towers = items.map((it, i) => { const hgt = Math.max(40, it.value / max * Hmax), c = it.color || cols[i % cols.length], g = new THREE.Group();
    if ((D.style || 'tower') === 'tower') { for (let s = 0; s < 4; s++) { const hh = hgt * (s ? 0.18 : 0.6), y0 = s ? hgt * (0.6 + (s - 1) * 0.18) : 0, rr = 34 * (1 - s * 0.22);
        const win = tex(256, 1024, (g2) => { g2.fillStyle = c; g2.fillRect(0, 0, 256, 1024); g2.fillStyle = '#fff6c8'; for (let y = 8; y < 1024; y += 22) for (let x = 10; x < 256; x += 30) if (rnd(x * 7 + y + i * 99) > .25) g2.fillRect(x, y, 18, 12); });
        const m = new THREE.Mesh(new THREE.CylinderGeometry(rr * 0.85, rr, hh, i % 2 ? 6 : 4), std(c, { x: { map: win } })); m.position.y = y0 + hh / 2; m.castShadow = true; g.add(m); }
      const sp = new THREE.Mesh(new THREE.CylinderGeometry(.5, 3, hgt * .06, 8), std(c)); sp.position.y = hgt; g.add(sp); }
    else { const m = new THREE.Mesh(new THREE.BoxGeometry(80, hgt, 80), std(c, { x: it.flag ? { map: stripes(it.flag, true) } : {} })); m.position.y = hgt / 2; m.castShadow = true; g.add(m); }
    g.position.x = (i - (N - 1) / 2) * gap; g.userData.h = hgt; scene.add(g); return g; });
  const glow = sprite(260, 'rgba(255,200,60,.55)'); scene.add(glow);
  lights(scene, 900); shadowFloor(scene);
  const cam = new THREE.PerspectiveCamera(36, 1080 / 1920, 1, 8000);
  return { cam, frame(f) {
      const s = stepAt(f); towers.forEach((t, i) => { const a = ap(f, i + 1, 26); t.scale.y = Math.max(0.001, back(a) * (a > 0 ? 1 : 0)); t.visible = a > 0; t.rotation.y = Math.sin(f / 90 + i) * 0.08; });
      const tx = stepLerp(f, (st) => (st > 0 && st < N ? towers[st - 1].position.x * 0.6 : 0)); const z = 700 + N * 380, t = f / FPS;
      cam.position.set(tx + Math.sin(t * .3) * 60, 260 + Math.sin(t * .2) * 30, z); cam.lookAt(cam.position.x * 0.7, 470, 0);
      glow.visible = s >= N; glow.position.set(towers[N - 1].position.x, towers[N - 1].userData.h + 30, 0); glow.material.opacity = 0.5 + 0.2 * Math.sin(f / 6);
    }, bg() { bgGrad(D.bg?.[0] || '#0b1026', D.bg?.[1] || '#3b2a5c'); },
    over(f) { const s = stepAt(f);
      items.forEach((it, i) => { const a = ap(f, i + 1, 14, 14); if (a <= 0) return; const t = towers[i]; const [x, y] = proj(new THREE.Vector3(t.position.x, t.userData.h * 1.05, 0), cam); const top = i === N - 1;
        pop(x, y - 40, a, () => { txt(it.label || (it.value.toLocaleString('en-US') + (D.unit ? ' ' + D.unit : '')), x, y - 40, top ? 50 : 36, top ? '#ffc933' : '#fff', { maxW: gap * 1.6 }); txt('#' + (N - i), x, y - 90, 30, '#9fb0ff', { weight: 700 }); }); });
      const cur = s > 0 ? items[Math.min(N, s) - 1] : null; if (cur) pop(540, 1480, ap(f, s, 12), () => { pill(540, 1480, 760, 100, 'rgba(255,255,255,.14)', 26); txt(`#${N - Math.min(N, s) + 1}  ${cur.name.toUpperCase()}`, 540, 1482, 44, '#fff', { maxW: 700 }); });
      txt(D.kicker || `TOP ${N}`, 540, 190, 90, '#ffc933', { spacing: 10 }); txt(D.title[0], 540, 290, 74, '#fff', { maxW: 980 }); if (D.title[1]) txt(D.title[1], 540, 370, 46, '#9fb0ff', { weight: 700, spacing: 10, maxW: 980 }); } };
};

// ---- 2. versus (split screen)
F.versus = async (scene) => {
  const L = D.left, R = D.right; lights(scene, 400);
  const mk = (sd, x) => { const sz = 118 * clamp(sd.size ?? 1, 0.04, 1); const m = new THREE.Mesh(new THREE.BoxGeometry(sz, sz, sz), std('#fff', { x: { map: stripes(sd.flag || [sd.color || '#888'], !!sd.vertical) } })); m.userData = { sz, x }; m.castShadow = true; scene.add(m); return m; };
  const a = mk(L, -80), b = mk(R, 82); const ring = new THREE.Mesh(new THREE.TorusGeometry(16, 1.4, 12, 64), std('#111')); ring.rotation.x = -Math.PI / 2; scene.add(ring);
  const cam = new THREE.PerspectiveCamera(35, 1080 / 1920, 1, 4000);
  return { cam, frame(f) { const t = f / FPS; cam.position.set(Math.sin(t * .25) * 60, 160, 980); cam.lookAt(0, 70, 0);
      [[a, 1], [b, 2]].forEach(([m, s]) => { const p = ap(f, s, 20); m.visible = p > 0; const { sz, x } = m.userData; m.position.set(x, sz / 2 + (1 - easeOut(p)) * 500, s === 1 ? 60 : -40); m.rotation.y = (s === 1 ? 0.4 : -0.5) + t * 0.15; });
      ring.visible = a.userData.sz < 20 && a.visible; ring.position.set(-80, 3, 60); ring.scale.setScalar(1 + 0.15 * Math.sin(f / 5)); },
    bg() { G.fillStyle = L.bg || '#ffd400'; G.fillRect(0, 0, W / 2, H); G.fillStyle = R.bg || '#d52b1e'; G.fillRect(W / 2, 0, W / 2, H); },
    over(f) { const s = stepAt(f), lc = L.ink || '#111', rc = R.ink || '#fff';
      pop(270, 260, ap(f, 0, 14), () => { txt(L.label || '', 270, 220, 52, lc, { maxW: 480 }); txt(L.name, 270, 300, 76, lc, { maxW: 480 }); });
      pop(810, 260, ap(f, 0, 14, 6), () => { txt(R.label || '', 810, 220, 52, rc, { maxW: 480 }); txt(R.name, 810, 300, 76, rc, { maxW: 480 }); });
      G.fillStyle = '#111'; G.beginPath(); G.arc(W / 2, 1120 * k, 80 * k * (1 + 0.05 * Math.sin(f / 4)), 0, 7); G.fill(); txt('VS', 540, 1124, 80, '#fff', { shadow: false });
      pop(270, 1360, ap(f, 1, 12, 16), () => txt(L.value, 270, 1360, 66, lc, { maxW: 480 })); pop(810, 1360, ap(f, 2, 12, 16), () => txt(R.value, 810, 1360, 66, rc, { maxW: 480 }));
      if (D.verdict) pop(540, 560, ap(f, 3, 16), () => { pill(540, 560, 900, 150, '#111', 40); txt(D.verdict, 540, 564, 64, '#ffc933', { maxW: 840, shadow: false }); }); } };
};

// ---- 3. size comparison (stacked spheres)
F.size = async (scene) => {
  stars(scene, 2200, 2600); const Ls = new THREE.DirectionalLight(0xfff3e0, 3); Ls.position.set(-400, 200, 400); scene.add(Ls); scene.add(new THREE.AmbientLight(0x334466, 0.45));
  const its = D.items, maxR = 255, rs = its.map((x) => maxR * x.size), gapY = 50, total = rs.reduce((a, r) => a + 2 * r, 0) + gapY * (its.length - 1); let y = total / 2 + 0;
  const meshes = its.map((it, i) => { const r = Math.max(8, rs[i]); y -= r; const m = new THREE.Mesh(new THREE.SphereGeometry(r, 96, 64), new THREE.MeshStandardMaterial({ map: noiseTex(it.colors?.[0] || '#888', it.colors?.slice(1) || ['#666', '#aaa']), roughness: .9 }));
    m.position.y = y; m.userData = { r, y }; y -= r + gapY; m.rotation.x = 0.3; scene.add(m); return m; });
  const cam = new THREE.PerspectiveCamera(30, 1080 / 1920, 1, 6000); const span = Math.max(total, 900);
  return { cam, frame(f) { const t = f / FPS; cam.position.set(Math.sin(t * .2) * 80, 120, span * 2.9); cam.lookAt(0, 40, 0);
      meshes.forEach((m, i) => { const p = ap(f, i + 1, 22); m.visible = p > 0; m.scale.setScalar(Math.max(0.001, back(p))); m.rotation.y = t * 0.25 + i; }); },
    bg() { G.fillStyle = '#04040a'; G.fillRect(0, 0, W, H); },
    over(f) { its.forEach((it, i) => { const m = meshes[i]; const p = ap(f, i + 1, 12, 14); if (p <= 0) return; const [x, y2] = proj(new THREE.Vector3(m.userData.r + 18, m.userData.y, 0), cam);
        pop(x + 20, y2, p, () => { txt(it.name.toUpperCase(), Math.min(x + 20, 860), y2 - 22, 44, '#fff', { align: 'left' }); txt(it.label, Math.min(x + 20, 860), y2 + 26, 32, '#ffc933', { align: 'left', weight: 700 }); }); });
      txt(D.title[0], 540, 170, 64, '#fff', { spacing: 6, maxW: 980 }); txt(D.title[1] || '', 540, 262, 100, '#ffc933', { maxW: 980 }); } };
};

// ---- 4. quiz (guess the country by shape)
F.quiz = async (scene) => {
  lights(scene, 300); const geo = await countryShape(D.country, 92, 9);
  const m = new THREE.Mesh(geo, [std('#ffffff', { r: .3 }), std(D.side || '#e30a17')]); m.castShadow = true; scene.add(m);
  const qm = sprite(120, 'rgba(255,201,51,.0)'); scene.add(qm);
  const cam = new THREE.PerspectiveCamera(32, 1080 / 1920, 1, 3000);
  return { cam, frame(f) { const t = f / FPS, p = ap(f, 0, 24), rev = ap(f, 3, 20); cam.position.set(0, -90, 430); cam.lookAt(0, 0, 0);
      m.scale.setScalar(Math.max(.001, back(p))); m.rotation.set(-0.35 + Math.sin(t * .7) * .08, 0.25 + Math.sin(t * .5) * .3 + rev * Math.PI * 2, Math.sin(t * .4) * .05); m.position.y = 20 + Math.sin(t * 1.3) * 3;
      m.material[0].color.set(rev > 0.5 ? (D.reveal || '#22c55e') : '#ffffff'); },
    bg() { bgGrad('#13213f', '#0a7f8f'); },
    over(f) { const s = stepAt(f); txt(D.title?.[0] || 'GUESS THE COUNTRY', 540, 200, 80, '#fff', { maxW: 980 }); txt(D.title?.[1] || 'FROM ITS SHAPE', 540, 290, 50, '#7ee0ea', { weight: 700, spacing: 8 });
      if (s < 3) pop(900, 560, ap(f, 0, 14, 10), () => txt('?', 900, 560 + Math.sin(f / 7) * 10, 200, '#ffc933', { stroke: '#13213f', sw: 20 }));
      D.options.forEach((o, i) => { const y = 1280 + i * 118, ok = i === D.answer, rv = s >= 3; pop(540, y, ap(f, 1, 12, i * 6), () => {
        pill(540, y, 720, 96, rv && ok ? '#22c55e' : rv ? 'rgba(255,255,255,.06)' : 'rgba(255,255,255,.14)', 28); txt('ABCD'[i], 240, y + 2, 44, rv && ok ? '#fff' : '#ffc933', { align: 'left' }); txt(o.toUpperCase(), 540, y + 2, 46, '#fff', { alpha: rv && !ok ? .4 : 1, maxW: 520 }); }); });
      if (s === 2) { const { lf } = beatAt(f), n = 3 - Math.floor(lf / FPS); if (n > 0) pop(540, 880, (lf % FPS) / 8, () => txt(String(n), 540, 880, 260, '#ffc933', { stroke: '#13213f', sw: 22 })); }
      if (s >= 3) pop(540, 1110, ap(f, 3, 14, 10), () => { pill(540, 1110, 640, 130, '#22c55e', 40); txt(D.options[D.answer].toUpperCase() + '!', 540, 1114, 72, '#fff', { maxW: 600 }); }); } };
};

// ---- 5. timeline (road with milestones)
F.timeline = async (scene) => {
  lights(scene, 1500); shadowFloor(scene, .25); const its = D.items, gapZ = 260;
  const road = new THREE.Mesh(new THREE.BoxGeometry(40, 3, gapZ * its.length + 900), std('#2b2d42')); road.position.set(0, 1.5, -gapZ * its.length / 2 + 100); road.receiveShadow = true; scene.add(road);
  for (let z = 300; z > -gapZ * its.length - 300; z -= 40) { const d = new THREE.Mesh(new THREE.BoxGeometry(3, .5, 16), std('#fff')); d.position.set(0, 3.2, z); scene.add(d); }
  const nodes = its.map((it, i) => { const z = -i * gapZ, x = i % 2 ? 52 : -52; const ped = new THREE.Mesh(new THREE.CylinderGeometry(22, 26, 14, 40), std(it.color || '#f25f4c')); ped.position.set(x, 7, z); ped.castShadow = true; scene.add(ped);
    const o = obj(it.obj, it.objColor); o.scale.setScalar(.9); o.position.set(x, 14, z); scene.add(o); return { ped, o, x, z }; });
  const cam = new THREE.PerspectiveCamera(40, 1080 / 1920, 1, 5000);
  return { cam, frame(f) { const t = f / FPS; const cz = stepLerp(f, (st) => (st > 0 ? nodes[Math.min(its.length, st) - 1].z : 200), 40);
      cam.position.set(Math.sin(t * .3) * 30, 210, cz + 440); cam.lookAt(0, 30, cz - 200);
      nodes.forEach((n, i) => { const p = ap(f, i + 1, 22); n.o.visible = p > 0; n.o.scale.setScalar(Math.max(.001, .9 * back(p))); n.o.rotation.y = t * .6 + i; n.o.position.y = 14 + Math.sin(t * 2 + i) * 3; }); },
    bg() { bgGrad(D.bg?.[0] || '#fef6e4', D.bg?.[1] || '#f3d2c1'); },
    over(f) { its.forEach((it, i) => { const n = nodes[i], p = ap(f, i + 1, 12, 10); if (p <= 0 || n.z > cam.position.z - 200) return; const [x0, y] = proj(new THREE.Vector3(n.x, 80, n.z), cam), x = clamp(x0, 200, 880); const d = cam.position.distanceTo(new THREE.Vector3(n.x, 0, n.z)), sc = clamp(560 / d, .35, 1.2);
        pop(x, y, p, () => { pill(x, y - 30 * sc, 360 * sc, 70 * sc, it.color || '#f25f4c', 18); txt(it.date, x, y - 30 * sc, 44 * sc, '#fff', { shadow: false }); txt(it.name.toUpperCase(), x, y + 30 * sc, 34 * sc, '#2b2d42', { shadow: false, maxW: 420 * sc }); }); });
      txt(D.title[0], 540, 190, 92, '#2b2d42', { maxW: 980, shadow: false }); if (D.title[1]) txt(D.title[1], 540, 285, 58, '#f25f4c', { maxW: 980, shadow: false }); },
    capStyle: { col: '#fff', hi: '#fff', box: '#f25f4c', stroke: '#2b2d42', sw: 12 } };
};

// ---- 6. did you know (hero object)
F.didyouknow = async (scene) => {
  lights(scene, 300); shadowFloor(scene); const o = obj(D.obj, D.objColor); o.scale.setScalar(1.6); scene.add(o);
  if (D.obj === 'jar' && D.label) { const lab = new THREE.Mesh(new THREE.CylinderGeometry(22.4, 22.4, 18, 48, 1, true, -0.9, 1.8), new THREE.MeshStandardMaterial({ map: tex(512, 256, (g) => { g.fillStyle = '#fff3d6'; g.fillRect(0, 0, 512, 256); g.fillStyle = '#5c3a1a'; g.font = '900 86px Inter'; g.textAlign = 'center'; g.fillText(D.label, 256, 160); }) })); lab.position.y = 20; o.add(lab); }
  const glow = sprite(420, D.glow || 'rgba(255,180,40,.35)'); glow.position.set(0, 50, -80); scene.add(glow);
  const cam = new THREE.PerspectiveCamera(30, 1080 / 1920, 1, 2000);
  return { cam, frame(f) { const t = f / FPS, p = ap(f, 0, 26); cam.position.set(Math.sin(t * .3) * 80, 70, 600); cam.lookAt(0, 22, 0); o.scale.setScalar(1.6 * Math.max(.001, back(p))); o.rotation.y = t * .5; o.position.y = Math.sin(t * 1.5) * 4; },
    bg() { bgGrad(D.bg?.[0] || '#2a1600', D.bg?.[1] || '#a85d00'); },
    over(f) { pop(540, 230, ap(f, 0, 12), () => { pill(540, 230, 440, 84, '#ffc933', 42); txt(D.kicker || 'DID YOU KNOW?', 540, 232, 46, '#2a1600', { shadow: false }); });
      pop(540, 1330, ap(f, 1, 16), () => { txt(D.big[0], 540, 1300, 120, '#fff', { maxW: 980 }); if (D.big[1]) txt(D.big[1], 540, 1420, 84, '#ffc933', { maxW: 980 }); });
      (D.facts || []).forEach((fx, i) => pop(540, 330 + i * 90, ap(f, 2 + i, 12), () => { pill(540, 330 + i * 90, 900, 74, 'rgba(0,0,0,.45)', 22); txt(fx, 540, 332 + i * 90, 36, '#fff', { weight: 700, maxW: 860, shadow: false }); })); } };
};

// ---- 7/8. stacks (people / coins / boxes)
F.stacks = async (scene) => {
  lights(scene, 600); shadowFloor(scene); const its = D.items, max = Math.max(...its.map((x) => x.value)), ROWS = 16, unit = D.unit || 'person';
  const piece = (c) => { const g = new THREE.Group();
    if (unit === 'person') { const b = new THREE.Mesh(new THREE.CapsuleGeometry(3, 6, 4, 10), std(c)); b.position.y = 6; g.add(b); const hd = new THREE.Mesh(new THREE.SphereGeometry(2.6, 16, 12), std('#f1c7a1')); hd.position.y = 14; g.add(hd); }
    else if (unit === 'coin') { const m = new THREE.Mesh(new THREE.CylinderGeometry(16, 16, 3, 40), std(c, { m: .9, r: .25 })); m.position.y = 1.5; g.add(m); }
    else { const m = new THREE.Mesh(new THREE.BoxGeometry(14, 14, 14), std(c)); m.position.y = 7; g.add(m); } g.traverse((m) => (m.castShadow = true)); return g; };
  const step = unit === 'coin' ? 3.2 : unit === 'person' ? 17 : 15, gapX = unit === 'coin' ? 64 : 120, ppr = unit === 'person' ? 9 : 1;
  const cols = its.map((it, i) => { const rows = Math.max(1, Math.round(it.value / max * ROWS * (unit === 'coin' ? 3 : 1))), x = (i - (its.length - 1) / 2) * gapX, ps = [];
    for (let r = 0; r < rows; r++) for (let a = 0; a < ppr; a++) { const p = piece(it.color || '#3a86ff'); const ox = ppr > 1 ? ((a % 3) - 1) * 10 : Math.sin(r) * .6, oz = ppr > 1 ? (Math.floor(a / 3) - 1) * 10 : Math.cos(r) * .6; p.position.set(x + ox, r * step, oz); p.userData = { r, y: r * step }; scene.add(p); ps.push(p); }
    return { rows, x, ps, top: rows * step }; });
  const cam = new THREE.PerspectiveCamera(34, 1080 / 1920, 1, 4000); const topMax = Math.max(...cols.map((c) => c.top)), width = gapX * its.length;
  return { cam, frame(f) { const t = f / FPS; cam.position.set(Math.sin(t * .25) * 40, topMax * .8 + 100, Math.max(width * 2.3, topMax * (unit === 'person' ? 3.4 : 2.4)) + 120); cam.lookAt(0, topMax * (unit === 'person' ? .62 : .42), 0);
      cols.forEach((c, i) => { const sf = since(f, i + 1); c.ps.forEach((p) => { const d = sf - p.userData.r * 1.6; p.visible = d > 0; p.position.y = p.userData.y + (1 - easeOut(d / 10)) * 60; }); }); },
    bg() { bgGrad(D.bg?.[0] || '#e8f1ff', D.bg?.[1] || '#bcd3ff'); },
    over(f) { const dark = D.dark ?? true, ink = dark ? '#13213f' : '#fff';
      its.forEach((it, i) => { const c = cols[i], p = ap(f, i + 1, 12, c.rows * 1.6); if (p <= 0) return; const [x, y] = proj(new THREE.Vector3(c.x, c.top + 24, 0), cam);
        pop(x, y - 40, p, () => { txt(it.label, x, y - 40, i === 0 ? 58 : 46, i === 0 ? (D.hi || '#ff3d5a') : ink, { maxW: 300, shadow: !dark }); txt(it.name.toUpperCase(), x, y + 12, 30, dark ? '#4a5a80' : '#cfe', { weight: 700, maxW: 300, shadow: false }); }); });
      txt(D.title[0], 540, 190, 84, ink, { maxW: 980, shadow: !dark }); if (D.title[1]) txt(D.title[1], 540, 290, 96, D.hi || '#ff3d5a', { maxW: 980, shadow: !dark }); if (D.title[2]) txt(D.title[2], 540, 380, 46, dark ? '#3a5bd9' : '#cfe', { maxW: 980, shadow: false }); },
    capStyle: (D.dark ?? true) ? { col: '#fff', hi: '#fff', box: D.hi || '#ff3d5a', stroke: '#13213f', sw: 12 } : {} };
};

// ---- 9. depth (height vs depth cross-section)
F.depth = async (scene) => {
  const Hm = D.top.value, Dm = D.bottom.value; scene.add(new THREE.HemisphereLight(0xffffff, 0x223344, 1.5)); const L = new THREE.DirectionalLight(0xffffff, 2); L.position.set(-1, 2, 2); scene.add(L);
  const mt = new THREE.Group(); const cone = new THREE.Mesh(new THREE.ConeGeometry(Hm * .47, Hm, 7), std('#8d7b68', { r: .9 })); cone.position.y = Hm / 2; mt.add(cone); const sn = new THREE.Mesh(new THREE.ConeGeometry(Hm * .125, Hm * .29, 7), std('#fff')); sn.position.y = Hm - Hm * .145 + 10; mt.add(sn); mt.position.x = -Hm * .3; scene.add(mt);
  const S = Dm * 1.3, pts = [[-S * .85, 0], [-S * .37, -Dm * .37], [S * .11, -Dm * .55], [S * .28, -Dm], [S * .44, -Dm * .57], [S * .85, -Dm * .41], [S * .85, -S * 1.3], [-S * .85, -S * 1.3]].map(([x, y]) => new THREE.Vector2(x, y));
  const fl = new THREE.Mesh(new THREE.ExtrudeGeometry(new THREE.Shape(pts), { depth: 3000, bevelEnabled: false }), std('#3b2f2f', { r: 1 })); fl.position.z = -1500; scene.add(fl);
  const zoom = 1080 / (S * 1.9); const cam = new THREE.OrthographicCamera(-540 / zoom, 540 / zoom, 960 / zoom, -960 / zoom, -50000, 50000);
  return { cam, frame(f) { const s = stepAt(f), dp = ap(f, 2, 40), cy = lerp(Hm * .1, -Dm * .25, easeIO(ap(f, 1, 40))); cam.position.set(Hm * .15, cy + Hm * .1, 20000); cam.lookAt(0, cy, 0);
      mt.position.set(lerp(-Hm * .3, S * .28, easeIO(dp)), lerp(0, -Dm, easeIO(dp)), dp > 0 ? 400 : 0); cone.material.transparent = dp > 0; cone.material.opacity = dp > 0 ? .85 : 1; },
    bg(f) { const [, wy] = proj(new THREE.Vector3(0, 0, 0), this.cam); const wl = clamp(wy / 1920, .01, .99); const gr = G.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#9fd8ff'); gr.addColorStop(wl - .003, '#d8f0ff'); gr.addColorStop(wl, '#1a6fb0'); gr.addColorStop(1, '#020a1a'); G.fillStyle = gr; G.fillRect(0, 0, W, H); },
    over(f) { const [ex, ey] = proj(new THREE.Vector3(mt.position.x, mt.position.y + Hm, 0), cam); pop(ex, ey - 40, ap(f, 0, 12, 10), () => txt(`${D.top.name.toUpperCase()}  ${D.top.label}`, ex, ey - 40, 40, ey < 960 && stepAt(f) < 2 ? '#13213f' : '#fff', { shadow: false }));
      const [tx, ty] = proj(new THREE.Vector3(S * .28, -Dm, 0), cam); pop(tx, ty + 70, ap(f, 1, 12, 20), () => { txt(D.bottom.name.toUpperCase(), Math.min(tx, 820), ty + 50, 40, '#fff'); txt(D.bottom.label, Math.min(tx, 820), ty + 100, 52, '#ffc933'); });
      txt(D.title[0], 540, 170, 84, '#13213f', { maxW: 980, shadow: false }); if (D.title[1]) txt(D.title[1], 540, 260, 56, '#1a6fb0', { maxW: 980, shadow: false });
      if (D.punch) pop(540, 1180, ap(f, 3, 14), () => { pill(540, 1180, 900, 130, '#ffc933', 36); txt(D.punch, 540, 1184, 56, '#13213f', { maxW: 840, shadow: false }); }); } };
};

// ---- 10. which is older? (two cards)
F.older = async (scene) => {
  lights(scene, 300); const L = D.left, R = D.right; const a = obj(L.obj || 'castle', L.objColor), b = obj(R.obj || 'pyramid', R.objColor); scene.add(a); scene.add(b);
  const cam = new THREE.PerspectiveCamera(34, 1080 / 1920, 1, 3000); const glow = sprite(220, 'rgba(255,201,51,.6)'); scene.add(glow);
  return { cam, frame(f) { const t = f / FPS, s = stepAt(f); cam.position.set(Math.sin(t * .3) * 40, 30, 720); cam.lookAt(0, 10, 0);
      [[a, -78, 1], [b, 78, 1]].forEach(([o, x], i) => { const p = ap(f, 1, 20, i * 8); o.visible = p > 0; o.position.set(x, -30 + (1 - easeOut(p)) * -200, 0); o.rotation.y = (i ? -0.5 : 0.5) + Math.sin(t + i) * .15; o.scale.setScalar(s >= 3 && i === D.answer ? 1 + .08 * Math.sin(f / 5) + .15 : 1); });
      glow.visible = s >= 3; glow.position.set(D.answer ? 78 : -78, 0, -20); },
    bg() { bgGrad('#1d1b3a', '#4b2c7a'); },
    over(f) { const s = stepAt(f); txt(D.title?.[0] || 'WHICH IS', 540, 200, 70, '#fff', { spacing: 6 }); txt(D.title?.[1] || 'OLDER?', 540, 310, 150, '#ffc933', { maxW: 980 });
      [[L, 270], [R, 810]].forEach(([c, x], i) => pop(x, 1340, ap(f, 1, 14, 10 + i * 6), () => { const win = s >= 3 && i === D.answer;
        pill(x, 1340, 460, s >= 3 ? 290 : 210, win ? '#22c55e' : '#ffffff', 34); txt(c.name.toUpperCase(), x, 1310, 54, win ? '#fff' : '#1d1b3a', { maxW: 420, shadow: false }); txt((c.sub || '').toUpperCase(), x, 1372, 32, win ? '#eafff0' : '#6b5bd6', { maxW: 420, shadow: false });
        if (s >= 3) txt(c.year, x, 1430, 48, win ? '#fff' : '#1d1b3a', { maxW: 420, shadow: false }); }));
      G.fillStyle = '#ffc933'; G.beginPath(); G.arc(W / 2, 1340 * k, 62 * k, 0, 7); G.fill(); txt('OR', 540, 1344, 50, '#1d1b3a', { shadow: false });
      if (s === 2) { const { lf } = beatAt(f), n = 3 - Math.floor(lf / FPS); if (n > 0) pop(540, 860, (lf % FPS) / 8, () => txt(String(n), 540, 860, 240, '#fff', { stroke: '#1d1b3a', sw: 20 })); } } };
};

// ---------------------------------------------------------------- main
const scene = new THREE.Scene(); const fmt = await F[tl.format](scene); const CAP = fmt.capStyle || {};
window.renderFrame = (f) => {
  fmt.frame(f); fmt.cam.updateMatrixWorld(); fmt.cam.updateProjectionMatrix?.();
  G.setTransform(1, 0, 0, 1, 0, 0); G.globalAlpha = 1; fmt.bg.call(fmt, f); renderer.render(scene, fmt.cam); G.drawImage(renderer.domElement, 0, 0);
  fmt.over(f); header(f); engagement(f); captions(f, tl.capY || 1700, CAP);
  const fin = clamp((tl.frames - f) / 12); if (fin < 1) { G.fillStyle = `rgba(0,0,0,${1 - fin})`; G.fillRect(0, 0, W, H); }
  return out.toDataURL('image/jpeg', 0.92);
};
window.ready = true;
