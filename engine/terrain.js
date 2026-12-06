// Prosedürel 3D dağ üretici: yükseklik alanı + yamaç/yükseklik renklendirme + gökyüzü + bulut + kar.
import * as THREE from '../vendor/three.module.min.js';

export function rng(seed) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
function makeNoise(seed) {
  const r = rng(seed), P = new Uint8Array(512), b = [...Array(256).keys()];
  for (let i = 255; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; }
  for (let i = 0; i < 512; i++) P[i] = b[i & 255];
  const g = (i, j) => P[(P[i & 255] + j) & 255] / 255;
  return (x, y) => {
    const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
    const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
    const a = g(xi, yi), bb = g(xi + 1, yi), c = g(xi, yi + 1), d = g(xi + 1, yi + 1);
    const l = a + (bb - a) * u; return l + ((c + (d - c) * u) - l) * v;
  };
}
const sm = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const col = (h) => new THREE.Color(h);

// ---------- gökyüzü paletleri
export const SKIES = {
  day:    { top: '#1f6fd6', hor: '#cfe6ff', sun: '#fff1cc', sunDir: [0.5, 0.45, -0.7], light: 2.4, amb: 0.95, hemiG: '#6b7a5a' },
  dawn:   { top: '#2a3f8f', hor: '#ffc7a3', sun: '#ffb27a', sunDir: [0.75, 0.16, -0.6], light: 2.5, amb: 0.8, hemiG: '#7a5a5a' },
  dusk:   { top: '#241f5e', hor: '#ff8f66', sun: '#ff9d5c', sunDir: [-0.8, 0.12, -0.55], light: 2.3, amb: 0.7, hemiG: '#6a4a55' },
  sunset: { top: '#40227a', hor: '#ff6f5a', sun: '#ffa060', sunDir: [0.85, 0.10, -0.5], light: 2.4, amb: 0.7, hemiG: '#70404f' },
  cold:   { top: '#143a78', hor: '#a9cdf0', sun: '#e8f3ff', sunDir: [-0.5, 0.35, -0.8], light: 2.1, amb: 1.0, hemiG: '#5d6b7d' },
  clear:  { top: '#1668c9', hor: '#b9ddff', sun: '#fff7e0', sunDir: [-0.6, 0.5, -0.6], light: 2.6, amb: 0.95, hemiG: '#5f7a55' },
};

