// 2D motion graphics katmanı: sıra numarası, isim, yükseklik sayacı, ölçek, ilerleme, altyazı, özet çubukları.
export const ease = {
  out: (t) => 1 - Math.pow(1 - clamp01(t), 3),
  inOut: (t) => { t = clamp01(t); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; },
  back: (t) => { t = clamp01(t); const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); },
};
export const clamp01 = (x) => Math.min(1, Math.max(0, x));
const span = (f, a, b) => clamp01((f - a) / (b - a));
const GOLD = '#ffc933', GOLD2 = '#ff8a1f', INK = '#0b0f1a';

export function fmt(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }

export function rr(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
export function text(g, s, x, y, size, o = {}) {
  g.save(); g.font = `${o.weight || 900} ${size}px Inter`; g.textAlign = o.align || 'left'; g.textBaseline = o.base || 'alphabetic';
  if (o.spacing != null) g.letterSpacing = o.spacing + 'px';
  if (o.alpha != null) g.globalAlpha = o.alpha;
  if (o.shadow) { g.shadowColor = 'rgba(0,0,0,0.55)'; g.shadowBlur = o.shadow; g.shadowOffsetY = o.shadow * 0.35; }
  if (o.stroke) { g.lineJoin = 'round'; g.lineWidth = o.strokeW || 12; g.strokeStyle = o.stroke; g.strokeText(s, x, y); g.shadowColor = 'transparent'; }
  g.fillStyle = o.fill || '#fff'; g.fillText(s, x, y); g.restore();
}
export const width = (g, s, size, weight = 900) => { g.save(); g.font = `${weight} ${size}px Inter`; const w = g.measureText(s).width; g.restore(); return w; };

export function makeCaptions(tl) {
  // kelimeleri 1-3 kelimelik parçalara ayır (noktalama ve boşluklara göre)
  const ch = []; let cur = [];
  const flush = () => { if (cur.length) { ch.push({ words: cur, f0: cur[0].f0, f1: cur[cur.length - 1].f1 }); cur = []; } };
  for (const w of tl.words) {
    if (cur.length && cur[0].seg !== w.seg) flush();
    cur.push({ ...w, show: w.w.replace(/[:]+$/, '') });
    const len = cur.reduce((a, c) => a + c.show.length + 1, 0);
    if (cur.length >= 3 || /[.!?,:]$/.test(w.w) || len > 22) flush();
  }
  flush(); return ch;
}

export function drawCaptions(g, f, ch) {
  let c = null;
  for (let i = 0; i < ch.length; i++) { const nx = ch[i + 1]; if (f >= ch[i].f0 && (!nx || f < nx.f0) && f <= ch[i].f1 + 8) { c = ch[i]; break; } }
  if (!c) return;
  const age = f - c.f0, pop = ease.back(age / 6), sc = 0.82 + 0.18 * pop, size = 92;
  const tot = c.words.reduce((a, w) => a + width(g, w.show, size) + 26, -26);
  const lines = tot > 930 && c.words.length > 1 ? [c.words.slice(0, Math.ceil(c.words.length / 2)), c.words.slice(Math.ceil(c.words.length / 2))] : [c.words];
  g.save(); g.translate(540, 1500); g.scale(sc, sc); g.globalAlpha = clamp01(age / 3 + 0.2);
  lines.forEach((ln, li) => {
    const lw = ln.reduce((a, w) => a + width(g, w.show, size) + 26, -26); let x = -lw / 2; const y = (li - (lines.length - 1) / 2) * 112;
    for (const w of ln) {
      const wd = width(g, w.show, size), active = f >= w.f0 && f < w.f1 + 2, ws = active ? 1.07 : 1;
      g.save(); g.translate(x + wd / 2, y); g.scale(ws, ws);
      text(g, w.show, 0, 32, size, { align: 'center', fill: active ? GOLD : '#fff', stroke: INK, strokeW: 18, shadow: 14 });
      g.restore(); x += wd + 26;
    }
  });
  g.restore();
}

function bgGrade(g, W, H, f) {
  const v = g.createRadialGradient(540, 860, 520, 540, 960, 1250); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(5,8,20,0.42)'); g.fillStyle = v; g.fillRect(0, 0, W, H);
  const b = g.createLinearGradient(0, 900, 0, 1920); b.addColorStop(0, 'rgba(4,8,20,0)'); b.addColorStop(0.45, 'rgba(4,8,20,0.55)'); b.addColorStop(1, 'rgba(4,8,20,0.82)'); g.fillStyle = b; g.fillRect(0, 900, W, 1020);
  const t = g.createLinearGradient(0, 0, 0, 380); t.addColorStop(0, 'rgba(4,8,20,0.55)'); t.addColorStop(1, 'rgba(4,8,20,0)'); g.fillStyle = t; g.fillRect(0, 0, W, 380);
}

function header(g, tl, rank, f, lf) {
  const a = ease.out(lf / 10);
  text(g, tl.short_title, 540, 176, 38, { weight: 800, align: 'center', fill: '#fff', alpha: 0.92 * a, spacing: 3, shadow: 10 });
  const n = 10, w = 66, gap = 10, x0 = 540 - (n * w + (n - 1) * gap) / 2;
  for (let i = 0; i < n; i++) {
    const r = 10 - i, done = rank != null && r > rank, cur = r === rank, x = x0 + i * (w + gap);
    g.save(); g.globalAlpha = a; rr(g, x, 206, w, 14, 7);
    g.fillStyle = cur ? GOLD : done ? 'rgba(255,255,255,0.92)' : 'rgba(255,255,255,0.25)'; g.fill();
    if (cur) { g.shadowColor = GOLD; g.shadowBlur = 24; g.fill(); }
    g.restore();
  }
}

function gauge(g, tl, s, f, lf) {
  const x = 990, y0 = 330, y1 = 980, h = y1 - y0, a = ease.out((lf - 4) / 12), fill = ease.inOut((lf - 6) / 34) * (s.value / tl.max_value);
  g.save(); g.globalAlpha = a; rr(g, x - 7, y0, 14, h, 7); g.fillStyle = 'rgba(255,255,255,0.22)'; g.fill();
  for (let m = 0; m <= 5000; m += 1000) { const yy = y1 - (m / tl.max_value) * h; g.fillStyle = 'rgba(255,255,255,0.7)'; g.fillRect(x - 20, yy - 1.5, 40, 3); text(g, m === 0 ? '0' : fmt(m), x - 30, yy + 9, 26, { weight: 700, align: 'right', fill: 'rgba(255,255,255,0.8)' }); }
  const fh = Math.max(0.0001, fill) * h; const gr = g.createLinearGradient(0, y1, 0, y1 - h); gr.addColorStop(0, GOLD2); gr.addColorStop(1, GOLD);
  rr(g, x - 7, y1 - fh, 14, fh, 7); g.fillStyle = gr; g.shadowColor = GOLD; g.shadowBlur = 20; g.fill(); g.shadowBlur = 0;
  g.beginPath(); g.arc(x, y1 - fh, 17, 0, 7); g.fillStyle = '#fff'; g.fill(); g.lineWidth = 6; g.strokeStyle = GOLD; g.stroke();
  g.restore();
}

export function drawItem(g, tl, s, f, W, H) {
  const lf = f - s.f0, n = s.f1 - s.f0;
  bgGrade(g, W, H, f); header(g, tl, s.rank, f, lf); gauge(g, tl, s, f, lf);
  // dev sıra numarası
  const ra = ease.out(lf / 4), rs = 1 + (1 - ease.back(lf / 14)) * 1.6, rx = 64, ry = 560, num = String(s.rank);
  g.save(); g.translate(rx + 200, ry - 130); g.scale(rs, rs); g.translate(-(rx + 200), -(ry - 130)); g.globalAlpha = ra * 0.97;
  g.font = '900 440px Inter'; g.textBaseline = 'alphabetic'; g.letterSpacing = '-14px';
  g.lineJoin = 'round'; g.lineWidth = 22; g.strokeStyle = INK; g.shadowColor = 'rgba(0,0,0,0.5)'; g.shadowBlur = 40; g.strokeText(num, rx, ry); g.shadowBlur = 0;
  const gr = g.createLinearGradient(0, ry - 330, 0, ry); gr.addColorStop(0, '#fff3b0'); gr.addColorStop(0.5, GOLD); gr.addColorStop(1, GOLD2); g.fillStyle = gr; g.fillText(num, rx, ry); g.restore();
  // isim
  const na = ease.out((lf - 5) / 10), nx = (1 - ease.out((lf - 5) / 12)) * -80; let fs = 124; while (width(g, s.name, fs) > 900 && fs > 60) fs -= 4;
  text(g, s.name, 540 + nx, 1082, fs, { align: 'center', fill: '#fff', stroke: INK, strokeW: 16, shadow: 22, alpha: na });
  // yükseklik sayacı
  const t = ease.out((lf - 9) / 40), val = s.value * t, pulse = 1 + 0.07 * Math.sin(clamp01((lf - 49) / 12) * Math.PI), ca = ease.out((lf - 8) / 8);
  g.save(); g.translate(540, 1262); g.scale(pulse, pulse); g.globalAlpha = ca;
  const vs = (s.approx ? '~ ' : '') + fmt(val), vw = width(g, vs, 168), mw = width(g, ' m', 84);
  text(g, vs, -(vw + mw) / 2, 0, 168, { fill: GOLD, stroke: INK, strokeW: 16, shadow: 20 });
  text(g, ' m', -(vw + mw) / 2 + vw, 0, 84, { fill: '#fff', stroke: INK, strokeW: 12, shadow: 14 }); g.restore();
  // yer çipi
  const pa = ease.out((lf - 16) / 10), pw = width(g, s.place, 44, 800) + 96; g.save(); g.globalAlpha = pa; g.translate(540, 1318 + (1 - pa) * 20);
  rr(g, -pw / 2, 0, pw, 72, 36); g.fillStyle = 'rgba(255,255,255,0.94)'; g.fill();
  g.beginPath(); g.arc(-pw / 2 + 40, 32, 13, 0, 7); g.fillStyle = '#e8412c'; g.fill(); g.beginPath(); g.moveTo(-pw / 2 + 28, 38); g.lineTo(-pw / 2 + 40, 58); g.lineTo(-pw / 2 + 52, 38); g.fillStyle = '#e8412c'; g.fill(); g.beginPath(); g.arc(-pw / 2 + 40, 32, 5, 0, 7); g.fillStyle = '#fff'; g.fill();
  text(g, s.place, -pw / 2 + 68, 50, 44, { weight: 800, fill: INK }); g.restore();
}

export function drawHook(g, tl, s, f, W, H, words) {
  const lf = f - s.f0; bgGrade(g, W, H, f);
  const lines = [['TÜRKİYE\'NİN', '#fff', 132], ['EN YÜKSEK', '#fff', 150], ['10 DAĞI', GOLD, 196]];
  lines.forEach(([t, c, sz], i) => { const a = ease.out((lf - i * 5) / 12), x = (1 - ease.back((lf - i * 5) / 16)) * (i % 2 ? 420 : -420);
    text(g, t, 540 + x, 410 + i * 190, sz, { align: 'center', fill: c, stroke: INK, strokeW: 22, shadow: 26, alpha: a }); });
  // karşılaştırma çubukları ("ikincisinden" kelimesinden itibaren)
  const tw = words.find((w) => w.seg === s.id && /ikincisinden/i.test(w.w)); const t0 = tw ? tw.f0 : s.f0 + 55; const k = ease.out((f - t0) / 22);
  if (k > 0) {
    const base = 1330, mh = 430, bw = 190, v1 = 5137, v2 = 4135, h1 = (v1 / v1) * mh * k, h2 = (v2 / v1) * mh * k;
    const bars = [[300, h2, '#e8f1ff', 'Cilo Dağı', v2], [590, h1, GOLD, 'Ağrı Dağı', v1]];
    for (const [x, hh, c, nm, v] of bars) { g.save(); rr(g, x - bw / 2 + 60, base - hh, bw, hh, 22); g.fillStyle = c; g.shadowColor = 'rgba(0,0,0,0.4)'; g.shadowBlur = 28; g.fill(); g.restore();
      text(g, fmt(v * k) + ' m', x + 60, base - hh - 22, 50, { align: 'center', stroke: INK, strokeW: 10 }); text(g, nm, x + 60, base + 56, 40, { weight: 800, align: 'center', stroke: INK, strokeW: 8 }); }
    const ka = ease.out((f - t0 - 18) / 12);
    if (ka > 0) { g.save(); g.globalAlpha = ka; g.translate(870, base - (h1 + h2) / 2 + 40); g.scale(0.7 + 0.3 * ease.back((f - t0 - 18) / 14), 0.7 + 0.3 * ease.back((f - t0 - 18) / 14));
      rr(g, -150, -62, 300, 124, 28); g.fillStyle = '#e8412c'; g.fill(); text(g, '+1.002 m', 0, 22, 62, { align: 'center', fill: '#fff' }); g.restore(); }
  }
}

export function drawOutro(g, tl, s, f, W, H) {
  const lf = f - s.f0; bgGrade(g, W, H, f);
  text(g, tl.short_title, 540, 176, 38, { weight: 800, align: 'center', alpha: 0.92, spacing: 3, shadow: 10 });
  const rows = [...tl.items].sort((a, b) => a.rank - b.rank), rh = 84, y0 = 270, maxw = 560;
  rows.forEach((it, i) => {
    const a = ease.out((lf - 3 - i * 3) / 10), y = y0 + i * rh + (1 - a) * 30, w = (it.value / tl.max_value) * maxw * ease.out((lf - 6 - i * 3) / 18);
    g.save(); g.globalAlpha = a; rr(g, 150, y, Math.max(8, w), 56, 14); const gr = g.createLinearGradient(150, 0, 150 + maxw, 0); gr.addColorStop(0, i === 0 ? GOLD2 : '#5aa7ff'); gr.addColorStop(1, i === 0 ? GOLD : '#9fe0ff'); g.fillStyle = gr; g.fill();
    text(g, String(it.rank), 128, y + 46, 52, { align: 'right', fill: i === 0 ? GOLD : '#fff', stroke: INK, strokeW: 8 });
    text(g, it.name, 166, y + 42, 36, { weight: 800, fill: '#fff', stroke: 'rgba(5,10,30,0.8)', strokeW: 7 });
    text(g, (it.approx ? '~' : '') + fmt(it.value), 150 + w + 70 > 960 ? 960 : 150 + w + 14, y + 44, 34, { weight: 800, fill: '#fff', stroke: INK, strokeW: 7, align: 'left', alpha: ease.out((lf - 14 - i * 3) / 10) });
    g.restore(); });
  const ca = ease.out((lf - 40) / 12), pu = 1 + 0.05 * Math.sin(lf / 5);
  g.save(); g.globalAlpha = ca; g.translate(540, 1215); g.scale(pu, pu); rr(g, -270, -58, 540, 116, 58); const gg = g.createLinearGradient(-270, 0, 270, 0); gg.addColorStop(0, '#ff3d3d'); gg.addColorStop(1, '#ff7a1f'); g.fillStyle = gg; g.shadowColor = 'rgba(0,0,0,0.5)'; g.shadowBlur = 26; g.fill();
  text(g, 'TAKİP ET', 0, 30, 76, { align: 'center', fill: '#fff' }); g.restore();
}

export function transition(g, W, H, lf) {
  if (lf > 9) return; const a = 1 - lf / 9;
  g.save(); g.globalAlpha = 0.85 * a * a; g.fillStyle = '#fff'; g.fillRect(0, 0, W, H);
  g.globalAlpha = 0.5 * a; g.fillStyle = '#fff'; for (let i = 0; i < 14; i++) { const y = (i * 137 % 1920); g.fillRect(((lf * 160 + i * 90) % 1400) - 300, y, 520, 5 + (i % 3) * 4); } g.restore();
}
