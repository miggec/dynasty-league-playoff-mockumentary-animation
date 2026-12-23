// The managers. Busts share one coordinate system: origin at the middle of the face, chin near y=104, frame bottom y=420.
const TEAM = {
  phil:   { name: 'Phil',     nfl: 'Los Angeles Chargers', short: 'CHARGERS', a: '#1794dc', b: '#ffc20e', d: '#0a2a44' },
  nelms:  { name: 'Nelms',    nfl: 'San Francisco 49ers',  short: '49ERS',    a: '#b3131b', b: '#c9a764', d: '#33070a' },
  ben:    { name: 'Ben',      nfl: 'Cincinnati Bengals',   short: 'BENGALS',  a: '#fb5a1e', b: '#15120f', d: '#40160a' },
  tommy:  { name: 'Tommy',    nfl: 'Pittsburgh Steelers',  short: 'STEELERS', a: '#ffb612', b: '#17191d', d: '#3b2a05' },
  rosen:  { name: 'Rosen',    nfl: 'New England Patriots', short: 'PATRIOTS', a: '#2d5fa8', b: '#d01f3a', d: '#0c1c38' },
  fiely:  { name: 'Fiely',    nfl: 'Detroit Lions',        short: 'LIONS',    a: '#1187cf', b: '#b8c2c9', d: '#062a42' },
  okeefe: { name: "O'Keefe",  nfl: 'Buffalo Bills',        short: 'BILLS',    a: '#1f4fc4', b: '#d3213b', d: '#0a1a46' },
  aaron:  { name: 'Aaron',    nfl: 'Minnesota Vikings',    short: 'VIKINGS',  a: '#7a45c0', b: '#ffc62f', d: '#23103f' },
  miguel: { name: 'Miguel',   nfl: 'Cleveland Browns',     short: 'BROWNS',   a: '#ff5a1f', b: '#4a2410', d: '#3a1606' },
  george: { name: 'George',   nfl: 'Indianapolis Colts',   short: 'COLTS',    a: '#2f6fd6', b: '#f2f4f8', d: '#0a1f45' }
};

const HEAD = 'M-72,-40 C-80,10 -72,48 -58,70 L-24,101 Q0,114 24,101 L58,70 C72,48 80,10 72,-40 C76,-122 -76,-122 -72,-40Z';
const SIDE = 'M10,-130 L6,-18 L27,30 L9,37 L16,58 L8,72 L18,130 L130,130 L130,-130Z';
const drk = (c, k = .55) => { const n = parseInt(c.slice(1), 16); return `rgb(${(n >> 16) * k | 0},${((n >> 8) & 255) * k | 0},${(n & 255) * k | 0})`; };

function eyes(g, o) {
  const e = { iris: '#2a3342', brow: INK, bw: 7, by: -27, tilt: 6, y: -4, dx: 32, open: 1, white: '#f4f1ea', ...o };
  for (const s of [-1, 1]) at(g, e.dx * s, e.y, 1, () => {
    g.scale(s, 1);
    if (e.blink) { S(g, 'M-19,2 Q0,9 19,0', INK, 5); }
    else {
      const p = e.round ? 'M-20,3 C-14,-19 14,-19 20,-3 C16,17 -12,17 -20,3Z' : 'M-20,4 L-12,-8 L14,-11 L22,-4 L15,9 L-9,10Z';
      F(g, p, e.white); clipTo(g, p, () => { circ(g, 0, -1, e.round ? 12 : 8.5, e.iris); circ(g, 0, -1, e.round ? 6 : 4, INK); circ(g, -4, -5, e.round ? 4 : 2.6, '#fff'); rect(g, -24, -20, 50, e.round ? 8 : 11, 'rgba(8,9,12,.35)'); });
      S(g, e.round ? 'M-22,2 C-14,-21 14,-21 23,-5' : 'M-22,4 L-12,-9 L15,-12 L26,-5', INK, e.round ? 5 : 5.5); S(g, 'M-8,11 L13,10', INK, 2.4);
    }
    g.strokeStyle = e.brow; g.lineWidth = e.bw; g.lineCap = e.bw > 12 ? 'butt' : 'round'; g.beginPath(); g.moveTo(-19, e.by - e.y + e.tilt); g.quadraticCurveTo(4, e.by - e.y - 7, 28, e.by - e.y - e.tilt * .2); g.stroke();
  });
}
const nose = (g, c) => { S(g, 'M7,6 L16,33 L3,37', c || 'rgba(8,9,12,.7)', 3.2); };
const MOUTH = {
  grim: g => { S(g, 'M-20,66 Q0,60 22,65', INK, 4.4); S(g, 'M-8,77 L10,77', 'rgba(8,9,12,.4)', 3); },
  smirk: g => { S(g, 'M-20,66 Q6,72 27,56', INK, 4.4); },
  grin: g => { const p = 'M-30,54 Q0,64 32,50 Q26,84 0,85 Q-24,84 -30,54Z'; F(g, p, '#f6f2e8'); S(g, p, INK, 4); S(g, 'M-26,68 Q0,75 28,65', 'rgba(8,9,12,.35)', 2); },
  shout: g => { const p = 'M-27,52 Q0,42 28,50 Q30,92 2,95 Q-26,93 -27,52Z'; F(g, p, '#4a0f14'); clipTo(g, p, () => { rect(g, -30, 44, 60, 14, '#f6f2e8'); ell(g, 2, 92, 18, 13, '#c8434c'); }); S(g, p, INK, 4.4); },
  sad: g => { S(g, 'M-20,73 Q0,58 21,72', INK, 4.6); }
};
function face(g, skin, o = {}) {
  const sh = o.shade || drk(skin, .52);
  for (const s of [-1, 1]) at(g, 73 * s, 4, 1, () => { g.scale(s, 1); FS(g, 'M-4,-20 C16,-30 20,0 8,20 L-4,26Z', skin, 3.4); S(g, 'M2,-10 C10,-12 10,4 3,12', sh, 3); });
  g.save(); g.scale(o.wide || 1, 1); F(g, HEAD, skin); clipTo(g, HEAD, () => { F(g, SIDE, sh); F(g, 'M-80,-60 L80,-60 L80,-34 L-80,-28Z', 'rgba(8,9,12,.22)'); }); S(g, HEAD, INK, 4.4); g.restore();
  eyes(g, o.eyes || {}); if (o.nose !== 0) nose(g); (MOUTH[o.mouth || 'grim'])(g);
}
const neck = (g, skin, w = 34) => { const p = `M${-w},60 L${-w - 6},150 L${w + 6},150 L${w},60Z`; F(g, p, skin); clipTo(g, p, () => { F(g, 'M-90,86 L20,122 L90,70 L90,170 L26,170 L10,124 L-90,104Z', drk(skin, .45)); }); };
const torso = (g, c, w = 170, y = 132) => { const p = `M${-w},420 C${-w - 4},250 ${-w + 6},196 ${-w + 58},176 L-44,${y} L44,${y} L${w - 58},176 C${w - 6},196 ${w + 4},250 ${w},420Z`; F(g, p, c); return p; };
function jersey(g, T, w, num) { // football jersey with shoulder pads
  const p = `M${-w},420 L${-w + 6},270 C${-w - 14},210 ${-w + 26},168 ${-w + 78},158 L-48,134 Q0,172 48,134 L${w - 78},158 C${w - 26},168 ${w + 14},210 ${w - 6},270 L${w},420Z`;
  F(g, p, T.a); clipTo(g, p, () => { rect(g, 40, 100, 300, 340, 'rgba(8,9,12,.42)'); for (const s of [-1, 1]) at(g, s * (w - 36), 226, 1, () => { g.scale(s, 1); F(g, 'M-20,-10 L60,-2 L60,18 L-24,10Z', T.b); F(g, 'M-26,22 L60,30 L60,40 L-28,32Z', T.b); }); });
  S(g, p, INK, 5); S(g, 'M-48,134 Q0,172 48,134', T.b, 9); if (num != null) txt(g, String(num), 0, 372, 170, { font: NUM, c: '#fff', stroke: INK, sw: 10 });
}