// ---------- temalar
// peaks: x,z (dünya), h (yükseklik, dünya birimi), r (taban yarıçapı), sharp (profil üssü), crater/cdepth
// pal: alçak otlak, toprak, kaya A/B, kar; snow: kar çizgisi (0..1), tree: orman çizgisi
const P = (a) => a;
export const THEMES = {
  ararat: { sky: 'day', seed: 11, ridge: 0.10, ridgeF: 0.045, rough: 2.2, base: 0, baseAmp: 6,
    peaks: P([{ x: 0, z: 0, h: 1.0, r: 135, sharp: 1.55 }, { x: 120, z: -40, h: 0.70, r: 66, sharp: 1.6 }]),
    pal: { grass: '#8d9a5a', dirt: '#b38a62', rockA: '#6f5b52', rockB: '#8a6f60', snow: '#f4fbff', ice: '#cfe9ff' },
    snow: 0.50, tree: 0.0, cloudSea: 0.22, snowfall: 0.0, cam: { a0: -42, a1: 8, r0: 2.05, r1: 1.55, y0: 0.42, y1: 0.60, ly: 0.60 }, shift: -0.05 },
  glacier_peaks: { sky: 'cold', seed: 21, ridge: 0.24, ridgeF: 0.065, rough: 3.5, base: 2, baseAmp: 10,
    peaks: P([{ x: 0, z: 0, h: 1.0, r: 70, sharp: 1.15 }, { x: -34, z: 14, h: 0.86, r: 55, sharp: 1.2 }, { x: 36, z: -6, h: 0.82, r: 60, sharp: 1.2 }, { x: 8, z: 40, h: 0.6, r: 48, sharp: 1.2 }]),
    pal: { grass: '#7d8a63', dirt: '#8a7a68', rockA: '#4f5560', rockB: '#6d727c', snow: '#f2f9ff', ice: '#a9dcff' },
    snow: 0.40, tree: 0.05, cloudSea: 0.16, snowfall: 0.5, cam: { a0: 30, a1: -20, r0: 2.1, r1: 1.6, y0: 0.5, y1: 0.58, ly: 0.58 }, shift: 0.0 },
  cone_sunset: { sky: 'sunset', seed: 31, ridge: 0.06, ridgeF: 0.06, rough: 1.6, base: 0, baseAmp: 5, lake: 0.035,
    peaks: P([{ x: 0, z: 0, h: 1.0, r: 120, sharp: 1.5, crater: 0.045, cdepth: 0.05 }]),
    pal: { grass: '#8a7f4a', dirt: '#a8684a', rockA: '#5e4a52', rockB: '#7b5a58', snow: '#ffe9e4', ice: '#ffd2c8' },
    snow: 0.62, tree: 0.0, cloudSea: 0.12, snowfall: 0.0, cam: { a0: -30, a1: 25, r0: 2.1, r1: 1.7, y0: 0.40, y1: 0.55, ly: 0.58 }, shift: 0.0 },
  green_alpine: { sky: 'clear', seed: 41, ridge: 0.17, ridgeF: 0.06, rough: 2.4, base: 5, baseAmp: 12, lake: 0.035, trees: true,
    peaks: P([{ x: 0, z: 0, h: 1.0, r: 80, sharp: 1.2 }, { x: -44, z: -10, h: 0.78, r: 58, sharp: 1.25 }, { x: 46, z: 12, h: 0.74, r: 58, sharp: 1.25 }]),
    pal: { grass: '#4d8a3e', dirt: '#7a8a4a', rockA: '#5d5f66', rockB: '#7b7d82', snow: '#f5fbff', ice: '#d6ecff' },
    snow: 0.70, tree: 0.52, cloudSea: 0.18, snowfall: 0.0, cam: { a0: -25, a1: 28, r0: 2.0, r1: 1.55, y0: 0.38, y1: 0.50, ly: 0.55 }, shift: 0.0 },
  volcano_crater: { sky: 'dawn', seed: 51, ridge: 0.08, ridgeF: 0.07, rough: 1.8, base: 0, baseAmp: 6,
    peaks: P([{ x: 0, z: 0, h: 1.0, r: 125, sharp: 1.45, crater: 0.07, cdepth: 0.07 }]),
    pal: { grass: '#9b9255', dirt: '#b57f55', rockA: '#6a5048', rockB: '#8b6652', snow: '#fff6f0', ice: '#ffe2d0' },
    snow: 0.56, tree: 0.0, cloudSea: 0.14, snowfall: 0.2, cam: { a0: 35, a1: -12, r0: 2.0, r1: 1.5, y0: 0.60, y1: 0.66, ly: 0.60 }, shift: 0.0 },
  twin_cone: { sky: 'day', seed: 61, ridge: 0.08, ridgeF: 0.06, rough: 1.6, base: 0, baseAmp: 6,
    peaks: P([{ x: 0, z: 0, h: 1.0, r: 100, sharp: 1.5 }, { x: -118, z: -22, h: 1.34, r: 150, sharp: 1.6 }]),
    pal: { grass: '#9aa35e', dirt: '#b48b64', rockA: '#6f5a52', rockB: '#8f7262', snow: '#f4fbff', ice: '#d4ecff' },
    snow: 0.64, tree: 0.0, cloudSea: 0.20, snowfall: 0.0, cam: { a0: 20, a1: -28, r0: 2.2, r1: 1.65, y0: 0.42, y1: 0.55, ly: 0.58 }, shift: 0.0 },
  limestone: { sky: 'clear', seed: 71, ridge: 0.28, ridgeF: 0.075, rough: 4.0, base: 2, baseAmp: 8, trees: true,
    peaks: P([{ x: 0, z: 0, h: 1.0, r: 62, sharp: 1.05 }, { x: -30, z: 4, h: 0.9, r: 50, sharp: 1.05 }, { x: 32, z: -4, h: 0.88, r: 54, sharp: 1.05 }, { x: 4, z: 34, h: 0.7, r: 44, sharp: 1.1 }]),
    pal: { grass: '#7a9a50', dirt: '#b9a07a', rockA: '#a89478', rockB: '#cdb994', snow: '#f6f9fb', ice: '#e0eef8' },
    snow: 0.80, tree: 0.30, cloudSea: 0.10, snowfall: 0.0, cam: { a0: -28, a1: 22, r0: 2.0, r1: 1.55, y0: 0.45, y1: 0.55, ly: 0.56 }, shift: 0.0 },
  jagged_rock: { sky: 'cold', seed: 81, ridge: 0.25, ridgeF: 0.07, rough: 3.8, base: 2, baseAmp: 9,
    peaks: P([{ x: 0, z: 0, h: 1.0, r: 66, sharp: 1.1 }, { x: -38, z: 10, h: 0.82, r: 52, sharp: 1.15 }, { x: 40, z: 6, h: 0.78, r: 56, sharp: 1.15 }]),
    pal: { grass: '#7a8a5e', dirt: '#8a7664', rockA: '#585b63', rockB: '#7a7d84', snow: '#f1f8ff', ice: '#c9e6ff' },
    snow: 0.66, tree: 0.0, cloudSea: 0.14, snowfall: 0.35, cam: { a0: 32, a1: -14, r0: 2.1, r1: 1.6, y0: 0.5, y1: 0.58, ly: 0.57 }, shift: 0.0 },
  volcano_cold: { sky: 'cold', seed: 91, ridge: 0.10, ridgeF: 0.06, rough: 2.2, base: 0, baseAmp: 6,
    peaks: P([{ x: 0, z: 0, h: 1.0, r: 115, sharp: 1.5, crater: 0.05, cdepth: 0.05 }]),
    pal: { grass: '#7c8660', dirt: '#8f6f58', rockA: '#4e4448', rockB: '#6e5a54', snow: '#f4f9ff', ice: '#d6ebff' },
    snow: 0.74, tree: 0.0, cloudSea: 0.16, snowfall: 0.45, cam: { a0: -34, a1: 14, r0: 2.1, r1: 1.6, y0: 0.45, y1: 0.55, ly: 0.58 }, shift: 0.0 },
  jagged_dusk: { sky: 'dusk', seed: 101, ridge: 0.22, ridgeF: 0.065, rough: 3.0, base: 2, baseAmp: 10,
    peaks: P([{ x: 0, z: 0, h: 1.0, r: 74, sharp: 1.15 }, { x: 40, z: 12, h: 0.84, r: 54, sharp: 1.2 }, { x: -42, z: 0, h: 0.78, r: 56, sharp: 1.2 }]),
    pal: { grass: '#7a7a52', dirt: '#8b6a58', rockA: '#4e4350', rockB: '#6e5560', snow: '#ffeee8', ice: '#ffd9cc' },
    snow: 0.78, tree: 0.0, cloudSea: 0.16, snowfall: 0.0, cam: { a0: 28, a1: -22, r0: 2.1, r1: 1.6, y0: 0.45, y1: 0.55, ly: 0.57 }, shift: 0.0 },
};

