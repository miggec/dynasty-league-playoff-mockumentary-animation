/* The film. Each scene: name, dur (seconds), rain level, caps [from, to, words, speaker?],
   cues [time, kind, value] for sound, and draw(g, t). Every number comes from the league's Sleeper records. */
const U = () => clamp(W / 1100, .64, 1);                    // character scale on narrow screens
const X = f => W * f;
const wide = () => W > 900;

const ROLL = [
  { id: 'phil', d: 5.4, tag: 'The defending champion', say: "Phil. Battery scientist. His players don't rest. They recharge.", bg: 'bolt' },
  { id: 'nelms', d: 5.8, tag: 'The thing in the mine', say: "Nelms. Lives down a mine in Western Australia. Stopped needing eyes some years ago.", bg: 'cave' },
  { id: 'ben', d: 5.2, tag: 'Two-time champion', say: 'Ben. Two titles, one small guitar. He is literally Ed Sheeran.', bg: 'fire' },
  { id: 'tommy', d: 5.4, tag: 'The dealer', say: "Tommy. This time next year he'll be a millionaire. He says that every year.", bg: 'cash' },
  { id: 'rosen', d: 5.4, tag: 'The ball knower', say: 'Rosen. A savant. He knew you were going to read this.', bg: 'plays' },
  { id: 'fiely', d: 6.2, tag: 'The tight end', say: 'Fiely. Before every game he kisses a locket. Inside it: Dan Campbell.', bg: 'steam' },
  { id: 'okeefe', d: 5.2, tag: 'The infant', say: "O'Keefe. Nobody will admit to supplying the stick.", bg: 'smash' },
  { id: 'aaron', d: 5.4, tag: 'The viking', say: 'Aaron. Ten fingers. Ten rings. None of them for winning this league.', bg: 'fog' }
];
let acc = 0; for (const r of ROLL) { r.t = acc; acc += r.d; }
const ROLL_END = acc;

function cardBack(g, T, t, kind) {
  sky(g, '#0b0c10', T.d, '#07080a');
  g.save(); g.transform(1, 0, -.28, 1, 0, 0); const k = easeOut(prog(t, 0, .35)); rect(g, W * .5 + 90 - W * .33 * k, -20, W * .74 * k, H + 40, T.a); g.fillStyle = g.createPattern(DOTS, 'repeat'); g.globalAlpha = .3; g.fillRect(W * .5 + 90 - W * .33 * k, -20, W * .3 * k, H + 40); g.restore();
  if (kind === 'bolt') { if (t % 1.9 < .16) bolt(g, X(.2) + hash(Math.floor(t / 1.9)) * X(.6), -20, 560, Math.floor(t * 9), '#ffe27a', 6); }
  if (kind === 'cave') { rock(g, t); g.save(); g.globalAlpha = .4; rect(g, 0, 0, W, H, T.d); g.restore(); }
  if (kind === 'fire') for (let i = 0; i < 40; i++) { const y = H - ((t * 190 * (.5 + hash(i)) + hash(i + 7) * 800) % 800); circ(g, hash(i + 3) * W + Math.sin(t * 2 + i) * 20, y, 2 + hash(i) * 4, i % 2 ? '#ffd27a' : '#fff'); }
  if (kind === 'cash') for (let i = 0; i < 22; i++) { const y = ((t * 170 * (.6 + hash(i)) + hash(i + 7) * 800) % 820) - 50; at(g, hash(i + 3) * W, y, 1, () => { rect(g, -24, -12, 48, 24, i % 2 ? '#9dc495' : '#7ba974'); circ(g, 0, 0, 7, '#4f7a4d'); }, t * 2 + i); }
  if (kind === 'plays') { g.save(); g.globalAlpha = .8; for (let i = 0; i < 16; i++) { const x = hash(i) * W, y = hash(i + 4) * H * .85; if (i % 2) { S2(g, x, y, 13); } else { line(g, x - 11, y - 11, x + 11, y + 11, '#fff', 4); line(g, x + 11, y - 11, x - 11, y + 11, '#fff', 4); } if (i % 3 === 0) { const kk = prog(t, .6 + i * .08, 1.4 + i * .08); g.strokeStyle = '#ffe27a'; g.lineWidth = 3; g.setLineDash([10, 9]); g.beginPath(); g.moveTo(x + 18, y); g.quadraticCurveTo(x + 90 * kk, y - 10, x + 120 * kk, y - 90 * kk); g.stroke(); g.setLineDash([]); } } g.restore(); }
  if (kind === 'steam' || kind === 'fog') fog(g, t, 420, 200, kind === 'fog' ? '#c9b8e6' : '#cfe6f5', .38);
  if (kind === 'smash') speed(g, t, W * .5, 330, '#fff', .55, 50, 300);
}
const S2 = (g, x, y, r) => { g.strokeStyle = '#fff'; g.lineWidth = 4; g.beginPath(); g.arc(x, y, r, 0, TAU); g.stroke(); };
function nameplate(g, T, tag, t, o = {}) {
  const k = easeOut(prog(t, .25, .6)), x = o.x ?? 40, y = o.y ?? (wide() ? 480 : 575), s = Math.min(112, W * .135);
  g.save(); g.translate(-(1 - k) * 500, 0); txt(g, T.name.toUpperCase(), x, y, s, { align: 'left', stroke: INK, sw: 18, max: W * .62 }); g.restore();
  const k2 = easeOut(prog(t, .45, .8)); g.save(); g.translate(-(1 - k2) * 600, 0);
  g.font = `800 40px ${NUM}`; const L = T.nfl; const m = g.measureText(L).width; rect(g, x, y + 18, m + 28, 48, INK); rect(g, x, y + 18, 8, 48, T.a); txt(g, L, x + 18, y + 55, 40, { align: 'left', font: NUM, c: '#fff' }); txt(g, tag, x + 2, y - s * .92, 32, { align: 'left', font: SERIF, c: '#fff', stroke: INK, sw: 7 }); g.restore();
}
function clash(g, A, B, t, y, s, seed = 0) { // two sides collide, again and again
  const p = (t % 2.6) / 2.6, u = U() * s; for (let i = 0; i < 4; i++) { const oy = y + i * 24 - 30, k = clamp(p * 2.1 - i * .06), gap = lerp(X(.62), 62 * u, easeIn(k)); const hit = k >= 1;
    player(g, A, hit ? 'clash' : 'run', t * 2.4 + i * .3, X(.5) - gap - i * 30 * u + hash(i + seed) * 20, oy, u, { num: 10 + i * 7 }); player(g, B, hit ? 'clash' : 'run', t * 2.4 + i * .23, X(.5) + gap + i * 30 * u, oy, u, { num: 21 + i * 9, flip: true }); }
}
const quake = (g, t) => { const p = (t % 2.6) / 2.6; if (p > .47 && p < .6 && !calm) g.translate(Math.sin(t * 90) * 7, Math.cos(t * 77) * 5); };

function xray(g, x, y, w, h, yr, big, l1, l2, on, hot) {
  rect(g, x, y, w, h, '#0a0f14'); if (on > 0) { g.save(); g.globalAlpha = on; g.fillStyle = vgrad(g, y, y + h, hot ? '#5b1a22' : '#1f5d78', hot ? '#2a0b10' : '#0f2f42'); g.fillRect(x + 5, y + 5, w - 10, h - 10); // ribcage with a football where the heart should be
    at(g, x + w / 2, y + h * .4, Math.min(w / 230, h / 300), () => { g.globalAlpha = on * .5; g.strokeStyle = '#d9f3ff'; g.lineWidth = 7; g.lineCap = 'round'; for (let i = 0; i < 5; i++) for (const s of [-1, 1]) { g.beginPath(); g.moveTo(0, -70 + i * 26); g.quadraticCurveTo(s * 86, -86 + i * 28, s * (74 - i * 5), -34 + i * 27); g.stroke(); } line(g, 0, -92, 0, 82, '#d9f3ff', 10); g.globalAlpha = on * .9; ball(g, 22, -6, .9, .5); line(g, 4, -26, 40, 14, '#ff5a66', 5); });
    txt(g, yr, x + w / 2, y + h * .2, h * .15, { font: NUM, c: '#e8f8ff', max: w - 24 }); txt(g, big, x + w / 2, y + h * .71, h * .16, { max: w - 24, c: '#fff', stroke: INK, sw: 6 }); txt(g, l1, x + w / 2, y + h * .83, h * .082, { font: NUM, max: w - 20, c: '#e8f8ff' }); if (l2) txt(g, l2, x + w / 2, y + h * .925, h * .082, { font: NUM, max: w - 20, c: hot ? '#ffc2c6' : '#a9d6ea' }); g.restore(); }
  g.strokeStyle = '#39434f'; g.lineWidth = 5; g.strokeRect(x, y, w, h);
}
function monitor(g, x, y, w, h, t, alive) {
  FS(g, 'M0,0Z', INK); rect(g, x, y, w, h, '#06100c'); g.strokeStyle = '#39434f'; g.lineWidth = 6; g.strokeRect(x, y, w, h); g.strokeStyle = alive ? '#5dff9b' : '#ff4d5a'; g.lineWidth = 4; g.beginPath();
  for (let i = 0; i <= 120; i++) { const u = i / 120, q = ((u * 3 - t * .9) % 1 + 1) % 1, v = alive ? (q > .4 && q < .44 ? -1 : q >= .44 && q < .49 ? .7 : q > .3 && q < .36 ? -.16 : 0) : 0; const px = x + 14 + u * (w - 28), py = y + h * .55 + v * h * .33; i ? g.lineTo(px, py) : g.moveTo(px, py); } g.stroke();
}
function speakerJerry(g, t, x, y, s, m, extra = {}) { bust(g, 'jeudy', x + 175 * s, y + 24 * s, s * .95, t, { mouth: extra.jm || 'smirk' }); bust(g, 'miguel', x - 95 * s, y, s, t, { mouth: m, ...(extra.rose ? { rose: 1 } : {}) }); }

