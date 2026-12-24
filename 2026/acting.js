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
