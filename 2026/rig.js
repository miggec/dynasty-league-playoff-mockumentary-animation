/* Bodies: one lofted, skinned mesh per person, painted from a texture atlas, moved by a 23-bone skeleton. */
const B = {}, BN = ['hips', 'spine', 'chest', 'neck', 'head', 'armL', 'foreL', 'handL', 'f1L', 'f2L', 'thL', 'armR', 'foreR', 'handR', 'f1R', 'f2R', 'thR', 'legL', 'shinL', 'footL', 'legR', 'shinR', 'footR']; BN.forEach((n, i) => B[n] = i);
const PAR = [-1, 0, 1, 2, 3, 2, 5, 6, 7, 8, 7, 2, 11, 12, 13, 14, 13, 0, 17, 18, 0, 20, 21];
// atlas regions [x, y, w, h] in 0..1, v runs down the canvas
const RG = { torso: [0, 0, .5, .5], arm: [.5, 0, .25, .5], leg: [.75, 0, .25, .5], helm: [0, .5, .5, .5], coat: [.5, .5, .25, .5], sw: [.75, .5, .25, .5] };
const swUV = i => [RG.sw[0] + (i % 2 + .5) * .125, RG.sw[1] + ((i >> 1) + .5) * .0625];
class Loft {
  constructor() { this.p = []; this.u = []; this.i = []; this.si = []; this.sw = []; this.wy = []; this.c = []; this.hasC = false; }
  // rings: {c:[x,y,z], r:[rx,rz], e:squareness, v:0..1, w:[bone,weight,...]|fn, s:sway}; path runs ring to ring
  add(rings, o = {}) {
    const n = o.seg || 14, base = this.p.length / 3, H = V(...(o.hint || [0, 0, 1])), R = o.rg ? RG[o.rg] : null, sw = o.sw != null ? swUV(o.sw) : null, t = V(), u = V(), v = V(), q = V(); let rs = rings.slice();
    const tip = (r, d) => ({ ...r, r: [r.r[0] * .02, r.r[1] * .02], c: r.c.map((x, i) => x + d[i]) }); if (o.cap !== false) { const a = rs[0], b = rs[1], y = rs[rs.length - 1], x = rs[rs.length - 2], k = o.round ?? .12, dv = (p, q, m) => p.c.map((c, i) => (c - q.c[i]) * 0 + (c - q.c[i]) / (Math.hypot(...p.c.map((e, j) => e - q.c[j])) || 1) * m * Math.min(p.r[0], p.r[1])); if (!o.open0) rs.unshift(tip(a, dv(a, b, k))); if (!o.open1) rs.push(tip(y, dv(y, x, k))); }
    const last = rs.length - 1;
    rs.forEach((r, i) => {
      const a = rs[Math.max(0, i - 1)].c, b = rs[Math.min(last, i + 1)].c; t.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]); if (r.t) t.set(...r.t); t.normalize(); u.crossVectors(H, t).normalize(); v.crossVectors(t, u).normalize();
      for (let k = 0; k <= n; k++) {
        const A = (.75 - k / n) * TAU, ca = Math.cos(A), sa = Math.sin(A), e = 2 / (r.e || 2), x = Math.sign(ca) * Math.abs(ca) ** e * r.r[0], z = Math.sign(sa) * Math.abs(sa) ** e * r.r[1] * (sa < 0 && r.bk != null ? r.bk : 1), m = r.f ? r.f(k / n, i) : 1;
        q.set(...r.c).addScaledVector(u, x * m).addScaledVector(v, z * m); this.p.push(q.x, q.y, q.z);
        if (o.planar) this.u.push(...o.planar(q.x, q.y, q.z)); else if (R) this.u.push(R[0] + (.004 + k / n * .992) * R[2], R[1] + clamp(r.v ?? i / last, .004, .996) * R[3]); else this.u.push(...(sw || [0, 0]));
        const w = typeof r.w === 'function' ? r.w(q.x, q.y, q.z) : r.w || o.w || [0, 1]; let s = 0; const I = [0, 0, 0, 0], Q = [0, 0, 0, 0]; for (let j = 0; j < w.length && j < 8; j += 2) { I[j / 2] = w[j]; Q[j / 2] = w[j + 1]; s += w[j + 1]; } this.si.push(...I); this.sw.push(...Q.map(x => x / (s || 1))); this.wy.push(r.s || 0);
        const c = r.col || o.col; if (c) { this.hasC = true; const cc = Loft.cc(c); this.c.push(cc.r, cc.g, cc.b); } else this.c.push(1, 1, 1);
      }
    });
    for (let i = 0; i < last; i++) for (let k = 0; k < n; k++) { if (o.skip && o.skip(i, (k + .5) / n, rs)) continue; const a = base + i * (n + 1) + k, b = a + n + 1; o.inner ? this.i.push(a, a + 1, b, a + 1, b + 1, b) : this.i.push(a, b, a + 1, a + 1, b, b + 1); }
    if (o.dbl && !o.inner) { const m = rings.map(r => ({ ...r, r: r.r.map(x => x - .005) })); this.add(m, { ...o, inner: 1 }); }
    return this;
  }
  static cc(c) { return (Loft.m ||= new Map()).get(c) || (Loft.m.set(c, C(c)), Loft.m.get(c)); }
  geo() {
    const g = new T3.BufferGeometry(), f = (n, a, s) => g.setAttribute(n, new T3.Float32BufferAttribute(a, s)); f('position', this.p, 3); f('uv', this.u, 2); f('sway', this.wy, 1); f('skinWeight', this.sw, 4); g.setAttribute('skinIndex', new T3.Uint16BufferAttribute(this.si, 4)); if (this.hasC) f('color', this.c, 3); g.setIndex(this.i); g.computeVertexNormals();
    const N = g.attributes.normal, P = g.attributes.position, m = new Map(); for (let i = 0; i < P.count; i++) { const k = `${P.getX(i) * 2e3 | 0},${P.getY(i) * 2e3 | 0},${P.getZ(i) * 2e3 | 0}`; (m.get(k) || m.set(k, []).get(k)).push(i); }
    for (const a of m.values()) if (a.length > 1) { let x = 0, y = 0, z = 0; for (const i of a) { x += N.getX(i); y += N.getY(i); z += N.getZ(i); } const l = Math.hypot(x, y, z); if (l > .01) for (const i of a) N.setXYZ(i, x / l, y / l, z / l); } return g;
  }
}
const joint = (A, B1, t) => { t = ss(0, 1, t); return [A, 1 - t, B1, t]; };
// tapered curved strand (hair, tails, cloth): points, widths
function strand(L, pts, r0, r1, o = {}) { const c = new T3.CatmullRomCurve3(pts.map(p => V(...p))), n = o.n || 6; L.add([...Array(n + 1)].map((_, i) => { const t = i / n, p = c.getPoint(t), w = (o.prof ? o.prof(t) : lerp(r0, r1, t ** 1.3)); return { c: [p.x, p.y, p.z], r: [w, w * (o.flat || .5)], s: (o.s || 0) * t * t, col: o.cols ? o.cols(t) : o.col }; }), { seg: o.seg || 6, hint: o.hint || [0, 0, 1], w: o.w, round: .5 }); }

