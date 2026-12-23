// Football players, the horse, the three-wheeler and the places they meet.
const limb = (g, x1, y1, x2, y2, a, b, c) => { const n = Math.atan2(y2 - y1, x2 - x1) + Math.PI / 2, X = Math.cos(n), Y = Math.sin(n); g.fillStyle = c; g.beginPath(); g.moveTo(x1 + X * a, y1 + Y * a); g.lineTo(x2 + X * b, y2 + Y * b); g.arc(x2, y2, b, n, n + Math.PI, true); g.lineTo(x1 - X * a, y1 - Y * a); g.arc(x1, y1, a, n + Math.PI, n, true); g.fill(); };
const seg = (x, y, a, L) => [x + Math.sin(a) * L, y + Math.cos(a) * L]; // angle from straight down, + is forward
/* pose: lean, head, armA/armB [shoulder, elbow], legA/legB [hip, knee], ball: 'a' | 'b' */
function drawPlayer(g, T, p, num) {
  const hip = [0, 0], sh = [Math.sin(p.lean) * 92, -Math.cos(p.lean) * 92], pants = T.b === '#15120f' || T.b === '#17191d' ? T.b : drk(T.b, .92), skin = '#8a5a3c';
  const leg = (l, k) => { const [kx, ky] = seg(0, 0, l[0], 62), [fx, fy] = seg(kx, ky, l[0] - l[1], 60); const s = c => k ? c : drk(c.startsWith('rgb') ? '#777777' : c, .6);
    limb(g, 0, 0, kx, ky, 27, 19, k ? pants : drk(T.b, .5)); limb(g, kx, ky, fx, fy, 16, 9, k ? T.a : drk(T.a, .5)); const a = l[0] - l[1]; at(g, fx, fy, 1, () => FS(g, 'M-9,-8 L10,-8 L30,8 L30,15 L-10,15Z', '#15181d', 3), -a * .75); S(g, `M${kx - 12},${ky - 3} L${kx + 12},${ky - 3}`, INK, 3); };
  const arm = (r, k) => { const [ex, ey] = seg(sh[0], sh[1] + 12, r[0], 46), [hx, hy] = seg(ex, ey, r[0] + r[1], 44); limb(g, sh[0], sh[1] + 12, ex, ey, 20, 15, k ? T.a : drk(T.a, .5)); limb(g, ex, ey, hx, hy, 12, 8, k ? skin : drk(skin, .55)); circ(g, hx, hy, 11, k ? '#f2f2ee' : '#7c7f84'); if ((k ? 'a' : 'b') === p.ball) ball(g, hx + 8, hy - 2, .8, r[0] + r[1]); };
  arm(p.armB, 0); leg(p.legB, 0);
  at(g, 0, 0, 1, () => { const b = 'M-30,14 C-40,-30 -50,-70 -46,-96 C-34,-120 34,-120 48,-94 C48,-64 36,-28 30,14Z'; F(g, b, T.a); clipTo(g, b, () => { F(g, 'M10,-130 L70,-130 L70,30 L6,30Z', 'rgba(8,9,12,.4)'); rect(g, -60, 0, 120, 20, T.b); }); S(g, b, INK, 3.5); if (num) txt(g, String(num), -2, -28, 58, { font: NUM, c: '#fff', stroke: INK, sw: 5 }); }, p.lean);
  leg(p.legA, 1);
  at(g, sh[0] + Math.sin(p.lean) * 26, sh[1] - Math.cos(p.lean) * 30, 1, () => helmet(g, T), p.head ?? p.lean * .4);
  arm(p.armA, 1); ell(g, sh[0], sh[1] + 6, 27, 20, T.a, p.lean); S(g, `M${sh[0] - 20},${sh[1] + 20} Q${sh[0]},${sh[1] + 30} ${sh[0] + 22},${sh[1] + 18}`, T.b, 6);
}
function helmet(g, T) { const h = 'M-34,8 C-42,-40 -10,-52 10,-46 C34,-40 40,-18 38,-6 L14,-6 L12,18 L-22,22Z'; F(g, 'M8,-8 L34,-8 L28,24 L6,24Z', '#7b4f34'); F(g, h, T.a); clipTo(g, h, () => { F(g, 'M-6,-60 L8,-60 L4,-20 L-34,20 L-46,10Z', T.b); ell(g, -8, -34, 14, 6, 'rgba(255,255,255,.5)', -.5); }); S(g, h, INK, 3.5); S(g, 'M14,2 L44,4 L40,28 L8,24 M42,14 L12,13 M30,3 L28,26', INK, 7); S(g, 'M14,2 L44,4 L40,28 L8,24 M42,14 L12,13 M30,3 L28,26', '#c9ced6', 3); }
function ball(g, x, y, s = 1, r = 0) { at(g, x, y, s, () => { const b = 'M-28,0 C-14,-20 14,-20 28,0 C14,20 -14,20 -28,0Z'; FS(g, b, '#8a4a22', 3.5); clipTo(g, b, () => F(g, 'M-30,2 L30,2 L30,24 L-30,24Z', 'rgba(8,9,12,.4)')); S(g, 'M-11,-4 L11,-4 M-7,-8 L-7,0 M0,-8 L0,0 M7,-8 L7,0', '#f4f0e6', 2.6); }, r); }
const POSE = {
  run: f => { const a = f * TAU, L = q => [Math.sin(q) * .95 + .15, .35 + Math.max(0, Math.cos(q)) * 1.35], A = q => [Math.sin(q) * .9, 1.4]; return { lean: .32, legA: L(a), legB: L(a + Math.PI), armA: A(a + Math.PI), armB: [.7, 1.7], ball: 'b' }; },
  chase: f => ({ ...POSE.run(f), lean: .5, armA: [1.5 + Math.sin(f * TAU) * .2, .25], armB: [1.75, .1], ball: 0 }),
  dive: () => ({ lean: 1.42, head: .7, legA: [-1.35, .25], legB: [-1.6, .5], armA: [1.75, .05], armB: [1.95, .05], ball: 'a' }),
  tackle: () => ({ lean: 1.05, head: .5, legA: [-.75, .35], legB: [-.1, .9], armA: [1.45, .5], armB: [1.7, .3] }),
  throw: () => ({ lean: -.12, head: 0, legA: [.55, .25], legB: [-.5, .35], armA: [-2.4, -.9], armB: [1.4, .3], ball: 'a' }),
  stand: () => ({ lean: .02, head: 0, legA: [.18, .05], legB: [-.18, .05], armA: [.12, .3], armB: [-.1, .3] }),
  down: () => ({ lean: .75, head: 1.0, legA: [1.2, 2.5], legB: [-.1, 1.55], armA: [.5, .3], armB: [.9, .2] }),
  clash: () => ({ lean: .72, head: .3, legA: [.6, .8], legB: [-.7, .4], armA: [1.35, .6], armB: [1.2, .9] }),
  cheer: () => ({ lean: 0, head: -.1, legA: [.25, .1], legB: [-.25, .1], armA: [2.7, .2], armB: [-2.7, -.2], ball: 'a' })
};
function player(g, id, pose, f, x, y, s, o = {}) {
  const n = 10, k = Math.floor((((f % 1) + 1) % 1) * n), T = TEAM[id], num = o.num || '';
  const sp = sprite(`p${id}${pose}${k}${num}${o.sil || ''}`, [-190, -200, 380, 340], q => drawPlayer(q, T, POSE[pose](k / n), num), { rim: o.sil || '#dfe8f5', rimW: 3, q: 1, lw: 3, tone: o.sil ? 1 : .5 });
  put(g, sp, x, y, s, o.rot || 0, o.flip ? -1 : 1);
}

