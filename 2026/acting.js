/* Acting for close-ups: creases that deepen with the muscles, restless eyes, and hands with a mind for every finger. */
'use strict';
// Eight crease patterns on the face canvas, four to a texture. Each is a line that is sharp in the middle and soft at the sides.
const CREASE = (() => {
  const L = {
    brow: [[[-.050, .082], [-.025, .088], [0, .085], [.026, .088], [.050, .081], 3.2], [[-.044, .097], [-.02, .102], [.002, .100], [.024, .103], [.045, .096], 3], [[-.034, .070], [-.016, .075], [0, .073], [.017, .075], [.035, .070], 2.4]],
    knit: [[[-.0085, .036], [-.0100, .048], [-.0070, .062], 4.2], [[.0095, .037], [.0105, .050], [.0080, .064], 4.2], [[-.0010, .040], [.0015, .050], [0, .057], 2.4], [[-.014, .026], [0, .022], [.014, .026], 3]],
    bunny: [[[-.013, .012], [-.006, .007], [0, .010], 2.4], [[.013, .012], [.006, .007], [0, .010], 2.4], [[-.013, .003], [-.007, -.001], [-.001, .002], 2], [[.013, .003], [.007, -.001], [.001, .002], 2], [[-.0175, .018], [-.022, .006], [-.026, -.004], 2.6], [[.0175, .018], [.022, .006], [.026, -.004], 2.6]],
    foldL: [[[.0205, -.030], [.031, -.040], [.040, -.058], [.043, -.078], 4.6], [[.044, -.020], [.054, -.034], [.058, -.052], 2.2]],
    foldR: [[[-.0205, -.030], [-.031, -.040], [-.040, -.058], [-.043, -.078], 4.6], [[-.044, -.020], [-.054, -.034], [-.058, -.052], 2.2]],
    crow: [1, -1].flatMap(s => [[[s * .080, .018], [s * .090, .024], [s * .099, .032], 2.4], [[s * .081, .011], [s * .092, .012], [s * .102, .014], 2.4], [[s * .079, .004], [s * .089, -.001], [s * .098, -.007], 2.2], [[s * .034, -.009], [s * .050, -.0155], [s * .068, -.012], 2.8]]),
    sour: [1, -1].flatMap(s => [[[s * .0375, -.084], [s * .043, -.096], [s * .043, -.112], 3.6]]).concat([[[-.020, -.103], [0, -.098], [.020, -.103], 3.6]], [[[-.012, -.121], [-.002, -.118], [.009, -.122], 2]]),
    age: [1, -1].flatMap(s => [[[s * .030, -.012], [s * .046, -.022], [s * .064, -.017], 2.6], [[s * .036, -.020], [s * .049, -.029], [s * .062, -.026], 1.8], [[s * .022, -.032], [s * .032, -.044], [s * .038, -.062], 2.4]]).concat([[[-.040, .090], [-.01, .094], [.02, .092], [.042, .088], 2]]) };
  const paint = K => { const c = canvas(FACE, FACE), g = c.getContext('2d', { willReadFrequently: true }); g.fillStyle = '#000'; g.fillRect(0, 0, FACE, FACE); g.lineCap = 'round'; for (const l of K) { const w = l[l.length - 1], p = l.slice(0, -1).map(([x, y]) => [fx(x), fy(y)]), cv = new T3.CatmullRomCurve3(p.map(q => V(q[0], q[1], 0))), n = 110; for (const [k, a] of [[4.2, .012], [2.6, .022], [1, .95]]) for (let i = 0; i <= n; i++) { const u = i / n, q = cv.getPoint(u), r = w * k * .5 * Math.sin(PI * clamp(.06 + u * .9)) ** .7; g.globalAlpha = k > 1 ? a : a; g.fillStyle = '#fff'; g.beginPath(); g.arc(q.x, q.y, r, 0, TAU); g.fill(); } } return g.getImageData(0, 0, FACE, FACE).data; };
  let T; return () => { if (T) return T; const pack = ns => { const D = ns.map(n => paint(L[n])), o = new Uint8Array(FACE * FACE * 4); for (let i = 0; i < FACE * FACE; i++) for (let k = 0; k < 4; k++) o[4 * i + k] = D[k][4 * i]; const t = new T3.DataTexture(o, FACE, FACE); t.minFilter = T3.LinearMipmapLinearFilter; t.magFilter = T3.LinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t; }; return T = [pack(['brow', 'knit', 'bunny', 'foldL']), pack(['foldR', 'crow', 'sour', 'age'])]; };
})();
// skin that can crease: a toon material with the eight patterns on top
function creased(m) {
  const [a, b] = CREASE(), u = m.userData.cr = { w1: { value: new T3.Vector4() }, w2: { value: new T3.Vector4() } }, f = m.onBeforeCompile;
  m.onBeforeCompile = s => { f(s); Object.assign(s.uniforms, { uCA: { value: a }, uCB: { value: b }, uC1: u.w1, uC2: u.w2 }); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D uCA,uCB;uniform vec4 uC1,uC2;').replace('#include <map_fragment>', '#include <map_fragment>\nfloat cr=min(1.,dot(texture2D(uCA,vMapUv),uC1)+dot(texture2D(uCB,vMapUv),uC2));diffuseColor.rgb*=mix(vec3(1.),vec3(.40,.24,.25),cr);').replace('rm*uRimAmt', 'rm*uRimAmt*step(vMapUv.y,.966)').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance*=1.-.7*cr;'); };
  m.customProgramCacheKey = () => 'toonCrease'; return m;
}
// how deep each crease is, from what the muscles are doing
function crease(o) {
  const u = o.face0.material.userData.cr; if (!u) return; const V = o.face0.morphTargetInfluences, g = n => Math.max(0, V[o.mi[n]] || 0), c = x => clamp(x), A = o.A;
  const fold = s => .75 * g('sneer' + s) + .55 * g('corn' + s) + .5 * g('stretch' + s) + .35 * g('snarl') + .4 * g('smile') + .22 * g('open') + .25 * g('grit');
  u.w1.value.set(c(.75 * g('up') + .5 * g('worry') + .45 * (g('browInL') + g('browInR')) * .7 + .3 * (g('browOutL') + g('browOutR'))), c(.62 * g('brow') + .5 * (g('browDnL') + g('browDnR')) + .5 * g('pinch') + .3 * g('worry')), c(.5 * (g('sneerL') + g('sneerR')) + .6 * g('pinch') + .35 * g('snarl')), c(fold('L')));
  u.w2.value.set(c(fold('R')), c(.55 * (g('squintL') + g('squintR')) + .3 * g('smile') + .25 * (g('cornL') + g('cornR'))), c(.6 * g('chin') + .45 * (g('downL') + g('downR')) + .5 * g('sad') + .3 * g('press')), A.age || 0);
}
// a track of face shapes: [[time, {shape: amount}], ...]; anything left out is 0
const faceAt = (K, t) => { const n = K.length; if (t <= K[0][0]) return { ...K[0][1] }; if (t >= K[n - 1][0]) return { ...K[n - 1][1] }; let i = 0; while (t > K[i + 1][0]) i++; const [a, A] = K[i], [b, B] = K[i + 1], u = ss(a, b, t), o = {}; for (const k in A) o[k] = A[k] * (1 - u); for (const k in B) o[k] = (o[k] || 0) + B[k] * u; return o; };
const mixF = (o, ...L) => { for (const l of L) if (l) for (const k in l) o[k] = (o[k] || 0) + l[k]; return o; };
// eyes never sit still: small quick jumps between resting points, and now and then a bigger one
const dart = (t, seed = 0, k = 1) => { let x = 0, y = 0; for (const [T, a, s] of [[.83, .10, 3], [2.3, .16, 11]]) { const q = t / T + seed * .37, i = Math.floor(q), u = ss(0, .07 / T, q - i), r = j => [(rnd(j * 1.7 + seed + s) - .5) * 2, (rnd(j * 2.9 + seed + s * 2) - .5) * 1.2]; const A = r(i - 1), B = r(i); x += a * lerp(A[0], B[0], u); y += a * .6 * lerp(A[1], B[1], u); } return [x * k, y * k]; };
/* Hands. A finger pose is 22 numbers: four fingers (index, middle, ring, little) x [knuckle, middle joint, end joint, spread] in degrees, then the thumb's three joints x [across, in]. */
const hnd = (i, m, p, k, t) => Float32Array.from([...i, ...m, ...p, ...k, ...t]);
const HANDS = {
  fist: hnd([82, 98, 58, 0], [86, 100, 58, 0], [88, 100, 58, 0], [90, 98, 56, 0], [24, 21, 23, 0, 34, 0]),
  relax: hnd([20, 24, 12, 3], [26, 30, 15, 1], [32, 34, 17, -1], [38, 36, 18, -4], [-10, 16, -4, 8, 0, 8]),
  flat: hnd([4, 8, 5, 4], [4, 9, 5, 1], [5, 10, 6, -2], [7, 12, 7, -7], [-22, 4, -5, 3, -4, 4]),
  splay: hnd([-6, 6, 3, 13], [-5, 6, 3, 3], [-4, 8, 4, -7], [-2, 10, 5, -17], [-38, 6, -6, 0, -4, 0]),
  point: hnd([2, 5, 3, 0], [78, 96, 56, 0], [84, 98, 57, 0], [88, 98, 56, 0], [26, 22, 26, 0, 34, 0]),
  four: hnd([-4, 5, 3, 9], [-3, 5, 3, 2], [-3, 6, 3, -5], [0, 8, 4, -13], [38, 36, 20, 14, 30, 20]),
  thumb: hnd([82, 98, 58, 0], [86, 100, 58, 0], [88, 100, 58, 0], [90, 98, 56, 0], [-40, 10, -8, 0, -6, 0]),
  claw: hnd([-4, 58, 42, 10], [-2, 60, 44, 3], [0, 62, 44, -5], [4, 60, 42, -13], [-20, 26, 0, 14, 0, 24]),
  pinch: hnd([18, 73, 46, 0], [34, 36, 18, 2], [22, 28, 14, -3], [12, 22, 12, -9], [-16, 36, 1, -28, 40, 43]),
  pen: hnd([46, 50, 24, 0], [48, 56, 28, 0], [66, 70, 36, 0], [72, 74, 38, -2], [-10, 25, 16, 14, 2, 16]),
  hook: hnd([30, 62, 34, 4], [34, 64, 36, 1], [38, 66, 36, -2], [44, 66, 36, -6], [-12, 20, 0, 14, 0, 14]),
};
const mixH = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));
const _hm = { q: new T3.Quaternion(), r: new T3.Quaternion(), t: new T3.Quaternion(), m: new T3.Matrix4(), x: V(), y: V(), z: V(), p: V(), w: V() };
// put the finger bones where a pose says; called at the end of drive()
function fingers(b, s, F) {
  const q = s === 'L' ? 1 : -1, D = PI / 180; 'impk'.split('').forEach((f, i) => { const j = i * 4; b[f + 'a' + s].rotation.set(-F[j + 3] * D, 0, -F[j] * D * q); b[f + 'b' + s].rotation.set(0, 0, -F[j + 1] * D * q); b[f + 'c' + s].rotation.set(0, 0, -F[j + 2] * D * q); });
  b['th' + s].rotation.set(F[16] * D, 0, -F[17] * D * q); b['thb' + s].rotation.set(F[18] * D, 0, -F[19] * D * q); b['thc' + s].rotation.set(F[20] * D, 0, -F[21] * D * q);
}
// a hand at a point: g = middle of the palm, f = where the fingers point (f[3] = how much they just follow the forearm), n = where the palm faces, F = finger pose
function hand(p, s, g, f, n, F, o = {}) {
  const q = s === 'L' ? 1 : -1, b = p.b, H = b['hand' + s], E = b['fore' + s], out = (o.out ?? .055) * p.s, h = _hm; const fd = V(f[0], f[1], f[2]).normalize(), nd = V(n[0], n[1], n[2]).normalize(), G = V3(g), pole = o.pole || [q, -.55, -.35], k = f[3] || 0;
  const frame = () => { h.y.copy(fd).negate(); h.x.copy(nd).multiplyScalar(-q); h.x.addScaledVector(h.y, -h.x.dot(h.y)); if (h.x.lengthSq() < 1e-5) h.x.set(0, 1, 0).addScaledVector(h.y, -h.y.y); h.x.normalize(); h.z.crossVectors(h.x, h.y); h.q.setFromRotationMatrix(h.m.makeBasis(h.x, h.y, h.z)); };
  for (let i = 0; i < (k ? 3 : 1); i++) { if (k) { p.root.updateMatrixWorld(true); if (i) { h.w.copy(p.wp('hand' + s)).sub(p.wp('fore' + s)).normalize(); fd.set(f[0], f[1], f[2]).normalize().multiplyScalar(1 - k).addScaledVector(h.w, k).normalize(); } } frame(); h.w.set(0, -out, 0).applyQuaternion(h.q); p.reach(s, G.clone().sub(h.w).toArray(), 1, pole); }
  // turning the hand is the forearm's job, bending it is the wrist's
  p.root.updateMatrixWorld(true); part(E.quaternion, E.quaternion, 0); E.parent.getWorldQuaternion(h.r); h.r.multiply(E.quaternion).invert().multiply(h.q); if (h.r.w < 0) h.r.set(-h.r.x, -h.r.y, -h.r.z, -h.r.w); let tw = 2 * Math.atan2(h.r.y, h.r.w); if (tw > PI) tw -= TAU; if (tw < -PI) tw += TAU; const t2 = clamp(tw, -1.9, 1.9);
  h.t.set(0, Math.sin(t2 / 2), 0, Math.cos(t2 / 2)); E.quaternion.multiply(h.t); H.quaternion.copy(h.t.invert()).multiply(h.r); const a = 2 * Math.acos(clamp(Math.abs(H.quaternion.w), 0, 1)); if (a > 1.35) H.quaternion.slerp(h.t.identity(), 1 - 1.35 / a);
  (p.rest.fing ||= {})[s] = F; drive(b, p.rest); return p;
}
// fingertips feel for a level surface: each finger bends or straightens at the knuckle until it touches (w = how much it wants to), and never goes through it
function feel(p, s, F, y, w = 1, r = .0085) {
  const q = s === 'L' ? 1 : -1, b = p.b, H = b['hand' + s], D = PI / 180, h = _hm, O = Float32Array.from(F); p.root.updateMatrixWorld(true); r *= p.s;
  'impk'.split('').forEach((f, i) => { const j = i * 4, B = ['a', 'b', 'c'].map(c => b[f + c + s].position), tl = B[2].length() * .92, low = d => { h.q.setFromEuler(new T3.Euler(-F[j + 3] * D, 0, -(F[j] + d) * D * q, 'XZY')); h.p.copy(B[1]).applyQuaternion(h.q).add(B[0]); let m = h.w.copy(h.p).applyMatrix4(H.matrixWorld).y; h.r.setFromAxisAngle(h.z.set(0, 0, 1), -(F[j + 1] + d * .35) * D * q); h.q.multiply(h.r); h.x.copy(B[2]).applyQuaternion(h.q).add(h.p); m = Math.min(m, h.w.copy(h.x).applyMatrix4(H.matrixWorld).y); h.r.setFromAxisAngle(h.z, -(F[j + 2] + d * .2) * D * q); h.q.multiply(h.r); h.y.set(0, -tl, 0).applyQuaternion(h.q).add(h.x); return Math.min(m, h.w.copy(h.y).applyMatrix4(H.matrixWorld).y) - y - r; };
    const l0 = low(0); let d = 0; if (l0 < 0 || w > 0) { let a = -45, c = 60; if (low(a) < 0) d = a; else if (low(c) > 0) d = l0 > .05 ? 0 : c * .4; else { for (let k = 0; k < 9; k++) { const m = (a + c) / 2; low(m) > 0 ? a = m : c = m; } d = a; } } if (l0 >= 0) d *= w; O[j] = F[j] + d; O[j + 1] = F[j + 1] + d * .35; O[j + 2] = F[j + 2] + d * .2; });
  p.rest.fing[s] = O; drive(b, p.rest); return p;
}
// a hand's whole part: [[time, x, y, z, aim, pose], ...] for the right hand; mirrored for the left. Aims: [fingers x, y, z, how much they follow the forearm, palm x, y, z]
const AIM = { table: [.28, -.04, 1, 0, 0, -1, .05], fist: [.30, 0, 1, 0, 1, -.1, -.15], up: [.1, 1, .25, .4, 1, 0, .05], show: [.05, 1, .12, .1, 0, 0, 1], cup: [.35, .30, 1, .3, .25, 1, 0], air: [.2, 0, 1, .5, 0, -1, .1], head: [.35, .85, -.35, .1, .9, 0, .3], chest: [1, .15, .05, .2, 0, 0, -1], jab: [.05, .10, 1, .6, .5, -.8, 0], over: [.7, -.05, .7, 0, 0, -1, 0] };
const LAG = [0, .018, .036, .055, .010]; // the little finger trails the first
function part2hand(K) { const A = K.map(([t, x, y, z, a, h]) => [t, [x, y, z, ...(typeof a === 'string' ? AIM[a] : a)]]), H = K.map(k => [k[0], Array.from(typeof k[5] === 'string' ? HANDS[k[5]] : k[5])]), F = LAG.map((_, i) => H.map(([t, h]) => [t, i < 4 ? h.slice(i * 4, i * 4 + 4) : h.slice(16)])); return (v, side) => { const q = side === 'L' ? -1 : 1, g = kf(A, v), o = kf(A, v - .035); return { g: [g[0] * q, g[1], g[2]], f: [o[3] * q, o[4], o[5], o[6]], n: [o[7] * q, o[8], o[9]], F: Float32Array.from(LAG.flatMap((l, i) => kf(F[i], v - l))) }; }; }
// nerves: every finger shakes on its own beat
const shiver = (F, v, k, seed = 0) => { if (k > .001) for (let i = 0; i < 5; i++) { const a = k * (Math.sin(v * (43 + i * 3.1) + i * 1.9 + seed) + .6 * Math.sin(v * (29 + i * 2.3) + i * 4.1 + seed)), j = i * 4; F[j] += 3.2 * a; F[j + 1] += 2.2 * a; if (i < 4) F[j + 2] += 1.4 * a; } return F; };
// fingers drumming: little finger to index, over and over
const drum = (F, v, k) => { if (k > .01) for (let i = 0; i < 4; i++) { const u = ((v * 1.55 + i * .13) % 1 + 1) % 1; F[4 * i] -= 24 * k * (u < .34 ? Math.sin(u / .34 * PI) : 0); } return F; };