const SK = o => { const w = o.sh || .2, a = o.arm || 1, l = o.leg || 1, h = 1.02 * l; const J = [[0, h, 0], [0, h + .13, 0], [0, h + .33, 0], [0, h + .6, -.005], [0, h + .69, .01]]; for (const s of [1, -1]) { const x = w * s; J.push([x, h + .53, 0], [x + .035 * s, h + .53 - .32 * a, 0], [x + .05 * s, h + .53 - .6 * a, .015], [x + .05 * s, h + .53 - .69 * a, .02], [x + .05 * s, h + .53 - .735 * a, .02], [x + .04 * s, h + .53 - .63 * a, .045]); } for (const s of [1, -1]) J.push([.1 * s, h - .04, 0], [.11 * s, .53 * l, .005], [.115 * s, .085, -.01]); return J; };
const bodyCache = new Map();
function bodyGeo(o) {
  const key = JSON.stringify(o); if (bodyCache.has(key)) return bodyCache.get(key);
  const J = SK(o), L = new Loft(), H = J[0][1], b = o.bulk || 1, pd = o.pads, sh = o.sh || .2, ch = o.chest || 1, ws = o.waist || 1, a = o.arm || 1, by = o.belly || 0;
  const tw = (x, y) => { const q = y - H, s = x > 0 ? B.armL : B.armR, k = ss(sh * .72, sh * 1.25, Math.abs(x)) * ss(.36, .5, q) * .55, l = x > 0 ? B.legL : B.legR; if (q > .4) return [B.chest, 1 - k, s, k]; if (q > .2) return joint(B.spine, B.chest, (q - .2) / .2); if (q > .02) return joint(B.hips, B.spine, (q - .02) / .18); return [B.hips, 1 - .45 * ss(0, -.14, q), l, .45 * ss(0, -.14, q)]; };
  const top = pd ? [[.69, .07, .075], [.655, .12, .11], [.635, sh * .98, .135], [.585, sh * 1.24, .165], [.52, sh * 1.27, .178], [.44, sh * 1.18, .175], [.36, sh * .98, .165], [.2, .185, .14], [.08, .18, .132]] : [[.66, .058, .06], [.62, .085, .075], [.595, sh * .62, .09], [.575, sh * .9, .095], [.545, sh * 1.06, .106], [.5, sh * 1.06, .118 * ch], [.41, sh * .9, .128 * ch], [.3, lerp(.15, .13, ws < 1 ? 1 : 0) * ws * 1.05, .112 * ch * lerp(1, ws, .5) + by * .5], [.18, .142 * ws, .104 * ws + by], [.08, .15 * ws, .108 * ws + by * .9]];
  const low = [[0, .165 * (pd ? 1.12 : ws), .122 * (pd ? 1.1 : ws) + by * .5], [-.08, .172 * (pd ? 1.12 : lerp(1, ws, .6)), .13 * (pd ? 1.12 : 1)], [-.15, .155 * (pd ? 1.1 : 1), .115]];
  const all = [...top, ...low], zz = q => q > .3 ? .004 : q > 0 ? .008 + by * .55 : -.012;
  L.add(all.map(([q, x, z]) => ({ c: [0, H + q, zz(q)], r: [x * b, z * b], e: q > .3 && q < .6 ? 2.5 : 2.25, v: (.69 - q) / .84, w: tw })), { rg: 'torso', seg: 22, open0: 1 });
  const sl = o.sleeve || 0; // extra radius for loose sleeves
  for (const [s, A, F, Hd, F1, F2, Th] of [[1, 5, 6, 7, 8, 9, 10], [-1, 11, 12, 13, 14, 15, 16]]) {
    const S = J[A], E = J[F], W = J[Hd], m = (o.armR || 1) * b, P = (k, d) => k < 1 ? [lerp(S[0], E[0], k), lerp(S[1], E[1], k), d || 0] : [lerp(E[0], W[0], k - 1), lerp(E[1], W[1], k - 1), lerp(0, W[2], k - 1) + (d || 0)], wt = k => k < .12 ? [B.chest, .35 * (1 - k / .12), A, 1] : k < .8 ? [A, 1] : k < 1.2 ? joint(A, F, (k - .8) / .4) : k < 1.86 ? [F, 1] : joint(F, Hd, (k - 1.86) / .28);
    const pr = pd ? [[-.12, .075, .1], [.02, .098, .108], [.2, .1, .103], [.42, .094, .093], [.46, .066, .068], [.6, .066, .07], [.8, .056, .06], [1, .05, .054], [1.18, .06, .058], [1.4, .056, .052], [1.7, .042, .038], [1.94, .034, .03]] : [[-.06, .03, .046], [.03, .056, .068], [.12, .066, .074], [.26, .067, .073], [.5, .058, .064], [.8, .05, .054], [1, .046, .05], [1.2, .051, .05], [1.5, .046, .043], [1.8, .036, .033], [1.94, .032 + sl * .3, .03 + sl * .3]];
    L.add(pr.map(([k, x, z]) => ({ c: P(k), r: [(x + sl * ss(.1, .5, k)) * m, (z + sl * ss(.1, .5, k)) * m], v: (k + .12) / 2.06, w: wt(k) })), { rg: 'arm', seg: 14 });
    // hand: palm, four fingers, thumb
    const hx = W[0], hy = W[1], hz = W[2], hs = (o.hand || 1) * (pd ? 1.12 : 1), gl = o.glove ?? 1;
    L.add([[0, .026, .024], [.03, .022, .034], [.065, .021, .042], [.095, .018, .04]].map(([d, x, z]) => ({ c: [hx, hy - d * hs * a, hz + .004], r: [x * hs, z * hs], e: 2.4 })), { sw: gl, seg: 10, w: [Hd, 1] });
    for (let f = 0; f < 4; f++) { const z = hz + (.032 - f * .0215) * hs, l = [.078, .086, .08, .064][f] * hs, y0 = hy - .088 * hs * a; L.add([0, .3, .5, .62, 1].map((k, i) => ({ c: [hx, y0 - l * k, z], r: [.0118 * hs * (1 - k * .25), .0112 * hs * (1 - k * .2)], w: k < .45 ? [F1, 1] : k < .55 ? [F1, .5, F2, .5] : [F2, 1] })), { sw: gl, seg: 6, round: .6 }); }
    L.add([0, .5, 1].map(k => ({ c: [hx - .012 * s * hs, hy - (.028 + .05 * k) * hs * a, hz + (.03 + .035 * k) * hs], r: [.0145 * hs * (1 - k * .3), .0135 * hs * (1 - k * .3)] })), { sw: gl, seg: 6, w: [Th, 1], hint: [1, 0, 0], round: .6 });
  }
  const lr = (o.legR || 1) * b, fl = o.flare || 0;
  for (const [s, T, K, Ft] of [[1, 17, 18, 19], [-1, 20, 21, 22]]) {
    const S = J[T], E = J[K], W = J[Ft], P = k => k < 1 ? [lerp(S[0], E[0], k), lerp(S[1], E[1], k), .008 * Math.sin(k * PI)] : [lerp(E[0], W[0], k - 1), lerp(E[1], W[1], k - 1), lerp(E[2], W[2], k - 1) - .014 * Math.sin((k - 1) * PI)], wt = k => k < .15 ? [B.hips, .5 * (1 - k / .15), T, 1] : k < .82 ? [T, 1] : k < 1.18 ? joint(T, K, (k - .82) / .36) : k < 1.9 ? [K, 1] : joint(K, Ft, (k - 1.9) / .2);
    const pr = pd ? [[-.02, .098, .118], [.15, .108, .125], [.35, .104, .118], [.6, .088, .098], [.85, .072, .079], [1, .066, .074], [1.15, .062, .068], [1.35, .066, .075], [1.6, .054, .06], [1.9, .04, .044], [2, .042, .05]] : [[-.02, .084, .104], [.15, .09, .108], [.4, .08, .092], [.7, .064, .072], [.95, .056, .062], [1.15, .053, .058], [1.4, .054, .06], [1.7, .044 + fl * .5, .048 + fl * .5], [1.96, .04 + fl, .046 + fl]];
    L.add(pr.map(([k, x, z]) => ({ c: P(k), r: [x * lr, z * lr], v: (k + .02) / 2.03, w: wt(k) })), { rg: 'leg', seg: 14 });
    const fx = W[0], sc = o.foot || 1, F = (d, y, x, h) => ({ c: [fx, y * sc, -.01 + d * sc], r: [x * sc, h * sc] });
    L.add([F(-.085, .048, .034, .04), F(-.05, .052, .044, .05), F(0, .056, .045, .055), F(.06, .046, .047, .044), F(.12, .037, .05, .034), F(.17, .032, .045, .028), F(.2, .029, .032, .022)], { sw: 2, seg: 10, hint: [0, 1, 0], w: [Ft, 1], round: .3 });
    L.add([F(-.092, .009, .036, .011), F(-.05, .009, .048, .011), F(.06, .009, .05, .011), F(.13, .009, .054, .011), F(.19, .009, .046, .011), F(.212, .009, .03, .01)], { sw: 3, seg: 8, hint: [0, 1, 0], w: [Ft, 1], round: .2 });
  }
  if (o.coat) { // hanging skirt of a coat, open at the front
    const n = 7, gap = o.coatGap ?? .05; L.add([...Array(n + 1)].map((_, i) => { const t = i / n, y = H + .1 - t * o.coat; return { c: [0, y, -.006], r: [(.158 + .075 * t) * ws * b, (.125 + .075 * t) * ws + by * (1 - t * .5)], v: t, s: .22 * t * t, e: 2.2, w: x => { const k = ss(0, .8, t) * .62 * ss(0, .1, Math.abs(x)); return [B.hips, 1 - k, x > 0 ? B.legL : B.legR, k]; } }; }), { rg: 'coat', seg: 22, cap: false, dbl: 1, skip: (i, u) => gap && Math.abs(u - .5) < gap });
  }
  if (o.collar) L.add([[.0, 1], [.05, 1.12], [.075, 1.3]].map(([d, k]) => ({ c: [0, H + .595 + d * o.collar, -.012 - d * .3], r: [.082 * k, .082 * k], w: [B.chest, .8, B.neck, .2] })).reverse(), { sw: 4, seg: 16, cap: false, dbl: 1, skip: (i, u) => Math.abs(u - .5) < .13 });
  L.add([[.72, .05, .054], [.64, .052, .057], [.56, .066, .07]].map(([q, x, z]) => ({ c: [0, H + q, .0], r: [x * (o.neck || 1), z * (o.neck || 1)], w: q > .7 ? [B.head, 1] : q > .6 ? [B.neck, 1] : [B.chest, 1] })), { sw: 0, seg: 12, cap: false });
  if (o.extra) EXTRA[o.extra](L, J, o);
  const r = { geo: L.geo(), J }; bodyCache.set(key, r); return r;
}
const EXTRA = {};
const BODYM = new Map();
class Puppet {
  constructor(spec, map) {
    const { geo, J } = bodyGeo(spec); this.J = J; this.root = new T3.Group(); this.b = {}; const bones = J.map((p, i) => { const b = new T3.Bone(), q = PAR[i] < 0 ? [0, 0, 0] : J[PAR[i]]; b.position.set(p[0] - q[0], p[1] - q[1], p[2] - q[2]); b.rotation.order = 'XZY'; this.b[BN[i]] = b; return b; }); bones.forEach((b, i) => PAR[i] >= 0 && bones[PAR[i]].add(b)); this.bones = bones; this.rest = bones.map(b => b.position.clone());
    this.mat = toon({ map, sway: 1 }); const mk = m => { const s = new T3.SkinnedMesh(geo, m); s.frustumCulled = false; return s; }; this.mesh = mk(this.mat); this.mesh.castShadow = this.mesh.receiveShadow = true; this.out = mk(INKS);
    this.root.add(bones[0]); this.root.updateMatrixWorld(true); const sk = new T3.Skeleton(bones); this.mesh.bind(sk, new T3.Matrix4()); this.out.bind(sk, new T3.Matrix4()); this.root.add(this.mesh, this.out); this.sk = sk; this.p = REST; this.t = 0;
  }
  at(x, y, z, ry) { this.root.position.set(x, y, z); if (ry != null) this.root.rotation.y = ry; return this; }
  pose(p) {
    this.p = p; const b = this.b, r = this.rest; b.hips.position.set(r[0].x + p[0], r[0].y + p[1], r[0].z + p[2]); b.hips.rotation.set(p[3], p[4], p[5], 'YXZ'); b.spine.rotation.set(p[6], p[7], p[8], 'YXZ'); b.chest.rotation.set(p[9], p[10], p[11], 'YXZ'); b.neck.rotation.set(p[12] * .4, p[13] * .4, p[14] * .4, 'YXZ'); b.head.rotation.set(p[12] * .6, p[13] * .6, p[14] * .6, 'YXZ');
    for (const [s, q, k] of [['L', 1, 15], ['R', -1, 29]]) { b['arm' + s].rotation.set(-p[k], p[k + 2] * q, p[k + 1] * q); b['fore' + s].rotation.set(-p[k + 3], p[k + 4] * q, 0); b['hand' + s].rotation.set(-p[k + 5], 0, p[k + 6] * q); const g = p[k + 7]; b['f1' + s].rotation.z = -g * 1.5 * q; b['f2' + s].rotation.z = -g * 1.7 * q; const gk = ss(.55, 1, g); b['th' + s].rotation.set(lerp(g * .5, .42, gk), 0, -lerp(g * .75, .37, gk) * q); b['leg' + s].rotation.set(-p[k + 8], p[k + 10] * q, p[k + 9] * q); b['shin' + s].rotation.x = p[k + 11]; b['foot' + s].rotation.set(p[k + 12], p[k + 13] * q, 0); }
    return this;
  }
  wp(bone, o = [0, 0, 0]) { this.root.updateWorldMatrix(true, false); this.b[bone].updateWorldMatrix(true, false); return this.b[bone].localToWorld(V(...o)); }
  // two-bone IK: put a hand (or foot) at a world point
  reach(side, tgt, w = 1, pole = [0, -1, -.3], leg = false) {
    if (w <= 0) return this; const A = this.b[(leg ? 'leg' : 'arm') + side], F = this.b[(leg ? 'shin' : 'fore') + side], H = this.b[(leg ? 'foot' : 'hand') + side]; this.root.updateWorldMatrix(true, true); const inv = new T3.Matrix4().copy(A.parent.matrixWorld).invert(), t = V(...tgt).applyMatrix4(inv).sub(A.position), pl = V(...pole).transformDirection(this.root.matrixWorld).transformDirection(inv), l1 = F.position.length(), l2 = H.position.length(), d = clamp(t.length(), Math.abs(l1 - l2) + .01, (l1 + l2) * .998), dir = t.clone().normalize(), c = clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1), hN = pl.sub(dir.clone().multiplyScalar(pl.dot(dir))).normalize(), el = dir.clone().multiplyScalar(c * l1).addScaledVector(hN, Math.sqrt(1 - c * c) * l1), y = el.clone().normalize().negate(), fo = dir.clone().multiplyScalar(d).sub(el).normalize();
    // forearm bends towards local +z for arms, -z for legs
    let z = fo.clone().sub(y.clone().multiplyScalar(fo.dot(y))); if (z.lengthSq() < 1e-6) z = hN.clone().negate(); z.normalize(); if (leg) z.negate(); const x = V().crossVectors(y, z), m = new T3.Matrix4().makeBasis(x, y, z), qA = new T3.Quaternion().setFromRotationMatrix(m); A.quaternion.slerp(qA, w); const ang = Math.acos(clamp(fo.dot(y.clone().negate()), -1, 1)); F.quaternion.slerp(new T3.Quaternion().setFromAxisAngle(V(1, 0, 0), leg ? ang : -ang), w); return this;
  }
  look(tgt, w = 1) { const h = this.b.head; this.root.updateWorldMatrix(true, true); const p = h.parent.worldToLocal(V(...tgt)).sub(h.position); const y = clamp(Math.atan2(p.x, p.z), -1.1, 1.1), x = clamp(-Math.atan2(p.y, Math.hypot(p.x, p.z)), -.6, .6); h.rotation.set(lerp(h.rotation.x, x, w), lerp(h.rotation.y, y, w), h.rotation.z, 'YXZ'); return this; }
  add(bone, m, x = 0, y = 0, z = 0) { m.position.set(x, y, z); this.b[bone].add(m); return m; }
}
/* Poses are 43 numbers. Written in degrees: y drop, P pelvis, S spine, C chest, N head [pitch,yaw,roll];
   A arm [forward, out, twist], E elbow bend (or [bend, twist]), H wrist, G grip 0..1, T thigh [forward, out, twist], K knee, F foot. Suffix L/R, or none for both. */
