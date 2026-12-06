import * as THREE from '../vendor/three.module.min.js';
import { THEMES, SKIES, buildMountain, makeSky, CLOUD_TEX, DOT_TEX, rng } from './terrain.js';
import { ease, makeCaptions, drawCaptions, drawItem, drawHook, drawOutro, transition, clamp01 } from './hud.js';

const q = new URLSearchParams(location.search), SC = parseFloat(q.get('scale') || '1');
const tl = await (await fetch('../timeline.json?' + Date.now())).json();
const W = Math.round(tl.w * SC), H = Math.round(tl.h * SC);
await document.fonts.load('900 100px Inter'); await document.fonts.load('800 40px Inter');

const gl = document.createElement('canvas'); gl.width = W; gl.height = H;
const out = document.createElement('canvas'); out.width = W; out.height = H; document.body.appendChild(out);
const g = out.getContext('2d');
const renderer = new THREE.WebGLRenderer({ canvas: gl, antialias: true, preserveDrawingBuffer: false, powerPreference: 'high-performance' });
renderer.setPixelRatio(1); renderer.setSize(W, H, false);
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(46, W / H, 1, 3000);
const sky = makeSky(); scene.add(sky);
const sun = new THREE.DirectionalLight('#fff', 2.4), hemi = new THREE.HemisphereLight('#fff', '#556', 1); scene.add(sun, sun.target, hemi);
scene.fog = new THREE.Fog('#fff', 100, 600);

// bulut ve kar parçacıkları
const cloudTex = CLOUD_TEX(), clouds = new THREE.Group(); scene.add(clouds);
const cr = rng(7), cloudSprites = [];
for (let i = 0; i < 70; i++) { const m = new THREE.SpriteMaterial({ map: cloudTex, transparent: true, depthWrite: false, opacity: 0.8, fog: true }); const s = new THREE.Sprite(m); const a = cr() * 6.283, d = 40 + cr() * 190; s.userData = { a, d, sc: 60 + cr() * 90, y: (cr() - 0.5) * 8, sp: 0.0006 + cr() * 0.0008 }; clouds.add(s); cloudSprites.push(s); }
const NS = 700, sp = new Float32Array(NS * 3), sr = rng(3), sv = [];
for (let i = 0; i < NS; i++) { sp[i * 3] = (sr() - 0.5) * 120; sp[i * 3 + 1] = sr() * 80; sp[i * 3 + 2] = (sr() - 0.5) * 120; sv.push([(sr() - 0.5) * 3, 4 + sr() * 6, (sr() - 0.5) * 3]); }
const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(sp, 3));
const snow = new THREE.Points(sg, new THREE.PointsMaterial({ color: '#fff', size: 1.3, map: DOT_TEX(), transparent: true, depthWrite: false, opacity: 0.85, sizeAttenuation: true })); scene.add(snow);

// dağları kur
const built = {};
const items = tl.segments.filter((s) => s.type === 'item');
for (const s of items) built[s.theme + '|' + s.value] = Object.assign(buildMountain(s.theme, s.value, tl.max_value), { theme: s.theme });
built.ararat = buildMountain('ararat', 5137, tl.max_value); built.ararat.theme = 'ararat';
for (const k in built) { built[k].group.visible = false; scene.add(built[k].group); }

const caps = makeCaptions(tl);
const lerp = (a, b, t) => a + (b - a) * t, rad = Math.PI / 180;