const FILM = [
{ name: 'Opening', dur: 16.5, rain: .8,
  caps: [[.8, 4.4, "It started raining in September. In this league it never really stopped."], [4.7, 8, 'Ten managers. Fifteen weeks. Four places in the playoffs.'], [8.3, 11.3, 'By December, six of them would be standing outside in the cold.']],
  cues: [[0, 'music', 'dread'], [2.6, 'fx', 'thunder'], [8, 'fx', 'thunder'], [11.6, 'fx', 'boom'], [11.6, 'music', 'noir']],
  draw(g, t) {
    const z = 1 + t * .006; g.translate(W / 2, H * .7); g.scale(z, z); g.translate(-W / 2, -H * .7);
    sky(g, '#05070c', '#1a2130', '#2c3646'); circ(g, X(.78), 150, 62, '#c9d3e0'); circ(g, X(.78) - 16, 138, 62, 'rgba(20,26,38,.35)'); fog(g, t, 120, 120, '#4c5a70', .4);
    if (t > 2.6 && t < 2.9) bolt(g, X(.24), 0, 420, 3); if (t > 8 && t < 8.3) bolt(g, X(.66), 0, 400, 8);
    skyline(g, 520, 330, '#141a25', 1, t * 4, .25); skyline(g, 560, 230, '#0b0f17', 2, t * 9, .5); gate(g, X(.5), 610, U() * .86, .12, t); wetGround(g, 608, '#141a22', '#05070a');
    g.save(); g.globalAlpha = .3; poly(g, [[X(.5) - 70, 610], [X(.5) + 70, 610], [X(.5) + 190, H + 40], [X(.5) - 190, H + 40]], '#ffcf6a'); g.restore();
    const k = prog(t, 4.4, 6); if (k > 0) for (let i = 0; i < 10; i++) { const id = Object.keys(TEAM)[i], x = X(.06 + .88 * i / 9); player(g, id, 'stand', 0, x, 590 + (1 - easeOut(clamp(k * 2 - i * .1))) * 260, U() * .62, { sil: TEAM[id].a, flip: i > 4 }); }
    splashes(g, t, 620, H); rain(g, t, 200); flash(g, t, 2.6); flash(g, t, 8);
    if (t > 11.5) { rect(g, -60, -60, W + 120, H + 120, `rgba(5,6,9,${.72 * prog(t, 11.5, 11.8)})`); slam(g, 'DYNASTY', X(.5), 300, Math.min(190, W * .17), t, 11.6, 16.4, { skew: -.12 }); slam(g, 'WARRIORS', X(.5), 300 + Math.min(180, W * .155), Math.min(190, W * .17), t, 11.75, 16.4, { skew: -.12, c: RED }); if (t > 12.6) txt(g, 'The 2026 season', X(.5), 300 + Math.min(180, W * .155) + 74, 46, { font: SERIF, a: prog(t, 12.6, 13.2) * (1 - prog(t, 16, 16.4)) }); }
  } },
{ name: 'The managers', dur: ROLL_END + 15.2, rain: 0,
  caps: [...ROLL.map(r => [r.t + .5, r.t + r.d - .1, r.say]), [ROLL_END + .4, ROLL_END + 3, 'Miguel. And Jerry Jeudy, his life partner.'], [ROLL_END + 3.1, ROLL_END + 6.6, "Friends, I'll be helping with the narration. I went undefeated this year.", 'miguel'], [ROLL_END + 7.2, ROLL_END + 9.4, 'And George.'], [ROLL_END + 9.6, ROLL_END + 11.3, '...George?'], [ROLL_END + 11.6, ROLL_END + 15, 'George. Jockey. Surgeon. He named his team The Accursed. Nobody made him do that.']],
  cues: [[0, 'music', 'battle'], ...ROLL.map(r => [r.t + .02, 'fx', 'hit']), [.9, 'fx', 'zap'], [ROLL[2].t + .8, 'fx', 'strum'], [ROLL[3].t + .8, 'fx', 'horn'], [ROLL[4].t + 1.4, 'fx', 'glint'], [ROLL[5].t + 4, 'fx', 'kiss'], [ROLL[6].t + .9, 'fx', 'boom'], [ROLL_END, 'fx', 'hit'], [ROLL_END + 4.9, 'fx', 'stamp'], [ROLL_END + 7, 'music', 'silence'], [ROLL_END + 7, 'fx', 'hit'], [ROLL_END + 11.3, 'fx', 'pop'], [ROLL_END + 11.4, 'music', 'noir'], [ROLL_END + 12, 'fx', 'glint']],
  draw(g, t) {
    if (t < ROLL_END) {
      const r = ROLL.findLast(q => t >= q.t), l = t - r.t, T = TEAM[r.id], u = U(); shake(g, l, 0, 16, .35); cardBack(g, T, l, r.bg);
      const x = wide() ? X(.66) : X(.6), k = easeOut(prog(l, .05, .45)), s = (r.id === 'okeefe' ? 1.02 : 1.18) * (wide() ? 1 : .92), o = {};
      if (r.id === 'phil') o.charge = Math.min(5, 1 + Math.floor(l * 2)); if (r.id === 'rosen') o.glint = l > 1.4 && l < 3.6 ? 1 : 0; if (r.id === 'nelms') o.mouth = l > 2.6 ? 'grin' : 'x'; if (r.id === 'ben') o.mouth = l > .8 ? 'grin' : 'smirk';
      if (r.id === 'phil') glow(g, x, 330, 420, '#8fd8ff', .35 + .2 * Math.sin(t * 9)); if (r.id === 'nelms') { poly(g, [[x, 190], [-80, 40], [-80, 520]], 'rgba(255,244,200,.17)'); glow(g, x, 190, 200, '#fff3c0', .8); }
      bust(g, r.id, x + (1 - k) * 700, (r.id === 'phil' ? 190 : r.id === 'okeefe' ? 330 : 240) + (r.id === 'okeefe' && l > .8 ? -Math.abs(Math.sin(l * 9)) * 24 : 0), s, t, o);
      if (r.id === 'fiely' && l > 2.4) { const q = easeOut(prog(l, 2.4, 2.9)); rect(g, 0, 0, W, H, `rgba(4,18,30,${.75 * q})`); at(g, X(.5), 260 + (1 - q) * 300, 2.9 * U() ** .4, () => locket(g, true), Math.sin(l * 2) * .05); if (l > 4) for (let i = 0; i < 7; i++) { const a = l - 4 - i * .1; if (a > 0) at(g, X(.5) + Math.sin(i * 2.4) * 190, 260 - a * 150 + i * 14, .22 * clamp(1.8 - a), () => locket(g, false), Math.sin(a * 5 + i) * .3); } txt(g, 'Dan', X(.5), 480, 52, { font: SERIF, c: '#ffd34d' }); }
      nameplate(g, T, r.tag, l); if (l > r.d - .12) rect(g, -60, -60, W + 120, H + 120, '#fff');
    } else if (t < ROLL_END + 7) {
      const l = t - ROLL_END, T = TEAM.miguel; shake(g, l, 0, 16, .35); shake(g, l, 4.9, 12, .3); cardBack(g, T, l, 'x'); petals(g, l, 34, '#d0203a'); glow(g, X(.6), 260, 460, '#ffd9a0', .5);
      speakerJerry(g, t, wide() ? X(.62) : X(.5), 270 + (1 - easeOut(prog(l, .05, .45))) * 500, wide() ? 1.05 : .86, l > 3.1 && l < 6 && Math.floor(l * 7) % 2 ? 'grin' : 'smirk', { rose: 1 }); nameplate(g, T, 'The unreliable narrator', l); stampText(g, 'HE WENT 6–9', X(.5), 190, Math.min(92, W * .085), l, 4.9);
    } else {
      const l = t - ROLL_END - 7, T = TEAM.george; shake(g, l, 0, 12, .3); cardBack(g, T, l, 'x'); const d = easeIO(prog(l, 3.5, 4.5)) * 400, u = wide() ? 1 : .9;
      g.save(); g.translate(0, -d); at(g, wide() ? X(.66) : X(.6), 0, 1, () => { g.globalAlpha = .7; g.strokeStyle = '#fff'; g.lineWidth = 3; g.setLineDash([12, 12]); for (const [y, n] of [[90, 'Phil'], [330, 'Average manager'], [628, 'George']]) { line(g, -270, y, 270, y, '#fff', 3); g.setLineDash([]); txt(g, n, Math.min(266, W * .36), y - 10, 28, { font: NUM, align: 'right' }); g.setLineDash([12, 12]); } g.setLineDash([]); g.globalAlpha = 1; });
      bust(g, 'george', wide() ? X(.66) : X(.6), 800, .92 * u, t, { still: l < 4.6, mouth: 'grim' }); g.restore();
      if (l > 5 && l < 5.4) glow(g, X(.58), 330, 160, '#ffffff', .9); if (l > 3.9) nameplate(g, T, 'The jockey-surgeon', l - 3.9);
    }
  } },
{ name: 'Week 2: the landslide', dur: 15.5, rain: 0,
  caps: [[.6, 3.6, 'Week 2. A dust storm. Ben picked up his guitar.'], [4, 8, 'The biggest beating of the season: 101.86 points.'], [8.4, 11.8, 'We let him have that one. As a courtesy.', 'miguel'], [12.3, 15.3, 'Ben would score more points than all but two teams. Quietly. Relentlessly.']],
  cues: [[0, 'music', 'battle'], [3.4, 'fx', 'strum'], [4.2, 'fx', 'crowd'], [10.4, 'fx', 'stamp']],
  draw(g, t) {
    shake(g, t, 3.4, 26, .8); sky(g, '#2a0d05', '#b8441a', '#f0913d'); circ(g, X(.5), 400, 170, '#ffd9a0'); skyline(g, 500, 160, '#4a1a0c', 4, 0); crowd(g, 440, 520, t, '#2b120a'); pitch(g, 520, '#5a2712', '#1c0c07'); fog(g, t * 4, 420, 200, '#e0843c', .5);
    if (t < 8.2) { const b = prog(t, 3.4, 4.6), u = U();
      for (let i = 0; i < 6; i++) { const f = easeOut(b), x0 = X(.62) + i * 74 * u; player(g, 'miguel', b > 0 ? 'dive' : 'run', t * 2 + i * .2, x0 + f * (300 + i * 130), 560 + (i % 3) * 34 - Math.sin(f * 3) * (220 + hash(i) * 200), u * .9, { flip: true, rot: b > 0 ? f * (4 + i) : 0, num: 11 + i * 8 }); }
      if (b > 0 && b < 1) for (let i = 0; i < 4; i++) { g.strokeStyle = `rgba(255,240,210,${.8 * (1 - b)})`; g.lineWidth = 16 - i * 3; g.beginPath(); g.arc(X(.3), 360, b * 1300 - i * 90 > 0 ? b * 1300 - i * 90 : 0, -1, 1); g.stroke(); }
      bust(g, 'ben', X(.27), 300 + (t > 3.3 && t < 3.7 ? 14 : 0), .98 * U() ** .6, t, { mouth: t > 3.4 ? 'shout' : 'smirk' });
      score(g, 34, 'ben', 165.82, 'miguel', 63.96, easeOut(prog(t, 3.8, 6.2)), { mid: 'WK 2' });
    } else if (t < 12.1) { rect(g, 0, 0, W, H, 'rgba(20,8,4,.5)'); speakerJerry(g, t, X(.5), 270, .98 * U() ** .6, t < 11 && Math.floor(t * 7) % 2 ? 'grin' : 'smirk', { jm: 'grim' }); stampText(g, 'LOST BY 101.86', X(.5), 480, Math.min(100, W * .09), t, 10.4); }
    else { const u = U(); player(g, 'ben', 'cheer', 0, X(.24), 590, u, { num: 1 }); player(g, 'ben', 'cheer', 0, X(.78), 590, u, { num: 28, flip: true }); bust(g, 'ben', X(.5), 270, 1.05 * U() ** .6, t, { mouth: 'grin' }); }
    leaves(g, t * 2.4, 40, '#ffce8a'); streaks(g, t, '#ffd9a0', .25, 26, 1800);
  } },
{ name: 'The thing in the mine', dur: 19, rain: 0,
  caps: [[.5, 4, 'Two kilometres down, something was scheming.'], [4.3, 7.4, 'Nelms won his first four. Nobody saw him coming.'], [7.7, 11.6, 'In Week 5 he lost to Fiely, 174.80 to 119.94. He also lost Jalen Hurts. Calf.'], [11.9, 15, 'He did not appear to notice. He won the next nine.'], [15.2, 18.8, '13 and 2. The best record this league has ever seen.']],
  cues: [[0, 'music', 'dread'], [4.2, 'fx', 'glint'], [7.8, 'fx', 'hit'], [12, 'fx', 'boom'], [15.2, 'fx', 'boom']],
  draw(g, t) {
    rock(g, t); const u = U(), x = X(.5) + Math.sin(t * .5) * 60, lampA = t < 4.2 ? .15 + .85 * prog(t, 1.6, 2.1) * (hash(Math.floor(t * 11)) > .2 ? 1 : .4) : 1;
    glow(g, x, 210, 520, '#fff0b8', .42 * lampA); bust(g, 'nelms', x, 260, 1.08 * u ** .5, t, { mouth: t > 12 ? 'grin' : 'x' }); if (lampA < 1) rect(g, -60, -60, W + 120, H + 120, `rgba(3,3,5,${.86 * (1 - lampA)})`);
    // his hoard: one glowing gem per win
    const wins = t < 4.3 ? 0 : t < 8 ? Math.min(4, 1 + Math.floor((t - 4.3) * 2)) : t < 12 ? 4 : Math.min(13, 4 + Math.floor((t - 12) * 3.6));
    for (let i = 0; i < 13; i++) { const gx = X(.5) + (i - 6) * Math.min(64, W / 15), on = i < wins; at(g, gx, 520 + (i % 2) * 14, on ? 1 : .7, () => { if (on) glow(g, 0, 0, 60, '#ff4d4d', .7); FS(g, 'M0,-30 L20,-8 L12,26 L-12,26 L-20,-8Z', on ? '#e0303a' : '#241a1a', 4); if (on) F(g, 'M0,-24 L8,-8 L0,18 L-8,-8Z', '#ffb0a0'); }); }
    if (t > 7.7 && t < 11.8) score(g, 34, 'fiely', 174.8, 'nelms', 119.94, easeOut(prog(t, 7.9, 9)), { mid: 'WK 5' });
    if (t > 15.2) { txt(g, '13–2', X(.5), 150, Math.min(150, W * .16), { stroke: INK, sw: 20, scale: calm ? 1 : lerp(1.6, 1, easeOut(prog(t, 15.2, 15.5))) }); }
  } },
{ name: 'A season of inches', dur: 27, rain: .7,
  caps: [[.4, 3, 'Some weeks were wars. Some were decided by nothing at all.'], [3.2, 8, 'Week 5. Ben beats Tommy by 0.86.'], [8.4, 14, "Week 6. Aaron beats Fiely by 0.48. That's five yards. One man falling forward."], [14.4, 18.4, 'Week 8. Fiely beats Miguel by 1.66.'], [18.8, 22.4, 'Week 10. Rosen beats Miguel by 0.72.'], [22.7, 25.4, 'I remember winning both of those.', 'miguel']],
  cues: [[0, 'music', 'dread'], [3.4, 'fx', 'whoosh'], [5, 'fx', 'hit'], [8.6, 'fx', 'whoosh'], [10.2, 'fx', 'hit'], [14.5, 'fx', 'whoosh'], [15.6, 'fx', 'hit'], [18.9, 'fx', 'whoosh'], [20, 'fx', 'hit'], [24.4, 'fx', 'stamp']],
  draw(g, t) {
    const R = [[0, 'ben', 'tommy', '0.86', 152.08, 151.22, 'WK 5', 3.2], [0, 'aaron', 'fiely', '0.48', 84.62, 84.14, 'WK 6', 8.4], [0, 'fiely', 'miguel', '1.66', 108.84, 107.18, 'WK 8', 14.4], [0, 'rosen', 'miguel', '0.72', 104.74, 104.02, 'WK 10', 18.8]], u = U();
    sky(g, '#06080d', '#10151e', '#0a0d13'); floodlights(g, t, 56); crowd(g, 330, 440, t); pitch(g, 440, '#22302a', '#0c1310'); const gx = X(.62); poly(g, [[gx - 8, 440], [gx + 8, 440], [gx + 64, H + 60], [gx + 8, H + 60]], '#f4f1e8'); glow(g, gx, 560, 300, '#ffffff', .2);
    if (t < 3.2) { ball(g, gx + 10 - 60 + t * 10, 580, 2.6 * u, .3 + t * .1); }
    else if (t < 22.5) { const r = R.findLast(q => t >= q[7]), l = t - r[7], k = easeOut(prog(l, .1, 2.2)); // slow-motion dive for the line
      const x = lerp(X(-.1), gx - 118 * u, k), y = 520 - Math.sin(k * Math.PI) * 120; shake(g, l, 1.7, 9, .4); player(g, r[2], 'tackle', 0, x - 150 * u, y + 34, 1.2 * u, { num: 55 }); player(g, r[1], 'dive', 0, x, y, 1.25 * u, { num: 22 });
      if (l < 1.7) streaks(g, t, '#fff', .3, 20, 2200, 380, 700);
      score(g, 34, r[1], r[4], r[2], r[5], easeOut(prog(l, .3, 1.7)), { mid: r[6] }); if (l > 1.7) { txt(g, r[3], X(.36), 330, Math.min(210, W * .2), { font: NUM, stroke: INK, sw: 22, c: '#fff', scale: calm ? 1 : lerp(1.7, 1, easeOut(prog(l, 1.7, 2))) }); }
    } else { rect(g, 0, 0, W, H, 'rgba(4,6,10,.6)'); speakerJerry(g, t, X(.5), 280, .98 * u ** .6, t < 24.4 && Math.floor(t * 7) % 2 ? 'grin' : 'smirk', { jm: 'sad' }); stampText(g, 'LOST BOTH', X(.5), 480, Math.min(110, W * .1), t, 24.4); }
    rain(g, t * (t > 3.2 && t < 22.5 ? .45 : 1), 170);
  } },
{ name: 'The teabag', dur: 22.5, rain: 0,
  caps: [[.4, 3.4, 'Week 8. Fog. George and Aaron meet at dawn.'], [3.7, 8.2, 'They have an arrangement. The day one of them wins this league, the other eats a teabag.'], [8.5, 11.4, 'Not the tea. The bag.'], [11.8, 15.6, 'George took it, 125.72 to 119.66. Six points. A cup of tea in it.'], [16, 19.2, 'Neither of them has ever won the league.'], [19.4, 22.3, 'The teabag has never been in any danger.']],
  cues: [[0, 'music', 'noir'], [8.5, 'fx', 'hit'], [8.5, 'music', 'dread'], [11.8, 'fx', 'whoosh'], [13.4, 'fx', 'hit'], [19.4, 'fx', 'glint']],
  draw(g, t) {
    const u = U(); sky(g, '#2a2f38', '#6b7079', '#a7a59f'); circ(g, X(.5), 330, 90, 'rgba(255,244,222,.8)'); glow(g, X(.5), 330, 360, '#fff3d8', .5); skyline(g, 520, 190, '#575d68', 6, 0); pitch(g, 540, '#4a4f55', '#14171b'); fog(g, t, 430, 150, '#dfe2e6', .55);
    if (t < 8.4 || t > 11.6 && t < 15.9) { const k = easeOut(prog(t, .2, 1.4)); bust(g, 'aaron', X(wide() ? .8 : .76) + (1 - k) * 500, 260, 1.02 * u ** .7, t, { flip: 0, mouth: t > 13.4 && t < 15.9 ? 'shout' : 'grim' }); bust(g, 'george', X(.2) - (1 - k) * 400, 450, .62 * u ** .5, t, { mouth: t > 13.4 ? 'smirk' : 'grim' });
      if (t > 3.6 && t < 8.4) teabag(g, X(.47), 330, 1.35 * u ** .5, t); if (t > 11.6) { score(g, 34, 'george', 125.72, 'aaron', 119.66, easeOut(prog(t, 11.8, 13.4)), { mid: 'WK 8' }); } }
    else if (t < 11.6) { sky(g, '#0a0708', '#3a1216', '#12080a'); speed(g, t, X(.5), 360, '#ffd9c2', .4, 60, 300); teabag(g, X(.5), 400, 2.7 * u ** .5, t * 1.4, true); }
    else { rect(g, -60, 548, W + 120, 240, '#2b1d14'); rect(g, -60, 548, W + 120, 10, '#6b4a32'); at(g, X(.5), 500, 1.3, () => { FS(g, 'M-96,-60 L96,-60 C96,20 60,54 0,54 C-60,54 -96,20 -96,-60Z', '#e9e4d8', 5); clipTo(g, 'M-96,-60 L96,-60 C96,20 60,54 0,54 C-60,54 -96,20 -96,-60Z', () => rect(g, 20, -70, 100, 140, 'rgba(8,9,12,.4)')); S(g, 'M94,-40 C150,-50 146,20 76,20', INK, 20); S(g, 'M94,-40 C150,-50 146,20 76,20', '#cfc9bb', 11); ell(g, 0, -60, 96, 15, '#6b3a18'); S(g, 'M-30,-62 C-60,-20 -90,-10 -112,10', '#f2eee2', 3); FS(g, 'M-134,8 L-94,8 L-94,40 L-134,40Z', '#c8202c', 3); }); for (let i = 0; i < 3; i++) { g.strokeStyle = 'rgba(255,255,255,.4)'; g.lineWidth = 7; g.beginPath(); for (let k = 0; k < 14; k++) { const yy = 410 - k * 18, xx = X(.5) - 50 + i * 50 + Math.sin(k * .5 + t * 2 + i) * 14; k ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.stroke(); } txt(g, 'George 0 titles', X(.2), 440, 46, { font: SERIF, c: INK, max: W * .3 }); txt(g, 'Aaron 0 titles', X(.8), 440, 46, { font: SERIF, c: INK, max: W * .3 }); }
    fog(g, t * 1.6, 560, 80, '#e6e8ec', .4);
  } },
{ name: 'The injuries', dur: 17.5, rain: 1,
  caps: [[.4, 3.4, 'Then the injuries came.'], [3.6, 6.6, 'Davante Adams. Hamstring. Tommy lost his top receiver in October.'], [6.8, 10, 'Lamar Jackson. Thumb. First snap of the game. Fiely got zero.'], [10.2, 13, 'Puka Nacua. Knee. Miguel would not win again until Week 13.'], [13.2, 17.2, 'Drake Maye. Ankle. Tommy had just lost his quarterback. Tommy was already on the phone.']],
  cues: [[0, 'music', 'silence'], [.2, 'fx', 'thunder'], [1, 'music', 'dread'], [3.6, 'fx', 'hit'], [6.8, 'fx', 'hit'], [10.2, 'fx', 'hit'], [13.2, 'fx', 'hit'], [13.4, 'fx', 'thunder']],
  draw(g, t) {
    const R = [[3.6, 'tommy', 'ADAMS', 'HAMSTRING', 17], [6.8, 'fiely', 'JACKSON', 'THUMB', 8], [10.2, 'miguel', 'NACUA', 'KNEE', 12], [13.2, 'tommy', 'MAYE', 'ANKLE', 10]], u = U();
    sky(g, '#05070b', '#141a24', '#080b10'); floodlights(g, t, 40, '#bcd0f0'); wetGround(g, 470, '#18211e', '#060908'); splashes(g, t, 490, H, 60);
    if (t < 3.6) { player(g, 'nelms', 'down', 0, X(.5), 470, 1.7 * u, { num: 1 }); }
    else { const r = R.findLast(q => t >= q[0]), l = t - r[0], T = TEAM[r[1]]; shake(g, l, 0, 14, .4); glow(g, X(.5), 420, 420, T.a, .35); player(g, r[1], 'down', 0, X(wide() ? .76 : .72), 450, 1.75 * u, { num: r[4], flip: true }); txt(g, r[2], wide() ? X(.07) : 30, 330, Math.min(150, W * .14), { align: 'left', stroke: INK, sw: 18, max: W * .62 }); txt(g, r[3], wide() ? X(.07) : 30, 420, Math.min(90, W * .1), { align: 'left', font: NUM, c: RED, stroke: INK, sw: 10 }); }
    rain(g, t, 280, { speed: 1800 }); flash(g, t, .2); flash(g, t, 13.4);
  } },
{ name: 'The market', dur: 26, rain: .35,
  caps: [[.5, 3.8, 'Where others saw wreckage, Tommy saw stock.'], [4, 8.4, 'Tee Higgins, in. Saquon Barkley, in. Twelve trades in the league this year. Tommy was in seven of them.'], [8.8, 12.4, 'Then, one night in November, a small man came to the stall.'], [12.8, 17, 'George handed over Bo Nix and Ashton Jeanty.'], [17.2, 21.2, "He took home Drake Maye, who had wrecked his ankle five days earlier."], [21.6, 25.6, 'They shook on it. Remember that handshake.']],
  cues: [[0, 'music', 'noir'], [.6, 'fx', 'horn'], [4, 'fx', 'hit'], [5.4, 'fx', 'hit'], [8.8, 'music', 'dread'], [12.8, 'fx', 'hit'], [14.2, 'fx', 'hit'], [17.2, 'fx', 'hit'], [21.8, 'fx', 'boom']],
  draw(g, t) {
    const u = U(); brick(g, '#1d1614', '#0c0908'); g.fillStyle = vgrad(g, 0, H, 'rgba(5,5,8,.75)', 'rgba(5,5,8,.1)', 'rgba(5,5,8,.8)'); g.fillRect(-60, -60, W + 120, H + 120); lamp(g, X(.86), 60, 260); wetGround(g, 590, '#1b1a1c', '#070708');
    const card = (n, tm, x, y, a, sub, rot) => { if (t < a) return; const k = back(prog(t, a, a + .35)), T = TEAM[tm]; at(g, x, y, k * (wide() ? 1 : .74), () => { FS(g, 'M-92,-120 L92,-120 L92,120 L-92,120Z', '#efe9db', 5); rect(g, -80, -108, 160, 146, T.a); at(g, 0, -34, 1.35, () => helmet(g, T)); txt(g, n, 0, 76, 34, { c: INK, max: 164 }); txt(g, sub, 0, 106, 24, { font: NUM, c: '#7a1a20', max: 164 }); }, rot); };
    if (t < 8.6) { van(g, t, lerp(X(-.4), X(.3), easeOut(prog(t, .3, 1.6))), 500, .95 * u); bust(g, 'tommy', X(wide() ? .7 : .72), 300 + (1 - easeOut(prog(t, 1, 1.5))) * 600, 1.02 * u ** .7, t, { mouth: 'grin' }); card('HIGGINS', 'tommy', X(wide() ? .16 : .2), 190, 4, 'FROM MIGUEL', -.08); card('BARKLEY', 'tommy', X(wide() ? .36 : .5), 180, 5.4, 'FROM MIGUEL', .06); }
    else { const hs = t > 21.6; bust(g, 'tommy', X(wide() ? .76 : .77), 270, 1.05 * u ** .7, t, { mouth: hs ? 'grin' : 'smirk' });
      const k = easeOut(prog(t, 8.8, 10.6)); georgeSmall(g, lerp(-120, X(.2), k), 640, 1.15 * u ** .5, t * (k < 1 ? 3 : 1), { mouth: hs ? 'smirk' : 'grim', scalpel: 0 }); FS(g, `M${X(.44)},470 L${X(1.1)},470 L${X(1.1)},730 L${X(.44)},730Z`, '#3a2a1a', 5); rect(g, X(.44), 470, W, 22, '#ffb612'); txt(g, "TOMMY'S", X(.72), 580, 64, { c: '#ffb612', max: W * .4 });
      const mv = easeIO(prog(t, 15, 16)), b = lerp(0, X(.42), mv); if (!hs) { card('NIX', mv > .5 ? 'tommy' : 'george', X(.16) + b, 200, 12.8, 'TO TOMMY', -.07); card('JEANTY', mv > .5 ? 'tommy' : 'george', X(wide() ? .32 : .4) + b, 210, 14.2, 'TO TOMMY', .06); if (t > 17.2) card('MAYE', 'george', X(.2), 200, 17.2, 'TO GEORGE · INJURED', -.04); }
      else { rect(g, 0, 0, W, H, `rgba(6,6,9,${.72 * prog(t, 21.6, 22)})`); at(g, X(.5), 330, 1.35 * u ** .5, () => { glow(g, 0, 0, 380, '#ffd98a', .4); const q = easeOut(prog(t, 21.6, 21.95)); g.save(); g.translate((1 - q) * 420, 0); FS(g, 'M460,-74 L110,-54 L110,54 L460,80Z', '#a9743c', 6); FS(g, 'M90,-60 L140,-62 L140,62 L90,60Z', '#f3e7cd', 5); FS(g, 'M96,-44 C30,-56 -20,-46 -56,-22 L-64,6 L-40,30 C-6,46 50,50 96,44Z', '#eebd98', 6); for (let i = 0; i < 3; i++) FS(g, `M${-60 + i * 34},-24 l26,-6 l4,20 l-26,6Z`, '#ffcf3f', 4); g.restore(); g.save(); g.translate(-(1 - q) * 420, 0); FS(g, 'M-420,-26 L-90,-18 L-90,24 L-420,34Z', '#f2f4f8', 5); for (let i = 0; i < 6; i++) poly(g, [[-390 + i * 50, -20], [-370 + i * 50, 3], [-390 + i * 50, 26], [-410 + i * 50, 3]], '#2f6fd6'); FS(g, 'M-94,-16 C-60,-24 -30,-16 -14,0 C-20,16 -50,28 -94,22Z', '#f1c9ab', 5); g.restore(); }); }
    } rain(g, t, 90, { c: 'rgba(205,220,240,.22)' });
  } },
{ name: 'The Tom Bowl', dur: 27, rain: 0,
  caps: [[.4, 3.4, "Week 11. Snow. The Tom Bowl: Fiely against O'Keefe."], [3.6, 6.2, 'They hate each other.'], [10.4, 12.8, 'They do not hate each other.'], [15.4, 18.6, 'They would rather die than say so.'], [19, 23, "Fiely, 117.62 to 103.00. Four Tom Bowls played. Four won by Fiely."], [23.4, 26.8, "O'Keefe finished 2 and 13, and is overdue a nap."]],
  cues: [[0, 'music', 'battle'], [2.6, 'fx', 'hit'], [5.2, 'fx', 'hit'], [7, 'music', 'silence'], [7, 'fx', 'glint'], [7.6, 'music', 'love'], [14.2, 'fx', 'hit'], [14.2, 'music', 'battle'], [20.6, 'fx', 'boom'], [24, 'fx', 'boom']],
  draw(g, t) {
    const u = U(), love = t > 7 && t < 14.2; if (love) sky(g, '#5b2145', '#d9638f', '#ffc7a8'); else sky(g, '#232c3a', '#5f6e82', '#aab6c4');
    if (!love) { skyline(g, 480, 170, '#4b586a', 9, 0); crowd(g, 420, 500, t, '#2b3442'); g.fillStyle = vgrad(g, 500, H, '#dbe4ec', '#8496a8'); g.fillRect(-60, 500, W + 120, 300); quake(g, t); }
    if (t < 7 || t > 14.2 && t < 23.2) {
      if (t < 3.5) clash(g, 'fiely', 'okeefe', t, 530, 1.2, 3); const k = easeOut(prog(t, 3.4, 3.9));
      if (t > 3.4) { const lunge = t < 7 ? Math.max(0, Math.sin(t * 4)) * 26 : Math.max(0, Math.sin(t * 6)) * 34; speed(g, t, X(.5), 330, '#fff', .55, 50, 300); bust(g, 'fiely', X(.24) - (1 - k) * 500 + lunge, 270, 1.0 * u ** .8, t, { mouth: 'shout' }); bust(g, 'okeefe', X(.76) + (1 - k) * 500 - lunge, 390, .86 * u ** .8, t, { mouth: 'shout', rot: Math.sin(t * 6) * .05 }); }
      if (t > 19) score(g, 34, 'fiely', 117.62, 'okeefe', 103, easeOut(prog(t, 19, 20.6)), { mid: 'WK 11' });
    } else if (love) { const l = t - 7, z = 1 + l * .02; glow(g, X(.5), 330, 520, '#fff0d8', .7); at(g, X(.5), 360, z, () => { g.translate(-X(.5), -360); bust(g, 'fiely', X(.25), 300, 1.05 * u ** .8, t * .5, { mouth: 'smirk' }); bust(g, 'okeefe', X(.76), 380, .9 * u ** .8, t * .5, { mouth: 'smirk', love: 1, stick: 0 }); }); petals(g, t, 60, '#ffd3e0'); for (let i = 0; i < 9; i++) { const a = .5 + .5 * Math.sin(t * 2 + i * 2); at(g, hash(i + 3) * W, 60 + hash(i + 8) * 420, 1, () => { g.globalAlpha = a * .8; F(g, 'M0,-22 L5,-5 L22,0 L5,5 L0,22 L-5,5 L-22,0 L-5,-5Z', '#fff'); g.globalAlpha = 1; }); } flash(g, t, 7, '#fff', .5); }
    else { at(g, X(.5), 340, 1.05 * u ** .5, () => { bust(g, 'okeefe', 0, 0, 1, t, { mouth: 'sad', blink: 1, stick: 0 }); }); for (let i = 0; i < 3; i++) { const p = (t * .5 + i / 3) % 1; txt(g, 'z', X(.5) + 130 + p * 90, 250 - p * 150, 40 + p * 50, { font: SERIF, c: '#fff', a: 1 - p }); } }
    if (!love) snow(g, t, 240, -420); flash(g, t, 14.2, '#fff', .5);
  } },
{ name: 'Charge and collapse', dur: 32, rain: .5,
  caps: [[.4, 4, 'The same weekend, Rosen did something that happened only twice all season.'], [4.2, 8.6, 'A perfect lineup. Every start correct. 144.50 points, and not one left on the bench.'], [9, 12, 'Phil, meanwhile, was 8 and 2.'], [12.2, 16.6, 'With Kenneth Walker hurt, the battery went. Four straight losses.'], [17, 20.6, 'Miguel woke up in Week 14 and dropped 175.42. The highest score of the season.'], [20.8, 24, 'And that, friends, is how I won the championship.', 'miguel'], [26.4, 31.6, 'One week left. Three men on 8 and 6: Phil, Tommy, and one other.']],
  cues: [[0, 'music', 'noir'], [4.2, 'fx', 'glint'], [4.2, 'fx', 'hit'], [9, 'fx', 'zap'], [12.4, 'fx', 'down'], [17, 'music', 'battle'], [17, 'fx', 'boom'], [23, 'fx', 'stamp'], [26, 'music', 'dread'], [26, 'fx', 'thunder']],
  draw(g, t) {
    const u = U();
    if (t < 8.8) { cardBack(g, TEAM.rosen, 9, 'plays'); bust(g, 'rosen', X(wide() ? .7 : .62), 250, 1.12 * u ** .5, t, { glint: t > 4.2 ? 1 : 0, mouth: t > 5 ? 'smirk' : 'grim' }); const N = [['WARD', 21.22], ['MENDOZA', 23.88], ['COLEMAN', 32.9], ['BROWN', 6.1], ['EVANS', 19.9], ['McMILLAN', 16.1], ['COLLINS', 13.3], ['WADDLE', 7.6], ['TAYLOR', 3.5]]; const x = wide() ? X(.07) : 24, w = wide() ? 380 : W * .5; N.forEach((n, i) => { const k = easeOut(prog(t, 1 + i * .3, 1.3 + i * .3)); if (k <= 0) return; g.save(); g.globalAlpha = k; g.translate((1 - k) * -120, 0); const y = 70 + i * 54; rect(g, x, y, w, 46, 'rgba(8,9,12,.85)'); txt(g, n[0], x + 14, y + 35, 32, { font: NUM, align: 'left', max: w * .5 }); txt(g, n[1].toFixed(2), x + w - 54, y + 35, 32, { font: NUM, align: 'right', c: '#ffd873' }); g.strokeStyle = '#6dff9c'; g.lineWidth = 6; g.beginPath(); g.moveTo(x + w - 38, y + 24); g.lineTo(x + w - 28, y + 34); g.lineTo(x + w - 12, y + 12); g.stroke(); g.restore(); }); }
    else if (t < 16.8) { const l = t - 8.8, dead = t > 12.4, ch = !dead ? 5 : Math.max(0, 4 - Math.floor((t - 12.4) * 1.3)); sky(g, '#06090f', dead ? '#141820' : '#0d3a5c', '#05070a'); if (!dead) { glow(g, X(.5), 300, 560, '#59c4ff', .5); if (t % 1 < .15) bolt(g, X(.2 + hash(Math.floor(t)) * .6), -10, 560, Math.floor(t * 8), '#ffe27a', 7); } bust(g, 'phil', X(wide() ? .66 : .62), 200, 1.14 * u ** .5, t, { charge: ch, mouth: dead ? (ch ? 'grim' : 'sad') : 'grin' });
      const x = wide() ? X(.08) : 26, w = Math.min(300, W * .36); FS(g, `M${x},210 L${x + w},210 L${x + w},350 L${x},350Z`, '#0b0d12', 7); rect(g, x + w, 250, 16, 60, '#8d97a5'); g.strokeStyle = '#8d97a5'; g.lineWidth = 6; g.strokeRect(x, 210, w, 140); const f = ch / 5; rect(g, x + 12, 222, (w - 24) * Math.max(f, .03), 116, f > .5 ? '#7df25a' : f > .25 ? '#ffc62f' : RED); const L = dead ? 8 + '–' + Math.min(6, 2 + Math.floor((t - 12.4) * 1.3)) : '8–2'; txt(g, L, x, 480, Math.min(140, W * .16), { align: 'left', stroke: INK, sw: 16 }); }
    else if (t < 25.9) { shake(g, t, 17, 20, .5); sky(g, '#2a0a04', '#d9481a', '#ffb45e'); speed(g, t, X(.5), 300, '#fff', .5); speakerJerry(g, t, X(.5), 280, .98 * u ** .6, t < 23 && Math.floor(t * 7) % 2 ? 'grin' : 'smirk', { rose: 1 }); if (t < 20.7) txt(g, '175.42', X(.5), 160, Math.min(170, W * .17), { font: NUM, stroke: INK, sw: 20 }); stampText(g, 'FINISHED 7TH', X(.5), 480, Math.min(104, W * .092), t, 23); }
    else { sky(g, '#06080d', '#1d2634', '#0a0e14'); if (t < 26.3) bolt(g, X(.7), 0, 420, 4); gate(g, X(.5), 600, u * .8, .35, t); wetGround(g, 598, '#141a22', '#05070a'); const k = easeOut(prog(t, 26.6, 28)); player(g, 'phil', 'stand', 0, X(.18), 570, 1.05 * u, { sil: TEAM.phil.a }); player(g, 'tommy', 'stand', 0, X(.82), 570, 1.05 * u, { sil: TEAM.tommy.a, flip: true }); if (t > 28.6) { const q = easeOut(prog(t, 28.6, 29.4)); g.save(); g.globalAlpha = q; glow(g, X(.5), 560, 160, '#5b9bff', .7); georgeSmall(g, X(.5), 606, .5 * u ** .3, t, { mouth: 'grim' }); g.restore(); } txt(g, '8–6', X(.18), 320, 74, { stroke: INK, sw: 12 }); txt(g, '8–6', X(.82), 320, 74, { stroke: INK, sw: 12 }); if (t > 28.6) txt(g, '8–6', X(.5), 444, 38, { stroke: INK, sw: 8 }); rain(g, t, 200); flash(g, t, 26); }
  } },
{ name: 'The ride', dur: 33, rain: 0,
  caps: [[.6, 3.2, 'Which brings us to George.'], [3.6, 7, 'He started 1 and 3. People laughed.'], [7.3, 11, 'Then he won six of eight. He beat Tommy. He beat Fiely. He beat Ben.'], [11.3, 15, '161.38 against Miguel. 156.72 against O\'Keefe. The small man was flying.'], [15.3, 19.2, 'He has been in this league six seasons. He has never once made the playoffs.'], [19.6, 24.4, 'But now it was simple. Beat Tommy in Week 15, and George was in.'], [25, 28.4, 'Not even George could mess this up.'], [28.8, 32.4, 'Ride, little man. Ride.']],
  cues: [[0, 'music', 'silence'], [1, 'fx', 'whinny'], [3.4, 'music', 'hope'], [7.3, 'fx', 'whoosh'], [11.3, 'fx', 'crowd'], [19.6, 'fx', 'crowd'], [28.8, 'fx', 'whinny']],
  draw(g, t) {
    const u = U(), d = easeIO(prog(t, 3, 14)); sky(g, d > .5 ? '#29406e' : '#0a0e17', d > .5 ? '#e58a5a' : '#2a3448', d > .5 ? '#ffe0a0' : '#4c5768'); if (d <= .5) { g.save(); g.globalAlpha = d * 2; sky(g, '#29406e', '#e58a5a', '#ffe0a0'); g.restore(); }
    const sy = lerp(760, 330, easeOut(prog(t, 3, 18))); glow(g, X(.62), sy, 620, '#ffe9b0', .8 * d); circ(g, X(.62), sy, 100, '#fff4d6'); g.save(); g.globalAlpha = .16 * d; for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + t * .05; poly(g, [[X(.62), sy], [X(.62) + Math.cos(a) * 1500, sy + Math.sin(a) * 1500], [X(.62) + Math.cos(a + .14) * 1500, sy + Math.sin(a + .14) * 1500]], '#fff2c8'); } g.restore();
    const v = t < 3.2 ? 0 : (t - 3.2) * 260; skyline(g, 540, 150, '#5d4a5a', 3, v * .12); skyline(g, 570, 90, '#352c3c', 5, v * .3); g.fillStyle = vgrad(g, 560, H, '#3f3a34', '#15130f'); g.fillRect(-60, 560, W + 120, 240);
    for (let i = 0; i < 14; i++) { const fx = ((i * 170 - v * 2.2) % (170 * 14) + 170 * 14) % (170 * 14) - 170; rect(g, fx, 520, 10, 74, '#ece8df'); } rect(g, -60, 528, W + 120, 11, '#ece8df');
    if (t < 25) { const run = t > 3.2; horse(g, t * 2.3, X(wide() ? .4 : .46) + Math.sin(t * .7) * 30, 480 + (run && !calm ? -Math.abs(Math.sin(t * 2.3 * Math.PI)) * 16 : 0), 1.12 * u ** .6, run ? { arm: t > 11.3 ? 1 : 0, rim: '#ffe2ae' } : { stand: 1, rim: '#9fb6da' }); if (run) for (let i = 0; i < 9; i++) { const p = (t * 1.6 + i / 9) % 1; ell(g, X(.3) - p * 330, 640 - p * 40 - hash(i) * 20, 18 + p * 40, 10 + p * 20, `rgba(220,190,150,${.35 * (1 - p)})`); }
      const W8 = [['1–3', 3.8, 7.1], ['7–5', 9, 11.2], ['8–6', 12.6, 15.2]]; for (const [s, a, b] of W8) slam(g, s, X(wide() ? .78 : .76), 210, Math.min(150, W * .16), t, a, b, { stroke: INK, sw: 18 });
      if (t > 15.3 && t < 19.4) slam(g, '0 FOR 5', X(wide() ? .74 : .68), 210, Math.min(110, W * .095), t, 15.8, 19.3, { stroke: INK, sw: 18 }); if (t > 19.6) slam(g, 'WIN AND IN', X(.5), 170, Math.min(150, W * .13), t, 20, 24.8, { stroke: INK, sw: 20, c: '#ffe08a' }); if (run) streaks(g, t, '#fff6da', .3, 20, 2400, 60, 520); }
    else { speed(g, t, X(.5), 350, '#fff6da', .6, 60, 330); const k = easeOut(prog(t, 25, 25.4)), z = 1.2 + (t - 25) * .03; bust(g, 'george', X(.5), 330 + (1 - k) * 400, z * u ** .4, t, { mouth: 'smirk', rim: '#ffd98a' }); }
    petals(g, t, 24, '#ffe6c4');
  } },
{ name: 'Week 15', dur: 45, rain: 1,
  caps: [[.6, 3.4, 'Week 15. Last game of the regular season.'], [3.7, 7.4, 'George against Tommy. The winner is in. The loser is out.'], [8, 11.2, 'George could see the light inside.'], [11.5, 14.4, 'He could hear them laughing in there. It sounded warm.'], [15.2, 18, 'And then he heard something else.'], [20.4, 23.4, 'Bo Nix. 23.04 points.'], [23.6, 26.4, 'Ashton Jeanty. 19.50.'], [26.6, 30.2, "George knew them both. He'd sold them to Tommy a month ago."]],
  cues: [[0, 'music', 'dread'], [.3, 'fx', 'thunder'], [3.7, 'fx', 'boom'], [7.6, 'music', 'race'], [7.6, 'fx', 'whinny'], [15, 'fx', 'horn'], [16.8, 'fx', 'horn'], [18.3, 'fx', 'thunder'], [20.4, 'fx', 'hit'], [23.6, 'fx', 'hit'], [27, 'fx', 'horn'], [30.6, 'fx', 'whoosh'], [31, 'fx', 'splash'], [34.6, 'fx', 'horn'], [36.2, 'music', 'silence'], [36.2, 'fx', 'gate'], [40, 'fx', 'boom']],
  draw(g, t) {
    const u = U(), shut = t < 7.6 ? lerp(0, .25, prog(t, 3.5, 7.6)) : t < 34 ? lerp(.25, .52, prog(t, 7.6, 34)) : t < 36.2 ? lerp(.52, .62, prog(t, 34, 36.1)) : 1; shake(g, t, 36.2, 30, .7);
    if (t < 7.6) { sky(g, '#040509', '#151b28', '#0a0d14'); if (t < .7) bolt(g, X(.25), 0, 430, 2); gate(g, X(.5), 590, (1 + t * .02) * u ** .8, shut, t); wetGround(g, 588, '#161c25', '#05070a'); g.save(); g.globalAlpha = .28; poly(g, [[X(.5) - 90, 590], [X(.5) + 90, 590], [X(.5) + 260, H + 40], [X(.5) - 260, H + 40]], '#ffcf6a'); g.restore(); score(g, 34, 'tommy', 0, 'george', 0, 0, { mid: 'WK 15' }); }
    else if (t < 34) { // the race
      const v = (t - 7.6) * 900, night = '#05070c'; sky(g, night, '#1a2333', '#273243'); if (t > 18.2 && t < 18.6) bolt(g, X(.35), 0, 420, 7); const gz = lerp(.16, .5, prog(t, 7.6, 34)) * u ** .5; skyline(g, 500, 230, '#10151f', 1, v * .05, .3); gate(g, X(.83) , 520, gz, shut, t); g.fillStyle = vgrad(g, 518, H, '#1a212b', '#06080b'); g.fillRect(-60, 518, W + 120, 260);
      for (let i = 0; i < 12; i++) { const x = ((i * 220 - v * 1.6) % 2640 + 2640) % 2640 - 220; rect(g, x, 610, 120, 7, 'rgba(236,232,223,.4)'); } streaks(g, t, '#cfe0f5', .3, 34, 3200, 80, 700); splashes(g, t, 560, H, 50);
      const over = easeIO(prog(t, 27, 32)), hx = lerp(X(wide() ? .56 : .56), X(.18), over), vx = t < 15 ? -700 : lerp(-420, X(wide() ? .2 : .2), easeOut(prog(t, 15, 18.4))) + over * X(.52);
      if (t > 14.8 && t < 19) glow(g, Math.max(0, vx + 240), 470, 420, '#ffedaa', .6);
      horse(g, t * 2.8, hx, 430 - (calm ? 0 : Math.abs(Math.sin(t * 2.8 * Math.PI)) * 14), .92 * u ** .7, {}); if (vx > -500) van(g, t, vx, 535, .92 * u ** .7, { cargo: 1, rot: Math.sin(t * 9) * .02 });
      if (t > 31 && t < 32.6) for (let i = 0; i < 34; i++) { const p = prog(t, 31, 31.4 + hash(i) * 1.1); circ(g, hx + 260 * u - p * (200 + hash(i + 3) * 340), 620 - Math.sin(p * 3) * (150 + hash(i + 5) * 260), 5 + hash(i) * 12, `rgba(170,195,225,${.85 * (1 - p)})`); }
      if (t > 20.4 && t < 30.4) { const w2 = t > 23.6; slam(g, w2 ? '19.50' : '23.04', X(wide() ? .24 : .3), 268, Math.min(170, W * .17), t, w2 ? 23.6 : 20.4, w2 ? 26.5 : 23.5, { font: NUM, stroke: INK, sw: 20, c: '#ffc31f' }); if (t < 26.5) txt(g, w2 ? 'JEANTY' : 'NIX', X(wide() ? .24 : .3), 322, 46, { stroke: INK, sw: 9 }); if (t > 26.6) { rect(g, -60, 130, W + 120, 250, INK); g.save(); g.beginPath(); g.rect(-60, 142, W + 120, 226); g.clip(); rect(g, -60, 140, W + 120, 240, TEAM.george.d); streaks(g, t, '#8fb8ff', .5, 24, 2600, 140, 380); bust(g, 'george', X(.5), 272, 1.25, t, { still: 1, mouth: 'sad', scalpel: 0, tone: 1 }); g.restore(); } }
      score(g, 34, 'tommy', prog(t, 8, 33.4) * 92.1 + 23.04 * easeOut(prog(t, 20.4, 21.6)) + 19.5 * easeOut(prog(t, 23.6, 24.8)), 'george', 112 * (1 - (1 - prog(t, 7.8, 33.4)) ** 2.2), 1, { mid: 'WK 15' }); flash(g, t, 18.2);
    } else if (t < 39.8) { // through the gate
      sky(g, '#040509', '#151b28', '#0a0d14'); gate(g, X(.5), 590, 1.25 * u ** .8, shut, t); wetGround(g, 588, '#161c25', '#05070a'); const k = easeIn(prog(t, 34, 35.9)); if (t < 36) { g.save(); at(g, X(.5), lerp(690, 575, k), 1, () => van(g, t, 0, 0, lerp(1.0, .22, k) * u ** .6, { cargo: 1 })); g.restore(); } const hk = easeOut(prog(t, 35, 37.6)); horse(g, t * 2.8, lerp(-260, X(.24), hk), 560, .74 * u ** .6, t > 37.4 ? { stand: 1 } : {}); if (t > 36.2) score(g, 34, 'tommy', 135.02, 'george', 112.28, 1, { mid: 'FINAL' }); else score(g, 34, 'tommy', 135.02, 'george', 112.28, .99, { mid: 'WK 15' }); flash(g, t, 36.2, '#fff', .5);
    } else { rect(g, -60, -60, W + 120, H + 120, INK); const a = prog(t, 40, 40.1); txt(g, '135.02', X(.5), 300, Math.min(210, W * .22), { font: NUM, a, c: '#ffc31f' }); txt(g, '112.28', X(.5), 300 + Math.min(180, W * .19), Math.min(210, W * .22), { font: NUM, a: prog(t, 41, 41.1), c: '#5b9bff' }); if (t > 42.2) txt(g, 'George finished fifth. Four go through.', X(.5), 300 + Math.min(180, W * .19) + 90, 40, { font: SERIF, a: prog(t, 42.2, 42.8) }); }
    if (t < 39.8) rain(g, t, 300, { speed: 2000, slant: t > 7.6 && t < 34 ? -.7 : -.25 });
  } },
{ name: 'Outside', dur: 17, rain: .8,
  caps: [[7.6, 10, 'Fifth.'], [10.4, 12.6, 'Again.'], [13.6, 16.8, 'All right. This was never a season recap.']],
  cues: [[0, 'music', 'silence'], [4.6, 'fx', 'whinny'], [7, 'fx', 'trombone'], [13.2, 'fx', 'scratch'], [13.4, 'music', 'comic']],
  draw(g, t) {
    const u = U(); sky(g, '#05070b', '#141a26', '#0b0f16'); gate(g, X(.5), 480, 1.1 * u ** .8, 1, t, { dark: 1 }); wetGround(g, 478, '#161c25', '#05070a'); splashes(g, t, 500, H, 50);
    const tr = t > 4.4; horse(g, 0, X(.5) + 170 * u, 490, .74, { stand: 1, jockey: 0 }); georgeSmall(g, X(.5) - 90 * u, 592, .6, t, { mouth: 'sad', sad: 1, blink: t % 4 < .2 ? 1 : 0 }); if (tr) at(g, X(.5) + 260 * u, 330, 1, () => { txt(g, '...', 0, 0, 60, { c: '#fff', a: prog(t, 4.6, 5) * (1 - prog(t, 6.6, 7)) }); });
    rain(g, t, 240); if (t > 13.2) { poly(g, [[X(.5) - 70, -40], [X(.5) + 10, -40], [X(.5) + 150, H + 40], [X(.5) - 290, H + 40]], `rgba(255,244,214,${.34 * prog(t, 13.2, 13.4)})`); }
  } },
{ name: 'The case of George', dur: 60, rain: 0,
  caps: [[.4, 3.6, 'It was an autopsy.'], [4, 8, 'Six seasons of George. Playoff appearances: none.'], [8.2, 13.4, '2021. Final week. Win and he was in. He lost by 84.68, to the team that took his place.'], [13.6, 16.2, '2022. Tenth. Out of ten.'], [16.4, 18.8, '2023. Three wins.'], [19, 21.4, '2024. Eighth. A golden age.'], [21.6, 27.8, '2025. Final week. Win and he was in. He lost to Aaron. Phil took the spot, and then took the title.'], [28, 32, "2026. Final week. Win and he was in. You've seen it."], [32.6, 36.6, 'Three times, one win from the playoffs. Three times, George happened.'], [37.2, 42.4, 'Consider the surgery. Lamar Jackson: hurt his thumb on 1 November. George bought him on 12 November.'], [42.6, 47, 'Drake Maye: hurt his ankle on 15 November. George bought him on 20 November.'], [47.2, 51, 'Combined points for George: zero. Point. Zero. Zero.'], [51.2, 55, "He's a surgeon. He keeps buying patients."], [55.6, 59.6, 'Time of death: Week 15.']],
  cues: [[0, 'music', 'comic'], [4, 'fx', 'hit'], [8.2, 'fx', 'pop'], [13.6, 'fx', 'pop'], [16.4, 'fx', 'pop'], [19, 'fx', 'pop'], [21.6, 'fx', 'pop'], [28, 'fx', 'pop'], [32.6, 'fx', 'boom'], [37.2, 'fx', 'hit'], [42.6, 'fx', 'hit'], [47.4, 'fx', 'stamp'], [54.6, 'music', 'silence'], [54.7, 'fx', 'beep'], [55.1, 'fx', 'beep'], [55.5, 'fx', 'flat']],
  draw(g, t) {
    const u = U(); rect(g, -60, -60, W + 120, H + 120, '#0f2a30'); g.strokeStyle = 'rgba(160,220,225,.1)'; g.lineWidth = 2; g.beginPath(); for (let x = 0; x < W; x += 60) { g.moveTo(x, 0); g.lineTo(x, H); } for (let y = 0; y < H; y += 60) { g.moveTo(0, y); g.lineTo(W, y); } g.stroke(); glow(g, X(.5), -40, 620, '#d9fbff', .4);
    if (t < 4) { bust(g, 'george', X(.5), 330, 1.05 * u ** .4, t, { mask: 1, sad: 1 }); for (const s of [-1, 1]) at(g, X(.5) + s * 210, 40, 1, () => { ell(g, 0, 0, 120, 40, '#d8e2e6'); ell(g, 0, 8, 100, 28, '#fbffff'); }); }
    else if (t < 37) { const Y = [['2021', '9TH', 'WIN AND IN', 'LOST BY 84.68', 8.2, 1], ['2022', '10TH', 'OF TEN', '4–10', 13.6, 0], ['2023', '9TH', '3–12', '', 16.4, 0], ['2024', '8TH', '5–10', '', 19, 0], ['2025', '6TH', 'WIN AND IN', 'LOST TO AARON', 21.6, 1], ['2026', '5TH', 'WIN AND IN', 'LOST TO TOMMY', 28, 1]], cols = wide() ? 6 : 3, gap = 14, w = (W - 60 - gap * (cols - 1)) / cols, h = wide() ? Math.min(330, w * 1.75) : 230, y0 = wide() ? 200 : 140;
      txt(g, t < 32.6 ? 'George: a history' : 'ONE WIN AWAY. THREE TIMES.', X(.5), wide() ? 130 : 90, t < 32.6 ? 60 : Math.min(72, W * .06), t < 32.6 ? { font: SERIF } : { c: '#ff8a92' });
      Y.forEach((q, i) => { const on = clamp((t - q[4]) / .25) * (t - q[4] > .1 && t - q[4] < .2 ? .4 : 1), hot = q[5] && t > 32.6; xray(g, 30 + (i % cols) * (w + gap), y0 + Math.floor(i / cols) * (h + 14), w, h, q[0], q[1], q[2], q[3], on, hot); }); }
    else if (t < 54.6) { const card = (x, a, n, l1, l2) => { if (t < a) return; const k = back(prog(t, a, a + .3)); at(g, x, 230, k * (wide() ? 1.1 : .78), () => { FS(g, 'M-170,-170 L170,-170 L170,190 L-170,190Z', '#efe9db', 5); rect(g, -156, -156, 312, 190, TEAM.george.a); at(g, 0, -46, 1.9, () => helmet(g, TEAM.george)); FS(g, 'M-66,-110 L66,-66 L58,-42 L-74,-86Z', '#f4f1e8', 4); txt(g, n, 0, 84, 46, { c: INK, max: 310 }); txt(g, l1, 0, 122, 30, { c: '#7a1a20', font: NUM, max: 310 }); txt(g, l2, 0, 158, 30, { c: INK, font: NUM, max: 310 }); }, a % 2 ? -.04 : .04); };
      if (t < 51.1) { card(X(.27), 37.2, 'JACKSON', 'THUMB · INJURED 1 NOV', 'BOUGHT 12 NOV'); card(X(.73), 42.6, 'MAYE', 'ANKLE · INJURED 15 NOV', 'BOUGHT 20 NOV'); stampText(g, '0.00 POINTS', X(.5), 500, Math.min(120, W * .11), t, 47.4); georgeSmall(g, X(.5), 460, .8 * u ** .4, t, { mask: 1, scalpel: 1 }); }
      else { bust(g, 'george', X(.5), 330, 1.15 * u ** .4, t, { mask: 1, blink: t > 53 && t < 53.4 ? 1 : 0 }); for (let i = 0; i < 3; i++) at(g, X(.16 + i * .34), 640, 1, () => { }); } }
    else { rect(g, -60, -60, W + 120, H + 120, 'rgba(3,8,10,.72)'); const w = Math.min(760, W - 60); monitor(g, X(.5) - w / 2, 130, w, 260, t, t < 55.5); if (t > 55.8) { txt(g, "GEORGE'S SEASON", X(.5), 470, 56, {}); txt(g, '1 win short of the playoffs', X(.5), 525, 40, { font: SERIF, c: '#ff8a92' }); } }
  } },
{ name: 'Epilogue', dur: 43, rain: 0,
  caps: [[.5, 5, 'So: the playoffs. Nelms against Tommy. Ben against Phil. Four men, somewhere warm.'], [5.4, 9.4, "George has no game this week. Fifth place doesn't qualify for the consolation bracket either."], [9.8, 13, "There's always the 2027 draft."], [13.4, 17.6, "There isn't. He has traded away every pick he had in it."], [17.8, 21.6, "The first-rounder belongs to O'Keefe. A toddler."], [22, 26.4, 'As for the teabag: Aaron keeps it somewhere safe. It will outlive us all.'], [27, 31, 'George made the playoffs. Lovely story. I wept.', 'miguel'], [34, 38.4, 'Better luck next year, George.'], [38.6, 42.4, 'You said that last year too.', 'horse']],
  cues: [[0, 'music', 'warm'], [13.4, 'fx', 'stamp'], [17.8, 'fx', 'boom'], [22, 'fx', 'glint'], [29.4, 'fx', 'stamp'], [32, 'music', 'warm'], [34, 'fx', 'hit'], [38.6, 'fx', 'whinny'], [41, 'fx', 'trombone']],
  draw(g, t) {
    const u = U();
    if (t < 9.6) { rect(g, -60, -60, W + 120, H + 120, '#5a2c12'); g.fillStyle = vgrad(g, 0, H, '#7a4018', '#3a1a0a'); g.fillRect(-60, -60, W + 120, H + 120); for (let i = 0; i < W / 90; i++) rect(g, i * 90, 0, 4, 560, 'rgba(20,8,2,.3)'); glow(g, X(.5), 240, 640, '#ffcf7a', .6);
      const z = easeIO(prog(t, 5.2, 6.6)); g.save(); g.translate(X(.5), 200); g.scale(1 + z * 1.7, 1 + z * 1.7); g.translate(-X(.5), -200);
      FS(g, `M${X(.5) - 125},60 L${X(.5) + 125},60 L${X(.5) + 125},300 L${X(.5) - 125},300Z`, '#2a1408', 6); g.save(); g.beginPath(); g.rect(X(.5) - 112, 73, 224, 214); g.clip(); rect(g, X(.5) - 112, 73, 224, 214, '#141d2e'); g.save(); g.translate(X(.5) - 112, 0); snow(g, t, 90, -40); g.restore(); georgeSmall(g, X(.5), 420, .95, t, { mouth: 'sad', sad: 1, tears: t > 7 ? 1 : 0 }); g.restore(); S(g, `M${X(.5)},73 L${X(.5)},180 M${X(.5) - 112},180 L${X(.5) + 112},180`, '#2a1408', 7); g.save(); g.globalAlpha = .35; poly(g, [[X(.5) - 112, 230], [X(.5) + 112, 240], [X(.5) + 112, 287], [X(.5) - 112, 287]], '#eaf4ff'); g.restore();
      const s = (wide() ? .68 : .46); [['nelms', .13], ['ben', .33], ['phil', .67], ['tommy', .87]].forEach(([id, f]) => bust(g, id, X(f), 390, s, t, { mouth: id === 'nelms' ? 'grin' : 'grin', rim: '#ffd98a' })); rect(g, -60, 590, W + 120, 200, '#7a1a20'); rect(g, -60, 590, W + 120, 12, '#f3e7cd'); for (let i = 0; i < 5; i++) at(g, X(.1 + i * .2), 590, 1, () => { ell(g, 0, 0, 50, 12, '#e9e4d8'); F(g, 'M-34,-4 C-40,-50 40,-50 34,-4Z', '#b5651d'); ell(g, -10, -30, 12, 5, 'rgba(255,230,190,.6)'); }); g.restore(); }
    else if (t < 21.8) { sky(g, '#1a2436', '#4a5a74', '#8a9ab0'); g.fillStyle = vgrad(g, 540, H, '#dbe4ec', '#8496a8'); g.fillRect(-60, 540, W + 120, 300); const P = [['1ST', 'okeefe'], ['2ND', 'fiely'], ['3RD', 'fiely'], ['4TH', 'tommy']], w = Math.min(220, (W - 70) / 4), mv = t > 13.4; txt(g, "George's 2027 draft", X(.5), 110, 62, { font: SERIF }); P.forEach((p, i) => { const x = X(.5) + (i - 1.5) * (w + 10), k = back(prog(t, 10 + i * .25, 10.4 + i * .25)); if (k <= 0) return; at(g, x, 280, k * w / 220, () => { FS(g, 'M-104,-120 L104,-120 L104,130 L-104,130Z', mv ? TEAM[p[1]].a : '#efe9db', 5); txt(g, p[0], 0, 0, 84, { c: mv ? '#fff' : INK, stroke: mv ? INK : null, sw: 10, max: 190 }); if (mv) { txt(g, TEAM[p[1]].name + "'s", 0, 76, 48, { font: NUM, stroke: INK, sw: 8 }); } }); });
      if (t < 17.8) georgeSmall(g, X(.5), 610, .72, t, { mouth: mv ? 'sad' : 'smirk', sad: mv ? 1 : 0 }); else bust(g, 'okeefe', X(.5), 520 + (1 - easeOut(prog(t, 17.8, 18.2))) * 400 - Math.abs(Math.sin(t * 8)) * 16, .72, t, { mouth: 'grin' }); snow(g, t, 90, -60); }
    else if (t < 26.8) { rect(g, -60, -60, W + 120, H + 120, '#140c1e'); glow(g, X(.5), 330, 560, '#b98cff', .5); g.save(); g.globalAlpha = .16; for (let i = 0; i < 14; i++) { const a = i / 14 * TAU + t * .1; poly(g, [[X(.5), 330], [X(.5) + Math.cos(a) * 1400, 330 + Math.sin(a) * 1400], [X(.5) + Math.cos(a + .2) * 1400, 330 + Math.sin(a + .2) * 1400]], '#ffc62f'); } g.restore(); FS(g, `M${X(.5) - 150},520 L${X(.5) + 150},520 L${X(.5) + 180},740 L${X(.5) - 180},740Z`, '#3a2a5a', 6); teabag(g, X(.5), 400, 1.5, t); S(g, `M${X(.5) - 150},516 L${X(.5) - 150},250 Q${X(.5)},40 ${X(.5) + 150},250 L${X(.5) + 150},516Z`, 'rgba(230,240,255,.65)', 6); if (wide()) bust(g, 'aaron', X(.86), 330, .85, t, { mouth: 'smirk', hand: 1 }); }
    else if (t < 32) { cardBack(g, TEAM.miguel, 9, 'x'); petals(g, t, 40, '#d0203a'); speakerJerry(g, t, X(.5), 280, 1.0 * u ** .6, t < 29.4 && Math.floor(t * 7) % 2 ? 'grin' : 'smirk', { rose: 1, jm: 'sad' }); stampText(g, 'HE DID NOT', X(.5), 480, Math.min(120, W * .11), t, 29.4); }
    else { sky(g, '#0a1120', '#25344f', '#7f8fa8'); circ(g, X(.8), 150, 58, '#eef3fa'); glow(g, X(.8), 150, 240, '#cfe0ff', .4); gate(g, X(wide() ? .24 : .2), 560, .42, 1, t); g.fillStyle = vgrad(g, 556, H, '#dbe4ec', '#7f92a6'); g.fillRect(-60, 556, W + 120, 260); const k = prog(t, 32, 43); horse(g, t * .9, lerp(X(.42), X(.72), k), 520, .6, { stand: 1, rim: '#eaf2ff' }); snow(g, t, 170, -70); slam(g, '0 FOR 6', X(.5), 250, Math.min(210, W * .19), t, 34, 60, { stroke: INK, sw: 24 }); if (t > 35.4) txt(g, 'George will return in 2027. Without a draft pick.', X(.5), 330, 40, { font: SERIF, a: prog(t, 35.4, 36.2), stroke: INK, sw: 7 }); rect(g, -60, -60, W + 120, H + 120, `rgba(5,6,9,${prog(t, 41.6, 43)})`); }
  } }
];
let T0 = 0; for (const s of FILM) { s.t0 = T0; T0 += s.dur; } const TOTAL = T0;