// The horse, facing right. f is the gallop phase; origin is mid-body.
function drawHorse(g, f, o = {}) {
  const c = '#4a2f22', dk = '#2a1912', a = f * TAU, st = o.stand;
  const leg = (x, y, ph, hind, near) => {
    const s = st ? 0 : Math.sin(a + ph), b = st ? .04 : Math.max(0, Math.cos(a + ph)), up = hind ? -.1 + s * .85 : .1 + s * .95, col = near ? c : dk;
    const [kx, ky] = seg(x, y, up, 62), lo = hind ? up - .25 - b * 1.1 : up - b * 1.6, [fx, fy] = seg(kx, ky, st ? up - .02 : lo, 66); limb(g, x, y, kx, ky, hind ? 28 : 21, 11, col); limb(g, kx, ky, fx, fy, 10, 6.5, col); at(g, fx, fy, 1, () => FS(g, 'M-9,-8 L8,-8 L13,9 L-10,9Z', '#0f0c0a', 2), -(st ? 0 : lo) * .8);
  };
  leg(-92, 26, 2.6, 1, 0); leg(84, 30, .5, 0, 0);
  const tw = st ? 0 : Math.sin(a) * 14; F(g, `M-128,-26 C-180,${-50 + tw} -210,${-10 + tw} -236,${20 - tw} C-200,${20 - tw} -190,${40} -196,${70 - tw} C-160,40 -140,20 -122,4Z`, '#150d09');
  const b = 'M-132,-18 C-128,-62 -70,-62 -20,-50 C30,-44 60,-62 96,-52 C132,-36 128,24 96,44 C40,54 0,34 -40,38 C-90,58 -134,36 -132,-18Z'; F(g, b, c); clipTo(g, b, () => { F(g, 'M-140,10 C-60,20 40,4 140,20 L140,80 L-140,80Z', dk); ell(g, -84, -36, 34, 12, 'rgba(255,220,190,.22)', -.1); });
  const nb = st ? 0 : Math.sin(a + 1) * .1; at(g, 92, -24, 1, () => { const n = 'M-34,30 C-22,-20 6,-70 44,-112 L84,-92 C64,-50 52,0 34,42Z'; F(g, n, c); clipTo(g, n, () => F(g, 'M30,60 L48,-20 L90,-100 L110,-40 L60,70Z', dk));
    const h = 'M36,-108 C44,-138 66,-142 78,-130 L132,-76 C142,-62 132,-46 116,-50 L74,-74 C60,-76 44,-84 36,-108Z'; F(g, h, c); clipTo(g, h, () => F(g, 'M60,-70 L140,-74 L140,-30 L60,-40Z', dk)); F(g, 'M84,-124 L128,-78 L118,-74 L78,-116Z', '#ece4d6'); FS(g, 'M54,-132 L56,-162 L72,-134Z', c, 2); circ(g, 84, -108, 5.5, '#0a0807'); circ(g, 86, -110, 1.8, '#fff'); circ(g, 126, -64, 3.4, '#0a0807');
    const m = st ? 0 : 16; F(g, `M50,-140 C20,-120 -10,-70 -30,0 C${-52 - m},-10 ${-46 - m},-50 ${-20 - m},-76 C${-26 - m},-100 10,-130 50,-140Z`, '#150d09'); S(g, 'M118,-56 L70,-92 L58,-126 M70,-92 L64,-70', '#2f6fd6', 5); S(g, 'M112,-54 C60,-20 0,-40 -30,-58', '#2f6fd6', 4); }, nb);
  leg(-86, 22, 2.0, 1, 1); leg(90, 28, 0, 0, 1);
  F(g, 'M-46,-58 L34,-54 L30,-4 L-40,-6Z', '#f2f4f8'); txt(g, '10', -6, -16, 42, { font: NUM, c: '#2f6fd6' }); F(g, 'M-34,-68 C-10,-56 12,-58 24,-66 L20,-50 L-30,-52Z', '#15181d');
  if (o.jockey !== 0) drawJockey(g, st, o.arm);
}
function drawJockey(g, st, arm) { // tiny, crouched
  at(g, -2, -66, .86, () => {
    limb(g, -6, -4, 22, 18, 10, 8, '#f2f4f8'); limb(g, 22, 18, 2, 44, 7, 6, '#17191d'); FS(g, 'M-6,40 L16,40 L18,48 L-6,48Z', '#0f0c0a', 2);
    const b = st ? 'M-16,2 C-18,-30 -10,-52 6,-54 C22,-50 20,-20 12,4Z' : 'M-18,2 C-14,-30 6,-46 34,-44 C40,-30 20,-8 8,6Z'; FS(g, b, '#f2f4f8', 3); clipTo(g, b, () => { for (let i = 0; i < 9; i++) poly(g, [[-14 + (i % 3) * 18, -46 + (i / 3 | 0) * 18], [-6 + (i % 3) * 18, -37 + (i / 3 | 0) * 18], [-14 + (i % 3) * 18, -28 + (i / 3 | 0) * 18], [-22 + (i % 3) * 18, -37 + (i / 3 | 0) * 18]], '#2f6fd6'); });
    const hx = st ? 6 : 42, hy = st ? -76 : -62;
    if (arm) { limb(g, hx - 22, hy + 30, hx - 40, hy - 6, 6, 5, '#f2f4f8'); S(g, `M${hx - 40},${hy - 8} L${hx - 52},${hy - 40}`, '#dfe9f4', 5); } else limb(g, hx - 14, hy + 28, hx + 18, hy + 38, 6, 5, '#f2f4f8');
    at(g, hx, hy, .27, () => { face(g, '#f1c9ab', { mouth: 'grim', eyes: { round: true, tilt: 4, bw: 9 } }); const c = 'M-88,-26 C-98,-130 -48,-150 0,-150 C48,-150 98,-130 88,-26Z'; FS(g, c, '#2f6fd6', 9); F(g, 'M-26,-146 L10,-146 L4,-30 L-44,-30Z', '#f2f4f8'); FS(g, 'M10,-40 C60,-52 120,-36 134,-20 L20,-14Z', '#16336b', 7); });
  });
}
function horse(g, f, x, y, s, o = {}) { const n = 12, k = o.stand ? 0 : Math.floor((((f % 1) + 1) % 1) * n); put(g, sprite(`h${k}${JSON.stringify(o)}`, [-250, -210, 500, 390], q => drawHorse(q, k / n, o), { rim: o.rim || '#cfe0f5', rimW: 4, q: 1.3, lw: 3, tone: .45 }), x, y, s, o.stand ? 0 : Math.sin(f * TAU) * .035); }