function setScene(m, skyName, u, camSpec, shiftX, fogK) {
  const th = THEMES[m.theme], sk = SKIES[skyName || th.sky];
  for (const k in built) built[k].group.visible = built[k] === m;
  sky.material.uniforms.top.value.set(sk.top); sky.material.uniforms.hor.value.set(sk.hor); sky.material.uniforms.sunC.value.set(sk.sun); sky.material.uniforms.sunD.value.set(...sk.sunDir);
  sun.color.set(sk.sun); sun.intensity = sk.light; sun.position.set(...sk.sunDir).multiplyScalar(300).add(m.peak); sun.target.position.copy(m.peak);
  hemi.color.set(sk.hor); hemi.groundColor.set(sk.hemiG); hemi.intensity = sk.amb;
  scene.fog.color.set(sk.hor);
  const Hh = m.hmax, c = camSpec, e = ease.inOut(u), a = lerp(c.a0, c.a1, u) * rad, r = lerp(c.r0, c.r1, e) * Hh * 1.3;
  const cx = m.peak.x + Math.sin(a) * r, cz = m.peak.z + Math.cos(a) * r, cy = lerp(c.y0, c.y1, e) * Hh + 6;
  cam.position.set(cx, cy, cz); cam.lookAt(m.peak.x, (c.ly - 0.07) * Hh, m.peak.z);
  cam.rotateZ(Math.sin(u * 3.1) * 0.012);
  cam.setViewOffset(W, H, W * shiftX, H * 0.075, W, H); cam.updateProjectionMatrix();
  scene.fog.near = r * 0.75; scene.fog.far = r * (2.3 + 2.2 * fogK);
  // bulut denizi
  const lvl = th.cloudSea; clouds.visible = lvl != null && lvl > 0; clouds.position.set(m.peak.x, lvl * Hh, m.peak.z);
  cloudSprites.forEach((s, i) => { const d = s.userData, an = d.a + f_now * d.sp; s.position.set(Math.cos(an) * d.d, d.y, Math.sin(an) * d.d * 0.9); s.scale.set(d.sc, d.sc * 0.42, 1); s.material.opacity = 0.78; s.material.color.set(skyName === 'sunset' || sk === SKIES.sunset ? '#ffd9cc' : '#ffffff'); });
  // kar
  snow.visible = th.snowfall > 0; snow.material.opacity = 0.85 * Math.min(1, th.snowfall * 2);
  const P = snow.geometry.attributes.position; for (let i = 0; i < NS; i++) { const t = f_now / 30; P.setXYZ(i, ((sp[i * 3] + sv[i][0] * t) % 120 + 180) % 120 - 60 + cx, ((sp[i * 3 + 1] - sv[i][1] * t) % 80 + 160) % 80 + cy - 25, ((sp[i * 3 + 2] + sv[i][2] * t) % 120 + 180) % 120 - 60 + cz - 40); } P.needsUpdate = true;
}
let f_now = 0;

function segAt(f) { return tl.segments.find((s) => f >= s.f0 && f < s.f1) || tl.segments[tl.segments.length - 1]; }

window.META = { frames: tl.frames, fps: tl.fps, w: W, h: H };
window.renderFrame = (f) => {
  f_now = f; const s = segAt(f), lf = f - s.f0, n = s.f1 - s.f0, u = clamp01(lf / n);
  if (s.type === 'item') {
    const m = built[s.theme + '|' + s.value], th = THEMES[s.theme];
    setScene(m, null, u, th.cam, th.shift || 0, ease.out(lf / 34) * 0.8 + 0.2 * (1 - ease.out(lf / 34)) * 0);
  } else if (s.type === 'hook') {
    setScene(built.ararat, 'dawn', u, { a0: -62, a1: -8, r0: 2.6, r1: 1.7, y0: 0.38, y1: 0.7, ly: 0.52 }, 0.0, ease.out(lf / 24));
  } else {
    setScene(built.ararat, 'sunset', u, { a0: 10, a1: 70, r0: 1.7, r1: 2.3, y0: 0.7, y1: 0.45, ly: 0.5 }, 0.0, 1);
  }
  renderer.render(scene, cam);
  g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(gl, 0, 0);
  g.save(); g.scale(W / 1080, H / 1920);
  if (s.type === 'item') drawItem(g, tl, s, f, 1080, 1920);
  else if (s.type === 'hook') drawHook(g, tl, s, f, 1080, 1920, tl.words);
  else drawOutro(g, tl, s, f, 1080, 1920);
  drawCaptions(g, f, caps);
  transition(g, 1080, 1920, lf);
  if (f < 12) { g.globalAlpha = 1 - f / 12; g.fillStyle = '#000'; g.fillRect(0, 0, 1080, 1920); }
  if (f > tl.frames - 10) { g.globalAlpha = (f - (tl.frames - 10)) / 10; g.fillStyle = '#000'; g.fillRect(0, 0, 1080, 1920); }
  g.restore();
  return out.toDataURL('image/jpeg', 0.92);
};
window.ready = true;
