// Drawing engine: a 720-unit-high stage, cached ink-and-screentone sprites, weather and type.
const H = 720;
let W = 1280;                       // stage width in units; changes with the viewer's screen
const INK = '#08090c', PAPER = '#ece8df', RED = '#e0202c';
const TAU = Math.PI * 2;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, k) => a + (b - a) * k;
const prog = (t, a, b) => clamp((t - a) / (b - a));
const easeOut = k => 1 - Math.pow(1 - k, 3);
const easeIn = k => k * k * k;
const easeIO = k => k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
const back = k => 1 + 2.7 * Math.pow(k - 1, 3) + 1.7 * Math.pow(k - 1, 2);
const hash = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

const mk = (w, h) => { const c = document.createElement('canvas'); c.width = Math.ceil(w); c.height = Math.ceil(h); return c; };
const paths = new Map();
const pth = d => { let p = paths.get(d); if (!p) paths.set(d, p = new Path2D(d)); return p; };
const F = (g, d, c) => { g.fillStyle = c; g.fill(pth(d)); };
const S = (g, d, c = INK, w = 4) => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = g.lineJoin = 'round'; g.stroke(pth(d)); };
const FS = (g, d, c, w = 4) => { F(g, d, c); S(g, d, INK, w); };
const clipTo = (g, d, fn) => { g.save(); g.clip(pth(d)); fn(); g.restore(); };
const circ = (g, x, y, r, c) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); };
const ell = (g, x, y, rx, ry, c, rot = 0) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, TAU); g.fill(); };
const rect = (g, x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
const poly = (g, pts, c) => { g.fillStyle = c; g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); g.fill(); };
const line = (g, x1, y1, x2, y2, c, w) => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); };
const vgrad = (g, y0, y1, ...cs) => { const q = g.createLinearGradient(0, y0, 0, y1); cs.forEach((c, i) => q.addColorStop(i / (cs.length - 1), c)); return q; };
const glow = (g, x, y, r, c, a = 1) => { // soft light without filters
  g.save(); g.globalAlpha *= a; const q = g.createRadialGradient(x, y, 0, x, y, r);
  q.addColorStop(0, c); q.addColorStop(1, c.length === 7 ? c + '00' : 'transparent'); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); g.restore();
};
const at = (g, x, y, s, fn, rot = 0, flip = 1) => { g.save(); g.translate(x, y); if (rot) g.rotate(rot); g.scale(s * flip, s); fn(g); g.restore(); };

// Manga screentone: dots that swell from left to right, laid over every sprite's shadow side.
const TONE = (() => {
  const c = mk(700, 900), g = c.getContext('2d', { willReadFrequently: true }); g.fillStyle = INK;
  for (let y = 0, r = 0; y < 900; y += 6, r++) for (let x = (r % 2) * 5; x < 700; x += 10) {
    const k = clamp((x - 300) / 330); if (k > 0) { g.beginPath(); g.arc(x, y, .8 + k * 4.6, 0, TAU); g.fill(); }
  }
  return c;
})();
const DOTS = (() => { const c = mk(12, 12), g = c.getContext('2d'); circ(g, 3, 3, 1.7, '#000'); circ(g, 9, 9, 1.7, '#000'); return c; })();

const CPU = { willReadFrequently: true };   // build sprites in main memory: far quicker than stalling the GPU
const sprites = new Map(), BLANK = { c: mk(1, 1), x: 0, y: 0, w: 1, h: 1 };
const warm = { on: false, left: 0 };            // rehearsal mode: build upcoming sprites, one per frame
/* A sprite is drawn once, given an ink outline, screentone shade and a coloured rim light, then reused.
   box = [left, top, width, height] around the sprite's own origin. */