// The poster behind the Play button.
function drawPoster(g) {
  sky(g, '#0b0c11', '#5a0f17', '#c2202b'); const c = wide() ? X(.67) : X(.5), k = wide() ? 1 : W / 760;
  circ(g, c, 270, 300 * k ** .5, '#e63440'); g.save(); g.globalAlpha = .25; g.fillStyle = g.createPattern(DOTS, 'repeat'); g.beginPath(); g.arc(c, 270, 300 * k ** .5, 0, TAU); g.fill(); g.restore();
  skyline(g, 560, 300, 'rgba(12,9,14,.72)', 1, 0, .35); const top = wide() ? 0 : 120;
  for (const [id, x, y, s, o] of [['aaron', -205, 175, .74, { hand: 0 }], ['phil', 0, 130, .8, {}], ['nelms', 205, 180, .74, { mouth: 'grin' }], ['fiely', -330, 320, .76, {}], ['miguel', 330, 330, .74, {}], ['ben', -130, 335, .78, { mouth: 'grin' }], ['rosen', 120, 330, .76, { glint: 1 }], ['okeefe', -250, 520, .6, {}], ['tommy', 10, 510, .84, {}]]) bust(g, id, c + x * k, top + y * (wide() ? 1 : .82), s * (wide() ? 1 : .84), 1, { still: 1, rim: '#ff8a7a', ...o });
  georgeSmall(g, c + 235 * k, wide() ? 700 : 690, .52, 1, {}); g.fillStyle = vgrad(g, 420, H, 'rgba(8,9,12,0)', 'rgba(8,9,12,.72)'); if (!wide()) g.fillRect(0, 420, W, H); rain(g, 1.3, 150, { c: 'rgba(255,225,220,.3)' });
}
