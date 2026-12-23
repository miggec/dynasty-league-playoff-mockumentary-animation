/* Footballers and their kits. Emblems are simple hand-drawn marks. */
const TEAM = {
  phil: { n: 'Phil', c: 'Chargers', j: '#1c86d6', p: '#ffc21a', s: '#f4f4ee', k: '#ffc21a', h: '#f4f4ee', m: '#ffc21a', w: '#ffffff', city: 'LOS ANGELES' },
  nelms: { n: 'Nelms', c: '49ers', j: '#b3121d', p: '#c9a566', s: '#b3121d', k: '#c9a566', h: '#c9a566', m: '#8b8f98', w: '#ffffff', city: 'THE MINE' },
  ben: { n: 'Ben', c: 'Bengals', j: '#17130f', p: '#f3f0ea', s: '#17130f', k: '#f4581c', h: '#f4581c', m: '#17130f', w: '#f4581c', city: 'CINCINNATI' },
  tommy: { n: 'Tommy', c: 'Raiders', j: '#111215', p: '#b9bfc6', s: '#111215', k: '#b9bfc6', h: '#b9bfc6', m: '#4b4f57', w: '#d6dbe0', city: 'LAS VEGAS' },
  rosen: { n: 'Rosen', c: 'Patriots', j: '#12264d', p: '#bfc5cc', s: '#12264d', k: '#c8202f', h: '#bfc5cc', m: '#c8202f', w: '#ffffff', city: 'NEW ENGLAND' },
  fiely: { n: 'Fiely', c: 'Lions', j: '#1f7fc4', p: '#b4bcc4', s: '#1f7fc4', k: '#b4bcc4', h: '#b4bcc4', m: '#1f7fc4', w: '#ffffff', city: 'DETROIT' },
  okeefe: { n: "O'Keefe", c: 'Browns', j: '#4a2412', p: '#f3efe6', s: '#4a2412', k: '#fb5c18', h: '#fb5c18', m: '#d9d5cc', w: '#ffffff', city: 'CLEVELAND' },
  aaron: { n: 'Aaron', c: 'Bears', j: '#131d33', p: '#131d33', s: '#131d33', k: '#dc5412', h: '#131d33', m: '#dc5412', w: '#ffffff', city: 'CHICAGO' },
  miguel: { n: 'Miguel', c: 'Dolphins', j: '#0f9ba6', p: '#f3f3ef', s: '#f3f3ef', k: '#f8742a', h: '#f3f3ef', m: '#0f9ba6', w: '#ffffff', city: 'MIAMI' },
  george: { n: 'George', c: 'Bills', j: '#1744a0', p: '#f3f3ef', s: '#1744a0', k: '#d02334', h: '#f3f3ef', m: '#1744a0', w: '#ffffff', city: 'BUFFALO' }
};
const shade = (c, k) => { const q = C(c).convertLinearToSRGB(), f = v => Math.round(clamp(k > 0 ? v + (1 - v) * k : v * (1 + k)) * 255); return `rgb(${f(q.r)},${f(q.g)},${f(q.b)})`; };
const pathFill = (g, c, ...p) => { g.fillStyle = c; g.beginPath(); p.forEach((q, i) => i ? q.length > 2 ? g.bezierCurveTo(...q) : g.lineTo(...q) : g.moveTo(...q)); g.closePath(); g.fill(); };
// emblem in a 100x100 box centred on 0,0; the nose of the helmet is towards +x
const EMB = {
  phil(g) { pathFill(g, '#1c86d6', [-52, 10], [-20, -34], [30, -30], [52, -4], [24, -12], [-14, -14], [-34, 12]); pathFill(g, '#ffc21a', [-46, 6], [-18, -28], [28, -25], [44, -9], [22, -17], [-16, -19], [-34, 6]); },
  nelms(g) { g.fillStyle = '#17130f'; g.beginPath(); g.ellipse(0, 0, 42, 27, 0, 0, TAU); g.fill(); g.fillStyle = '#b3121d'; g.beginPath(); g.ellipse(0, 0, 38, 23, 0, 0, TAU); g.fill(); g.fillStyle = '#fff'; g.font = '900 34px Arial Black,Arial'; g.textAlign = 'center'; g.fillText('SF', 0, 12); },
  ben() { }, okeefe() { },
  tommy(g) { pathFill(g, '#111215', [-30, -34], [30, -34], [30, 8], [22, 26, 10, 34, 0, 40], [-10, 34, -22, 26, -30, 8]); g.strokeStyle = '#eef1f4'; g.lineWidth = 3; g.stroke(); g.fillStyle = '#eef1f4'; g.beginPath(); g.arc(0, 2, 15, 0, TAU); g.fill(); g.fillStyle = '#b9bfc6'; g.beginPath(); g.arc(0, -3, 17, PI, 0); g.fill(); g.fillStyle = '#111215'; g.beginPath(); g.ellipse(-6, 3, 6, 5, 0, 0, TAU); g.fill(); g.fillRect(-16, -2, 32, 2.5); g.lineWidth = 3.5; g.beginPath(); g.moveTo(-24, -18); g.lineTo(24, 28); g.moveTo(24, -18); g.lineTo(-24, 28); g.stroke(); },
  rosen(g) { pathFill(g, '#12264d', [48, -8], [30, -24, 4, -26, -14, -20], [-34, -16, -46, -20, -54, -22], [-40, -4, -20, 4, 4, 4], [14, 14], [30, 12], [34, 2], [46, 2]); pathFill(g, '#c8202f', [-50, -6], [-24, 6, -6, 8, 8, 8], [14, 18], [-14, 20, -34, 10, -50, -6]); g.fillStyle = '#fff'; g.save(); g.translate(10, -10); g.beginPath(); for (let i = 0; i < 10; i++) { const a = i * PI / 5 - PI / 2, r = i % 2 ? 4 : 10; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.fill(); g.restore(); },
  fiely(g) { pathFill(g, '#1f7fc4', [46, -22], [34, -34], [14, -26], [0, -18, -18, -16, -34, -20], [-50, -34], [-42, -8], [-36, 6], [-46, 26], [-32, 24], [-22, 6], [0, 6], [12, 26], [26, 24], [20, 6], [30, -6], [48, -8]); g.fillStyle = '#fff'; g.beginPath(); g.arc(34, -20, 3, 0, TAU); g.fill(); },
  george(g) { pathFill(g, '#1744a0', [50, -6], [40, -24, 16, -30, -4, -22], [-28, -20, -42, -10, -48, 10], [-36, 0], [-34, 22], [-22, 22], [-16, 6], [8, 8], [14, 24], [26, 22], [26, 6], [44, 6]); pathFill(g, '#d02334', [-52, -4], [-24, -12, 0, -12, 30, -10], [30, -4], [0, -4, -24, -2, -52, 6]); },
  aaron(g) { g.strokeStyle = '#fff'; g.lineWidth = 23; g.beginPath(); g.ellipse(0, 0, 25, 28, 0, .7, TAU - .7); g.stroke(); g.strokeStyle = '#dc5412'; g.lineWidth = 15; g.beginPath(); g.ellipse(0, 0, 25, 28, 0, .74, TAU - .74); g.stroke(); },
  miguel(g) { g.fillStyle = '#f8742a'; g.beginPath(); g.arc(0, 0, 32, 0, TAU); g.fill(); pathFill(g, '#0f9ba6', [46, 8], [34, -20, 6, -32, -18, -20], [-32, -12, -36, 4, -48, 16], [-34, 14], [-30, 26], [-22, 10], [-6, -2, 10, 0, 22, 8], [30, 12]); pathFill(g, '#0f9ba6', [-2, -24], [-10, -40], [12, -28]); }
};
const creases = (g, x, y, w, h, n, s, c = 'rgba(0,0,0,.2)') => { g.strokeStyle = c; g.lineCap = 'round'; for (let i = 0; i < n; i++) { const a = x + rnd(s + i) * w, b = y + rnd(s + i + 40) * h, l = h * (.08 + rnd(s + i + 80) * .16); g.lineWidth = w * (.006 + .012 * rnd(i + s)); g.beginPath(); g.moveTo(a, b); g.quadraticCurveTo(a + (rnd(i + s + 9) - .5) * w * .1, b + l * .5, a + (rnd(i + s + 5) - .5) * w * .16, b + l); g.stroke(); } };
const SKIN = ['#8a5636', '#6d4029', '#c98d66', '#5a3322', '#a86d48', '#e0ab86'];
const kitCache = new Map();
function kit(team, num, S = 512, away, sk0) {
  const key = team + num + S + (away || '') + (sk0 || ''); if (kitCache.has(key)) return kitCache.get(key); const t = TEAM[team], c = canvas(S, S), g = c.getContext('2d'), J = away ? '#f3f3ef' : t.j, ink = away ? t.j : t.w, skin = sk0 || SKIN[num % SKIN.length], r = n => RG[n].map(v => v * S);
  { const [x, y, w, h] = r('torso'); g.fillStyle = J; g.fillRect(x, y, w, h); g.fillStyle = shade(J, -.25); g.fillRect(x, y, w, h * .035); // jersey, belt at v~.8
    creases(g, x, y + h * .3, w, h * .4, 34, num); g.fillStyle = shade(J, -.18); for (const u of [.25, .75]) g.fillRect(x + w * (u - .035), y + h * .24, w * .07, h * .54);
    g.fillStyle = t.p; g.fillRect(x, y + h * .755, w, h * .245); g.fillStyle = '#16161a'; g.fillRect(x, y + h * .755, w, h * .03); for (const u of [.25, .75]) { g.fillStyle = t.j === t.p ? t.k : t.j; g.fillRect(x + w * (u - .03), y + h * .785, w * .06, h * .22); g.fillStyle = t.k; g.fillRect(x + w * (u - .011), y + h * .785, w * .022, h * .22); }
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; for (const [u, v, k] of [[.5, .43, .23], [0, .42, .3], [1, .42, .3]]) { g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.translate(x + w * u, y + h * v); g.scale(.62, 1); g.font = `900 ${h * k}px "Saira Extra Condensed","Arial Black",sans-serif`; g.scale(1.75, 1); g.lineWidth = h * .03; g.strokeStyle = t.k === ink ? shade(J, -.4) : t.k; g.strokeText(num, 0, 0); g.fillStyle = ink; g.fillText(num, 0, 0); g.restore(); } }
  { const [x, y, w, h] = r('arm'), v = k => y + h * (k + .12) / 2.06; g.fillStyle = skin; g.fillRect(x, y, w, h); g.fillStyle = J; g.fillRect(x, y, w, v(.44) - y); g.fillStyle = t.k; g.fillRect(x, v(.26), w, h * .028); g.fillRect(x, v(.35), w, h * .028); if ((team === 'ben' || team === 'CIN')) { g.fillStyle = t.k; for (let i = 0; i < 7; i++) g.fillRect(x, v(.03 + i * .06), w * (.4 + rnd(i) * .5), h * .013); }
    if (num % 3 === 0) { g.fillStyle = num % 2 ? '#17171b' : '#efefea'; g.fillRect(x, v(.92), w, v(1.75) - v(.92)); } else { g.fillStyle = shade(skin, -.22); g.fillRect(x + w * .3, v(.55), w * .05, h * .16); g.fillRect(x + w * .68, v(.6), w * .04, h * .14); } g.fillStyle = '#efefea'; g.fillRect(x, v(1.76), w, h * .05); }
  { const [x, y, w, h] = r('leg'); g.fillStyle = t.p; g.fillRect(x, y, w, h * .56); for (const u of [.25, .75]) { g.fillStyle = t.j === t.p ? t.k : t.j; g.fillRect(x + w * (u - .05), y, w * .1, h * .54); g.fillStyle = t.k; g.fillRect(x + w * (u - .018), y, w * .036, h * .54); } creases(g, x, y, w, h * .5, 16, num + 3, 'rgba(20,20,50,.2)'); g.fillStyle = skin; g.fillRect(x, y + h * .53, w, h * .1); g.fillStyle = t.s === t.p ? shade(t.s, -.1) : t.s; g.fillRect(x, y + h * .6, w, h * .3); g.fillStyle = '#efefea'; g.fillRect(x, y + h * .82, w, h * .18); }
  { const [x, y, w, h] = r('helm'); g.fillStyle = t.h; g.fillRect(x, y, w, h); if ((team === 'ben' || team === 'CIN')) { g.fillStyle = '#17130f'; for (let i = 0; i < 9; i++) { const u = (i + .5) / 9; pathFill(g, '#17130f', [x + w * (u - .022), y], [x + w * (u + .02), y + h * .35], [x + w * (u - .004 + .03 * (i % 2)), y + h * (.62 + .2 * rnd(i))], [x + w * (u - .035), y + h * .3]); } } }
  { const [x, y, w, h] = r('helm'); g.fillStyle = t.k === t.h ? t.w : t.k; if (team !== 'ben') g.fillRect(x + w * .485, y, w * .03, h * .55), g.fillRect(x, y, w * .015, h), g.fillRect(x + w * .985, y, w * .015, h); for (const [u, f] of [[.27, 1], [.73, -1]]) { g.save(); g.translate(x + w * u, y + h * .46); g.scale(f * w * .0024, h * .0043); EMB[team](g); g.restore(); } }
  const sws = [skin, num % 4 ? '#efefea' : t.k, '#efefea', '#1b1b20', t.k, t.j, t.p, '#111']; sws.forEach((q, i) => { g.fillStyle = q; const [a, b] = swUV(i); g.fillRect((a - .0625) * S, (b - .03125) * S, .125 * S, .0625 * S); });
  const o = tex(c); kitCache.set(key, o); return o;
}
const helmGeo = (() => { const L = new Loft(), R = [[.155, .02], [.148, .06], [.125, .095], [.085, .122], [.03, .134], [-.02, .134], [-.06, .128], [-.1, .117], [-.128, .1]]; L.add(R.map(([y, r], i) => ({ c: [0, y, -.012], r: [r * .93, r * 1.08], v: i / 8 })), { rg: 'helm', seg: 28, cap: false, dbl: 1, skip: (i, u) => i >= 4 && Math.abs(u - .5) < (i > 5 ? .17 : .145) }); const g = L.geo(); g.scale(1.12, 1.12, 1.12); return g; })();
const tube = (pts, r, seg = 5, closed) => new T3.TubeGeometry(new T3.CatmullRomCurve3(pts.map(p => V(...p)), closed), pts.length * 4, r, seg, closed);
const merge = gs => { const p = [], n = [], u = [], ix = []; let b = 0; for (const g of gs) { p.push(...g.attributes.position.array); n.push(...g.attributes.normal.array); u.push(...g.attributes.uv.array); for (const i of g.index.array) ix.push(i + b); b += g.attributes.position.count; } const o = new T3.BufferGeometry(); o.setAttribute('position', new T3.Float32BufferAttribute(p, 3)); o.setAttribute('normal', new T3.Float32BufferAttribute(n, 3)); o.setAttribute('uv', new T3.Float32BufferAttribute(u, 2)); o.setIndex(ix); return o; };
const maskGeo = (() => { const arc = (y, z, w, d = 0) => tube([[-w, y + d, .045], [-w * .82, y, z - .035], [-w * .4, y, z], [0, y, z + .006], [w * .4, y, z], [w * .82, y, z - .035], [w, y + d, .045]], .0075); return merge([arc(-.018, .165, .128), arc(-.062, .172, .13, .012), arc(-.105, .166, .124, .02), ...[-.045, .045].map(x => tube([[x, -.012, .168], [x, -.06, .174], [x, -.108, .166]], .0065))]); })();
const eyeGeo = new T3.PlaneGeometry(.036, .012), faceGeo = new T3.SphereGeometry(.105, 16, 12);
const BUILD = { line: { pads: 1, bulk: 1.2, sh: .225, armR: 1.1, legR: 1.1 }, back: { pads: 1, bulk: 1.02, sh: .225 }, qb: { pads: 1, bulk: 1, sh: .22 }, end: { pads: 1, bulk: 1.06, sh: .23, leg: 1.06 } };
class Player extends Puppet {
  constructor(team, num, build = 'back', o = {}) {
    super(BUILD[build], kit(team, num, o.S || 512, o.away)); this.team = team; const t = TEAM[team], h = this.b.head, sk = SKIN[num % SKIN.length], g = new T3.Group(); g.position.set(0, .095, .012); h.add(g); this.helm = g;
    g.add(solid(helmGeo, this.mat, { recv: false })); const f = solid(faceGeo, shade(sk, -.35), { recv: false }); f.scale.set(.92, 1.12, .92); f.position.set(0, -.015, 0); g.add(f); g.add(solid(maskGeo, t.m, { cast: false, recv: false }));
    this.eyes = [-1, 1].map(s => { const e = new T3.Mesh(eyeGeo, new T3.MeshBasicMaterial({ color: o.eye || '#ffffff' })); e.position.set(s * .036, .004, .1); e.rotation.set(-.1, s * .3, s * .3); g.add(e); return e; });
    if (o.glare) this.glare(o.glare);
  }
  glare(c, k = 3) { this.eyes.forEach(e => e.material.color.set(c).multiplyScalar(k)); }
}
// the ball
const ballTex = (() => { const c = canvas(256, 128), g = c.getContext('2d'); g.fillStyle = '#8a4322'; g.fillRect(0, 0, 256, 128); g.fillStyle = 'rgba(60,20,8,.35)'; for (let i = 0; i < 500; i++) g.fillRect(rnd(i) * 256, rnd(i + 900) * 128, 1.5, 1.5); g.fillStyle = '#f4f1ea'; g.fillRect(0, 26, 256, 7); g.fillRect(0, 95, 256, 7); g.fillRect(60, 42, 8, 44); for (let i = 0; i < 7; i++) g.fillRect(50, 44 + i * 6, 28, 3); return tex(c); })();
const ballGeo = (() => { const g = new T3.LatheGeometry([...Array(15)].map((_, i) => { const t = i / 14; return new T3.Vector2(Math.max(.0005, .092 * Math.pow(Math.sin(t * PI), .85)), (t - .5) * .3); }), 16); g.rotateX(PI / 2); return g; })();
const football = () => solid(ballGeo, toon({ map: ballTex }));
// throw along an arc from a to b; t 0..1
const flight = (b, a, c, h, t, spin = 30) => { t = clamp(t); const f = k => [lerp(a[0], c[0], k), lerp(a[1], c[1], k) + h * 4 * k * (1 - k), lerp(a[2], c[2], k)], p = f(t), q = f(t + .01); b.position.set(...p); b.lookAt(...(b.parent ? b.parent.localToWorld(V(...q)) : V(...q)).toArray()); b.rotateZ(t * spin); return p; };
// stock football moves
const M = {
  set: P({ y: -.24, P: [52, 0, 0], S: [8, 0, 0], C: [2, 0, 0], N: [-52, 0, 0], AR: [62, 6, 0], ER: 8, HR: [0, 0], GR: .2, AL: [38, 14, 0], EL: 60, GL: .7, TL: [84, 12, -8], KL: 92, FL: 10, TR: [62, 12, -8], KR: 96, FR: 26 }),
  up: P({ y: -.12, P: [22, 0, 0], S: [8, 0, 0], N: [-24, 0, 0], A: [34, 18, 0], E: 82, G: .3, TL: [52, 9, -5], KL: 58, FL: 6, TR: [28, 9, -5], KR: 58, FR: 18 }),
  hold: P({ y: -.05, P: [4, -52, 0], C: [2, -10, 0], N: [0, 58, 0], AL: [52, 6, 10], EL: 96, AR: [50, 8, 12], ER: 104, G: .6, TL: [22, 10, 0], KL: 24, TR: [-4, 14, 0], KR: 22, FR: 8 }),
  cock: P({ y: -.06, P: [-4, -66, 0], S: [-4, -8, 0], C: [-4, -20, 0], N: [2, 84, 0], AL: [66, 30, 0], EL: 46, AR: [66, 72, 60], ER: 108, HR: [-20, 0], G: .6, TL: [30, 14, 0], KL: 22, TR: [-10, 16, 0], KR: 34, FR: 14 }),
  fire: P({ y: -.06, P: [12, 12, 0], S: [8, 12, 0], C: [10, 18, 0], N: [-14, -20, 0], AL: [-24, 24, 0], EL: 92, AR: [128, 20, 0], ER: 16, HR: [40, 0], GR: .1, TL: [30, 6, 0], KL: 26, TR: [-30, 8, 0], KR: 22, FR: 36 }),
  follow: P({ y: -.08, P: [24, 34, 0], S: [10, 14, 0], C: [12, 18, 0], N: [-30, -40, 0], AL: [-30, 20, 0], EL: 70, AR: [44, -26, 0], ER: 24, GR: .2, TL: [34, 4, 0], KL: 32, TR: [-8, 4, 0], KR: 52, FR: 30 }),
  leap: P({ y: .0, P: [-6, 0, 0], S: [-8, 0, 0], C: [-8, 0, 0], N: [-14, 0, 0], A: [162, 8, 0], E: 14, G: .1, TL: [38, 4, 0], KL: 74, FL: 26, TR: [-14, 4, 0], KR: 30, FR: 34 }),
  tuck: P({ y: -.04, P: [18, -8, 0], S: [12, 0, 0], N: [-10, 0, 0], AL: [58, -10, 0], EL: 116, GL: .8, AR: [54, -10, 0], ER: 118, GR: .8, TL: [56, 4, 0], KL: 80, TR: [4, 4, 0], KR: 30, FR: 20 }),
  stiff: P({ AR: [88, 38, 0], ER: 6, HR: [-60, 0], GR: 0 }),
  dive: P({ y: -.55, P: [74, 0, 0], S: [-10, 0, 0], C: [-8, 0, 0], N: [-46, 0, 0], A: [158, 16, 0], E: 14, G: .1, TL: [4, 6, 0], KL: 30, FL: 34, TR: [-18, 8, 0], KR: 18, FR: 34 }),
  hit: P({ y: -.2, P: [48, 0, 0], S: [10, 0, 0], N: [-40, 0, 0], A: [78, 34, 0], E: [58, -30], G: .5, TL: [48, 8, 0], KL: 60, TR: [-22, 8, 0], KR: 30, FR: 30 }),
  flung: P({ y: .1, P: [-62, 10, 20], S: [-18, 0, 0], C: [-14, 0, 0], N: [24, 0, 20], AL: [70, 70, 0], EL: 30, AR: [110, 60, 0], ER: 26, G: .1, TL: [70, 18, 0], KL: 50, TR: [40, 24, 0], KR: 84 }),
  down: P({ y: -.88, P: [-86, 0, 0], N: [10, 24, 0], AL: [10, 66, 0], EL: 26, AR: [40, 40, 0], ER: 60, G: .3, TL: [22, 12, 0], KL: 40, TR: [4, 16, 0], KR: 8 }),
  prone: P({ y: -.88, P: [86, 0, 0], N: [-16, 40, 0], AL: [150, 30, 0], EL: 50, AR: [20, 24, 0], ER: 30, TL: [0, 8, 0], KL: 10, TR: [8, 14, 0], KR: 26 }),
  knee: P({ y: -.5, P: [10, 0, 0], S: [10, 0, 0], C: [8, 0, 0], N: [26, 0, 0], AL: [50, 8, 0], EL: 60, AR: [10, 10, 0], ER: 20, TL: [84, 8, 0], KL: 92, TR: [4, 6, 0], KR: 96, FR: 40 }),
  joy: P({ y: 0, P: [-6, 0, 0], C: [-14, 0, 0], N: [-26, 0, 0], AL: [168, 24, 0], AR: [168, 24, 0], E: 16, G: 1, TL: [6, 9, 0], TR: [-4, 9, 0], K: 6 }),
  clutch: P({ y: -.1, P: [16, 0, 0], S: [22, 0, 0], C: [20, 0, 0], N: [22, 0, 0], AL: [40, -14, 0], EL: 88, AR: [34, -22, 0], ER: 84, G: .7, T: [34, 10, 0], K: 46 })
};
const carryR = P({ AR: [18, 6, 20], ER: [112, -34], HR: [-12, 0], GR: .7 });
const withBall = p => { const r = Float32Array.from(p); for (const i of [29, 30, 31, 32, 33, 34, 35, 36]) r[i] = carryR[i]; return r; };
const blendArms = (p, q, k, side = 'LR') => { const r = Float32Array.from(p); for (const [s, o] of [['L', 15], ['R', 29]]) if (side.includes(s)) for (let i = o; i < o + 8; i++) r[i] = lerp(p[i], q[i], k); return r; };
function tote(pl, ball) { if (ball.parent !== pl.b.foreR) pl.b.foreR.add(ball); ball.position.set(.055, -.17, .065); ball.rotation.set(PI / 2 - .2, 0, .2); }