function sprite(key, box, draw, o = {}) {
  let s = sprites.get(key);
  if (s) { sprites.delete(key); sprites.set(key, s); return s; }
  if (warm.on && warm.left-- <= 0) return BLANK;
  const [x, y, w, h] = box, q = o.q || 1.35, pad = 10;
  const cw = (w + pad * 2) * q, ch = (h + pad * 2) * q;
  const a = mk(cw, ch), g = a.getContext('2d', CPU);
  const set = c => c.setTransform(q, 0, 0, q, (pad - x) * q, (pad - y) * q);
  set(g); draw(g); g.setTransform(1, 0, 0, 1, 0, 0);
  if (o.tone !== 0) { g.globalCompositeOperation = 'source-atop'; g.globalAlpha = o.tone ?? .72; g.drawImage(TONE, 0, 0, 700, 900, 0, 0, cw, ch * 1.02); g.globalAlpha = 1; const sh = g.createLinearGradient(cw * .3, 0, cw, ch * .5); sh.addColorStop(0, 'rgba(6,8,14,0)'); sh.addColorStop(1, `rgba(6,8,14,${(o.tone ?? .72) * .75})`); g.fillStyle = sh; g.fillRect(0, 0, cw, ch); const lo = g.createLinearGradient(0, ch * .5, 0, ch); lo.addColorStop(0, 'rgba(6,8,14,0)'); lo.addColorStop(1, `rgba(6,8,14,${(o.tone ?? .72) * .9})`); g.fillStyle = lo; g.fillRect(0, 0, cw, ch); }
  const flat = col => { const b = mk(cw, ch), k = b.getContext('2d', CPU); k.drawImage(a, 0, 0); k.globalCompositeOperation = 'source-in'; k.fillStyle = col; k.fillRect(0, 0, cw, ch); return b; };
  if (o.rim) {
    const b = flat(o.rim), k = b.getContext('2d'); k.globalCompositeOperation = 'destination-out';
    const d = (o.rimW || 5) * q; k.drawImage(a, -d, d * .55);
    g.globalCompositeOperation = 'source-atop'; g.drawImage(b, 0, 0);
  }
  const out = mk(cw, ch), z = out.getContext('2d', CPU), ink = flat(o.line || INK), lw = (o.lw ?? 4) * q;
  if (lw) for (let i = 0; i < 8; i++) z.drawImage(ink, Math.cos(i / 8 * TAU) * lw, Math.sin(i / 8 * TAU) * lw);
  z.drawImage(a, 0, 0);
  if (o.fade) { z.globalCompositeOperation = 'destination-out'; const v = z.createLinearGradient(0, ch * .74, 0, ch * .97); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, '#000'); z.fillStyle = v; z.fillRect(0, ch * .7, cw, ch); }
  s = { c: out, x: x - pad, y: y - pad, w: w + pad * 2, h: h + pad * 2 };
  sprites.set(key, s);
  if (sprites.size > 90) sprites.delete(sprites.keys().next().value);
  return s;
}
const stamp = (g, s) => g.drawImage(s.c, s.x, s.y, s.w, s.h);
const put = (g, s, x, y, k = 1, rot = 0, flip = 1) => at(g, x, y, k, () => stamp(g, s), rot, flip);

