// ---------- shared helpers (@ai.batuhan English A/B series) ----------
const ff = `CizgiFont, Nunito, sans-serif`;
const S0 = (i) => (i ? meta.anchors[i] - 4 : 0);                       // nominal frame where sentence i starts
const SHOTS = SH.map(([i, n]) => [S0(i), n]);
const shotAt = (f) => { let i = 0; while (i < SHOTS.length - 1 && f >= SHOTS[i + 1][0]) i++; const f0 = SHOTS[i][0], f1 = i < SHOTS.length - 1 ? SHOTS[i + 1][0] : meta.frames; return { name: SHOTS[i][1], f0, f1, t: f - f0, d: f1 - f0 }; };
let R = {};
const fit = (g, txt, size, maxW, k, weight = 900) => { let s = size; g.font = `${weight} ${s * k}px ${ff}`; while (g.measureText(txt).width > maxW * k && s > 24) { s -= 2; g.font = `${weight} ${s * k}px ${ff}`; } return s; };
const tag = (name, y = 1150) => (g, w) => {
  const k = w / 1080; g.save(); g.font = `900 ${34 * k}px ${ff}`; const tw = g.measureText(name).width + 50 * k, x = w / 2 - tw / 2, yy = y * k;
  g.fillStyle = "#e9f1fa"; g.strokeStyle = "#1d1622"; g.lineWidth = 5 * k; g.beginPath(); g.roundRect(x, yy, tw, 52 * k, 14 * k); g.fill(); g.stroke();
  g.fillStyle = "#1d1622"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(name, w / 2, yy + 27 * k); g.restore();
};
const title = (txt, y = 300, size = 84, col = "#ffffff") => (g, w) => {
  const k = w / 1080; g.save(); g.textAlign = "center"; g.lineJoin = "round"; const L = txt.split("\n"); let s = size;
  for (const l of L) s = Math.min(s, fit(g, l, size, 960, k)); g.font = `900 ${s * k}px ${ff}`;
  const mw = Math.max(...L.map((l) => g.measureText(l).width)), top = (y - s * 0.95) * k, hh = (L.length * s * 1.12 + s * 0.35) * k;
  g.fillStyle = "rgba(10,8,14,.72)"; g.beginPath(); g.roundRect(w / 2 - mw / 2 - 36 * k, top, mw + 72 * k, hh, 30 * k); g.fill();
  L.forEach((l, i) => { const yy = (y + i * s * 1.12) * k; g.lineWidth = 16 * k; g.strokeStyle = "#1d1622"; g.strokeText(l, w / 2, yy); g.fillStyle = col; g.fillText(l, w / 2, yy); }); g.restore();
};
// A / B choice cards
const card = (k0, letter, txt, y, col) => (g, w) => {
  const k = w / 1080, s = k0, x = 70 * k, W = 940 * k, H = 170 * k; if (s <= 0) return;
  g.save(); g.translate(w / 2, (y + 85) * k); g.scale(s, s); g.translate(-w / 2, -(y + 85) * k);
  g.fillStyle = col; g.strokeStyle = "#0c0a10"; g.lineWidth = 10 * k; g.beginPath(); g.roundRect(x, y * k, W, H, 34 * k); g.fill(); g.stroke();
  g.fillStyle = "#ffffff"; g.beginPath(); g.arc(x + 92 * k, (y + 85) * k, 60 * k, 0, 7); g.fill(); g.stroke();
  g.textBaseline = "middle"; g.textAlign = "center"; g.fillStyle = col; g.font = `900 ${88 * k}px ${ff}`; g.fillText(letter, x + 92 * k, (y + 90) * k);
  g.textAlign = "left"; const fs = fit(g, txt, 70, 700, k); g.font = `900 ${fs * k}px ${ff}`; g.lineJoin = "round"; g.lineWidth = 12 * k;
  g.strokeText(txt, x + 185 * k, (y + 90) * k); g.fillStyle = "#ffffff"; g.fillText(txt, x + 185 * k, (y + 90) * k); g.restore();
};
// small "episode" badge, top-left
const badge = (txt) => (g, w) => { const k = w / 1080; g.save(); g.font = `900 ${30 * k}px ${ff}`; const tw = g.measureText(txt).width + 40 * k;
  g.fillStyle = "rgba(10,8,14,.72)"; g.beginPath(); g.roundRect(40 * k, 60 * k, tw, 54 * k, 27 * k); g.fill(); g.fillStyle = "#ffd86a"; g.textBaseline = "middle"; g.fillText(txt, 60 * k, 88 * k); g.restore(); };
const both = (...a) => (g, w, h, s) => a.forEach((x) => x && x(g, w, h, s));
function canvasTex(THREE, w, h, draw) {
  const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
// phone screen with one message bubble
const phoneTex = (THREE, head, headCol, time, lines, txtCol = "#1d1622", photo = null) => canvasTex(THREE, 700, 1080, (c) => {
  c.fillStyle = "#23262f"; c.fillRect(0, 0, 700, 1080); c.fillStyle = "#dfe8f4"; c.fillRect(34, 34, 632, 1012);
  c.fillStyle = headCol; c.fillRect(34, 34, 632, 170); c.fillStyle = "#ffffff"; c.textAlign = "center"; c.font = `900 56px ${ff}`; c.fillText(head, 350, 140);
  c.fillStyle = "#7a8494"; c.font = `800 42px ${ff}`; c.fillText(time, 350, 280);
  let y = 330; if (photo) { photo(c, 120, y, 460, 300); y += 330; }
  const n = lines.length, H = 70 + n * 78;
  c.fillStyle = "#ffffff"; c.strokeStyle = "#1d1622"; c.lineWidth = 8; c.beginPath(); c.roundRect(64, y, 572, H, 40); c.fill(); c.stroke();
  c.fillStyle = txtCol; lines.forEach((l, i) => { let s = 60; c.font = `900 ${s}px ${ff}`; while (c.measureText(l).width > 520 && s > 30) { s -= 2; c.font = `900 ${s}px ${ff}`; } c.fillText(l, 350, y + 92 + i * 78); });
});
const COMMENT = "COMMENT A OR B!";