const DG = PI / 180;
function P(o, base) {
  const a = base ? Float32Array.from(base) : new Float32Array(43); if (!base) { a[16] = a[30] = 7 * DG; a[18] = a[32] = 14 * DG; a[22] = a[36] = .25; }
  const set = (i, v, d = DG) => [].concat(v).forEach((x, k) => x != null && (a[i + k] = x * d)); if (o.x != null) a[0] = o.x; if (o.y != null) a[1] = o.y; if (o.z != null) a[2] = o.z; if (o.P) set(3, o.P); if (o.S) set(6, o.S); if (o.C) set(9, o.C); if (o.N) set(12, o.N);
  for (const [s, k] of [['L', 15], ['R', 29]]) { const g = n => o[n + s] ?? o[n]; let v; if ((v = g('A')) != null) set(k, v); if ((v = g('E')) != null) set(k + 3, v); if ((v = g('H')) != null) set(k + 5, v); if ((v = g('G')) != null) a[k + 7] = v; if ((v = g('T')) != null) set(k + 8, v); if ((v = g('K')) != null) set(k + 11, v); if ((v = g('F')) != null) set(k + 12, v); }
  return a;
}
const REST = P({}), mixP = (a, b, t) => { const r = new Float32Array(43); for (let i = 0; i < 43; i++) r[i] = a[i] + (b[i] - a[i]) * t; return r; };
const addP = (a, b, k = 1) => { const r = Float32Array.from(a); for (let i = 0; i < 43; i++) r[i] += (b[i] - REST[i]) * k; return r; };
// smooth keyframes: [[time, pose], ...]
function keys(K, t) { const n = K.length; if (t <= K[0][0]) return K[0][1]; if (t >= K[n - 1][0]) return K[n - 1][1]; let i = 0; while (t > K[i + 1][0]) i++; const [t0, a] = K[i], [t1, b] = K[i + 1], h = t1 - t0, u = (t - t0) / h, p = K[i - 1], q = K[i + 2], r = new Float32Array(43), u2 = u * u, u3 = u2 * u; for (let j = 0; j < 43; j++) { const m0 = p ? (b[j] - p[1][j]) / (t1 - p[0]) * h : 0, m1 = q ? (q[1][j] - a[j]) / (q[0] - t0) * h : 0, d = b[j] - a[j], lim = 3 * Math.abs(d); r[j] = (2 * u3 - 3 * u2 + 1) * a[j] + (u3 - 2 * u2 + u) * clamp(m0, -lim, lim) + (3 * u2 - 2 * u3) * b[j] + (u3 - u2) * clamp(m1, -lim, lim); } return r; }
const key1 = (K, t) => { const n = K.length; if (t <= K[0][0]) return K[0][1]; if (t >= K[n - 1][0]) return K[n - 1][1]; let i = 0; while (t > K[i + 1][0]) i++; return lerp(K[i][1], K[i + 1][1], ss(K[i][0], K[i + 1][0], t)); };
const key3 = (K, t) => K[0][1].map((_, j) => key1(K.map(k => [k[0], k[1][j]]), t));
const cyc = (a, p) => { const n = a.length; p = (p % 1 + 1) % 1 * n; const i = p | 0, u = p - i, g = k => a[(i + k + n) % n], [w, x, y, z] = [g(-1), g(0), g(1), g(2)]; return x + .5 * u * (y - w + u * (2 * w - 5 * x + 4 * y - z + u * (3 * (x - y) + z - w))); };
// sprint: phase 0..1 is one full stride pair. k = effort 0 jog .. 1 sprint
const RT = [36, 18, -6, -26, -18, 22, 62, 58], RK = [16, 30, 22, 18, 78, 118, 92, 38], RF = [-4, 4, 10, 32, 34, 10, -8, -10];
function run(ph, k = 1, o = {}) {
  const a = lerp(.62, 1, k), leg = p => [cyc(RT, p) * a, cyc(RK, p) * lerp(.8, 1, k), cyc(RF, p)], l = leg(ph), r = leg(ph + .5), s = Math.sin(ph * TAU + .5), b = Math.cos(ph * 2 * TAU + .4);
  return P({ y: -.055 * a + .035 * b * a, z: 0, P: [o.lean ?? lerp(8, 16, k), s * 9 * a, Math.cos(ph * TAU) * 4], S: [6 * k, -s * 8 * a, 0], C: [6 * k, -s * 13 * a, 0], N: [-(o.lean ?? lerp(8, 16, k)) - 9 * k, s * 9 * a, 0], AL: [-s * 58 * a + 4, 12, 6], AR: [s * 58 * a + 4, 12, 6], EL: 88 - s * 22, ER: 88 + s * 22, G: .75, TL: [l[0], 2, 0], KL: l[1], FL: l[2], TR: [r[0], 2, 0], KR: r[1], FR: r[2] });
}
const WT = [26, 14, 0, -14, -20, -4, 20, 30], WK = [4, 14, 8, 6, 30, 58, 40, 8], WF = [-12, 2, 2, 4, 20, 6, -4, -12];
function walk(ph, o = {}) { const a = o.k ?? 1, l = p => [cyc(WT, p) * a, cyc(WK, p) * a, cyc(WF, p) * a], L = l(ph), R = l(ph + .5), s = Math.sin(ph * TAU + .7); return P({ y: -.022 + .014 * Math.cos(ph * 2 * TAU + .4), P: [2, s * 5, Math.cos(ph * TAU) * 2.5], S: [1, -s * 5, 0], C: [0, -s * 6, 0], AL: [-s * 24 * a + 3, 8, 0], AR: [s * 24 * a + 3, 8, 0], EL: 20 - s * 9, ER: 20 + s * 9, G: .35, TL: L[0], KL: L[1], FL: L[2], TR: R[0], KR: R[1], FR: R[2] }); }
const breathe = (p, t, k = 1) => { const r = Float32Array.from(p), s = Math.sin(t * 2.1); r[1] -= .004 * k * (1 + s); r[9] -= .022 * k * s; r[12] += .012 * k * Math.sin(t * 1.3 + 1); r[16] += .02 * k * s; r[30] += .02 * k * s; r[7] += .01 * k * Math.sin(t * .8); return r; };