// Type
const DISP = '"Dela Gothic One","Arial Black",sans-serif', NUM = '"Saira Extra Condensed","Arial Narrow",sans-serif', SERIF = '"Shippori Mincho",Georgia,serif';
function txt(g, s, x, y, size, o = {}) {
  g.save(); const f = o.font || DISP, w = o.w || (f === NUM ? 800 : f === SERIF ? 800 : 400);
  const max = o.max || W - 48; g.font = `${w} ${size}px ${f}`;
  const m = g.measureText(s).width; if (m > max) { size *= max / m; g.font = `${w} ${size}px ${f}`; }
  g.textAlign = o.align || 'center'; g.textBaseline = o.base || 'alphabetic';
  g.translate(x, y); if (o.rot) g.rotate(o.rot); if (o.skew) g.transform(1, 0, o.skew, 1, 0, 0); if (o.scale) g.scale(o.scale, o.scale);
  g.globalAlpha *= o.a ?? 1;
  if (o.shadow) { g.fillStyle = o.shadow; g.fillText(s, size * .05, size * .06); }
  if (o.stroke) { g.lineJoin = 'round'; g.lineWidth = o.sw || size * .16; g.strokeStyle = o.stroke; g.strokeText(s, 0, 0); }
  g.fillStyle = o.c || PAPER; g.fillText(s, 0, 0); g.restore();
  return Math.min(m, max);
}
// A title that slams in, holds, then goes.
function slam(g, s, x, y, size, t, a, b, o = {}) {
  if (t < a || t > b) return; const k = prog(t, a, a + .22);
  txt(g, s, x, y, size, { ...o, scale: calm ? 1 : lerp(2.4, 1, easeOut(k)), a: Math.min(k * 1.6, prog(b, t, t + .3) > 0 ? clamp((b - t) / .25) : 0, 1) });
}
// Red rubber stamp, used to correct unreliable people.
function stampText(g, s, x, y, size, t, a, o = {}) {
  if (t < a) return; const k = easeOut(prog(t, a, a + .16)), c = o.c || RED;
  g.save(); g.translate(x, y); g.rotate(o.rot ?? -.09); const z = lerp(2, 1, k); g.scale(z, z); g.globalAlpha *= k;
  g.font = `400 ${size}px ${DISP}`; let m = g.measureText(s).width; const max = o.max || W - 90; if (m > max) { size *= max / m; m = max; g.font = `400 ${size}px ${DISP}`; }
  g.fillStyle = INK; g.fillRect(-m / 2 - size * .45, -size * .95, m + size * .9, size * 1.42);
  g.strokeStyle = c; g.lineWidth = size * .09; g.strokeRect(-m / 2 - size * .32, -size * .84, m + size * .64, size * 1.2);
  g.fillStyle = c; g.textAlign = 'center'; g.fillText(s, 0, 0); g.restore();
}