// Tommy's yellow three-wheeler, facing right, with cargo.
function van(g, t, x, y, s, o = {}) {
  const sp = sprite('van' + (o.cargo || ''), [-240, -190, 490, 320], q => {
    const b = 'M-196,56 L-200,-70 C-198,-96 -186,-104 -160,-104 L62,-104 C84,-102 96,-92 108,-66 L128,-30 C170,-26 196,-14 204,14 L206,56Z';
    if (o.cargo) { at(q, -128, -118, .62, () => bustOn(q, 'tommy', 'NIX')); at(q, -28, -118, .62, () => bustOn(q, 'tommy', 'JEANTY')); }
    F(q, b, '#ffc31f'); clipTo(q, b, () => { rect(q, -220, 20, 440, 50, '#c47f05'); F(q, 'M-200,-104 L70,-104 L76,-94 L-200,-94Z', '#ffe58a'); }); S(q, b, INK, 5);
    const w = 'M44,-86 L68,-86 C80,-82 90,-62 102,-34 L44,-34Z'; FS(q, w, '#1f2a36', 4); clipTo(q, w, () => { F(q, 'M56,-90 L70,-90 L56,-30 L44,-30Z', 'rgba(255,255,255,.35)'); at(q, 70, -46, .16, () => DRAW.tommy(q, { mouth: 'grin' })); });
    S(q, 'M36,-96 L36,50 M112,-26 L112,40', INK, 3.4); S(q, 'M46,-14 L62,-14', INK, 5);
    txt(q, "TOMMY'S", -84, -34, 32, { c: INK }); txt(q, 'INDEPENDENT TRADING', -84, -6, 24, { font: NUM, c: INK, max: 200 }); txt(q, 'PITTSBURGH · CLEVELAND · ANYWHERE', -84, 14, 15, { font: NUM, c: INK, max: 210 });
    circ(q, 190, 8, 13, '#fff6cf'); circ(q, 190, 8, 13, 'rgba(255,240,170,.8)'); FS(q, 'M120,46 L214,46 L214,60 L120,60Z', '#23272d', 4); FS(q, 'M-206,46 L-150,46 L-150,60 L-206,60Z', '#23272d', 4);
  }, { rim: '#fff3c0', rimW: 4, q: 1.4, tone: .5 });
  at(g, x, y + (calm ? 0 : Math.sin(t * 26) * 2.4), s, () => { stamp(g, sp); for (const wx of [-128, 150]) at(g, wx, 62, 1, () => { circ(g, 0, 0, 32, INK); circ(g, 0, 0, 17, '#cbd2da'); for (let i = 0; i < 4; i++) S(g, 'M0,0 L0,-14', INK, 4), g.rotate(TAU / 4); }, t * 14); glow(g, 260, 8, 150, '#ffedaa', .5); }, o.rot || 0);
}
function bustOn(g, id, label) { const T = TEAM[id]; at(g, 0, 0, 1, () => { FS(g, 'M-64,60 C-70,6 -40,-16 0,-16 C40,-16 70,6 64,60Z', T.a, 5); at(g, 0, -38, 1.35, () => helmet(g, T)); txt(g, label, 0, 30, 34, { font: NUM, c: INK, max: 118 }); }); }

