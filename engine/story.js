// "story" şablonu: 3D dünya küresi (ısı katmanı) + hareketli grafik kartları + kelime kelime beliren altyazı. Sessiz format.
import * as THREE from '../vendor/three.module.min.js';
import { ease, clamp01, text, rr, width, makeCaptions, drawCaptions } from './hud.js';

const q = new URLSearchParams(location.search), SC = parseFloat(q.get('scale') || '1');
const tl = await (await fetch('../timeline.json?' + Date.now())).json();
const land = await (await fetch('./data/land50.json')).json();
const turkey = tl.highlight === 'turkey' ? await (await fetch('./data/turkey.json')).json() : null;
const W = Math.round(tl.w * SC), H = Math.round(tl.h * SC);
await document.fonts.load('900 100px Inter'); await document.fonts.load('800 40px Inter');
const GOLD = '#ffc933', INK = '#0b0f1a', RED = '#ff5a3c', R = 100, rad = Math.PI / 180;
const lerp = (a, b, t) => a + (b - a) * t;

// ---------- dokular
const px = (lon, W_) => (lon + 180) / 360 * W_, py = (lat, H_) => (90 - lat) / 180 * H_;
function landPath(g, w, h, fc = land) {
  g.beginPath();
  for (const ft of fc.features) {
    const polys = ft.geometry.type === 'Polygon' ? [ft.geometry.coordinates] : ft.geometry.coordinates;
    for (const poly of polys) for (const ring of poly) { ring.forEach(([lo, la], i) => (i ? g.lineTo(px(lo, w), py(la, h)) : g.moveTo(px(lo, w), py(la, h)))); g.closePath(); }
  }
}
function earthTex() {
  const w = 4096, h = 2048, c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d');
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#0b1d3d'); gr.addColorStop(0.5, '#0f2d5a'); gr.addColorStop(1, '#0b1d3d'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.strokeStyle = 'rgba(130,190,255,0.13)'; g.lineWidth = 2;
  for (let lo = -180; lo <= 180; lo += 15) { g.beginPath(); g.moveTo(px(lo, w), 0); g.lineTo(px(lo, w), h); g.stroke(); }
  for (let la = -75; la <= 75; la += 15) { g.beginPath(); g.moveTo(0, py(la, h)); g.lineTo(w, py(la, h)); g.stroke(); }
  landPath(g, w, h); g.fillStyle = '#22405f'; g.fill('evenodd'); g.lineJoin = 'round'; g.lineWidth = 3; g.strokeStyle = 'rgba(140,215,255,0.75)'; g.stroke();
  if (turkey) { landPath(g, w, h, turkey); g.fillStyle = '#2f7189'; g.fill('evenodd'); g.lineWidth = 5; g.strokeStyle = '#ffd27a'; g.stroke(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
function heatTex() {
  const w = 2048, h = 1024, c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d');
  g.fillStyle = '#000'; g.fillRect(0, 0, w, h); g.globalCompositeOperation = 'lighter';
  const blob = (lon, lat, rx, ry, a) => { g.save(); g.translate(px(lon, w), py(lat, h)); g.scale(rx / ry, 1); const gr = g.createRadialGradient(0, 0, 0, 0, 0, ry);
    gr.addColorStop(0, `rgba(255,225,90,${a})`); gr.addColorStop(0.35, `rgba(255,120,20,${a * 0.85})`); gr.addColorStop(0.75, `rgba(200,20,40,${a * 0.5})`); gr.addColorStop(1, 'rgba(120,0,40,0)'); g.fillStyle = gr; g.beginPath(); g.arc(0, 0, ry, 0, 7); g.fill(); g.restore(); };
  const ppx = (deg) => deg / 360 * w, ppy = (deg) => deg / 180 * h;
  blob(-140, 0, ppx(60), ppy(15), 1.0); blob(-110, -2, ppx(34), ppy(10), 1.0); blob(-165, 1, ppx(28), ppy(8), 0.85); blob(-90, -4, ppx(18), ppy(8), 0.9);
  blob(-150, 18, ppx(40), ppy(7), 0.28); blob(-150, -18, ppx(40), ppy(7), 0.28);
  g.globalCompositeOperation = 'source-over'; landPath(g, w, h); g.fillStyle = '#000'; g.fill('evenodd');
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

// ---------- sahne
const gl = document.createElement('canvas'); gl.width = W; gl.height = H;
const out = document.createElement('canvas'); out.width = W; out.height = H; document.body.appendChild(out);
const g = out.getContext('2d');
const renderer = new THREE.WebGLRenderer({ canvas: gl, antialias: true, preserveDrawingBuffer: false }); renderer.setPixelRatio(1); renderer.setSize(W, H, false);
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(40, W / H, 10, 4000);
scene.background = new THREE.Color('#03060f');
const globe = new THREE.Group(); scene.add(globe);
const earthTexture = earthTex();
const earth = new THREE.Mesh(new THREE.SphereGeometry(R, 128, 64), new THREE.MeshLambertMaterial({ map: earthTexture, emissiveMap: earthTexture, emissive: '#ffffff', emissiveIntensity: 0.62 })); globe.add(earth);
const heat = new THREE.Mesh(new THREE.SphereGeometry(R * 1.006, 128, 64), new THREE.MeshBasicMaterial({ map: heatTex(), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0.0 })); globe.add(heat);
const atm = new THREE.Mesh(new THREE.SphereGeometry(R * 1.16, 64, 32), new THREE.ShaderMaterial({ side: THREE.BackSide, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  uniforms: { c1: { value: new THREE.Color('#2f7bff') }, c2: { value: new THREE.Color('#ff8a3a') }, k: { value: 0 } },
  vertexShader: 'varying vec3 vN; varying vec3 vP; void main(){ vN = normalize(normalMatrix*normal); vP=(modelViewMatrix*vec4(position,1.0)).xyz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
  fragmentShader: 'varying vec3 vN; varying vec3 vP; uniform vec3 c1; uniform vec3 c2; uniform float k; void main(){ float i = pow(max(0.0, 0.62 - dot(vN, normalize(-vP))), 2.6); gl_FragColor = vec4(mix(c1,c2,k)*i*0.85, i*0.5);} ' })); scene.add(atm);
scene.add(new THREE.AmbientLight('#8fa8d8', 0.55)); const sun = new THREE.DirectionalLight('#fff3dd', 2.0); sun.position.set(-300, 220, 300); scene.add(sun);
const sr = (() => { let a = 5; return () => { a = (a * 16807) % 2147483647; return a / 2147483647; }; })(), sp = new Float32Array(1800 * 3);
for (let i = 0; i < 1800; i++) { const u = sr() * 6.283, v = Math.acos(2 * sr() - 1), r = 1500 + sr() * 400; sp[i * 3] = r * Math.sin(v) * Math.cos(u); sp[i * 3 + 1] = r * Math.cos(v); sp[i * 3 + 2] = r * Math.sin(v) * Math.sin(u); }
const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(sp, 3)); scene.add(new THREE.Points(sg, new THREE.PointsMaterial({ color: '#cfe0ff', size: 3.2, sizeAttenuation: false, transparent: true, opacity: 0.8 })));

const caps = makeCaptions(tl); const segs = tl.segments; const centers = segs.map((s) => (s.f0 + s.f1) / 2);
function focusAt(f) {
  let i = 0; while (i < segs.length - 2 && f > centers[i + 1]) i++;
  const a = segs[i], b = segs[Math.min(segs.length - 1, i + 1)], t = f <= centers[0] ? 0 : f >= centers[segs.length - 1] ? 1 : clamp01((f - centers[i]) / (centers[i + 1] - centers[i])), e = ease.inOut(t);
  const A = a.focus, B = b.focus; return { lon: lerp(A.lon, B.lon, e) + Math.sin(f / 80) * 1.4, lat: lerp(A.lat, B.lat, e), dist: lerp(A.dist, B.dist, e), heat: lerp(a.heat, b.heat, e) };
}
function lonlat(lon, lat, r) { const phi = (lon + 180) / 360 * 6.2832, th = (90 - lat) * rad; return new THREE.Vector3(-Math.cos(phi) * Math.sin(th) * r, Math.cos(th) * r, Math.sin(phi) * Math.sin(th) * r); }

// ---------- HUD yardımcıları
function bgGrade(g_) {
  const v = g_.createRadialGradient(540, 760, 480, 540, 960, 1300); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(2,4,12,0.55)'); g_.fillStyle = v; g_.fillRect(0, 0, 1080, 1920);
  const b = g_.createLinearGradient(0, 860, 0, 1920); b.addColorStop(0, 'rgba(3,6,16,0)'); b.addColorStop(0.4, 'rgba(3,6,16,0.62)'); b.addColorStop(1, 'rgba(3,6,16,0.9)'); g_.fillStyle = b; g_.fillRect(0, 860, 1080, 1060);
  const t = g_.createLinearGradient(0, 0, 0, 340); t.addColorStop(0, 'rgba(3,6,16,0.6)'); t.addColorStop(1, 'rgba(3,6,16,0)'); g_.fillStyle = t; g_.fillRect(0, 0, 1080, 340);
}
function header(g_, f, s) {
  text(g_, tl.header, 540, 176, 36, { weight: 800, align: 'center', alpha: 0.92, spacing: 4, shadow: 10 });
  const n = segs.length, w = 84, gap = 8, x0 = 540 - (n * w + (n - 1) * gap) / 2, idx = segs.indexOf(s);
  for (let i = 0; i < n; i++) { g_.save(); rr(g_, x0 + i * (w + gap), 206, w, 12, 6); g_.fillStyle = i < idx ? 'rgba(255,255,255,0.9)' : i === idx ? GOLD : 'rgba(255,255,255,0.22)'; if (i === idx) { g_.shadowColor = GOLD; g_.shadowBlur = 22; } g_.fill(); g_.restore(); }
}
function captions(g_, f, s) {
  const ws = tl.words.filter((w) => w.seg === s.id); if (!ws.length) return; const shown = ws.filter((w) => f >= w.f0); if (!shown.length) return;
  const lines = [[]]; let lw = 0;
  for (const w of ws) { const wd = width(g_, w.w, 70) + 22; if (lw + wd > 940 && lines[lines.length - 1].length) { lines.push([]); lw = 0; } lines[lines.length - 1].push({ ...w, wd }); lw += wd; }
  const fade = 1 - clamp01((f - (s.f1 - 8)) / 8);
  lines.forEach((ln, li) => { const tot = ln.reduce((a, w) => a + w.wd, -22); let x = 540 - tot / 2; const y = 1470 + (li - (lines.length - 1) / 2) * 96;
    for (const w of ln) { if (f >= w.f0) { const age = f - w.f0, pop = ease.back(age / 6), fresh = age < 14;
        g_.save(); g_.translate(x + (w.wd - 22) / 2, y); g_.scale(0.85 + 0.15 * pop, 0.85 + 0.15 * pop); g_.globalAlpha = fade * clamp01(age / 3 + 0.3);
        text(g_, w.w, 0, 24, 70, { align: 'center', fill: fresh ? GOLD : '#fff', stroke: INK, strokeW: 16, shadow: 12 }); g_.restore(); }
      x += w.wd; } });
}
const cnt = (lf, a = 12, d = 46) => ease.out((lf - a) / d);
const fmtNum = (v, d, sep) => { const s = v.toFixed(d); return sep ? s.replace(/\B(?=(\d{3})+(?!\d))/g, ',') : s; };

function panel(g_, x, y, w, h, a = 1) { g_.save(); g_.globalAlpha = a; rr(g_, x, y, w, h, 36); g_.fillStyle = 'rgba(4,10,26,0.62)'; g_.fill(); g_.lineWidth = 3; g_.strokeStyle = 'rgba(160,210,255,0.28)'; g_.stroke(); g_.restore(); }

function drawHeadline(g_, s, f, lf) {
  const base = s.lines.length > 3 ? 360 : 400; let y = base;
  s.lines.forEach(([t, c, sz], i) => { const a = ease.out((lf - i * 6) / 12), x = (1 - ease.back((lf - i * 6) / 16)) * (i % 2 ? 460 : -460); y += sz * 1.08;
    g_.save(); if (c === GOLD || c === RED) { g_.shadowColor = c; g_.shadowBlur = 50; } text(g_, t, 540 + x, y, sz, { align: 'center', fill: c, stroke: INK, strokeW: 22, shadow: 24, alpha: a }); g_.restore(); });
}
function drawStat(g_, s, f, lf) {
  const A = (s.sx && s.sx.counter != null) ? s.sx.counter : 12; const p = cnt(lf, A), v = lerp(s.from, s.value, p), kicker = ease.out((lf - 4) / 10);
  text(g_, s.kicker, 540, 1000, 38, { weight: 800, align: 'center', fill: GOLD, spacing: 3, alpha: kicker, shadow: 10, stroke: INK, strokeW: 8 });
  const pulse = 1 + 0.06 * Math.sin(clamp01((lf - A - 46) / 12) * Math.PI), str = s.prefix + fmtNum(v, s.decimals, s.sep), suf = s.suffix;
  g_.save(); g_.translate(540, 1210); g_.scale(pulse, pulse); const fs = s.suffix.length > 5 ? 220 : 250; const w1 = width(g_, str, fs), w2 = width(g_, suf, fs * (s.suffix.length > 5 ? 0.34 : 0.5)), tot = w1 + w2 + 12;
  g_.save(); g_.shadowColor = 'rgba(255,120,30,0.8)'; g_.shadowBlur = 50; text(g_, str, -tot / 2, 0, fs, { fill: '#fff', stroke: INK, strokeW: 20 }); g_.restore();
  text(g_, suf, -tot / 2 + w1 + 12, 0, fs * (s.suffix.length > 5 ? 0.34 : 0.5), { fill: GOLD, stroke: INK, strokeW: 14 }); g_.restore();
  text(g_, s.note, 540, 1290, 40, { weight: 800, align: 'center', fill: '#e8f1ff', alpha: ease.out((lf - 16) / 10), stroke: INK, strokeW: 8 });
  // görselleştirme
  if (s.viz === 'gauge') { const x = 960, y0 = 280, y1 = 940, h = y1 - y0, fill = (v / s.gmax); panel(g_, x - 70, y0 - 40, 140, h + 80, ease.out((lf - 2) / 10));
    g_.save(); g_.globalAlpha = ease.out((lf - 4) / 10); rr(g_, x - 12, y0, 24, h, 12); g_.fillStyle = 'rgba(255,255,255,0.2)'; g_.fill();
    const gr = g_.createLinearGradient(0, y1, 0, y0); gr.addColorStop(0, '#ffd23f'); gr.addColorStop(0.5, '#ff7a1f'); gr.addColorStop(1, '#e8203a'); rr(g_, x - 12, y1 - fill * h, 24, Math.max(4, fill * h), 12); g_.fillStyle = gr; g_.shadowColor = '#ff6a1f'; g_.shadowBlur = 26; g_.fill(); g_.shadowBlur = 0;
    g_.beginPath(); g_.arc(x, y1, 34, 0, 7); g_.fillStyle = '#e8203a'; g_.fill(); const step = s.gmax > 5 ? 2 : 1;
    for (let m = 0; m <= s.gmax; m += step) { const yy = y1 - (m / s.gmax) * h; g_.fillStyle = 'rgba(255,255,255,0.8)'; g_.fillRect(x + 20, yy - 1.5, 22, 3); }
    g_.restore(); }
  if (s.viz === 'years') { const x0 = 120, x1 = 960, y = 880, a = ease.out((lf - 4) / 10); panel(g_, 70, y - 120, 940, 210, a); g_.save(); g_.globalAlpha = a; g_.strokeStyle = 'rgba(255,255,255,0.5)'; g_.lineWidth = 6; g_.lineCap = 'round'; g_.beginPath(); g_.moveTo(x0, y); g_.lineTo(x1, y); g_.stroke();
    for (let yr = 1950; yr <= 2026; yr += 10) { const xx = lerp(x0, x1, (yr - 1950) / 76); g_.fillStyle = '#fff'; g_.fillRect(xx - 2, y - 14, 4, 28); text(g_, String(yr), xx, y + 56, 28, { weight: 700, align: 'center', fill: 'rgba(255,255,255,0.85)' }); }
    const cur = lerp(x0, x1, (v - 1950) / 76); g_.strokeStyle = GOLD; g_.lineWidth = 10; g_.beginPath(); g_.moveTo(x0, y); g_.lineTo(cur, y); g_.stroke(); g_.beginPath(); g_.arc(cur, y, 20, 0, 7); g_.fillStyle = '#fff'; g_.fill(); g_.lineWidth = 8; g_.stroke();
    const st = ease.back((lf - A - 50) / 10); if (st > 0) { g_.save(); g_.translate(x1 - 130, y - 78); g_.rotate(-0.08); g_.scale(st, st); rr(g_, -150, -34, 300, 68, 14); g_.fillStyle = RED; g_.fill(); text(g_, 'NEW RECORD', 0, 14, 38, { align: 'center', fill: '#fff' }); g_.restore(); } g_.restore(); }
  if (s.viz === 'dots') { const n = Math.round(s.value), cols = n > 30 ? 7 : 6, cell = n > 30 ? 84 : 104, x0 = 540 - (cols * cell) / 2 + cell / 2, y0 = 345, a = ease.out((lf - 2) / 10); panel(g_, 540 - cols * cell / 2 - 36, y0 - 70, cols * cell + 72, Math.ceil(n / cols) * cell + 96, a);
    for (let i = 0; i < n; i++) { const on = v >= i + 1 - 0.0001, d = clamp01((v - i) / 1), cx = x0 + (i % cols) * cell, cy = y0 + Math.floor(i / cols) * cell; g_.save(); g_.globalAlpha = a; g_.fillStyle = on ? GOLD : 'rgba(255,255,255,0.18)'; if (on) { g_.shadowColor = GOLD; g_.shadowBlur = 16; }
      if (s.dot === 'star') { g_.beginPath(); for (let q2 = 0; q2 < 10; q2++) { const r2 = q2 % 2 ? 15 : 36, a2 = -Math.PI / 2 + q2 * Math.PI / 5; g_[q2 ? 'lineTo' : 'moveTo'](cx + Math.cos(a2) * r2, cy + Math.sin(a2) * r2); } g_.closePath(); g_.fill(); } else { g_.beginPath(); g_.arc(cx, cy - 14, 13, 0, 7); g_.fill(); rr(g_, cx - 17, cy + 2, 34, 36, 14); g_.fill(); } g_.restore(); } }
  if (s.viz === 'rank') drawRank(g_, s, lf, A, v);
}
function drawRank(g_, s, lf, A, v) {
  const a0 = ease.out((lf - 2) / 10), mx = Math.max(...s.rank.map((r) => r[1])); panel(g_, 70, 250, 940, 100 + s.rank.length * 92, a0);
  s.rank.forEach(([nm, val], i) => { const y = 330 + i * 92, hi = i === s.hi, a = ease.out((lf - 4 - i * 4) / 10), w = 520 * (val / mx) * ease.out((lf - 6 - i * 4) / 30);
    g_.save(); g_.globalAlpha = a; text(g_, nm, 110, y + 22, 42, { weight: 800, fill: hi ? '#fff' : 'rgba(255,255,255,0.7)' }); rr(g_, 330, y, Math.max(14, w), 46, 23);
    const gr = g_.createLinearGradient(330, 0, 850, 0); if (hi) { gr.addColorStop(0, '#ffb02e'); gr.addColorStop(1, '#ffe27a'); } else { gr.addColorStop(0, 'rgba(110,170,230,0.75)'); gr.addColorStop(1, 'rgba(160,210,255,0.75)'); }
    g_.fillStyle = gr; if (hi) { g_.shadowColor = '#ffb02e'; g_.shadowBlur = 20; } g_.fill(); g_.restore();
    text(g_, String(hi && s.value === val ? Math.round(v) : val), 330 + Math.max(14, w) + 16, y + 38, 40, { weight: 900, fill: hi ? GOLD : '#fff', alpha: a, stroke: INK, strokeW: 8 }); });
}
function drawPlace(g_, s, f, lf) {
  const a = ease.out((lf - 4) / 12); let fs = 150; while (width(g_, s.name, fs) > 900 && fs > 70) fs -= 4;
  text(g_, s.name, 540 + (1 - ease.out((lf - 4) / 14)) * -90, 1050, fs, { align: 'center', fill: '#fff', stroke: INK, strokeW: 20, shadow: 24, alpha: a });
  text(g_, s.sub, 540, 1120, 40, { weight: 800, align: 'center', fill: GOLD, spacing: 3, alpha: ease.out((lf - 12) / 10), stroke: INK, strokeW: 8 });
  s.badges.forEach((b, i) => { const B = s.sx && s.sx.badges ? s.sx.badges[i] : 20 + 14 * i, k = ease.back((lf - B) / 12); if (k <= 0) return; const w = width(g_, b, 34, 800) + 84;
    g_.save(); g_.translate(540, 1195 + i * 86); g_.scale(k, k); g_.globalAlpha = clamp01(k); rr(g_, -w / 2, -34, w, 68, 34); g_.fillStyle = i === 0 ? 'rgba(255,201,51,0.97)' : 'rgba(255,255,255,0.95)'; g_.shadowColor = 'rgba(0,0,0,0.4)'; g_.shadowBlur = 18; g_.fill(); g_.shadowBlur = 0;
    text(g_, b, 0, 12, 34, { weight: 800, align: 'center', fill: INK }); g_.restore(); });
}
function drawBars(g_, s, f, lf) {
  panel(g_, 60, 330, 960, 640, ease.out(lf / 10)); text(g_, s.title, 540, 410, 44, { weight: 800, align: 'center', fill: GOLD, spacing: 3, alpha: ease.out(lf / 10) });
  s.bars.forEach(([lab, pct, val], i) => { const B = s.sx && s.sx.bars ? s.sx.bars[i] : 6 + 8 * i, y = 480 + i * 160, a = ease.out((lf - B) / 10), w = 800 * val * ease.out((lf - B - 4) / 30);
    text(g_, lab, 110, y + 6, 40, { weight: 800, fill: '#e8f1ff', alpha: a }); g_.save(); g_.globalAlpha = a; rr(g_, 110, y + 26, 800, 54, 27); g_.fillStyle = 'rgba(255,255,255,0.16)'; g_.fill();
    const gr = g_.createLinearGradient(110, 0, 910, 0); gr.addColorStop(0, '#ffb02e'); gr.addColorStop(1, '#ff4a2e'); rr(g_, 110, y + 26, Math.max(30, w), 54, 27); g_.fillStyle = gr; g_.shadowColor = '#ff6a1f'; g_.shadowBlur = 22; g_.fill(); g_.restore();
    text(g_, pct, 910, y + 6, 54, { weight: 900, align: 'right', fill: '#fff', stroke: INK, strokeW: 10, alpha: ease.out((lf - B - 18) / 10) }); });
}
function icon(g_, kind, cx, cy, sc, t) {
  g_.save(); g_.translate(cx, cy); g_.scale(sc, sc); g_.lineCap = 'round'; g_.lineJoin = 'round';
  if (kind === 'sun') { g_.fillStyle = '#ffc933'; g_.shadowColor = '#ff9a1f'; g_.shadowBlur = 30; g_.beginPath(); g_.arc(0, 0, 44, 0, 7); g_.fill(); g_.strokeStyle = '#ffc933'; g_.lineWidth = 11; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + t * 0.6; g_.beginPath(); g_.moveTo(Math.cos(a) * 66, Math.sin(a) * 66); g_.lineTo(Math.cos(a) * 88, Math.sin(a) * 88); g_.stroke(); } }
  if (kind === 'rain') { g_.fillStyle = '#cfe6ff'; g_.beginPath(); g_.arc(-26, -6, 30, 0, 7); g_.arc(14, -22, 38, 0, 7); g_.arc(46, 0, 26, 0, 7); g_.rect(-30, -6, 76, 30); g_.fill(); g_.strokeStyle = '#4aa8ff'; g_.lineWidth = 9; for (let i = 0; i < 3; i++) { const o = ((t * 60 + i * 20) % 60); g_.beginPath(); g_.moveTo(-30 + i * 34, 34 + o * 0.6 - 18); g_.lineTo(-40 + i * 34, 60 + o * 0.6 - 18); g_.stroke(); } }
  if (kind === 'dry') { g_.fillStyle = '#b5703a'; rr(g_, -70, 8, 140, 60, 12); g_.fill(); g_.strokeStyle = '#2b1a0e'; g_.lineWidth = 7; g_.beginPath(); g_.moveTo(-40, 8); g_.lineTo(-24, 34); g_.lineTo(-44, 46); g_.lineTo(-30, 68); g_.moveTo(10, 8); g_.lineTo(24, 30); g_.lineTo(8, 44); g_.lineTo(22, 68); g_.moveTo(24, 30); g_.lineTo(50, 38); g_.stroke();
    g_.fillStyle = '#ffc933'; g_.beginPath(); g_.arc(30, -42, 26, 0, 7); g_.fill(); }
  g_.restore();
}
function drawIcons(g_, s, f, lf) {
  panel(g_, 50, 330, 980, 560, ease.out(lf / 10)); text(g_, s.title, 540, 410, 44, { weight: 800, align: 'center', fill: GOLD, spacing: 3, alpha: ease.out(lf / 10) });
  s.icons.forEach(([k, lab], i) => { const B = s.sx && s.sx.icons ? s.sx.icons[i] : 6 + 9 * i, a = ease.back((lf - B) / 14), cx = 210 + i * 330, y = 620; if (a <= 0) return; g_.save(); g_.globalAlpha = clamp01(a);
    g_.beginPath(); rr(g_, cx - 140, 470, 280, 360, 30); g_.fillStyle = 'rgba(255,255,255,0.07)'; g_.fill(); icon(g_, k, cx, y, 0.85 + 0.15 * a, lf / 30);
    text(g_, lab, cx, 790, 38, { weight: 900, align: 'center', fill: '#fff', stroke: INK, strokeW: 8 }); g_.restore(); });
}
function drawOutro(g_, s, f, lf) {
  const a = ease.out((lf - 4) / 12), pu = 1 + 0.05 * Math.sin(lf / 5);
  g_.save(); g_.globalAlpha = a; g_.translate(540, 560); g_.scale(pu, pu); rr(g_, -300, -90, 600, 180, 90); const gg = g_.createLinearGradient(-300, 0, 300, 0); gg.addColorStop(0, '#ff3d3d'); gg.addColorStop(1, '#ff7a1f'); g_.fillStyle = gg; g_.shadowColor = 'rgba(0,0,0,0.5)'; g_.shadowBlur = 30; g_.fill(); text(g_, s.cta, 0, 38, 110, { align: 'center', fill: '#fff' }); g_.restore();
  text(g_, s.sub, 540, 1330, 50, { weight: 800, align: 'center', fill: '#fff', stroke: INK, strokeW: 12, alpha: ease.out((lf - 14) / 12) });
  text(g_, tl.source, 540, 1420, 32, { weight: 700, align: 'center', fill: 'rgba(220,235,255,0.9)', stroke: INK, strokeW: 8, alpha: ease.out((lf - 26) / 12) });
}

// ---------- kare
const segAt = (f) => segs.find((s) => f >= s.f0 && f < s.f1) || segs[segs.length - 1];
window.META = { frames: tl.frames, fps: tl.fps, w: W, h: H };
window.renderFrame = (f) => {
  const s = segAt(f), lf = f - s.f0, fo = focusAt(f);
  globe.rotation.set(0, 0, 0); const phi = (fo.lon + 180) / 360 * 6.2832, x = -Math.cos(phi), z = Math.sin(phi);
  globe.rotation.y = -Math.atan2(x, z); globe.rotation.x = fo.lat * rad;
  const sh = (s.kind === 'stat' && s.viz === 'dots') || s.kind === 'bars' || s.kind === 'icons' ? 0.0 : 0.0;
  cam.position.set(0, 0, fo.dist); cam.lookAt(0, 0, 0); cam.setViewOffset(W, H, 0, H * 0.075, W, H); cam.updateProjectionMatrix();
  heat.material.opacity = fo.heat * (0.8 + 0.2 * Math.sin(f / 9)); atm.material.uniforms.k.value = fo.heat * 0.35;
  renderer.render(scene, cam); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(gl, 0, 0); g.save(); g.scale(W / 1080, H / 1920);
  bgGrade(g); header(g, f, s);
  if (s.marker) { const mk = s.marker === true ? { lon: -140, lat: 0, label: 'EL NIÑO REGION' } : s.marker; cam.updateMatrixWorld(); globe.updateMatrixWorld(true);
    const v = globe.localToWorld(lonlat(mk.lon, mk.lat, R)), nrm = v.clone().normalize(), toCam = cam.position.clone().sub(v).normalize();
    if (nrm.dot(toCam) > 0.15) { const p = v.clone().project(cam), X = (p.x + 1) / 2 * 1080, Y = (1 - p.y) / 2 * 1920, k = (lf % 45) / 45, a = ease.out((lf - 14) / 10), dp = ease.back((lf - 10) / 12);
      g.save(); g.globalAlpha = a; g.strokeStyle = '#fff'; g.lineWidth = 6; g.beginPath(); g.arc(X, Y, 14, 0, 7); g.stroke(); g.globalAlpha = a * (1 - k); g.beginPath(); g.arc(X, Y, 14 + k * 100, 0, 7); g.stroke(); g.restore();
      if (s.marker !== true) { g.save(); g.globalAlpha = clamp01(dp); g.translate(X, Y - 20 - 30 * (1 - clamp01(dp))); g.fillStyle = '#ff3d3d'; g.shadowColor = 'rgba(0,0,0,0.5)'; g.shadowBlur = 16; g.beginPath(); g.arc(0, -34, 26, 0, 7); g.fill(); g.beginPath(); g.moveTo(-20, -18); g.lineTo(0, 14); g.lineTo(20, -18); g.fill(); g.shadowBlur = 0; g.fillStyle = '#fff'; g.beginPath(); g.arc(0, -34, 10, 0, 7); g.fill(); g.restore(); }
      const lw = width(g, mk.label, 34, 900) + 44, ly = Y - (s.marker === true ? 62 : 118); g.save(); g.globalAlpha = a; rr(g, X - lw / 2, ly - 34, lw, 54, 27); g.fillStyle = 'rgba(4,10,26,0.78)'; g.fill(); g.lineWidth = 3; g.strokeStyle = 'rgba(255,255,255,0.7)'; g.stroke(); g.restore();
      text(g, mk.label, X, ly + 4, 34, { weight: 900, align: 'center', fill: '#fff', alpha: a, spacing: 2 }); } }
  if (s.kind === 'headline') drawHeadline(g, s, f, lf); else if (s.kind === 'stat') drawStat(g, s, f, lf); else if (s.kind === 'bars') drawBars(g, s, f, lf); else if (s.kind === 'icons') drawIcons(g, s, f, lf); else if (s.kind === 'place') drawPlace(g, s, f, lf); else drawOutro(g, s, f, lf);
  drawCaptions(g, f, caps);
  if (lf < 9) { const a = 1 - lf / 9; g.globalAlpha = 0.8 * a * a; g.fillStyle = '#fff'; g.fillRect(0, 0, 1080, 1920); g.globalAlpha = 1; }
  if (f < 12) { g.globalAlpha = 1 - f / 12; g.fillStyle = '#000'; g.fillRect(0, 0, 1080, 1920); }
  if (f > tl.frames - 10) { g.globalAlpha = (f - (tl.frames - 10)) / 10; g.fillStyle = '#000'; g.fillRect(0, 0, 1080, 1920); }
  g.restore(); return out.toDataURL('image/jpeg', 0.92);
};
window.ready = true;