// Weather
function rain(g, t, n = 160, o = {}) {
  const sp = o.speed || 1500, sl = o.slant ?? -.22, c = o.c || 'rgba(205,220,240,.38)';
  g.strokeStyle = c; g.lineWidth = o.w || 1.6; g.beginPath();
  for (let i = 0; i < n; i++) {
    const d = .5 + hash(i) * .8, L = 34 * d, y = (hash(i + 500) * 900 + t * sp * d) % 860 - 70, x = ((hash(i + 900) * (W + 400) + y * sl * 1) % (W + 400) + W + 400) % (W + 400) - 200;
    g.moveTo(x, y); g.lineTo(x + sl * L, y + L);
  } g.stroke();
}
function splashes(g, t, y0, y1, n = 40) {
  g.strokeStyle = 'rgba(215,228,245,.4)'; g.lineWidth = 1.4;
  for (let i = 0; i < n; i++) { const ph = (t * 2.2 + hash(i)) % 1, j = Math.floor(t * 2.2 + hash(i)), x = hash(i * 7 + j) * W, y = lerp(y0, y1, hash(i * 3 + j)); g.globalAlpha = 1 - ph; g.beginPath(); g.ellipse(x, y, 3 + ph * 16, 1 + ph * 4, 0, 0, TAU); g.stroke(); } g.globalAlpha = 1;
}
function snow(g, t, n = 150, wind = -120, c = '#fff') {
  g.fillStyle = c; g.beginPath();
  for (let i = 0; i < n; i++) { const d = .4 + hash(i) * 1.1, y = (hash(i + 40) * 800 + t * 150 * d) % 780 - 30, x = (((hash(i + 80) * (W + 200) + t * wind * d + Math.sin(t * 1.4 + i) * 22) % (W + 200)) + W + 200) % (W + 200) - 100; g.moveTo(x, y); g.arc(x, y, 1.6 + d * 2.6, 0, TAU); } g.fill();
}
function petals(g, t, n = 36, c = '#ff9fc0') {
  for (let i = 0; i < n; i++) { const d = .5 + hash(i), y = (hash(i + 9) * 800 + t * 90 * d) % 780 - 30, x = (((hash(i + 3) * W * 1.2 - t * 70 * d) % (W * 1.2)) + W * 1.2) % (W * 1.2) - 60; at(g, x, y, d, () => ell(g, 0, 0, 9, 5, c), t * 2 * d + i); }
}
function leaves(g, t, n = 30, c = '#c9772c') { petals(g, t * 1.8, n, c); }
function fog(g, t, y, h, c = '#9aa6b4', a = .28) {
  g.save(); g.globalAlpha = a;
  for (let i = 0; i < 6; i++) { const x = ((i * 330 + t * (18 + i * 6)) % (W + 700)) - 350; glow(g, x, y + (i % 3) * h * .3, 300, c, .9); } g.restore();
}
function bolt(g, x, y0, y1, seed, c = '#fff', w = 5) {
  g.strokeStyle = c; g.lineWidth = w; g.lineJoin = 'miter'; g.beginPath(); g.moveTo(x, y0); let px = x;
  for (let i = 1; i <= 9; i++) { px += (hash(seed + i) - .5) * 90; g.lineTo(px, lerp(y0, y1, i / 9)); if (i === 4) { g.moveTo(px, lerp(y0, y1, i / 9)); g.lineTo(px + 80, lerp(y0, y1, .62)); g.moveTo(px, lerp(y0, y1, i / 9)); } } g.stroke();
}
// Single soft flash; kept slow and dim enough to be safe for photosensitive viewers.
function flash(g, t, a, c = '#dfe9ff', peak = .7) { if (t < a || t > a + .5) return; g.save(); g.globalAlpha = (calm ? .2 : peak) * (1 - (t - a) / .5); rect(g, -50, -50, W + 100, H + 100, c); g.restore(); }
function speed(g, t, cx, cy, c = '#fff', a = .5, n = 60, r0 = 260) {
  g.save(); g.globalAlpha = a; g.fillStyle = c; const j = calm ? 0 : Math.floor(t * 14);
  for (let i = 0; i < n; i++) { const an = (i + hash(i + j) * .8) / n * TAU, r = r0 + hash(i * 3 + j) * 200, w = .004 + hash(i + j * 2) * .012; g.beginPath(); g.moveTo(cx + Math.cos(an) * r, cy + Math.sin(an) * r * .72); g.lineTo(cx + Math.cos(an - w) * 1500, cy + Math.sin(an - w) * 1500); g.lineTo(cx + Math.cos(an + w) * 1500, cy + Math.sin(an + w) * 1500); g.fill(); } g.restore();
}
function streaks(g, t, c = '#fff', a = .35, n = 34, v = 2600, y0 = 0, y1 = H) {
  g.save(); g.globalAlpha = a; g.fillStyle = c;
  for (let i = 0; i < n; i++) { const L = 160 + hash(i) * 420, x = W + 300 - ((t * v * (.6 + hash(i + 5)) + hash(i + 9) * 3000) % (W + 1100)); g.fillRect(x, lerp(y0, y1, hash(i + 20)), L, 1 + hash(i + 2) * 3); } g.restore();
}
const shake = (g, t, a, amp = 14, d = .5) => { if (calm || t < a || t > a + d) return; const k = 1 - (t - a) / d; g.translate(Math.sin(t * 71) * amp * k, Math.cos(t * 83) * amp * k); };

// Film finish
const GRAIN = (() => { const c = mk(256, 256), g = c.getContext('2d'), d = g.createImageData(256, 256); for (let i = 0; i < d.data.length; i += 4) { const v = Math.random() * 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 15; } g.putImageData(d, 0, 0); return c; })();
function finish(g, t) {
  const j = calm ? 0 : Math.floor(t * 12); g.save(); g.translate(-hash(j) * 200, -hash(j + 1) * 200); g.fillStyle = g.createPattern(GRAIN, 'repeat'); g.fillRect(0, 0, W + 260, H + 260); g.restore();
  const q = g.createRadialGradient(W / 2, H * .48, H * .5, W / 2, H * .5, Math.max(W, H) * .74); q.addColorStop(0, 'rgba(0,0,0,0)'); q.addColorStop(1, 'rgba(0,0,0,.55)'); g.fillStyle = q; g.fillRect(0, 0, W, H);
}