// George, full length and as small as we can get away with.
function georgeSmall(g, x, y, s, t, o = {}) {
  const v = { mouth: 'grim', ...o }; delete v.flip;
  put(g, sprite('gs' + JSON.stringify(v), [-90, -270, 180, 300], q => {
    limb(q, -14, -92, -18, -34, 14, 9, '#f2f4f8'); limb(q, 14, -92, 18, -34, 14, 9, '#d5dae3'); FS(q, 'M-32,-46 L-8,-46 L-8,-8 L-38,-8 C-38,-18 -32,-20 -32,-24Z M8,-46 L32,-46 L32,-24 C32,-20 38,-18 38,-8 L8,-8Z', '#17191d', 3);
    at(q, 0, -196, .42, () => DRAW.george(q, { ...v, scalpel: v.scalpel ?? 0 })); FS(q, 'M-34,-100 L34,-100 L32,-84 L-32,-84Z', '#16336b', 3);
  }, { rim: TEAM.george.a, rimW: 3, q: 1.6, lw: 3, tone: .5 }), x, y + (calm ? 0 : Math.sin(t * 2) * 1), s, 0, o.flip ? -1 : 1);
}
function teabag(g, x, y, s, t, wet) { at(g, x, y, s, () => { S(g, 'M0,-150 Q14,-90 0,-56', '#f2eee2', 3); FS(g, 'M-22,-184 L22,-184 L22,-148 L-22,-148Z', '#c8202c', 3); txt(g, 'TEA', 0, -159, 18, { c: '#fff' }); const b = 'M-46,-40 L-30,-58 L30,-58 L46,-40 L48,58 L-48,58Z'; F(g, b, wet ? '#8a6238' : '#e8dcc0'); clipTo(g, b, () => { ell(g, 0, 40, 44, 42, '#5b3a1c'); for (let i = 0; i < 24; i++) circ(g, hash(i) * 80 - 40, 10 + hash(i + 40) * 46, 2.4, '#2d1a0b'); rect(g, 12, -60, 50, 130, 'rgba(8,9,12,.35)'); }); S(g, b, INK, 4.6); S(g, 'M-40,-40 L40,-40', 'rgba(8,9,12,.5)', 3); }, calm ? 0 : Math.sin(t * 1.6) * .12); }