// ---------- yükseklik alanı
function makeHeight(sp, hScale) {
  const n1 = makeNoise(sp.seed), n2 = makeNoise(sp.seed + 7), n3 = makeNoise(sp.seed + 13);
  const fbm = (x, z, o = 5) => { let a = 0.5, s = 0, f = 1; for (let i = 0; i < o; i++) { s += a * n1(x * f, z * f); f *= 2.03; a *= 0.5; } return s; };
  const ridged = (x, z, o = 5) => { let a = 0.5, s = 0, f = 1; for (let i = 0; i < o; i++) { const n = 1 - Math.abs(2 * n2(x * f, z * f) - 1); s += a * n * n; f *= 2.1; a *= 0.5; } return s; };
  return (x, z) => {
    const wx = x + (n3(x * 0.02 + 3, z * 0.02) - 0.5) * 34, wz = z + (n3(x * 0.02, z * 0.02 + 9) - 0.5) * 34;
    let h = 0;
    for (const p of sp.peaks) {
      const d = Math.hypot(wx - p.x, wz - p.z) / p.r; if (d >= 1) continue;
      let prof;
      if (p.crater != null) { const dd = Math.max(d, p.crater); prof = Math.pow(1 - dd, p.sharp); if (d < p.crater) prof -= p.cdepth * (1 - (d / p.crater) ** 2); }
      else prof = Math.pow(1 - d, p.sharp);
      h += p.h * hScale * prof;
    }
    const hn = Math.min(1, h / hScale);
    h += sp.ridge * hScale * ridged(wx * sp.ridgeF, wz * sp.ridgeF) * Math.pow(hn, 0.9) * 1.3;
    h += (fbm(wx * 0.05, wz * 0.05) - 0.5) * sp.rough * (0.4 + hn);
    h += sp.base + (fbm(x * 0.012 + 11, z * 0.012, 4) - 0.5) * sp.baseAmp;
    return h;
  };
}