const DRAW = {
  // Phil: tall, athletic, fair hair, enormous dark eyebrows, battery rig.
  phil(g, o) {
    const T = TEAM.phil, sk = '#eec5a3'; neck(g, sk, 42); jersey(g, T, 205, 'V');
    at(g, 0, 236, 1, () => { FS(g, 'M-150,-34 L-104,-60 L104,-60 L150,-34 L150,-8 L104,-30 L-104,-30 L-150,-8Z', '#22262e', 4); for (let i = 0; i < 5; i++) { const x = -92 + i * 40; FS(g, `M${x},-66 L${x + 28},-66 L${x + 28},-22 L${x},-22Z`, i < (o.charge ?? 5) ? '#7df25a' : '#3a3f48', 3.4); rect(g, x + 8, -73, 12, 8, '#c9ced6'); rect(g, x + 4, -60, 5, 32, 'rgba(255,255,255,.5)'); } });
    S(g, 'M-120,206 C-190,150 -190,70 -84,30', '#11141a', 9); S(g, 'M-120,206 C-190,150 -190,70 -84,30', T.b, 3);
    face(g, sk, { mouth: o.mouth || 'smirk', eyes: { iris: '#2f7fb8', brow: '#170f0b', bw: 21, by: -31, tilt: 9, blink: o.blink } });
    const h = 'M-82,-14 C-96,-84 -70,-132 -14,-138 C44,-150 96,-108 84,-16 L74,-44 C66,-58 52,-72 40,-76 L22,-58 L16,-78 L-12,-56 L-14,-78 L-44,-54 C-62,-50 -72,-36 -82,-14Z';
    F(g, h, '#f0d489'); clipTo(g, h, () => F(g, 'M20,-160 L120,-160 L120,0 L52,-20 L60,-80Z', '#a8843c')); S(g, h, INK, 4.4); S(g, 'M-50,-70 C-40,-100 -20,-116 4,-122 M-20,-72 C-8,-96 10,-108 34,-112', '#c9a452', 4);
  },
  // Nelms: evolved in the dark. No eyes, barbels, gills, head torch.
  nelms(g, o) {
    const T = TEAM.nelms, sk = '#e3cfd0', sh = '#8f7a86';
    const p = torso(g, '#4b4f57', 176); clipTo(g, p, () => { F(g, 'M-120,130 L-40,130 L-60,430 L-150,430Z', '#d9611f'); F(g, 'M120,130 L40,130 L60,430 L150,430Z', '#8a3a10'); rect(g, -200, 290, 400, 22, '#e8e3c0'); rect(g, 20, 100, 260, 330, 'rgba(8,9,12,.45)'); }); S(g, p, INK, 5);
    neck(g, sk, 46); for (let i = 0; i < 3; i++) S(g, `M${-44 + i * 3},${92 + i * 14} q14,6 24,-2`, '#8c3d50', 5);
    const hd = 'M-90,-30 C-96,30 -100,60 -70,84 C-40,108 40,108 70,84 C100,60 96,30 90,-30 C84,-120 -84,-120 -90,-30Z';
    F(g, hd, sk); clipTo(g, hd, () => { F(g, 'M16,-130 L14,130 L130,130 L130,-130Z', sh); ell(g, -40, 0, 26, 18, 'rgba(120,80,100,.32)'); ell(g, 42, 0, 26, 18, 'rgba(50,30,50,.4)'); }); S(g, hd, INK, 4.6);
    S(g, 'M-60,2 Q-40,9 -20,2 M22,2 Q42,9 62,2', 'rgba(70,40,60,.75)', 3); S(g, 'M-7,22 L-5,28 M7,22 L5,28', INK, 5);
    const m = o.mouth === 'grin' ? 'M-66,52 Q0,66 66,50 Q40,92 0,92 Q-42,92 -66,52Z' : 'M-60,58 Q0,74 60,56 Q30,76 0,77 Q-34,76 -60,58Z'; F(g, m, '#3b1722'); clipTo(g, m, () => { for (let i = -6; i < 7; i++) poly(g, [[i * 10 - 5, 50], [i * 10 + 5, 50], [i * 10, 70]], '#f1ead8'); }); S(g, m, INK, 4.4);
    for (const s of [-1, 1]) { const k = o.sway || 0; S(g, `M${50 * s},44 C${110 * s},${40 + k} ${136 * s},${86 + k} ${160 * s},${66 - k}`, INK, 10); S(g, `M${50 * s},44 C${110 * s},${40 + k} ${136 * s},${86 + k} ${160 * s},${66 - k}`, '#d5b6ba', 5); S(g, `M${36 * s},84 C${60 * s},${120 + k} ${64 * s},${140 + k} ${92 * s},${150}`, INK, 8); S(g, `M${36 * s},84 C${60 * s},${120 + k} ${64 * s},${140 + k} ${92 * s},${150}`, '#d5b6ba', 4); }
    const ht = 'M-104,-44 C-104,-140 104,-140 104,-44 L122,-34 L-122,-34Z'; F(g, ht, '#d9a520'); clipTo(g, ht, () => { F(g, 'M20,-150 L130,-150 L130,-20 L30,-20Z', '#7a5a10'); rect(g, -14, -140, 26, 100, 'rgba(255,255,255,.18)'); }); S(g, ht, INK, 5);
    FS(g, 'M-28,-104 L28,-104 L28,-58 L-28,-58Z', '#2a2d33', 4); circ(g, 0, -81, 19, '#fff7cf'); circ(g, 0, -81, 11, '#fff');
  },
  // Ben: he is literally Ed Sheeran.
  ben(g, o) {
    const T = TEAM.ben, sk = '#f6cfb4'; neck(g, sk, 36);
    const p = torso(g, '#2b2a2e', 172); clipTo(g, p, () => { F(g, 'M-60,120 L-20,430 L20,430 L60,120Z', T.a); rect(g, 30, 100, 260, 330, 'rgba(8,9,12,.5)'); S(g, 'M-52,140 Q-56,260 -48,420 M52,140 Q56,260 48,420', '#111', 6); }); S(g, p, INK, 5);
    face(g, sk, { wide: 1.04, mouth: o.mouth || 'smirk', eyes: { iris: '#3f7fae', brow: '#a8420f', bw: 7, tilt: 3, by: -28, blink: o.blink, round: true } });
    clipTo(g, HEAD, () => { g.globalAlpha = .5; for (let i = 0; i < 90; i++) { const x = hash(i) * 130 - 65, y = 46 + hash(i + 200) * 60; line(g, x, y, x + 2, y + 5, '#b34a12', 2.2); } g.globalAlpha = 1; for (let i = 0; i < 16; i++) circ(g, hash(i + 60) * 90 - 45, 14 + hash(i + 90) * 24, 1.8, '#d98a5e'); });
    const h = 'M-84,-6 C-100,-40 -98,-78 -76,-96 L-88,-118 L-54,-116 L-52,-142 L-22,-126 L-2,-150 L16,-128 L46,-144 L50,-118 L84,-118 L76,-92 C98,-70 98,-36 84,-6 L74,-38 L58,-62 L44,-44 L28,-70 L10,-46 L-8,-72 L-26,-46 L-44,-66 L-60,-40 L-72,-40Z';
    F(g, h, '#f0701c'); clipTo(g, h, () => { F(g, 'M24,-160 L120,-160 L120,0 L60,-30 L50,-80Z', '#93370a'); S(g, 'M-66,-60 L-56,-92 M-34,-62 L-28,-104 M0,-64 L4,-112 M34,-66 L38,-104', '#ffa257', 4); }); S(g, h, INK, 4.6);
    at(g, 6, 330, 1, () => { // the small guitar
      S(g, 'M60,-12 L250,-96', INK, 26); S(g, 'M60,-12 L250,-96', '#5c3a1f', 17); const b = 'M-128,28 C-150,-40 -70,-70 -34,-44 C-4,-66 62,-58 76,-14 C88,30 34,64 0,50 C-26,84 -112,86 -128,28Z'; F(g, b, '#d99a4b'); clipTo(g, b, () => F(g, 'M-20,-90 L120,-90 L120,100 L-70,100Z', '#8b5520')); S(g, b, INK, 5); circ(g, -6, 2, 25, INK); S(g, 'M-90,26 L246,-98 M-86,34 L250,-90', '#f3ead7', 1.6);
      FS(g, 'M-6,-20 C14,-36 44,-26 42,-6 C40,16 8,20 -4,8Z', sk, 4); S(g, 'M10,-22 L16,10 M24,-26 L28,10', INK, 2.6);
    });
    for (let i = 0; i < 9; i++) circ(g, -148 + hash(i) * 40, 240 + i * 18, 7, ['#2f8f7a', '#d23f34', '#e6b422'][i % 3]);
  },
  // Tommy: Del Boy. Flat cap, sheepskin, gold.
  tommy(g, o) {
    const sk = '#eebd98'; neck(g, sk, 42);
    const p = torso(g, '#a9743c', 190); clipTo(g, p, () => { F(g, 'M-46,120 L46,120 L30,430 L-30,430Z', '#b3202b'); rect(g, 34, 100, 260, 330, 'rgba(8,9,12,.42)'); }); S(g, p, INK, 5);
    for (const s of [-1, 1]) at(g, 0, 0, 1, () => { g.scale(s, 1); FS(g, 'M34,112 C66,108 96,132 104,168 C96,206 78,240 58,262 C54,212 46,164 22,138Z', s < 0 ? '#f3e7cd' : '#b9a883', 4.6); S(g, 'M52,136 q10,6 6,18 M74,150 q8,10 2,22 M66,190 q8,6 2,20', 'rgba(90,70,40,.6)', 4); });
    FS(g, 'M-40,96 C-20,122 20,122 40,96 L44,136 C16,156 -16,156 -44,136Z', '#c4252f', 4);
    S(g, 'M-34,150 Q0,226 34,150', '#ffcf3f', 6); FS(g, 'M-15,186 L15,186 L15,214 L-15,214Z', '#ffcf3f', 3.4); txt(g, 'T', 0, 210, 28, { c: INK });
    face(g, sk, { mouth: o.mouth || 'grin', eyes: { iris: '#3a6b4c', brow: '#1f1712', bw: 9, tilt: -2, by: -30, blink: o.blink } });
    F(g, 'M-80,-22 L-72,-52 L-60,-44 L-62,10 L-72,18Z', '#1f1712'); F(g, 'M80,-22 L72,-52 L60,-44 L62,10 L72,18Z', '#1f1712');
    const c = 'M-94,-42 C-110,-96 -58,-134 6,-132 C74,-130 108,-92 94,-44 C50,-62 -40,-66 -94,-42Z'; F(g, c, '#8b8169'); clipTo(g, c, () => { g.strokeStyle = 'rgba(40,34,24,.55)'; g.lineWidth = 3; for (let i = -120; i < 130; i += 20) { g.beginPath(); g.moveTo(i, -140); g.lineTo(i + 14, -30); g.moveTo(-120, i * .4 - 90); g.lineTo(120, i * .4 - 96); g.stroke(); } F(g, 'M30,-140 L120,-140 L120,-30 L40,-50Z', 'rgba(8,9,12,.42)'); }); S(g, c, INK, 5);
    FS(g, 'M-102,-36 C-60,-70 44,-70 92,-44 C60,-44 -30,-40 -94,-22Z', '#5f583f', 4.6);
    at(g, 128, 196, 1, () => { // a fan of notes
      for (let i = 0; i < 6; i++) at(g, 0, 10, 1, () => { FS(g, 'M-22,-128 L22,-128 L22,-10 L-22,-10Z', i % 2 ? '#8fb98a' : '#a9cda0', 3.4); circ(g, 0, -92, 11, '#5f8f5e'); S(g, 'M-14,-118 L14,-118', '#5f8f5e', 3); }, -.72 + i * .27);
      FS(g, 'M-46,54 L46,54 L58,250 L-58,250Z', '#a9743c', 5); FS(g, 'M-44,56 C-56,10 -34,-26 0,-24 C36,-26 54,10 42,56Z', sk, 4.6); for (let i = 0; i < 4; i++) FS(g, `M${-40 + i * 20},-22 L${-22 + i * 20},-22 L${-22 + i * 20},14 L${-40 + i * 20},14Z`, sk, 3.4); FS(g, 'M-42,2 L38,2 L38,12 L-42,12Z', '#ffcf3f', 3); FS(g, 'M-48,50 L48,50 L50,78 L-50,78Z', '#f3e7cd', 4); });
  },
  // Rosen: the savant. Glinting glasses, cut-off hoodie, hands steepled.
  rosen(g, o) {
    const T = TEAM.rosen, sk = '#e9bf9d'; neck(g, sk, 36);
    FS(g, 'M-104,170 C-124,60 -108,-40 -84,-70 L84,-70 C108,-40 124,60 104,170Z', drk(T.a, .62), 5);
    const p = torso(g, T.a, 176, 128); clipTo(g, p, () => { rect(g, 24, 100, 260, 330, 'rgba(8,9,12,.5)'); F(g, 'M-190,250 L-120,262 L-124,276 L-190,268Z', '#dfe3ea'); }); S(g, p, INK, 5); S(g, 'M-24,150 L-30,236 M24,150 L28,226', '#e6e8ee', 5);
    face(g, sk, { mouth: o.mouth || 'grim', eyes: { iris: '#3b2b1d', brow: '#2a1c12', bw: 8, tilt: 8, by: -34, blink: o.blink } });
    const h = 'M-78,-10 C-92,-90 -60,-126 0,-128 C60,-126 92,-90 78,-10 L70,-42 L48,-66 C10,-54 -30,-52 -58,-62 L-70,-40Z'; F(g, h, '#3a271a'); clipTo(g, h, () => F(g, 'M16,-140 L110,-140 L110,0 L60,-30Z', '#170e08')); S(g, h, INK, 4.4);
    for (const s of [-1, 1]) at(g, 33 * s, -2, 1, () => { const f = 'M-27,-17 L27,-17 L23,17 L-22,17Z'; g.save(); g.globalAlpha = o.glint ? .97 : .35; F(g, f, o.glint ? '#f2fbff' : '#a9c6dc'); g.restore(); if (!o.glint) F(g, 'M-20,-14 L-8,-14 L-18,14 L-22,14Z', 'rgba(255,255,255,.75)'); S(g, f, INK, 6); }); S(g, 'M-7,-8 L7,-8', INK, 6);
    S(g, 'M-88,-6 C-104,-120 104,-120 88,-6', '#15181e', 11); FS(g, 'M-98,-18 L-76,-22 L-74,30 L-96,30Z', '#23272f', 4); S(g, 'M-86,30 C-84,74 -58,86 -30,84', '#15181e', 6); ell(g, -26, 83, 12, 7, '#15181e');
    at(g, 0, 268, 1, () => { for (const s of [-1, 1]) at(g, 0, 0, 1, () => { g.scale(s, 1); FS(g, 'M150,152 L96,30 L70,40 L112,152Z', sk, 4.6); const hnd = 'M108,48 L70,6 L22,-46 C10,-60 0,-60 0,-44 L0,22 L46,40 L84,74Z'; FS(g, hnd, s < 0 ? sk : drk(sk, .7), 4.6); }); S(g, 'M-30,-32 L-4,-4 M30,-32 L4,-4 M-44,-14 L-6,14 M44,-14 L6,14', INK, 3); });
  },
  // Fiely: a tight end with a locket.
  fiely(g, o) {
    const T = TEAM.fiely, sk = '#e8b48f'; const nk = 'M-62,36 C-66,96 -90,130 -140,162 L140,162 C90,130 66,96 62,36Z'; F(g, nk, sk); clipTo(g, nk, () => F(g, 'M-90,80 L0,118 L60,60 L160,60 L160,190 L-10,190 L-30,120Z', drk(sk, .48))); S(g, nk, INK, 5);
    jersey(g, T, 250, 87);
    face(g, sk, { wide: 1.12, mouth: o.mouth || 'grim', eyes: { iris: '#40627a', brow: '#3b2616', bw: 11, tilt: 9, by: -28, blink: o.blink } });
    F(g, 'M-58,18 L-20,16 L-24,27 L-54,30Z', INK); F(g, 'M58,18 L24,16 L26,27 L54,30Z', INK); clipTo(g, HEAD, () => { g.globalAlpha = .3; F(g, 'M-74,40 L-40,54 Q0,42 40,54 L74,40 L60,120 L-60,120Z', '#3b2616'); g.globalAlpha = 1; }); (MOUTH[o.mouth || 'grim'])(g);
    const h = 'M-84,-18 C-92,-84 -62,-122 0,-122 C62,-122 92,-84 84,-18 L74,-50 L54,-70 L-54,-70 L-74,-50Z'; F(g, h, '#5a3a20'); clipTo(g, h, () => F(g, 'M20,-140 L110,-140 L110,0 L60,-40Z', '#2a190c')); S(g, h, INK, 4.6);
    if (o.locket !== 0) { S(g, 'M-66,150 Q-20,300 40,300 M88,150 Q80,260 40,300', '#ffd34d', 5); at(g, 40, 318, .8, () => locket(g, false)); }
  },
  // Aaron: a viking in flannel, rings on every finger.
  aaron(g, o) {
    const T = TEAM.aaron, sk = '#e4b592', hr = '#20160f', hl = '#4a3322';
    FS(g, 'M-86,-60 C-130,20 -124,140 -112,230 L-60,210 L60,210 L112,230 C124,140 130,20 86,-60Z', hr, 5); neck(g, sk, 44);
    const p = torso(g, '#5b3292', 200); clipTo(g, p, () => { for (let i = -210; i < 220; i += 46) { rect(g, i, 100, 17, 330, 'rgba(12,8,20,.6)'); rect(g, i + 26, 100, 4, 330, T.b); } for (let y = 150; y < 430; y += 46) { rect(g, -220, y, 440, 17, 'rgba(12,8,20,.5)'); rect(g, -220, y + 26, 440, 4, 'rgba(255,198,47,.75)'); } F(g, 'M-50,120 L50,120 L34,430 L-34,430Z', '#d8d4ca'); rect(g, 40, 100, 260, 330, 'rgba(8,9,12,.45)'); }); S(g, p, INK, 5);
    FS(g, 'M-44,128 L-96,160 L-52,236 L-22,164Z', '#472574', 4.4); FS(g, 'M44,128 L96,160 L52,236 L22,164Z', '#2b1549', 4.4);
    face(g, sk, { mouth: o.mouth || 'grim', eyes: { iris: '#6d8fa6', brow: hr, bw: 12, tilt: 10, by: -27, blink: o.blink } });
    const b = 'M-78,6 C-64,30 -50,42 -28,42 Q0,34 28,42 C50,42 64,30 78,6 C84,70 70,120 44,150 L20,196 L0,176 L-20,196 L-44,150 C-70,120 -84,70 -78,6Z'; F(g, b, hr); clipTo(g, b, () => S(g, 'M-58,60 C-54,100 -40,130 -26,150 M-34,90 C-30,120 -18,150 -10,166 M30,90 C28,120 18,146 10,164', hl, 5)); S(g, b, INK, 4.4);
    if (o.mouth === 'shout' || o.mouth === 'grin') (MOUTH[o.mouth])(g); else S(g, 'M-19,66 Q0,60 21,65', '#a8604c', 7); FS(g, 'M-14,150 L14,150 L12,166 L-12,166Z', '#cfd6de', 3);
    const h = 'M-84,40 C-108,-40 -84,-126 0,-130 C84,-126 108,-40 84,40 C82,0 74,-40 50,-72 L6,-94 L-44,-70 C-74,-40 -82,0 -84,40Z'; F(g, h, hr); clipTo(g, h, () => S(g, 'M-6,-120 C-50,-104 -80,-50 -84,10 M6,-120 C46,-104 78,-50 86,0', hl, 6)); S(g, h, INK, 4.6);
    if (o.hand !== 0) at(g, -108, 276, 1.32, () => ringHand(g, sk));
  },
  // O'Keefe: a furious toddler with a hockey stick.
  okeefe(g, o) {
    const T = TEAM.okeefe, sk = '#f4c4a2';
    if (o.stick !== 0) at(g, 120, 90, 1, () => stick(g), .5);
    F(g, 'M-34,90 L-40,176 L40,176 L34,90Z', drk(sk, .6)); const p = 'M-100,420 C-112,280 -122,176 -56,138 L56,138 C122,176 112,280 100,420Z'; F(g, p, sk); clipTo(g, p, () => { F(g, 'M-130,236 L40,124 L130,124 L130,430 L-130,430Z', T.a); for (let i = 0; i < 7; i++) poly(g, [[-90 + i * 30, 270 + hash(i) * 110], [-70 + i * 30, 260 + hash(i) * 110], [-76 + i * 30, 286 + hash(i) * 110]], T.b); rect(g, 20, 100, 160, 330, 'rgba(8,9,12,.42)'); }); S(g, p, INK, 5); S(g, 'M-108,226 L42,128', '#fff', 7);
    const hd = 'M-108,-10 C-116,60 -84,118 0,122 C84,118 116,60 108,-10 C112,-140 -112,-140 -108,-10Z'; F(g, hd, sk); clipTo(g, hd, () => { F(g, 'M30,-140 L36,-10 L52,40 L30,60 L40,130 L140,130 L140,-140Z', drk(sk, .56)); ell(g, -66, 52, 24, 14, '#ea7f74'); ell(g, 64, 52, 22, 13, '#a8443f'); }); S(g, hd, INK, 5);
    at(g, 0, 16, 1.25, () => eyes(g, { round: true, iris: o.love ? '#e4579a' : '#3a2514', bw: 13, by: -26, tilt: o.love ? -4 : 15, brow: '#17100c', blink: o.blink, dx: 36 })); S(g, 'M-4,46 Q2,52 8,46', INK, 4);
    at(g, 0, 16, 1.05, () => (MOUTH[o.mouth || 'shout'])(g));
    const h = 'M-112,0 C-128,-110 -60,-156 0,-150 C60,-156 128,-110 112,0 L92,-52 L70,-26 L46,-66 L20,-34 L-4,-72 L-28,-34 L-54,-66 L-76,-26 L-94,-52Z'; F(g, h, '#241812'); clipTo(g, h, () => S(g, 'M-80,-80 L-66,-110 M-30,-90 L-20,-130 M24,-90 L30,-128', '#5b4030', 6)); S(g, h, INK, 5);
    FS(g, 'M-12,-146 C-26,-196 4,-206 14,-184 C30,-204 52,-186 16,-146Z', '#241812', 4.6); FS(g, 'M-24,-164 L30,-164 L28,-148 L-22,-148Z', '#f3ead7', 4);
    for (const s of o.stick !== 0 ? [1] : []) FS(g, `M70,176 C96,150 150,150 152,184 C152,216 104,226 84,212Z`, sk, 4.6);
  },
  // Miguel: telenovela lead, charro suit, tells it his way.
  miguel(g, o) {
    const T = TEAM.miguel, sk = '#c98d62'; neck(g, sk, 38);
    const p = torso(g, '#1b1512', 182); clipTo(g, p, () => { F(g, 'M-40,120 L40,120 L22,430 L-22,430Z', '#f4efe4'); rect(g, 40, 100, 260, 330, 'rgba(8,9,12,.35)'); }); S(g, p, INK, 5);
    for (const s of [-1, 1]) at(g, 0, 0, 1, () => { g.scale(s, 1); S(g, 'M46,150 C70,220 60,320 52,420', '#e9d9a6', 7); for (let y = 200; y < 420; y += 34) circ(g, 84, y, 7, '#e8e4d8'); S(g, 'M100,190 q24,14 10,38 q-20,18 -4,40 M126,196 q24,14 10,38', '#e9d9a6', 4.4); });
    FS(g, 'M0,150 L-62,120 L-66,178 Z M0,150 L62,120 L66,178Z', T.a, 4.6); circ(g, 0, 150, 13, drk(T.a, .7)); FS(g, 'M-10,158 L-36,232 L-8,220 L0,164 L8,220 L36,232 L10,158Z', T.a, 4.4);
    face(g, sk, { mouth: o.mouth || 'smirk', eyes: { iris: '#3a2110', brow: '#140d09', bw: 11, tilt: -3, by: -31, blink: o.blink } });
    FS(g, 'M0,44 C-16,38 -34,46 -46,62 C-56,66 -62,58 -60,50 C-66,70 -48,78 -30,68 C-18,62 -8,58 0,56 C8,58 18,62 30,68 C48,78 66,70 60,50 C62,58 56,66 46,62 C34,46 16,38 0,44Z', '#140d09', 3); F(g, 'M-76,-30 L-64,-50 L-60,16 L-70,28Z M76,-30 L64,-50 L60,16 L70,28Z', '#140d09');
    const cr = 'M-76,-44 C-70,-150 -30,-176 0,-176 C30,-176 70,-150 76,-44Z'; F(g, cr, '#2a211b'); clipTo(g, cr, () => { rect(g, -90, -82, 180, 22, T.a); S(g, 'M-50,-110 q14,-20 28,0 q14,20 28,0 q14,-20 28,0', '#e9d9a6', 5); F(g, 'M20,-190 L100,-190 L100,-40 L30,-40Z', 'rgba(8,9,12,.4)'); }); S(g, cr, INK, 5);
    const br = 'M-212,-66 C-190,-34 -90,-34 0,-34 C90,-34 190,-34 212,-66 C206,-14 110,-10 0,-12 C-110,-10 -206,-14 -212,-66Z'; F(g, br, '#3a2d24'); clipTo(g, br, () => { S(g, 'M-206,-46 C-150,-18 150,-18 206,-46', '#e9d9a6', 5); }); S(g, br, INK, 5);
    if (o.rose) { S(g, 'M-50,72 L64,60', '#2f7a3a', 6); circ(g, 70, 58, 16, '#d0203a'); S(g, 'M62,54 q10,-8 16,2 q-4,12 -14,6', '#7a0c1c', 3); }
  },
  jeudy(g, o) {
    const T = TEAM.miguel, sk = '#7a4a2e'; neck(g, sk, 42); jersey(g, T, 200, 3);
    face(g, sk, { shade: '#3c2013', mouth: o.mouth || 'smirk', eyes: { iris: '#24140a', brow: '#120a06', bw: 9, tilt: 3, by: -29, blink: o.blink } });
    clipTo(g, HEAD, () => { S(g, 'M-66,46 C-54,84 -24,102 0,104 C24,102 54,84 66,46', '#160c07', 15); }); S(g, 'M-24,52 Q0,46 24,52', '#160c07', 7);
    const h = 'M-82,-20 C-98,-96 -50,-132 0,-132 C50,-132 98,-96 82,-20 L72,-50 L-72,-50Z'; F(g, h, '#160c07'); for (let i = 0; i < 9; i++) { const x = -78 + i * 19.5; FS(g, `M${x - 8},-90 C${x - 16},-128 ${x + 4},-150 ${x + 9},-120 L${x + 10},-78Z`, i % 2 ? '#1d110a' : '#2b1a10', 3.4); } FS(g, 'M-80,-62 L80,-62 L78,-38 L-78,-38Z', '#f4efe4', 4);
    circ(g, -78, 26, 5, '#e8f4ff');
  },
  // George: a jockey who is also a surgeon. Very slight.
  george(g, o) {
    const T = TEAM.george, sk = '#f1c9ab';
    neck(g, sk, 22); const p = 'M-88,420 C-94,300 -96,214 -58,180 L-26,146 L26,146 L58,180 C96,214 94,300 88,420Z'; F(g, p, '#f2f4f8'); clipTo(g, p, () => { for (let r = 0; r < 6; r++) for (let c = -3; c < 4; c++) poly(g, [[c * 44 + (r % 2) * 22, 150 + r * 46], [c * 44 + 20 + (r % 2) * 22, 176 + r * 46], [c * 44 + (r % 2) * 22, 202 + r * 46], [c * 44 - 20 + (r % 2) * 22, 176 + r * 46]], T.a); rect(g, 22, 100, 160, 330, 'rgba(8,9,12,.42)'); }); S(g, p, INK, 5);
    S(g, 'M-40,164 C-54,240 -20,268 0,268 C20,268 54,240 40,164', '#2b2f37', 8); circ(g, 0, 274, 15, '#c7ced8'); circ(g, 0, 274, 8, '#6d7682');
    g.save(); g.scale(.92, 1); face(g, sk, { mouth: o.mouth || 'grim', eyes: { iris: '#3d6fb4', brow: '#4b3220', bw: 7, tilt: o.sad ? -9 : 2, by: -30, round: true, blink: o.blink } }); g.restore();
    if (o.mask) { FS(g, 'M-62,26 Q0,8 62,26 L52,86 Q0,122 -52,86Z', '#8fd0d8', 4.4); S(g, 'M-50,44 Q0,30 50,44 M-48,62 Q0,52 48,62', '#4f9aa5', 3.4); S(g, 'M-62,28 L-76,4 M62,28 L76,4', '#8fd0d8', 4); }
    if (o.tears) for (const s of [-1, 1]) F(g, `M${26 * s},14 C${18 * s},50 ${20 * s},76 ${30 * s},94 C${42 * s},70 ${40 * s},36 ${36 * s},14Z`, '#a9dcff');
    F(g, 'M-72,-36 L-60,-42 L-58,6 L-68,12Z M72,-36 L60,-42 L58,6 L68,12Z', '#5b3d26');
    const c = 'M-84,-32 C-94,-124 -48,-146 0,-146 C48,-146 94,-124 84,-32 C40,-46 -40,-46 -84,-32Z'; F(g, c, T.a); clipTo(g, c, () => { F(g, 'M-28,-150 L0,-150 L-8,-30 L-56,-30Z', '#f2f4f8'); F(g, 'M28,-150 L52,-150 L84,-30 L46,-30Z', '#f2f4f8'); F(g, 'M20,-160 L100,-160 L100,-20 L34,-20Z', 'rgba(8,9,12,.36)'); }); S(g, c, INK, 5); circ(g, 0, -147, 9, INK);
    FS(g, 'M-86,-34 C-60,-58 60,-58 86,-34 C60,-20 -60,-20 -86,-34Z', '#16336b', 4.6); S(g, 'M-60,40 C-50,86 -30,108 0,110 C30,108 50,86 60,40', '#16336b', 4);
    if (o.scalpel !== 0) at(g, -104, 210, 1, () => scalpelHand(g, sk));
  }
};
function scalpelHand(g, sk) {
  S(g, 'M10,30 L-26,-110', INK, 15); S(g, 'M10,30 L-22,-92', '#cdd6e0', 8); FS(g, 'M-32,-104 L-14,-100 C-14,-140 -24,-168 -46,-186 C-44,-158 -40,-128 -32,-104Z', '#f4f9ff', 3.6);
  FS(g, 'M-26,8 C-36,-16 -14,-30 0,-20 C16,-34 38,-20 34,8 C34,34 14,50 -4,46 C-20,44 -26,28 -26,8Z', sk, 4.4); S(g, 'M-20,0 L10,-4 M-20,14 L10,10', INK, 3); FS(g, 'M-14,42 L26,42 L60,210 L0,210Z', '#f2f4f8', 4.6);
}
function ringHand(g, sk) { // fist to camera
  const s = '#cfd8e2', d = '#6b7684';
  FS(g, 'M-72,40 C-84,-10 -74,-44 -40,-48 L52,-48 C76,-40 80,0 70,44 L56,120 L-56,120Z', sk, 5);
  for (let i = 0; i < 4; i++) { const x = -52 + i * 34; FS(g, `M${x - 16},-6 C${x - 18},-62 ${x + 18},-62 ${x + 16},-6 L${x + 14},26 L${x - 14},26Z`, i > 1 ? drk(sk, .72) : sk, 4.4); FS(g, `M${x - 19},-20 L${x + 19},-20 L${x + 19},4 L${x - 19},4Z`, s, 4); }
  at(g, -52, -10, .78, () => { FS(g, 'M-24,16 C-30,-14 -20,-26 0,-26 C20,-26 30,-14 24,16 C12,28 -12,28 -24,16Z', s, 4); circ(g, -18, -24, 8, s); circ(g, 18, -24, 8, s); circ(g, -9, -4, 3.4, INK); circ(g, 9, -4, 3.4, INK); ell(g, 0, 10, 7, 5, INK); }); // bear
  at(g, -18, -10, .74, () => { FS(g, 'M-22,0 C-24,-30 24,-30 22,0 L12,12 L12,24 L-12,24 L-12,12Z', s, 4); circ(g, -9, -3, 6, INK); circ(g, 9, -3, 6, INK); S(g, 'M-4,14 L-4,22 M4,14 L4,22', INK, 3); }); // skull
  at(g, 16, -10, .72, () => { S(g, 'M-20,-18 L20,20 M20,-18 L-20,20', s, 9); FS(g, 'M-15,-4 C-16,-26 16,-26 15,-4 L8,6 L-8,6Z', s, 3.6); circ(g, -6, -8, 4, INK); circ(g, 6, -8, 4, INK); }); // crossbones
  at(g, 50, -10, .72, () => { FS(g, 'M0,-26 L22,-6 L12,22 L-12,22 L-22,-6Z', d, 4); S(g, 'M0,-16 L0,12 M-9,-6 L9,-6', s, 4); });
}
function stick(g) { S(g, 'M0,150 L0,-190', INK, 24); S(g, 'M0,150 L0,-190', '#d9a45b', 14); for (let i = 0; i < 5; i++) S(g, `M-8,${-130 + i * 14} L8,${-138 + i * 14}`, '#17191d', 6); FS(g, 'M-12,-186 L12,-190 C16,-224 48,-236 104,-240 L106,-214 C60,-208 20,-196 10,-172Z', '#17191d', 5); S(g, 'M34,-228 L36,-208 M56,-234 L58,-212 M78,-238 L80,-214', '#ece8df', 4); }
function locket(g, open) {
  FS(g, 'M0,56 C-66,16 -64,-44 -28,-46 C-12,-46 -2,-36 0,-26 C2,-36 12,-46 28,-46 C64,-44 66,16 0,56Z', '#ffd34d', 5); F(g, 'M-40,-6 C-44,-28 -30,-36 -20,-34 C-34,-26 -34,-16 -34,0Z', '#fff6c9');
  if (open) dan(g);
}
function dan(g) { // the coach in the locket: goatee, cap, intensity
  const p = 'M0,46 C-54,12 -54,-36 -26,-37 C-10,-37 -2,-28 0,-16 C2,-28 10,-37 26,-37 C54,-36 54,12 0,46Z'; F(g, p, '#123a56');
  clipTo(g, p, () => { F(g, 'M-34,60 L-22,20 L22,20 L34,60Z', '#1187cf'); at(g, 0, 0, .3, () => { F(g, HEAD, '#e2ae88'); clipTo(g, HEAD, () => F(g, SIDE, '#8d5f42')); eyes(g, { bw: 11, tilt: 9 }); FS(g, 'M-34,50 C-20,40 20,40 34,50 L30,98 C14,116 -14,116 -30,98Z', '#5b3d26', 4); S(g, 'M-14,68 L14,68', '#a8604c', 6); FS(g, 'M-82,-26 C-94,-120 94,-120 82,-26 L104,-14 L-104,-14Z', '#10222f', 5); circ(g, 0, -66, 15, '#1187cf'); }); }); S(g, p, INK, 3);
}
const BOX = { fiely: [-265, -140, 530, 560], miguel: [-215, -185, 430, 605], okeefe: [-160, -330, 420, 750], tommy: [-200, -145, 450, 565], ben: [-185, -160, 450, 580], nelms: [-190, -150, 380, 570], aaron: [-205, -140, 410, 560], phil: [-215, -155, 430, 575], rosen: [-190, -140, 380, 560], jeudy: [-210, -160, 420, 580], george: [-160, -165, 300, 585] };
/* Draw a manager's bust. o.mouth, o.blink etc. choose the variant; the rim light defaults to the team colour. */
function bust(g, id, x, y, s, t, o = {}) {
  const v = { ...o }; const rim = o.rim || (id === 'jeudy' ? TEAM.miguel.a : TEAM[id].a); delete v.rim; delete v.flip; delete v.rot; delete v.still;
  if (!o.still && (t + id.length * .7) % 3.7 < .13) v.blink = true;
  if (id === 'nelms') v.sway = Math.round(Math.sin(t * 2) * 3) * 4;
  const sp = sprite('b' + id + rim + JSON.stringify(v), BOX[id], k => DRAW[id](k, v), { rim, rimW: 6, fade: 1 });
  const br = o.still || calm ? 0 : Math.sin(t * 1.9 + id.length) * 3;
  put(g, sp, x, y + br, s, o.rot || 0, o.flip ? -1 : 1);
}