// Places
function sky(g, a, b, c) { g.fillStyle = vgrad(g, 0, H, a, b, c || b); g.fillRect(-60, -60, W + 120, H + 120); }
function skyline(g, y, h, c, seed = 1, off = 0, lit = 0) {
  const step = 74, first = Math.floor(off / step) - 1; g.fillStyle = c;
  for (let i = first; i < first + W / step + 4; i++) { const r = hash(i + seed * 50), x = i * step - off, bh = h * (.35 + r * .75), w = step * (.8 + hash(i + seed) * .5); g.fillStyle = c; g.fillRect(x, y - bh, w, bh + 300); if (r > .7) g.fillRect(x + w * .45, y - bh - 40 * r, 4, 50); if (lit) for (let k = 0; k < 10; k++) if (hash(i * 13 + k + seed) > .62) rect(g, x + 10 + (k % 3) * 18, y - bh + 16 + (k / 3 | 0) * 30, 8, 13, `rgba(255,225,150,${lit})`); }
}
function floodlights(g, t, y = 60, c = '#eaf2ff') { for (const s of [0, 1]) { const x = s ? W - 90 : 90, d = s ? -1 : 1; glow(g, x, y, 260, c, .55); poly(g, [[x - 40, y], [x + 40, y], [x + d * 620, H + 60], [x + d * 160, H + 60]], 'rgba(220,232,255,.07)'); rect(g, x - 5, y, 10, H, '#0b0d11'); rect(g, x - 52, y - 26, 104, 52, '#15181e'); for (let i = 0; i < 8; i++) circ(g, x - 39 + (i % 4) * 26, y - 13 + (i / 4 | 0) * 26, 9, '#fff'); } }
function crowd(g, y0, y1, t, c = '#12151b') { rect(g, -60, y0, W + 120, y1 - y0, '#0c0e13'); for (let r = 0; r < 6; r++) { const y = lerp(y0 + 14, y1, r / 6); g.fillStyle = r % 2 ? c : '#1b1f27'; g.beginPath(); for (let x = -20 + (r % 2) * 12; x < W + 20; x += 24) { const b = calm ? 0 : Math.max(0, Math.sin(t * 3 + hash(x + r) * 20)) * 5; g.moveTo(x + 9, y - b); g.arc(x, y - b, 9, 0, TAU); g.rect(x - 12, y + 6 - b, 24, 24); } g.fill(); } for (let i = 0; i < 5; i++) { const j = Math.floor(t * 3 + i * .37); if (hash(j + i * 9) > .6) circ(g, hash(j * 3 + i) * W, lerp(y0, y1, hash(j + 7)), 3, '#fff'); } }
function pitch(g, y, c1 = '#1e2a24', c2 = '#121a17', off = 0, ln = 'rgba(236,232,223,.5)') {
  g.fillStyle = vgrad(g, y, H, c1, c2); g.fillRect(-60, y, W + 120, H - y + 60); const cx = W / 2; g.strokeStyle = ln; g.lineWidth = 3; g.beginPath();
  const step = 150, o = ((off % step) + step) % step; for (let i = -10; i < 12; i++) { const x = i * step - o; g.moveTo(cx + x * .55, y); g.lineTo(cx + x * 1.9, H + 60); } g.stroke(); line(g, -60, y, W + 60, y, ln, 4);
}
function wetGround(g, y, c1, c2) { g.fillStyle = vgrad(g, y, H, c1, c2); g.fillRect(-60, y, W + 120, H - y + 60); g.globalAlpha = .12; for (let i = 0; i < 14; i++) rect(g, hash(i) * W, y + hash(i + 3) * (H - y), 60 + hash(i + 6) * 240, 3, '#dbe7f7'); g.globalAlpha = 1; }
/* The stadium with its playoff gate. k = how far shut (0 open, 1 closed). */
function gate(g, x, y, s, k, t, o = {}) {
  at(g, x, y, s, () => {
    F(g, 'M-560,0 C-560,-230 -420,-330 0,-350 C420,-330 560,-230 560,0Z', '#171b23'); for (let i = -5; i <= 5; i++) if (Math.abs(i) > 1) { FS(g, `M${i * 92 - 26},0 L${i * 92 - 26},-130 Q${i * 92},-170 ${i * 92 + 26},-130 L${i * 92 + 26},0Z`, '#0c0f14', 4); } rect(g, -540, -196, 1080, 7, '#2c333f');
    FS(g, 'M-156,0 L-156,-226 L156,-226 L156,0Z', '#2b313c', 6); g.save(); g.beginPath(); g.rect(-126, -196, 252, 196); g.clip();
    g.fillStyle = vgrad(g, -196, 0, '#fff4cf', '#ffc65a'); g.fillRect(-126, -196, 252, 196); for (let i = 0; i < 4; i++) at(g, -84 + i * 56, 0, .34, () => { F(g, 'M-50,0 C-56,-120 -40,-150 0,-150 C40,-150 56,-120 50,0Z', 'rgba(60,30,8,.75)'); circ(g, 0, -190, 36, 'rgba(60,30,8,.75)'); });
    const d = 126 * k; for (const q of [-1, 1]) { g.save(); g.scale(q, 1); rect(g, 126 - d, -196, 130, 196, '#1d222b'); for (let i = 0; i < 5; i++) rect(g, 126 - d + 6 + i * 25, -196, 10, 196, '#454e5d'); rect(g, 126 - d, -110, 130, 14, '#5a6474'); g.restore(); } g.restore();
    if (k < .98) glow(g, 0, -90, 420, '#ffcf6a', .5 * (1 - k)); FS(g, 'M-172,-226 L172,-226 L172,-290 L-172,-290Z', '#0b0d12', 5); const on = o.dark ? 0 : hash(Math.floor(t * 9)) > .04 || calm; txt(g, 'PLAYOFFS', 0, -243, 46, { c: on ? '#ffd873' : '#5d4a20', max: 310 }); if (on) glow(g, 0, -258, 200, '#ffcf5a', .3);
  });
}
function rock(g, t, light) { sky(g, '#0a0a0d', '#15100f', '#050506'); for (let l = 0; l < 3; l++) { g.fillStyle = ['#2a1c18', '#1b1210', '#0b0808'][l]; g.beginPath(); g.moveTo(-60, -60); for (let i = 0; i <= 16; i++) g.lineTo(-60 + i * (W + 120) / 16, 60 + l * -10 + hash(i + l * 20) * (190 - l * 50)); g.lineTo(W + 60, -60); g.fill(); g.beginPath(); g.moveTo(-60, H + 60); for (let i = 0; i <= 12; i++) g.lineTo(-60 + i * (W + 120) / 12, H - 40 + l * 26 - hash(i + 7 + l * 31) * 110); g.lineTo(W + 60, H + 60); g.fill(); } for (let i = 0; i < 26; i++) { const x = hash(i + 60) * W, y = hash(i + 90) * H, tw = .4 + .6 * Math.abs(Math.sin(t * 1.4 + i)); at(g, x, y, .5 + hash(i) * .8, () => { g.globalAlpha = tw; poly(g, [[0, -16], [8, 0], [0, 16], [-8, 0]], '#f0c35a'); g.globalAlpha = 1; }); } }
function brick(g, c1, c2) { rect(g, -60, -60, W + 120, H + 120, c1); g.strokeStyle = c2; g.lineWidth = 3; g.beginPath(); for (let y = 0, r = 0; y < H + 40; y += 34, r++) { g.moveTo(-20, y); g.lineTo(W + 20, y); for (let x = (r % 2) * 42 - 20; x < W + 40; x += 84) { g.moveTo(x, y); g.lineTo(x, y + 34); } } g.stroke(); }
function lamp(g, x, y, r, c = '#ffd98a') { rect(g, x - 5, y, 10, H, '#0a0b0e'); FS(g, `M${x - 34},${y + 4} L${x + 34},${y + 4} L${x + 20},${y - 28} L${x - 20},${y - 28}Z`, '#15181e', 4); poly(g, [[x - 28, y + 6], [x + 28, y + 6], [x + r, H + 60], [x - r, H + 60]], 'rgba(255,217,138,.1)'); glow(g, x, y + 16, 170, c, .8); }
/* Scoreboard strip: two teams, points counting up. */
function score(g, y, A, a, B, b, k = 1, o = {}) {
  const w = Math.min(W - 40, 860), x = W / 2 - w / 2, h = 84, n = v => (v * k).toFixed(2);
  rect(g, x, y, w, h, 'rgba(8,9,12,.92)'); rect(g, x, y, w / 2 - 34, 8, TEAM[A].a); rect(g, x + w / 2 + 34, y, w / 2 - 34, 8, TEAM[B].a);
  const nw = w > 700 ? .24 : .17, nm = Math.min(38, w * .052), pt = Math.min(62, w * .085); txt(g, TEAM[A].name, x + 18, y + 40, nm, { align: 'left', max: w * nw }); txt(g, TEAM[A].short, x + 18, y + 67, 22, { align: 'left', font: NUM, c: '#a9b2bf', w: 500, max: w * nw }); txt(g, TEAM[B].name, x + w - 18, y + 40, nm, { align: 'right', max: w * nw }); txt(g, TEAM[B].short, x + w - 18, y + 67, 22, { align: 'right', font: NUM, c: '#a9b2bf', w: 500, max: w * nw });
  txt(g, n(a), W / 2 - 46, y + 66, pt, { align: 'right', font: NUM, c: k === 1 && a < b ? '#8d95a1' : '#fff', max: w * .22 }); txt(g, n(b), W / 2 + 46, y + 66, pt, { align: 'left', font: NUM, c: k === 1 && b < a ? '#8d95a1' : '#fff', max: w * .22 }); txt(g, o.mid || 'W?', W / 2, y + 58, 30, { font: NUM, c: '#ffd873', max: 66 });
}