function softTex(kind) {
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
  if (kind === 'cloud') {
    const r = rng(5);
    for (let i = 0; i < 9; i++) { const x = 30 + r() * 68, y = 50 + r() * 30, rad = 22 + r() * 26; const gr = g.createRadialGradient(x, y, 0, x, y, rad); gr.addColorStop(0, 'rgba(255,255,255,0.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); }
  } else {
    const gr = g.createRadialGradient(64, 64, 0, 64, 64, 60); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
export const CLOUD_TEX = () => softTex('cloud');
export const DOT_TEX = () => softTex('dot');

// ---------- ana üretici
export function buildMountain(name, elev, maxElev) {
  const sp = THEMES[name]; const N = 230, SIZE = 340;
  const hScale = (elev - 800) / 52;           // dünya birimi: gerçek yüksekliğe orantılı
  const hf = makeHeight(sp, hScale); const g = new THREE.Group();
  const pos = new Float32Array((N + 1) * (N + 1) * 3), colr = new Float32Array((N + 1) * (N + 1) * 3), hs = new Float32Array((N + 1) * (N + 1));
  let hmax = 0, hx = 0, hz = 0;
  for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++) {
    const x = (i / N - 0.5) * SIZE, z = (j / N - 0.5) * SIZE, h = hf(x, z), k = j * (N + 1) + i;
    pos[k * 3] = x; pos[k * 3 + 1] = h; pos[k * 3 + 2] = z; hs[k] = h;
    if (Math.hypot(x - sp.peaks[0].x, z - sp.peaks[0].z) < 40 && h > hmax) { hmax = h; hx = x; hz = z; }
  }
  const idx = new Uint32Array(N * N * 6); let q = 0;
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const a = j * (N + 1) + i, b = a + 1, c = a + N + 1, d = c + 1; idx[q++] = a; idx[q++] = c; idx[q++] = b; idx[q++] = b; idx[q++] = c; idx[q++] = d; }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setIndex(new THREE.BufferAttribute(idx, 1)); geo.computeVertexNormals();
  const nrm = geo.getAttribute('normal'), nz = makeNoise(sp.seed + 99), nz2 = makeNoise(sp.seed + 5);
  const pal = sp.pal, cG = col(pal.grass), cD = col(pal.dirt), cRA = col(pal.rockA), cRB = col(pal.rockB), cS = col(pal.snow), cI = col(pal.ice), tmp = new THREE.Color();
  const lakeY = sp.lake != null ? sp.lake * hmax : null;
  for (let k = 0; k < hs.length; k++) {
    const h = hs[k], rel = h / hmax, ny = nrm.getY(k), steep = 1 - ny;
    const x = pos[k * 3], z = pos[k * 3 + 2], n = nz(x * 0.15, z * 0.15), n2 = nz2(x * 0.5, z * 0.5);
    tmp.copy(cG).lerp(cD, sm(sp.tree - 0.10, sp.tree + 0.12, rel) * 0.9 + (n - 0.5) * 0.35);
    const rock = new THREE.Color().copy(cRA).lerp(cRB, n2);
    tmp.lerp(rock, Math.max(sm(0.30, 0.55, steep) * 0.95, sm(sp.tree + 0.08, sp.tree + 0.3, rel) * 0.6));
    const sl = sp.snow + (n - 0.5) * 0.14;
    const snowAmt = sm(sl - 0.05, sl + 0.05, rel) * (1 - sm(0.42, 0.66, steep) * 0.65);
    const iceAmt = sm(0.28, 0.5, steep) * snowAmt * 0.0 + (sm(sl - 0.02, sl + 0.04, rel) * (1 - snowAmt) * 0.0);
    tmp.lerp(cS, snowAmt); tmp.lerp(cI, snowAmt * sm(0.18, 0.45, steep) * 0.7 + iceAmt);
    if (lakeY != null && h < lakeY + 1.2) tmp.lerp(cD, 0.5);
    const shade = 0.92 + (n2 - 0.5) * 0.16; tmp.multiplyScalar(shade);
    colr[k * 3] = tmp.r; colr[k * 3 + 1] = tmp.g; colr[k * 3 + 2] = tmp.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colr, 3));
  const mesh = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ vertexColors: true })); g.add(mesh);
  if (lakeY != null) {
    const lk = new THREE.Mesh(new THREE.PlaneGeometry(SIZE, SIZE), new THREE.MeshBasicMaterial({ color: col('#2f78b8'), transparent: true, opacity: 0.9 }));
    lk.rotation.x = -Math.PI / 2; lk.position.y = lakeY; g.add(lk);
  }
  if (sp.trees) {
    const r = rng(sp.seed + 3), cone = new THREE.ConeGeometry(1.3, 4.6, 6); cone.translate(0, 2.3, 0);
    const im = new THREE.InstancedMesh(cone, new THREE.MeshLambertMaterial({ color: col('#2f6a38') }), 900); const m = new THREE.Matrix4(); let c = 0;
    for (let t = 0; t < 4000 && c < 900; t++) {
      const x = (r() - 0.5) * 220, z = (r() - 0.5) * 220, h = hf(x, z), rel = h / hmax;
      if (rel < 0.03 || rel > sp.tree - 0.04 || (lakeY != null && h < lakeY + 1.5)) continue;
      const i = Math.round((x / SIZE + 0.5) * N), j = Math.round((z / SIZE + 0.5) * N), k = j * (N + 1) + i; if (nrm.getY(k) < 0.82) continue;
      const s = 0.7 + r() * 0.8; m.makeScale(s, s * (0.9 + r() * 0.5), s); m.setPosition(x, h - 0.2, z); im.setMatrixAt(c++, m);
    }
    im.count = c; g.add(im);
  }
  return { group: g, hmax, peak: new THREE.Vector3(hx, hmax, hz), hf, size: SIZE, hScale, lakeY };
}

// ---------- gökyüzü kubbesi
export function makeSky() {
  const m = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: { top: { value: new THREE.Color() }, hor: { value: new THREE.Color() }, sunC: { value: new THREE.Color() }, sunD: { value: new THREE.Vector3(0, 0.3, -1) } },
    vertexShader: 'varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
    fragmentShader: `varying vec3 vD; uniform vec3 top; uniform vec3 hor; uniform vec3 sunC; uniform vec3 sunD;
      void main(){ float y = clamp(vD.y,-0.2,1.0); vec3 c = mix(hor, top, pow(clamp(y*1.25,0.0,1.0), 0.62));
        float s = max(dot(normalize(vD), normalize(sunD)), 0.0); c += sunC * (pow(s, 900.0)*1.6 + pow(s, 40.0)*0.30 + pow(s, 6.0)*0.14);
        gl_FragColor = vec4(c,1.0);
        #include <colorspace_fragment>
      }`,
  });
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(1400, 32, 16), m); mesh.renderOrder = -10; return mesh;
}
