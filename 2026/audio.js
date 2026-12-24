// The whole score is synthesised live: no audio files.
const Snd = (() => {
  let ac, master, music, fx, rainG, noise, mode = null, step = 0, next = 0, timer, muted = false;
  const f = m => 440 * Math.pow(2, (m - 69) / 12);
  function init() {
    if (ac) return; session(); ac = new (window.AudioContext || window.webkitAudioContext)(); ac.onstatechange = () => { if (want && ac.state !== 'running') wakeUp(); };
    const cp = ac.createDynamicsCompressor(); cp.threshold.value = -16; cp.ratio.value = 5; master = ac.createGain(); master.gain.value = muted ? 0 : .8; master.connect(cp); cp.connect(ac.destination);
    noise = ac.createBuffer(1, ac.sampleRate * 3, ac.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    // a small room
    const ir = ac.createBuffer(2, ac.sampleRate * 1.9, ac.sampleRate); for (let c = 0; c < 2; c++) { const q = ir.getChannelData(c); for (let i = 0; i < q.length; i++) q[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / q.length, 3.2); }
    const rv = ac.createConvolver(); rv.buffer = ir; const rg = ac.createGain(); rg.gain.value = .26; rv.connect(rg); rg.connect(master);
    fx = ac.createGain(); fx.connect(master); fx.connect(rv); newBus.rv = rv; newBus();
    const r = ac.createBufferSource(); r.buffer = noise; r.loop = true; const lp = ac.createBiquadFilter(); lp.type = 'bandpass'; lp.frequency.value = 1900; lp.Q.value = .35; rainG = ac.createGain(); rainG.gain.value = 0; r.connect(lp); lp.connect(rainG); rainG.connect(master); r.start();
    timer = setInterval(tick, 40);
  }
  function newBus() { if (music) { const o = music; o.gain.setTargetAtTime(0, ac.currentTime, .12); setTimeout(() => o.disconnect(), 1200); } music = ac.createGain(); music.gain.value = .8; music.connect(master); music.connect(newBus.rv); }
  function tone(t, m, len, o = {}) {
    const g = ac.createGain(), v = o.v ?? .15, out = o.out || music; let last = g; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + (o.at ?? .008)); g.gain.setTargetAtTime(o.sus ? v * .75 : 0, t + (o.at ?? .008), o.sus ? .2 : (o.dec ?? len / 3)); if (o.sus) g.gain.setTargetAtTime(0, t + len, .07);
    if (o.lp) { const b = ac.createBiquadFilter(); b.type = 'lowpass'; b.frequency.setValueAtTime(o.lp * (o.env || 1), t); b.frequency.setTargetAtTime(o.lp, t, .08); b.Q.value = o.q || 1; g.connect(b); last = b; } last.connect(out);
    for (const dt of o.det || [0]) { const s = ac.createOscillator(); s.type = o.w || 'triangle'; s.frequency.setValueAtTime(f(m), t); if (o.to != null) s.frequency.exponentialRampToValueAtTime(f(o.to), t + (o.glide || len)); s.detune.value = dt; if (o.vib) { const l = ac.createOscillator(), lg = ac.createGain(); l.frequency.value = o.vr || 5.4; lg.gain.value = o.vib; l.connect(lg); lg.connect(s.detune); l.start(t); l.stop(t + len + 1); } s.connect(g); s.start(t); s.stop(t + len + 1); }
  }
  function hiss(t, len, o = {}) { const s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = noise; b.type = o.type || 'highpass'; b.frequency.setValueAtTime(o.f || 6000, t); if (o.to) b.frequency.exponentialRampToValueAtTime(o.to, t + len); b.Q.value = o.q || .7; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(o.v ?? .1, t + (o.at ?? .004)); g.gain.setTargetAtTime(0, t + (o.at ?? .004), len / 3); s.connect(b); b.connect(g); g.connect(o.out || music); s.start(t, Math.random() * 1.5); s.stop(t + len * 2 + .1); }
  const taiko = (t, v = .7, m = 40) => { tone(t, m + 14, .5, { w: 'sine', to: m - 6, glide: .12, v, dec: .16 }); hiss(t, .06, { type: 'lowpass', f: 900, v: v * .4 }); };
  const hoof = (t, v = .16) => { tone(t, 62, .06, { w: 'sine', to: 45, glide: .04, v, dec: .02 }); hiss(t, .03, { type: 'bandpass', f: 1100, v: v * .7, q: 2 }); };
  const kick = (t, v) => tone(t, 38, .3, { w: 'sine', to: 24, glide: .1, v, dec: .1 });

  const BASS = [38, 41, 45, 48, 46, 45, 41, 40, 43, 46, 50, 48, 45, 49, 52, 49], LEAD = [[0, 74, 3], [6, 77, 2], [8, 76, 5], [24, 72, 2], [27, 74, 5], [40, 81, 3], [44, 79, 2], [46, 77, 6], [56, 73, 6]], PAD = [[62, 65, 69, 76], [58, 62, 65, 72], [55, 58, 62, 69], [57, 61, 64, 70]];
  const HOPE = [[50, 57, 62, 66], [47, 54, 59, 62], [43, 50, 55, 59], [45, 52, 57, 61]], HM = [[0, 69, 6], [8, 74, 6], [16, 73, 3], [20, 71, 3], [24, 74, 7], [32, 78, 6], [40, 76, 3], [44, 74, 3], [48, 76, 14]];
  const OST = [50, 50, 53, 50, 55, 50, 57, 56], MODE = {
    noir: { bpm: 96, fn(s, t, d) { const b = s % 64; if (s % 4 === 0) tone(t, BASS[(s / 4) % 16], .42, { v: .34, lp: 700, dec: .2 }); if (s % 4 === 0 || s % 8 === 7) hiss(t, .07, { f: 7000, v: s % 8 === 4 ? .07 : .035 }); if (b % 16 === 0) for (const n of PAD[b / 16]) tone(t, n, 2.2, { w: 'sine', v: .045, at: .04, dec: .9 }); for (const l of LEAD) if (l[0] === b && (s / 64 | 0) % 2 === 0) tone(t, l[1], l[2] * d, { w: 'sawtooth', v: .07, lp: 1500, sus: 1, at: .05, vib: 14 }); } },
    battle: { bpm: 152, fn(s, t, d) { if ([0, 3, 6, 8, 11, 14].includes(s % 16)) taiko(t, s % 16 === 0 ? .75 : .42, s % 16 > 8 ? 43 : 38); if (s % 2 === 0) tone(t, OST[(s / 2) % 8] + ((s >> 5) % 2 ? 3 : 0), .13, { w: 'sawtooth', v: .1, lp: 1700, env: 1.8, det: [-7, 7], dec: .06 }); if (s % 32 === 0) for (const n of [26, 38, 45]) tone(t, n + ((s >> 5) % 2 ? 3 : 0), d * 26, { w: 'sawtooth', v: .1, lp: 520, sus: 1, at: .08, det: [-6, 6] }); } },
    race: { bpm: 160, fn(s, t, d) { if (s % 4 !== 3) hoof(t, s % 4 === 0 ? .2 : .12); if ([0, 6, 8, 14].includes(s % 16)) taiko(t, .55, 36); if (s % 2 === 0) tone(t, OST[(s / 2) % 8] + [0, 0, 3, 5][(s >> 4) % 4], .12, { w: 'sawtooth', v: .09, lp: 2000, env: 2, det: [-8, 8], dec: .055 }); if (s % 16 === 0) for (const n of [26, 38, 53]) tone(t, n + [0, 0, 3, 5][(s >> 4) % 4], d * 14, { w: 'sawtooth', v: .085, lp: 700, sus: 1, at: .05, det: [-6, 6] }); } },
    hope: { bpm: 118, fn(s, t, d) { const b = s % 64, ch = HOPE[b >> 4]; if (s % 4 !== 3) hoof(t, .08); if (s % 2 === 0) tone(t, ch[(s / 2) % 4] + 12, .3, { v: .07, dec: .16 }); if (b % 16 === 0) for (const n of ch) tone(t, n, d * 15, { w: 'sawtooth', v: .04, lp: 1100, sus: 1, at: .25, det: [-7, 7] }); if (s % 16 === 0) { taiko(t, .4, 38); tone(t, ch[0] - 12, 1.4, { v: .28, dec: .6 }); } for (const l of HM) if (l[0] === b) tone(t, l[1], l[2] * d, { w: 'sawtooth', v: .085, lp: 2100, sus: 1, at: .06, vib: 8, det: [-5, 5] }); } },
    dread: { bpm: 66, fn(s, t, d) { if (s % 8 === 0) kick(t, .6); if (s % 8 === 1) kick(t + .06, .34); if (s % 32 === 0) { tone(t, 26, d * 32, { w: 'sawtooth', v: .14, lp: 260, sus: 1, at: .5, det: [-9, 9] }); tone(t, 57, d * 30, { w: 'sine', v: .03, sus: 1, at: 1, vib: 12 }); tone(t, 58, d * 30, { w: 'sine', v: .025, sus: 1, at: 1.4 }); } } },
    bunker: { bpm: 60, fn(s, t, d) { if (s % 32 === 0) { tone(t, 31, d * 32, { w: 'sine', v: .16, sus: 1, at: 1 }); hiss(t, 7, { type: 'lowpass', f: 160, v: .22, at: 2 }); } if (s % 64 === 20) { tone(t, 26, 2, { w: 'sine', to: 20, v: .4, dec: .5 }); hiss(t, 1.4, { type: 'lowpass', f: 240, v: .3 }); } } },
    love: { bpm: 84, fn(s, t) { const n = [74, 78, 81, 85, 83, 81, 78, 76][(s / 2) % 8]; if (s % 2 === 0) { tone(t, n, 1, { w: 'sine', v: .12, dec: .35 }); tone(t, n + 12, .5, { w: 'sine', v: .035, dec: .14 }); } if (s % 16 === 0) for (const q of [50, 57, 61, 66]) tone(t, q, 2.6, { w: 'triangle', v: .05, at: .2, dec: 1 }); } },
    comic: { bpm: 116, fn(s, t, d) { const b = s % 32, r = [38, 38, 43, 45][(s >> 3) % 4]; if (s % 8 === 0) tone(t, r, .2, { w: 'sawtooth', v: .24, lp: 420, dec: .12 }); if (s % 8 === 4) tone(t, r - 5, .2, { w: 'sawtooth', v: .2, lp: 420, dec: .12 }); if (s % 4 === 2) for (const n of [62, 66, 69]) tone(t, n + (r - 38 > 5 ? -1 : 0), .08, { w: 'triangle', v: .05, dec: .04 }); const M = { 0: 74, 3: 73, 4: 74, 8: 78, 12: 74, 16: 79, 19: 78, 20: 76, 24: 73, 26: 76, 28: 69 }; if (M[b]) tone(t, M[b], d * 1.7, { w: 'square', v: .035, lp: 1900, sus: 1, vib: 20, vr: 7 }); if (s % 8 === 4) hiss(t, .05, { f: 5000, v: .06 }); } },
    warm: { bpm: 100, fn(s, t) { const bar = Math.floor(s / 12) % 4, ch = [[50, 66, 69, 74], [47, 62, 66, 71], [43, 62, 67, 71], [45, 61, 67, 69]][bar]; if (s % 12 === 0) tone(t, ch[0], 1.2, { v: .22, dec: .4 }); if (s % 12 === 4 || s % 12 === 8) for (const n of ch.slice(1)) tone(t, n, .4, { v: .045, dec: .16 }); const M = [78, 0, 81, 79, 78, 0, 74, 0, 76, 78, 74, 0, 79, 0, 83, 81, 79, 0, 73, 0, 76, 78, 81, 0][Math.floor(s / 2) % 24]; if (s % 2 === 0 && M) tone(t, M, 1, { w: 'sine', v: .1, dec: .3 }); } }
  };
  function tick() { if (!ac || ac.state !== 'running' || !MODE[mode]) return; const m = MODE[mode], d = 60 / m.bpm / 4; if (next < ac.currentTime - .3) next = ac.currentTime + .05; while (next < ac.currentTime + .16) { m.fn(step, next, d); step++; next += d; } }
  const X = {
    boom: t => { tone(t, 36, 1.6, { w: 'sine', to: 22, glide: .5, v: .9, dec: .5, out: fx }); hiss(t, .5, { type: 'lowpass', f: 700, v: .5, out: fx }); },
    hit: t => { tone(t, 50, .4, { w: 'sine', to: 28, glide: .1, v: .8, dec: .13, out: fx }); hiss(t, .16, { type: 'bandpass', f: 1500, v: .5, out: fx }); },
    thunder: t => { hiss(t, 2.8, { type: 'lowpass', f: 420, to: 70, v: .95, at: .03, out: fx }); hiss(t + .25, 2.2, { type: 'lowpass', f: 200, v: .6, at: .1, out: fx }); },
    stamp: t => { tone(t, 45, .2, { w: 'sine', to: 30, glide: .06, v: .8, dec: .07, out: fx }); hiss(t, .08, { type: 'bandpass', f: 2400, v: .5, out: fx }); },
    whoosh: t => hiss(t, .5, { type: 'bandpass', f: 500, to: 3800, v: .32, at: .12, q: 1.4, out: fx }),
    slate: t => { X.whoosh(t); X.hit(t + .26); for (const n of [38, 45, 50]) tone(t + .26, n, 1.2, { w: 'sawtooth', v: .1, lp: 900, env: 2, dec: .35, out: fx }); hiss(t + 2.12, .2, { type: 'bandpass', f: 700, to: 5200, v: .25, q: 1.2, out: fx }); },
    growl: t => { for (let i = 0; i < 22; i++) tone(t + i * .042, 38 + 5 * Math.sin(i * .5) + (i % 2), .06, { w: 'sawtooth', v: .3 * Math.sin((i + 1) / 23 * PI), lp: 900, dec: .04, out: fx }); hiss(t, .95, { type: 'bandpass', f: 420, to: 900, v: .5, at: .2, q: 1.5, out: fx }); },
    glint: t => { for (const [i, n] of [96, 100, 103].entries()) tone(t + i * .05, n, 1, { w: 'sine', v: .07, dec: .3, out: fx }); },
    strum: t => { for (const [i, n] of [40, 47, 52, 56, 59, 64].entries()) tone(t + i * .018, n, 2, { w: 'sawtooth', v: .13, lp: 1700, env: 2, dec: .5, out: fx }); X.boom(t + .06); },
    zap: t => { for (let i = 0; i < 6; i++) hiss(t + i * .05, .05, { type: 'bandpass', f: 2600 + Math.random() * 3000, v: .3, q: 4, out: fx }); tone(t, 40, .5, { w: 'sawtooth', v: .12, lp: 900, out: fx }); },
    down: t => tone(t, 64, 1.8, { w: 'sawtooth', to: 26, v: .14, lp: 900, sus: 1, out: fx }),
    horn: t => { for (const [i, n] of [[0, 69], [.16, 69], [.36, 74]]) tone(t + i, n, .13, { w: 'square', v: .12, lp: 1900, sus: 1, det: [0, 9], out: fx }); },
    crowd: t => hiss(t, 3, { type: 'bandpass', f: 900, v: .3, at: .8, q: .6, out: fx }),
    beep: t => tone(t, 84, .1, { w: 'sine', v: .16, sus: 1, out: fx }),
    flat: t => tone(t, 84, 3.6, { w: 'sine', v: .13, sus: 1, out: fx }),
    gate: t => { X.boom(t); for (const n of [43, 50, 57, 63]) tone(t, n, 2.2, { w: 'square', v: .07, lp: 2400, dec: .5, out: fx }); hiss(t, .4, { type: 'bandpass', f: 2600, v: .6, q: 2, out: fx }); },
    trombone: t => { for (const [i, n, L] of [[0, 58, .42], [.5, 57, .42], [1, 56, .42], [1.5, 55, 1.7]]) tone(t + i, n, L, { w: 'sawtooth', v: .2, lp: 1000, env: 1.6, sus: 1, at: .05, vib: i > 1.2 ? 45 : 8, vr: 5, out: fx }); },
    scratch: t => { hiss(t, .22, { type: 'bandpass', f: 600, to: 4200, v: .6, q: 3, out: fx }); hiss(t + .2, .26, { type: 'bandpass', f: 4200, to: 400, v: .6, q: 3, out: fx }); },
    snip: t => { for (const d of [0, .07]) { hiss(t + d, .05, { type: 'highpass', f: 5200, v: .55, out: fx }); tone(t + d, 103 - d * 60, .12, { w: 'square', v: .06, dec: .03, out: fx }); } },
    cannon: t => { X.boom(t); X.boom(t + .03); hiss(t, 1.2, { type: 'lowpass', f: 1600, to: 90, v: .9, out: fx }); },
    engine: t => { for (let i = 0; i < 26; i++) tone(t + i * .085, 30 + (i % 2), .09, { w: 'sawtooth', v: .2, lp: 260, dec: .05, out: fx }); hiss(t, 2.2, { type: 'lowpass', f: 300, v: .3, at: .3, out: fx }); },
    clang: t => { for (const n of [79, 86, 91.4, 97]) tone(t, n, .9, { w: 'square', v: .05, dec: .22, out: fx }); hiss(t, .06, { f: 3000, v: .4, out: fx }); },
    whistle: t => { tone(t, 98, .7, { w: 'square', v: .06, vib: 90, vr: 32, sus: 1, out: fx }); hiss(t, .7, { type: 'bandpass', f: 4200, v: .1, q: 5, out: fx }); },
    clack: t => { tone(t, 57, .05, { w: 'square', v: .10, dec: .02, out: fx }); tone(t + .045, 50, .06, { w: 'triangle', v: .22, dec: .03, out: fx }); hiss(t, .035, { f: 2400, v: .22, out: fx }); },
    tick: t => tone(t, 92, .04, { w: 'square', v: .06, dec: .012, out: fx }),
    slamdoor: t => { X.boom(t); hiss(t, .2, { type: 'bandpass', f: 900, v: .8, out: fx }); },
    creak: t => { for (let i = 0; i < 16; i++) tone(t + i * .055 + .02 * Math.sin(i * 3), 44 + i * .5 + (i % 3), .05, { w: 'sawtooth', v: .045, lp: 1300, dec: .03, out: fx }); },
    boot: t => { tone(t, 33, .09, { w: 'sine', to: 26, v: .16, dec: .05, out: fx }); hiss(t, .05, { type: 'lowpass', f: 900, v: .16, out: fx }); hiss(t + .07, .04, { type: 'bandpass', f: 1500, v: .07, out: fx }); },
    rattle: t => { for (const [d, n, k] of [[.02, 88, 1], [.10, 91.3, .7], [.15, 88.4, .45], [.21, 95, .4], [.27, 89, .2]]) { tone(t + d, n, .07, { w: 'triangle', v: .05 * k, dec: .03, out: fx }); hiss(t + d, .02, { type: 'highpass', f: 5200, v: .07 * k, out: fx }); } },
    latch: t => { for (const [d, n] of [[0, 62], [.05, 55], [.11, 67]]) { tone(t + d, n, .05, { w: 'square', v: .08, dec: .02, out: fx }); hiss(t + d, .03, { type: 'bandpass', f: 2800, v: .5, q: 2, out: fx }); } },
    hinge: t => { for (let i = 0; i < 30; i++) { const u = i / 30; tone(t + u * .68 + .008 * Math.sin(i * 7), 50 + 7 * Math.sin(u * 3) + (i * 5 % 3) * .7, .034, { w: 'sawtooth', v: .028 + .024 * Math.sin(u * 3.1), lp: 1900, dec: .022, out: fx }); } hiss(t, .7, { type: 'lowpass', f: 260, v: .16, at: .2, out: fx }); },
    doorshut: t => { X.boom(t); for (const n of [38, 45.3, 52.1, 61.4]) tone(t, n, .9, { w: 'triangle', v: .09, dec: .25, out: fx }); hiss(t, .12, { type: 'bandpass', f: 700, v: .9, out: fx }); X.latch(t + .07); },
    pop: t => tone(t, 72, .12, { w: 'sine', to: 84, glide: .06, v: .2, dec: .05, out: fx }),
    kiss: t => { hiss(t, .09, { type: 'bandpass', f: 2400, to: 5200, v: .4, q: 5, out: fx }); tone(t + .05, 80, .08, { w: 'sine', to: 92, glide: .05, v: .16, out: fx }); },
    whinny: t => tone(t, 81, 1, { w: 'sawtooth', to: 66, v: .1, lp: 2400, sus: 1, vib: 260, vr: 13, out: fx }),
    splash: t => hiss(t, 1, { type: 'bandpass', f: 1300, to: 500, v: .7, at: .02, out: fx })
  };
  // iPhones and iPads silence web audio when the ring switch is on silent, unless the page says it is playing media, as a video would.
  // Newer iOS has a setting for that. On older iOS, a silent looping sound beside the film does the same job.
  let want = false, quiet = null;
  function session() {
    if (navigator.audioSession) { try { navigator.audioSession.type = 'playback'; return; } catch { } }
    if (!window.CSS?.supports?.('-webkit-touch-callout', 'none')) return;
    const n = 4000, b = new DataView(new ArrayBuffer(44 + n)), str = (o, x) => [...x].forEach((c, i) => b.setUint8(o + i, c.charCodeAt(0)));
    str(0, 'RIFF'); b.setUint32(4, 36 + n, true); str(8, 'WAVEfmt '); b.setUint32(16, 16, true); b.setUint16(20, 1, true); b.setUint16(22, 1, true); b.setUint32(24, 8000, true); b.setUint32(28, 8000, true); b.setUint16(32, 1, true); b.setUint16(34, 8, true); str(36, 'data'); b.setUint32(40, n, true); for (let i = 0; i < n; i++) b.setUint8(44 + i, 128);
    quiet = new Audio(URL.createObjectURL(new Blob([b], { type: 'audio/wav' }))); quiet.loop = true; quiet.setAttribute('playsinline', '');
  }
  // start the sound, or restart it after a call, a locked screen or another app has taken it away
  function wakeUp() { if (!ac || !want) return; if (quiet && quiet.paused) quiet.play().catch(() => { }); if (ac.state !== 'running') ac.resume().catch(() => { }); }
  for (const e of ['touchend', 'click', 'keydown']) addEventListener(e, wakeUp);
  // The bunker recording. The film asks for it every frame with the time it should be at, so it starts in the right place after a skip, a replay or a
  // slow download, and it reports the time actually being heard, so the picture can follow the voice.
  const VO = {}; let vs = null; const tried = {};
  function fetchVoice(n) { if (!ac || VO[n] || window.NOVOICE || performance.now() < (tried[n] || 0)) return; tried[n] = performance.now() + 4e3; const again = () => { tried[n] = performance.now() + 1500; }; tried[n] = Infinity; fetch(`voice/${n}.mp3`).then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(b => ac.decodeAudioData(b)).then(b => { VO[n] = b; }).catch(again); }
  function drop() { if (!vs) return; const { s, g } = vs; vs = null; try { g.gain.setTargetAtTime(0, ac.currentTime, .012); s.stop(ac.currentTime + .08); } catch { } }
  return {
    voice(n, at) { // n: which recording should be sounding now (or null), at: seconds into it. Returns the seconds being heard, or null
      if (!n) { drop(); return null; } if (!ac || ac.state !== 'running') return null; if (!VO[n]) { fetchVoice(n); return null; } const lat = Math.min(.3, ac.outputLatency || ac.baseLatency || 0); const b = VO[n]; if (vs && vs.n === n) { const now = ac.currentTime - vs.t0 - lat; if (Math.abs(now - at) < .4) return now; } drop(); if (at < 0 || at > b.duration - .05) return null;
      const s = ac.createBufferSource(), g = ac.createGain(), q = ac.currentTime + .03; s.buffer = b; g.gain.setValueAtTime(0, q); g.gain.linearRampToValueAtTime(1.25, q + .03); s.connect(g); g.connect(master); s.start(q, at); vs = { n, s, g, t0: q - at }; return at; },
    ready: n => !!VO[n], load() { for (const n of ['downfall']) fetchVoice(n); },
    hush: drop,
    play() { want = true; init(); wakeUp(); this.load(); }, pause() { want = false; ac && ac.suspend(); quiet && quiet.pause(); },
    music(m) { if (!ac || m === mode) return; mode = m; step = 0; next = ac.currentTime + .06; newBus(); },
    rain(v) { if (ac) rainG.gain.setTargetAtTime(v * .3, ac.currentTime, .5); },
    fx(n) { if (ac && X[n]) X[n](ac.currentTime + .01); },
    mute(b) { muted = b; if (ac) master.gain.setTargetAtTime(b ? 0 : .8, ac.currentTime, .02); }
  };
})();
