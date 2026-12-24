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
  m.onBeforeCompile = s => { f(s); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 aTooth;varying vec3 vTooth;').replace('#include <uv_vertex>', '#include <uv_vertex>\nvTooth=aTooth;'); Object.assign(s.uniforms, { uCA: { value: a }, uCB: { value: b }, uC1: u.w1, uC2: u.w2 }); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D uCA,uCB;uniform vec4 uC1,uC2;varying vec3 vTooth;').replace('#include <map_fragment>', '#include <map_fragment>\nfloat cr=min(1.,dot(texture2D(uCA,vMapUv),uC1)+dot(texture2D(uCB,vMapUv),uC2));diffuseColor.rgb*=mix(vec3(1.),vec3(.40,.24,.25),cr);' + TOOTH).replace('rm*uRimAmt', 'rm*uRimAmt*step(vMapUv.y,.966)').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance*=1.-.7*cr;'); };
  m.customProgramCacheKey = () => 'toonCrease'; return m;
}
// separate teeth: marks the two arcs of teeth in a face (they use colour chip 2) with where each point sits: mm from the middle, 0 at the biting edge to 1 at the gum, 1 upper or 2 lower
function toothed(geo) {
  if (geo.attributes.aTooth) return; const u = geo.attributes.uv, P = geo.attributes.position, I = [], T = new Float32Array(u.count * 3); for (let i = 0; i < u.count; i++) if (Math.abs(u.getX(i) - 2.5 / 16) < .004 && (u.getY(i) > .975 || u.getY(i) < .025)) I.push(i);
  if (I.length === 60) for (let s = 0; s < 2; s++) { const q = I.slice(s * 30, s * 30 + 30), c = q.reduce((a, i) => a + P.getX(i), 0) / 30; q.forEach((i, k) => { T[i * 3] = (P.getX(i) - c) * 1000; T[i * 3 + 1] = s ? 1 - k % 2 : k % 2; T[i * 3 + 2] = s + 1; }); }
  geo.setAttribute('aTooth', new T3.BufferAttribute(T, 3)); return I.length;
}
const TOOTH = `
if(vTooth.z>.5){float x=abs(vTooth.x),v=vTooth.y,lo=step(1.5,vTooth.z);vec4 e=mix(vec4(8.2,14.6,21.6,28.),vec4(5.2,10.8,17.4,24.),lo);
  float a=x<e.x?0.:x<e.y?e.x:x<e.z?e.y:x<e.w?e.z:e.w,b=x<e.x?e.x:x<e.y?e.y:x<e.z?e.z:x<e.w?e.w:e.w+7.,d=min(x-a,b-x),m=(x-a)/(b-a);
  float aa=max(fwidth(x),.05),gap=1.-smoothstep(.10,.34+aa,d-.22*smoothstep(.5,.0,v)*(1.-lo)),gum=smoothstep(-.02,.03,v-(.80-.16*pow(abs(m*2.-1.),2.5))),corner=step(d,.6*max(0.,1.-v/.07))*step(v,.07);
  diffuseColor.rgb*=mix(vec3(1.),vec3(.58,.46,.40),gap*.85)*(1.-.30*smoothstep(9.,24.,x))*(1.-.10*v);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.42,.20,.18),gum);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.20,.10,.09),corner);}`;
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
  const q = s === 'L' ? 1 : -1, b = p.b, H = b['hand' + s], D = PI / 180, h = _hm, O = Float32Array.from(F); let sink = 0; p.root.updateMatrixWorld(true); r *= p.s;
  'impk'.split('').forEach((f, i) => { const j = i * 4, B = ['a', 'b', 'c'].map(c => b[f + c + s].position), tl = B[2].length() * .92, low = d => { h.q.setFromEuler(new T3.Euler(-F[j + 3] * D, 0, -(F[j] + d) * D * q, 'XZY')); h.p.copy(B[1]).applyQuaternion(h.q).add(B[0]); let m = h.w.copy(h.p).applyMatrix4(H.matrixWorld).y; h.r.setFromAxisAngle(h.z.set(0, 0, 1), -(F[j + 1] + d * .35) * D * q); h.q.multiply(h.r); h.x.copy(B[2]).applyQuaternion(h.q).add(h.p); m = Math.min(m, h.w.copy(h.x).applyMatrix4(H.matrixWorld).y); h.r.setFromAxisAngle(h.z, -(F[j + 2] + d * .2) * D * q); h.q.multiply(h.r); h.y.set(0, -tl, 0).applyQuaternion(h.q).add(h.x); return Math.min(m, h.w.copy(h.y).applyMatrix4(H.matrixWorld).y) - y - r; };
    const l0 = low(0); let d = 0; if (l0 < 0 || w > 0) for (let k = 0; k < 4; k++) { const l = low(d), g = Math.min(-7e-4, (low(d + 2) - l) / 2); d = clamp(d - .9 * l / g, -16, 22); } d *= lerp(1, w, ss(-.002, .006, l0)); sink = Math.max(sink, -low(d)); O[j] = F[j] + d; O[j + 1] = F[j + 1] + d * .35; O[j + 2] = F[j + 2] + d * .2; });
  p.rest.fing[s] = O; drive(b, p.rest); return sink; // how far the lowest fingertip is still under the surface
}
// a hand's whole part: [[time, x, y, z, aim, pose], ...] for the right hand; mirrored for the left. Aims: [fingers x, y, z, how much they follow the forearm, palm x, y, z]
const AIM = { table: [.28, -.04, 1, 0, 0, -1, .05], fist: [.30, 0, 1, 0, 1, -.1, -.15], up: [.1, 1, .25, .4, 1, 0, .05], show: [.05, 1, .12, .1, 0, 0, 1], cup: [.35, .30, 1, .3, .25, 1, 0], air: [.2, 0, 1, .5, 0, -1, .1], head: [.35, .85, -.35, .1, .9, 0, .3], chest: [1, .15, .05, .2, 0, 0, -1], jab: [.05, .10, 1, .6, .5, -.8, 0], over: [.7, -.05, .7, 0, 0, -1, 0] };
const LAG = [0, .018, .036, .055, .010]; // the little finger trails the first
function part2hand(K) { const A = K.map(([t, x, y, z, a, h]) => [t, [x, y, z, ...(typeof a === 'string' ? AIM[a] : a)]]), H = K.map(k => [k[0], Array.from(typeof k[5] === 'string' ? HANDS[k[5]] : k[5])]), F = LAG.map((_, i) => H.map(([t, h]) => [t, i < 4 ? h.slice(i * 4, i * 4 + 4) : h.slice(16)])); return (v, side) => { const q = side === 'L' ? -1 : 1, g = kf(A, v), o = kf(A, v - .035); return { g: [g[0] * q, g[1], g[2]], f: [o[3] * q, o[4], o[5], o[6]], n: [o[7] * q, o[8], o[9]], F: Float32Array.from(LAG.flatMap((l, i) => kf(F[i], v - l))) }; }; }
// nerves: every finger shakes on its own beat
const shiver = (F, v, k, seed = 0) => { if (k > .001) for (let i = 0; i < 5; i++) { const a = k * (Math.sin(v * (43 + i * 3.1) + i * 1.9 + seed) + .6 * Math.sin(v * (29 + i * 2.3) + i * 4.1 + seed)), j = i * 4; F[j] += 3.2 * a; F[j + 1] += 2.2 * a; if (i < 4) F[j + 2] += 1.4 * a; } return F; };
// fingers drumming: little finger to index, over and over
const drum = (F, v, k) => { if (k > .01) for (let i = 0; i < 4; i++) { const u = ((v * 1.55 + i * .13) % 1 + 1) % 1; F[4 * i] -= 24 * k * (u < .34 ? Math.sin(u / .34 * PI) : 0); } return F; };
// Water on a face: beads that sit or run down the skin and leave a wet line. They are pinned to the skin, so they move with the expression.
// runs: [[[x, y], ...], ...] in metres on the head, eye height = 0
class Water {
  constructor(a, runs, o = {}) {
    this.a = a; this.o = o; const D = a.D, g = a.face0.geometry, P = g.attributes.position, M4 = D.inv[D.B.head], ey = D.eyes.L[1], p = V(), N = P.count, L = new Float32Array(N * 3); for (let i = 0; i < N; i++) { p.fromBufferAttribute(P, i).applyMatrix4(M4); p.toArray(L, i * 3); } this.L = L; const lin3 = new T3.Matrix3().setFromMatrix4(M4); this.lin = lin3;
    const pin = (x, y) => { const c = []; for (let i = 0; i < N; i++) { const z = L[i * 3 + 2]; if (z < .0) continue; const d = Math.hypot(L[i * 3] - x, L[i * 3 + 1] - ey - y); if (d < .03) c.push([d - z * .15, i, d]); } c.sort((m, n) => m[0] - n[0]); const q = c.slice(0, 4).map(([, i, d]) => [i, 1 / (d * d + 1e-6)]), s = q.reduce((m, n) => m + n[1], 0); return { x, y: y + ey, q: q.map(([i, w]) => [i, w / s]) }; };
    this.mat = new T3.MeshBasicMaterial({ color: '#dcd6c6', transparent: true, opacity: .42 }); this.tm = new T3.MeshBasicMaterial({ color: '#f2f0e6', transparent: true, opacity: o.trail ?? .20, side: T3.DoubleSide, depthWrite: false }); this.dk = new T3.MeshBasicMaterial({ color: '#6b5a4e', transparent: true, opacity: .6, side: T3.BackSide }); const sg = new T3.SphereGeometry(1, 12, 10);
    this.R = runs.map((r, k) => { const n = r.length < 2 ? 1 : 22, F = r.map((q, i) => [i / Math.max(1, r.length - 1), q]), A = [...Array(n)].map((_, i) => pin(...kf(F, n > 1 ? i / (n - 1) : 0))), bead = new T3.Mesh(sg, this.mat), edge = new T3.Mesh(sg, this.dk), hl = new T3.Mesh(sg, new T3.MeshBasicMaterial({ color: '#ffffff' })); edge.scale.setScalar(1.22); hl.scale.set(.3, .26, .3); hl.position.set(-.35, .42, .72); bead.add(edge, hl); a.b.head.add(bead); let tr = null; if (n > 1) { const G = new T3.BufferGeometry(); G.setAttribute('position', new T3.BufferAttribute(new Float32Array(n * 6), 3)); const I = []; for (let i = 0; i < n - 1; i++) I.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); G.setIndex(I); tr = new T3.Mesh(G, this.tm); tr.frustumCulled = false; a.b.head.add(tr); } return { A, bead, tr, n, s: (o.size || 1) * (.8 + .4 * rnd(k + 3)) }; }); this.set([]); // dry until told otherwise
  }
  at(A) { const { L, a } = this, mo = a.face0.geometry.morphAttributes.position, V0 = a.face0.morphTargetInfluences, p = V(0, 0, -9), d = V(); let z = 0; for (const [i, w] of A.q) { d.set(0, 0, 0); for (let k = 0; k < V0.length; k++) if (V0[k]) { const m = mo[k].array; d.x += V0[k] * m[i * 3]; d.y += V0[k] * m[i * 3 + 1]; d.z += V0[k] * m[i * 3 + 2]; } d.applyMatrix3(this.lin); p.x += w * d.x; p.y += w * d.y; z += w * (L[i * 3 + 2] + d.z); } p.x += A.x; p.y += A.y; p.z = z + .0012; return p; }
  // u: per run, how far down it is (0..1); below 0 or above 1.3 it is not there
  set(us) { const o = this.o; this.R.forEach((r, k) => { const u = us[k] ?? -1, on = u >= 0 && u < 1.3; r.bead.visible = on && u <= 1; if (r.tr) r.tr.visible = on && u > .02; if (!on) return; const e = Math.min(1, u) * (r.n - 1), i = Math.min(r.n - 1, Math.floor(e)), f = e - i, p = this.at(r.A[i]); if (f > 0 && i < r.n - 1) p.lerp(this.at(r.A[i + 1]), f); const s = r.s * .0030 * ss(0, .04, u + (r.n === 1 ? 1 : 0)); r.bead.position.copy(p); r.bead.scale.set(s, s * 1.35, s * .8);
    if (r.tr) { const a = r.tr.geometry.attributes.position; for (let j = 0; j < r.n; j++) { const q = j <= i ? this.at(r.A[j]) : p, w = .0011 * r.s * (j > i ? 0 : ss(0, 3, j) * (1 - ss(.08, o.tail ?? .5, (i - j) / r.n)) * (u > 1 ? 1 - (u - 1) / .3 : 1)); a.setXYZ(j * 2, q.x - w, q.y, q.z + .0004); a.setXYZ(j * 2 + 1, q.x + w, q.y, q.z + .0004); } a.needsUpdate = true; } }); }
}
const SWEAT = [[[.052, .052]], [[-.020, .064]], [[.018, .060]], [[-.056, .046]], [[.066, .046], [.070, .020], [.069, -.02], [.062, -.06], [.052, -.088]], [[-.064, .050], [-.070, .022], [-.070, -.02], [-.064, -.055], [-.055, -.085]]];
// beads that wait, then let go, over and over
const sweatAt = (v, seed = 0) => SWEAT.map((r, k) => { if (r.length < 2) return 0; const T = 5.2 + k, u = ((v + seed * 1.7 + k * 2.3) % T + T) % T; return u < 1.6 ? .001 + .02 * u : u < 3.4 ? .03 + .97 * ss(1.6, 3.4, u) ** 1.3 : 1 + (u - 3.4) * .3; });
const TEARS = [1, -1].map(s => [[s * .024, -.013], [s * .026, -.030], [s * .034, -.050], [s * .035, -.070], [s * .030, -.090], [s * .024, -.108]]);
// fingertip to a point: place the hand, see where the finger is, and move it the rest of the way
function touch(p, s, k, bone, tgt, w = 1, o, ease = 1) {
  if (ease <= 0) return; const from = ease < 1 && ['arm', 'fore', 'hand'].map(n => p.b[n + s].quaternion.clone()), F0 = p.rest.fing?.[s] || HANDS.relax; hand(p, s, k.g, k.f, k.n, k.F, o); if (w > 0) { p.root.updateMatrixWorld(true); const b = p.b[bone + s], q = b.localToWorld(V(0, -b.position.length() * .85, 0)); hand(p, s, k.g.map((c, i) => c + (tgt[i] - q.getComponent(i)) * w), k.f, k.n, k.F, o); }
  if (from) { ['arm', 'fore', 'hand'].forEach((n, i) => { const Q = p.b[n + s].quaternion, e = Q.clone(); Q.copy(from[i]).slerp(e, ease); }); p.rest.fing[s] = mixH(F0, k.F, ease); drive(p.b, p.rest); } // on the way: every joint turns from where it was
}
// the same as hand() and touch(), but eased in from wherever the arm already is
function easeHand(p, s, k, w, o) { if (w <= 0) return; if (w >= 1) return hand(p, s, k.g, k.f, k.n, k.F, o); p.root.updateMatrixWorld(true); const q = s === 'L' ? 1 : -1, H = p.b['hand' + s], Q = H.getWorldQuaternion(new T3.Quaternion()), f0 = V(0, -1, 0).applyQuaternion(Q), n0 = V(-q, 0, 0).applyQuaternion(Q), g0 = p.wp('hand' + s).addScaledVector(f0, .055 * p.s), F0 = p.rest.fing?.[s] || HANDS.relax, m = (a, b) => a.toArray().map((c, i) => lerp(c, b[i], w)); hand(p, s, m(g0, k.g), [...m(f0, k.f), (k.f[3] || 0) * w], m(n0, k.n), mixH(F0, k.F, ss(.2, 1, w)), o); }
// a direction given in the person's own terms (left, up, forward)
const facing = (p, v) => V(...v).applyQuaternion(p.root.quaternion).toArray();
// fingernails: one small extra skin on the same bones, fitted to each hand's own fingers
function nails(p, skin) {
  const D = p.D, g = p.mesh.geometry, P = g.attributes.position, SI = g.attributes.skinIndex, SW = g.attributes.skinWeight, own = {}, v = V(); for (let i = 0; i < P.count; i++) { let k = 0; for (let j = 1; j < 4; j++) if (SW.getComponent(i, j) > SW.getComponent(i, k)) k = j; if (SW.getComponent(i, k) > .5) (own[SI.getComponent(i, k)] ||= []).push(i); }
  const pos = [], nor = [], col = [], si = [], sw = [], ix = [], nail = C(skin).lerp(C('#fff0e6'), .50), rim = C(shade(skin, -.30));
  for (const s of 'LR') { const q = s === 'L' ? 1 : -1; for (const f of ['i', 'm', 'p', 'k', 'th']) { const th = f === 'th', B = th ? 'thc' + s : f + 'c' + s, up = th ? V(0, 0, 1) : V(q, 0, 0), side = th ? V(1, 0, 0) : V(0, 0, 1);
    const fit = n => { const bi = D.B[n]; return (own[bi] || []).map(i => v.fromBufferAttribute(P, i).applyMatrix4(D.inv[bi]).clone()); }, tip = fit(B); if (tip.length < 8) continue; const y0 = Math.min(...tip.map(a => a.y)), c0 = tip.reduce((a, b) => a + b.dot(side), 0) / tip.length;
    // height and half width of the finger, part way along it
    const cut = (L, y, r = .004) => { const N = L.filter(a => Math.abs(a.y - y) < r); return N.length < 4 ? null : { h: Math.max(...N.map(a => a.dot(up))), w: Math.max(...N.map(a => Math.abs(a.dot(side) - c0))) }; };
    const bind = D.inv[D.B[B]].clone().invert(), nm = new T3.Matrix3().setFromMatrix4(bind), add = (pt, n, c, b) => { pt = pt.clone().applyMatrix4(bind); n = n.clone().applyMatrix3(nm).normalize(); pos.push(pt.x, pt.y, pt.z); nor.push(n.x, n.y, n.z); col.push(c.r, c.g, c.b); si.push(b, 0, 0, 0); sw.push(1, 0, 0, 0); return pos.length / 3 - 1; };
    const k = cut(tip, y0 + .010, .0055) || { h: .006, w: .006 }, hw = k.w * .66, len = th ? .0135 : .0108, y1 = y0 + .0012, NU = 6, NV = 5;
    // the surface under the nail, so it lies on the finger instead of floating over it
    const top = (u, y) => { let m = -1, w = 0, a = 0; for (const t of tip) { const d2 = (t.dot(side) - c0 - u) ** 2 + (t.y - y) ** 2, h = t.dot(up); if (h < k.h * .1) continue; const e = 1 / (d2 + 2e-7); a += h * e; w += e; } return w ? a / w : k.h * Math.sqrt(1 - Math.min(.9, (u / k.w) ** 2)); };
    for (const [grow, c, lift] of [[1.16, rim, .00035], [1, nail, .0008]]) { const at = []; for (let i = 0; i <= NV; i++) for (let j = 0; j <= NU; j++) { const e = i / NV, u = (j / NU * 2 - 1), round = Math.sqrt(Math.max(0, 1 - (Math.abs(e * 2 - 1) ** 3.2))) * .32 + .68, U = u * hw * grow * round, Y = y1 + len * (.5 + (e - .5) * grow); at.push(add(up.clone().multiplyScalar(top(U * .9, Y) + lift).addScaledVector(side, c0 + U).add(V(0, Y, 0)), up.clone().addScaledVector(side, u * .55), c, D.B[B])); } for (let i = 0; i < NV; i++) for (let j = 0; j < NU; j++) { const a = at[i * (NU + 1) + j], b = at[i * (NU + 1) + j + 1], c2 = at[(i + 1) * (NU + 1) + j], d = at[(i + 1) * (NU + 1) + j + 1]; th || q < 0 ? ix.push(a, b, d, a, d, c2) : ix.push(a, d, b, a, c2, d); } }
  } }
  const G = new T3.BufferGeometry(); for (const [n, a, k] of [['position', pos, 3], ['normal', nor, 3], ['color', col, 3], ['skinWeight', sw, 4], ['sway', new Array(pos.length / 3).fill(0), 1]]) G.setAttribute(n, new T3.Float32BufferAttribute(a, k)); G.setAttribute('skinIndex', new T3.Uint16BufferAttribute(si, 4)); G.setIndex(ix);
  const m = new T3.SkinnedMesh(G, toon({ vc: 1, side: T3.DoubleSide, glow: '#2e2c34' })); m.frustumCulled = false; m.bind(p.sk, new T3.Matrix4()); m.receiveShadow = true; p.root.add(m); p.nailMesh = m; return p;
}
// a sleeve is hollow: a dark lining just inside each cuff, fitted to its opening
function lining(p, c = '#0b0f1c', deep = .012) {
  const D = p.D, g = p.mesh.geometry, P = g.attributes.position, U = g.attributes.uv; let ye = 0; for (let i = 0; i < P.count; i++) if (U.getX(i) > .502 && U.getX(i) < .748 && U.getY(i) < .4995) ye = Math.max(ye, U.getY(i));
  for (const s of 'LR') { const inv = D.inv[D.B['fore' + s]], q = s === 'L' ? 1 : -1, R = [], v = V(); for (let i = 0; i < P.count; i++) if (U.getX(i) > .502 && U.getX(i) < .748 && U.getY(i) > ye - .004 && U.getY(i) < .4995 && P.getX(i) * q > 0) R.push(v.fromBufferAttribute(P, i).applyMatrix4(inv).clone()); if (R.length < 8) continue;
    const o = R.reduce((a, b) => a.add(b), V()).divideScalar(R.length), r = R.reduce((a, b) => a + Math.hypot(b.x - o.x, b.z - o.z), 0) / R.length, N = 28, L = [];
    // follow the inside of the sleeve all the way round, so that the lining never comes out through the cloth
    for (let i = 0; i < P.count; i++) if (U.getX(i) > .502 && U.getX(i) < .748 && U.getY(i) < .4995 && P.getX(i) * q > 0) { v.fromBufferAttribute(P, i).applyMatrix4(inv); if (v.y > o.y - .012 && v.y < o.y + deep + .075) L.push([Math.atan2(v.x - o.x, v.z - o.z), v.y - o.y, Math.hypot(v.x - o.x, v.z - o.z)]); }
    const pos = [], ix = [], ring = (y, k) => { for (let i = 0; i < N; i++) { const a = i / N * TAU; let m = r; for (const l of L) { const d = Math.abs(((l[0] - a) % TAU + TAU + PI) % TAU - PI); if (d < .42 && Math.abs(l[1] - y) < .022) m = Math.min(m, l[2]); } pos.push(o.x + Math.sin(a) * m * k, o.y + y, o.z + Math.cos(a) * m * k); } }; ring(deep, .92); ring(deep + .022, .88); ring(deep + .045, .76); pos.push(o.x, o.y + deep + .05, o.z);
    for (let j = 0; j < 2; j++) for (let i = 0; i < N; i++) { const a = j * N + i, b = j * N + (i + 1) % N; ix.push(a, b, a + N, b, b + N, a + N); } for (let i = 0; i < N; i++) ix.push(2 * N + i, 2 * N + (i + 1) % N, 3 * N); const G = new T3.BufferGeometry(); G.setAttribute('position', new T3.Float32BufferAttribute(pos, 3)); G.setIndex(ix); const m = new T3.Mesh(G, new T3.MeshBasicMaterial({ color: c, side: T3.DoubleSide })); p.b['fore' + s].add(m); (p.cuffs ||= []).push(m, [r, o.toArray(), R.length]); }
}
// a jockey's cap up close: raised seams between the coloured panels, two rows of stitching round the peak. Found by feeling for the cap's own surface
function stitchCap(p) {
  const src = p.hat.hat; if (!src) return; const M = src.isMesh ? src : src.children[0], g = M.geometry, P = g.attributes.position, K = g.attributes.color, m = new T3.Mesh(g, new T3.MeshBasicMaterial({ side: T3.DoubleSide })), rc = new T3.Raycaster(), cast = (o, d, far) => { rc.set(o, d.normalize()); const h = rc.intersectObject(m, false); return h.length ? h[far ? h.length - 1 : 0].point : null; }, O = V(0, .112, -.004), A = [];
  for (let i = 0; i < P.count; i++) { const y = P.getY(i); if (y < .135 || y > .175) continue; const r = K.getX(i), b = K.getZ(i); A.push([Math.atan2(P.getX(i) - O.x, P.getZ(i) - O.z), r > b ? 1 : 0]); } A.sort((a, b) => a[0] - b[0]); const cut = []; for (let i = 0; i < A.length; i++) { const a = A[i], b = A[(i + 1) % A.length]; if (a[1] !== b[1]) { const q = b[0] + (i === A.length - 1 ? TAU : 0); if (!cut.some(c => Math.abs(c - q) < .12)) cut.push(q); } }
  const out = group(), dash = [], quad = (a, b, n, w) => { const s = b.clone().sub(a).cross(n).normalize().multiplyScalar(w); dash.push(a.clone().add(s), a.clone().sub(s), b.clone().sub(s), b.clone().add(s)); };
  if (cut.length <= 10) for (const c of cut) { const L = []; for (let i = 0; i <= 14; i++) { const e = lerp(-.05, 1.42, i / 14), q = cast(O, V(Math.sin(c) * Math.cos(e), Math.sin(e), Math.cos(c) * Math.cos(e)), true); if (q) L.push(q.toArray()); } if (L.length > 6) out.add(solid(tube(L, .0011), '#17204a', { ink: false })); }
  const rim = []; for (let i = 0; i < P.count; i++) if (P.getY(i) < .125 && P.getZ(i) > .02) rim.push([Math.atan2(P.getX(i), P.getZ(i)), Math.hypot(P.getX(i), P.getZ(i))]); const N = 150, R0 = [...Array(N + 1)].map((_, i) => { const a = lerp(-1.0, 1.0, i / N); return rim.reduce((r, q) => Math.abs(q[0] - a) < .06 ? Math.max(r, q[1]) : r, 0); }), R1 = R0.map((_, i) => { let t = 0, n = 0; for (let k = -6; k <= 6; k++) if (R0[i + k]) { t += R0[i + k]; n++; } return t / n; });
  for (const k of [.0065, .0125]) { let last = null; for (let i = 0; i <= N; i++) { const a = lerp(-1.0, 1.0, i / N), r = R1[i] - k, h = cast(V(Math.sin(a) * r, .3, Math.cos(a) * r), V(0, -1, 0)); if (!h || h.y > .13) { last = null; continue; } h.y += .0006; if (last && i % 2 && Math.abs(last.y - h.y) < .004) quad(last, h, V(0, 1, 0), .00055); last = h; } }
  if (dash.length) { const G = new T3.BufferGeometry(), I = []; for (let i = 0; i < dash.length; i += 4) I.push(i, i + 1, i + 2, i, i + 2, i + 3); G.setFromPoints(dash); G.setIndex(I); G.computeVertexNormals(); out.add(new T3.Mesh(G, new T3.MeshBasicMaterial({ color: '#8d1a26', side: T3.DoubleSide }))); }
  src.add(out); p.capSeams = [cut.length, dash.length / 4]; return out;
}
// the lines of a hand: a crease across the inside of every joint, two small folds over each knuckle, and the three lines of the palm.
// Each is a hair-thin strip laid on the skin, found by casting at the hand itself, and it bends with the joint it sits on
function handLines(p, skin) {
  const D = p.D, g = p.mesh.geometry, P = g.attributes.position, SI = g.attributes.skinIndex, SW = g.attributes.skinWeight, U = g.attributes.uv, X = g.index.array, v = V(), T = { L: [], R: [] };
  if (!g.userData.lines) {
  const hb = {}; for (const s of 'LR') for (const n of ['hand', 'ia', 'ib', 'ic', 'ma', 'mb', 'mc', 'pa', 'pb', 'pc', 'ka', 'kb', 'kc', 'th', 'thb', 'thc']) if (D.B[n + s] != null) hb[D.B[n + s]] = s;
  for (let i = 0; i < X.length; i += 3) { const s = hb[SI.getX(X[i])]; if (s && U.getX(X[i]) > .75 && U.getY(X[i]) > .5) T[s].push(X[i], X[i + 1], X[i + 2]); }
  const pos = [], nor = [], si = [], sw = [], col = [], ix = [], dark = C('#ffffff').multiplyScalar(.30), soft = C('#ffffff').multiplyScalar(.56);
  for (const s of 'LR') { const q = s === 'L' ? 1 : -1, G = new T3.BufferGeometry(), t = T[s]; if (!t.length) continue; const tp = new Float32Array(t.length * 3); t.forEach((k, i) => { tp[3 * i] = P.getX(k); tp[3 * i + 1] = P.getY(k); tp[3 * i + 2] = P.getZ(k); }); G.setAttribute('position', new T3.BufferAttribute(tp, 3)); const rc = new T3.Raycaster(), tri = [...Array(t.length / 3)].map((_, i) => [0, 1, 2].map(k => (tp[9 * i + k] + tp[9 * i + 3 + k] + tp[9 * i + 6 + k]) / 3)), A = V(), B = V(), E = V(), hit = V();
    // the nearest skin along the ray, looking only at the triangles around the strip
    const near = (list) => { let best = null, bd = rc.far; for (const i of list) { A.fromArray(tp, 9 * i); B.fromArray(tp, 9 * i + 3); E.fromArray(tp, 9 * i + 6); if (rc.ray.intersectTriangle(A, B, E, false, hit)) { const d = hit.distanceTo(rc.ray.origin); if (d < bd) { bd = d; best = { point: hit.clone(), faceIndex: i, normal: B.clone().sub(A).cross(E.clone().sub(A)).normalize() }; } } } return best; };
    // one strip through points given in a bone's own space, pressed onto the skin from direction out
    const strip = (bone, pts, out, w, c, along) => { const M = D.inv[D.B[bone]].clone().invert(), nm = new T3.Matrix3().setFromMatrix4(M), o = out.clone().applyMatrix3(nm).normalize(), al = along.clone().applyMatrix3(nm).normalize(), L = [], mid = pts[pts.length >> 1].clone().applyMatrix4(M), R = pts.length > 10 ? .075 : .020, list = []; tri.forEach((c, i) => { if (Math.abs(c[0] - mid.x) < R && Math.abs(c[1] - mid.y) < R && Math.abs(c[2] - mid.z) < R) list.push(i); }); for (const a of pts) { const c0 = a.clone().applyMatrix4(M); rc.set(c0.clone().addScaledVector(o, .05), o.clone().negate()); rc.far = .07; const h = near(list); if (!h || Math.abs(h.normal.dot(o)) < .25) { L.push(null); continue; } const f = t.slice(h.faceIndex * 3, h.faceIndex * 3 + 3), n = h.normal; if (n.dot(o) < 0) n.negate(); let k = f[0], bd = 9; for (const j of f) { const d = v.fromBufferAttribute(P, j).distanceTo(h.point); if (d < bd) { bd = d; k = j; } } L.push([h.point.addScaledVector(n, .00035), n, k]); }
      let last = -1; L.forEach((l, i) => { if (!l) { last = -1; return; } const e = i / (L.length - 1), W = w * Math.pow(Math.sin(PI * (.06 + .88 * e)), .6); for (const z of [-1, 1]) { const a = l[0].clone().addScaledVector(al, z * W); pos.push(a.x, a.y, a.z); nor.push(l[1].x, l[1].y, l[1].z); col.push(c.r, c.g, c.b); for (let j = 0; j < 4; j++) { si.push(SI.getComponent(l[2], j)); sw.push(SW.getComponent(l[2], j)); } } const n = pos.length / 3; if (last >= 0) ix.push(last, last + 1, n - 2, last + 1, n - 1, n - 2); last = n - 2; }); };
    const up = V(q, 0, 0), dn = V(-q, 0, 0), len = V(0, 1, 0), row = (y, w, bow = 0, z0 = 0) => [...Array(9)].map((_, i) => { const u = i / 4 - 1; return V(0, y + bow * (1 - u * u), z0 + u * w); });
    for (const f of 'impk') { const w = f === 'k' ? .0062 : .0074; strip(f + 'b' + s, row(.0012, w), dn, .00042, dark, len); strip(f + 'b' + s, row(-.0016, w * .8), dn, .00028, soft, len); strip(f + 'c' + s, row(0, w), dn, .00040, dark, len); strip(f + 'a' + s, row(-.014, w), dn, .00036, soft, len); for (const [y, k] of [[.0026, .75], [-.0002, .9], [-.0030, .7]]) strip(f + 'b' + s, row(y, w * k, .0008 * Math.sign(y || 1)), up, .00026, soft, len); for (const y of [.0012, -.0012]) strip(f + 'c' + s, row(y, w * .7), up, .00024, soft, len); }
    // heart, head and life lines, between the knuckles and the wrist
    const I = D.inv[D.B['hand' + s]], at = n => V().setFromMatrixPosition(D.inv[D.B[n + s]].clone().invert()).applyMatrix4(I), a = at('ia'), k = at('ka'), W = V(0, 0, 0), mix = (u, d) => { const x = a.clone().lerp(k, u); return x.lerp(V(W.x, W.y, x.z), d); }, curve = pts => new T3.CatmullRomCurve3(pts).getPoints(16);
    strip('hand' + s, curve([mix(1.12, .20), mix(.75, .22), mix(.38, .15), mix(.18, .03)]), dn, .00050, dark, len); strip('hand' + s, curve([mix(-.12, .24), mix(.25, .32), mix(.65, .44), mix(1.0, .56)]), dn, .00050, dark, len); strip('hand' + s, curve([mix(-.12, .25), mix(.18, .42), mix(.33, .66), mix(.32, .92)]), dn, .00056, dark, V(0, .4, .9));
  }
  const G = new T3.BufferGeometry(); G.dispose = () => { }; G.userData.keep = true; g.userData.lines = G; G.setAttribute('position', new T3.Float32BufferAttribute(pos, 3)); G.setAttribute('normal', new T3.Float32BufferAttribute(nor, 3)); G.setAttribute('color', new T3.Float32BufferAttribute(col, 3)); G.setAttribute('skinIndex', new T3.Uint16BufferAttribute(si, 4)); G.setAttribute('skinWeight', new T3.Float32BufferAttribute(sw, 4)); G.setIndex(ix);
  }
  const o = new T3.SkinnedMesh(g.userData.lines, toon({ vc: 1, color: skin, side: T3.DoubleSide })); o.frustumCulled = false; o.bind(p.sk, new T3.Matrix4()); o.receiveShadow = true; p.root.add(o); p.handLines = o; return o;
}
