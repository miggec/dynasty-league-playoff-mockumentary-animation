/* Characters built in Blender: decoded here, posed with the same 43-number poses as before, drawn live. */
const CAST = {}, CASTM = {};
// for every vertex of a coat's skirt, measure the leg under it (see COATV)
function coatLegs(g, h) {
  const p = g.attributes.position, uv = g.attributes.uv, N = p.count, J = n => { const b = h.bind[h.bones.indexOf(n)]; return [b[9], b[10], b[11]]; }, H = J('legL'), K = J('shinL'), F = J('footL'), coat = [], leg = []; let y0 = -9, y1 = 9;
  for (let i = 0; i < N; i++) { const u = uv.getX(i), v = uv.getY(i); if (v > .5 && u > .5 && u < .75) { coat.push(i); y0 = Math.max(y0, p.getY(i)); y1 = Math.min(y1, p.getY(i)); } else if (v < .5 && u > .75) leg.push(i); } if (!coat.length || !leg.length) return;
  const ax = y => y > K[1] ? [lerp(K[0], H[0], (y - K[1]) / (H[1] - K[1])), lerp(K[2], H[2], (y - K[1]) / (H[1] - K[1]))] : [lerp(F[0], K[0], (y - F[1]) / (K[1] - F[1])), lerp(F[2], K[2], (y - F[1]) / (K[1] - F[1]))], T = []; // widest leg by height (2.5 cm) and direction (15 degrees)
  let top = 0; for (const i of leg) { const y = p.getY(i); if (y > H[1] - .04) continue; const a = ax(y), x = Math.abs(p.getX(i)) - a[0], z = p.getZ(i) - a[1], r = Math.hypot(x, z), q = Math.floor(y / .025) * 24 + Math.floor((Math.atan2(z, x) / TAU + .5) * 23.99); T[q] = Math.max(T[q] || 0, r); top = Math.max(top, r); }
  const c0 = new Float32Array(N * 4), c1 = new Float32Array(N * 4), c2 = new Float32Array(N * 4);
  for (const i of coat) { const y = Math.min(p.getY(i), H[1] - .05), a = ax(y), x = Math.abs(p.getX(i)) - a[0], z = p.getZ(i) - a[1], q = Math.floor((Math.atan2(z, x) / TAU + .5) * 23.99), j = Math.floor(y / .025); let r = 0; for (let u = -2; u < 3; u++) for (let v = -2; v < 3; v++) r = Math.max(r, T[(j + v) * 24 + (q + u + 24) % 24] || 0); r = Math.min((r || top * .8) + .011, Math.max(Math.hypot(x, z), .05) + .012); c0.set([Math.max(.002, (y0 - p.getY(i)) / (y0 - y1)), ...H], i * 4); c1.set([...K, r], i * 4); c2.set([...F, top * .82], i * 4); }
  g.setAttribute('c0', new T3.BufferAttribute(c0, 4)); g.setAttribute('c1', new T3.BufferAttribute(c1, 4)); g.setAttribute('c2', new T3.BufferAttribute(c2, 4));
}
// how the skin's shading turns when each expression pulls it (the first nk indices are skin)
// K: shapes that move the whole jaw would turn its shading into a beard
function morphNormals(g, nk) {
  const P = g.attributes.position.array, I = g.index.array, N = P.length, key = new Map(), id = new Uint32Array(N / 3); for (let i = 0; i < N / 3; i++) { const k = `${P[3 * i] * 5e4 | 0},${P[3 * i + 1] * 5e4 | 0},${P[3 * i + 2] * 5e4 | 0}`; if (!key.has(k)) key.set(k, i); id[i] = key.get(k); }
  const nor = D => { const n = new Float32Array(N), p = (i, k) => P[3 * i + k] + (D ? D[3 * i + k] : 0); for (let t = 0; t < nk; t += 3) { const a = I[t], b = I[t + 1], c = I[t + 2]; if (D && !(D[3 * a] || D[3 * a + 1] || D[3 * a + 2] || D[3 * b] || D[3 * b + 1] || D[3 * b + 2] || D[3 * c] || D[3 * c + 1] || D[3 * c + 2])) { for (const v of [a, b, c]) for (let k = 0; k < 3; k++) n[3 * id[v] + k] += F0[t + k]; continue; } const ux = p(b, 0) - p(a, 0), uy = p(b, 1) - p(a, 1), uz = p(b, 2) - p(a, 2), vx = p(c, 0) - p(a, 0), vy = p(c, 1) - p(a, 1), vz = p(c, 2) - p(a, 2), x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx; if (!D) { F0[t] = x; F0[t + 1] = y; F0[t + 2] = z; } for (const v of [a, b, c]) { n[3 * id[v]] += x; n[3 * id[v] + 1] += y; n[3 * id[v] + 2] += z; } } for (let i = 0; i < N; i += 3) { const l = Math.hypot(n[i], n[i + 1], n[i + 2]) || 1; n[i] /= l; n[i + 1] /= l; n[i + 2] /= l; } return n; };
  const F0 = new Float32Array(nk), n0 = nor(null); g.morphAttributes.normal = g.morphAttributes.position.map(a => { const n = nor(a.array), o = new Float32Array(N), K = { open: .35, snarl: .35, grit: .5, sneerL: .5, sneerR: .5, neck: .45, downL: .6, downR: .6 }[a.name] ?? .85; for (let i = 0; i < N / 3; i++) for (let k = 0; k < 3; k++) { const d = n[3 * id[i] + k] - n0[3 * id[i] + k]; o[3 * i + k] = Math.abs(d) > .004 ? d * K : 0; } return new T3.BufferAttribute(o, 3); });
}
function castData(id) {
  if (CASTM[id]) return CASTM[id]; const s = atob(CAST[id]), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); CAST[id] = 1;
  const n = new DataView(u.buffer).getUint32(0, true), h = JSON.parse(new TextDecoder().decode(u.subarray(4, 4 + n))), o = 4 + n, at = (T, q, c) => new T(u.buffer, o + q, c);
  for (const k in h.meshes) {
    const m = h.meshes[k], g = new T3.BufferGeometry(), N = m.nv, P = new Float32Array(N * 3), q = at(Uint16Array, m.pos, N * 3); for (let i = 0; i < N * 3; i++) P[i] = m.lo[i % 3] + q[i] / 65535 * m.sp;
    g.setAttribute('position', new T3.BufferAttribute(P, 3)); g.setAttribute('normal', new T3.BufferAttribute(at(Int8Array, m.nor, N * 3), 3, true)); g.setIndex(new T3.BufferAttribute(at(m.i32 ? Uint32Array : Uint16Array, m.ix, m.ni), 1));
    if (m.uv != null) g.setAttribute('uv', new T3.BufferAttribute(at(Uint16Array, m.uv, N * 2), 2, true)); if (m.si != null) { g.setAttribute('skinIndex', new T3.BufferAttribute(at(Uint8Array, m.si, N * 4), 4)); const w8 = at(Uint8Array, m.sw, N * 4), wf = new Float32Array(N * 4); for (let i = 0; i < N * 4; i += 4) { const q = w8[i] + w8[i + 1] + w8[i + 2] + w8[i + 3] || 1; for (let k = 0; k < 4; k++) wf[i + k] = w8[i + k] / q; } g.setAttribute('skinWeight', new T3.BufferAttribute(wf, 4)); }
    if (m.sy != null) g.setAttribute('sway', new T3.BufferAttribute(at(Uint8Array, m.sy, N), 1, true)); else g.setAttribute('sway', new T3.BufferAttribute(new Float32Array(N), 1));
    if (m.ci != null) { const c = at(Uint8Array, m.ci, N), pal = m.pal.map(C), a = new Float32Array(N * 3); for (let i = 0; i < N; i++) pal[c[i]].toArray(a, i * 3); g.setAttribute('color', new T3.BufferAttribute(a, 3)); }
    if (m.mo) { g.morphTargetsRelative = true; g.morphAttributes.position = m.mo.map(t => { const a = new Float32Array(N * 3), i = at(Uint16Array, t.i, t.c), d = at(Int16Array, t.d, t.c * 3); for (let j = 0; j < t.c; j++) for (let k = 0; k < 3; k++) a[i[j] * 3 + k] = d[j * 3 + k] / 32767 * t.k; const b = new T3.BufferAttribute(a, 3); b.name = t.n; return b; }); m.names = m.mo.map(t => t.n); if (m.names.includes('sneerL')) { morphNormals(g, m.nk || m.ni); const U = g.attributes.uv; if (U) for (let i = 0; i < N; i++) if (U.getY(i) > .965 && Math.floor(U.getX(i) * 16) === 1) P[i * 3 + 2] -= .003;
      // the teeth follow the curve of the lips, not a tighter one of their own, and the tongue keeps behind them
      if (U) { const set = c => { const L = []; for (let i = 0; i < N; i++) if (U.getY(i) > .965 && Math.floor(U.getX(i) * 16) === c) L.push(i); return L; }, tooth = set(2); if (tooth.length === 60) { for (const q of [tooth.slice(0, 30), tooth.slice(30)]) { const z = Math.max(...q.map(i => P[i * 3 + 2])); for (const i of q) { const e = Math.min(1, Math.abs(P[i * 3]) / .022); P[i * 3 + 2] = z - (z - P[i * 3 + 2]) * (.62 + .30 * e ** 4); P[i * 3] *= 1 + .20 * e * e; } } for (const i of set(3)) { P[i * 3] *= .8; P[i * 3 + 2] -= .005; } } } } }   // the lining of the mouth sits well behind the lips
    if (m.nk) { const k = new T3.BufferGeometry(); Object.assign(k, { attributes: g.attributes, morphAttributes: g.morphAttributes, morphTargetsRelative: true }); k.setIndex(new T3.BufferAttribute(at(m.i32 ? Uint32Array : Uint16Array, m.ix, m.nk), 1)); k.dispose = () => { }; m.inkGeo = k; }
    if (k === 'cloth' && m.uv != null && m.si != null) coatLegs(g, h);
    m.geo = g; g.userData.keep = true; g.dispose = () => { }; // shared between scenes
  }
  if (h.base) h.meshes.cloth = castData(h.base).meshes.cloth; // another head in the same uniform
  h.B = {}; h.bones.forEach((n, i) => h.B[n] = i); h.inv = h.bind.map(b => new T3.Matrix4().set(b[0], b[3], b[6], b[9], b[1], b[4], b[7], b[10], b[2], b[5], b[8], b[11], 0, 0, 0, 1).invert());
  return CASTM[id] = h;
}
const qY = new T3.Quaternion(), qS = new T3.Quaternion(), vd = new T3.Vector3(), vc = new T3.Vector3();
// split a rotation into swing and twist about the bone, keep a share of the twist
function part(out, q, k) { const l = Math.hypot(q.y, q.w) || 1, s = q.w < 0 ? -1 : 1; qY.set(0, q.y / l * s, 0, q.w / l * s); qS.copy(qY).invert(); out.copy(q).multiply(qS); const a = 2 * Math.atan2(qY.y, qY.w) * k; qY.set(0, Math.sin(a / 2), 0, Math.cos(a / 2)); return out.multiply(qY); }
function rigged(id) { // skeleton with helper bones the old rig never had: collarbones, twist bones, every finger joint
  const D = castData(id), root = new T3.Group(), b = {}, bones = D.off.map((p, i) => { const o = new T3.Bone(); o.position.set(...p); o.rotation.order = 'XZY'; b[D.bones[i]] = o; return o; }); bones.forEach((o, i) => D.par[i] >= 0 && bones[D.par[i]].add(o)); root.add(bones[0]);
  return { D, root, b, bones, sk: new T3.Skeleton(bones, D.inv.map(m => m.clone())) };
}
function drive(b, R) {
  for (const s of 'LR') {
    const q = s === 'L' ? 1 : -1, A = b['arm' + s], c = b['clav' + s]; vd.set(0, -1, 0).applyQuaternion(A.quaternion); const up = ss(-.45, 1, vd.y), fw = vd.z * (1 - Math.abs(vd.y)); c.rotation.set(0, -q * fw * .32, q * (up * .5 - .02)); vc.copy(R['arm' + s]).sub(R['clav' + s]).applyQuaternion(c.quaternion).add(R['clav' + s]); A.position.copy(vc); b['uarm' + s].position.copy(vc);
    part(b['uarm' + s].quaternion, A.quaternion, .35); part(b['fore1' + s].quaternion, b['fore' + s].quaternion, .4); part(b['leg1' + s].quaternion, b['leg' + s].quaternion, .4);
    const f1 = b['f1' + s].rotation.z, f2 = b['f2' + s].rotation.z; 'impk'.split('').forEach((f, i) => { const k = .86 + i * .07; b[f + 'a' + s].rotation.set((i - 1.3) * -.07 * (1 - Math.min(1, Math.abs(f1))), 0, f1 * k); b[f + 'b' + s].rotation.z = f2 * k; b[f + 'c' + s].rotation.z = f2 * .62; });
    const t = b['th' + s].rotation, fist = ss(.55, 1, Math.abs(f1) / 1.5); b['thb' + s].rotation.set(lerp(t.x * .4, .40, fist), 0, t.z * .5 * (1 - fist)); b['thc' + s].rotation.set(lerp(t.x * .4, .60, fist), 0, t.z * .7 * (1 - fist)); // in a fist the thumb folds across the front of the fingers
    if (R.fing && R.fing[s]) fingers(b, s, R.fing[s]); // a hand with its own finger pose
  }
}
// Elbows. Poses and reaches say where a hand goes; this decides where the elbow can be. It swings the elbow around the line from shoulder to hand
// towards where a real one would point (down, out and back; out to the side when the hand is overhead), never lets it bend backwards, and keeps the hand where it was.
const _e = { u: V(), h: V(), n: V(), k: V(), c: V(), y: V(), z: V(), x: V(), f: V(), m: new T3.Matrix4(), q: new T3.Quaternion(), hq: new T3.Quaternion(), fq: new T3.Quaternion(), t: new T3.Quaternion() }, ELBOW = .85;
const elbowWay = (h, q, out) => { const up = ss(.30, .95, h.y), bk = ss(.10, .75, -h.z) * (1 - up), a = 1 - up - bk; return out.set((.50 * a + .95 * up + .75 * bk) * q, -.75 * a - .15 * up + .45 * bk, -.50 * a + .35 * up - .30 * bk).addScaledVector(h, -out.dot(h)).normalize(); };
function elbows(b, sides = 'LR', twist = null) { // twist: after a reach the wrist stays straight and the forearm turns by this much; otherwise the hand keeps its direction
  for (const s of sides) {
    const q = s === 'L' ? 1 : -1, A = b['arm' + s], F = b['fore' + s], H = b['hand' + s], l1 = F.position.length(), l2 = H.position.length(), v = _e; v.u.copy(F.position).applyQuaternion(A.quaternion); v.fq.copy(A.quaternion).multiply(F.quaternion); v.h.copy(H.position).applyQuaternion(v.fq).add(v.u); v.hq.copy(v.fq).multiply(H.quaternion); const d = clamp(v.h.length(), .16, (l1 + l2) * .9985); v.h.normalize();
    v.k.set(0, 0, -1).applyQuaternion(A.quaternion); v.k.addScaledVector(v.h, -v.k.dot(v.h)); elbowWay(v.h, q, v.n); v.c.crossVectors(v.h, v.n); const a = v.k.lengthSq() < 1e-6 ? 0 : Math.atan2(v.k.dot(v.c), v.k.dot(v.n)), a2 = ELBOW * Math.sin(a) * (Math.abs(a) > PI / 2 ? Math.abs(Math.sin(a)) : 1); v.k.copy(v.n).multiplyScalar(Math.cos(a2)).addScaledVector(v.c, Math.sin(a2));
    const c = clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1); v.u.copy(v.h).multiplyScalar(c * l1).addScaledVector(v.k, Math.sqrt(1 - c * c) * l1); v.f.copy(v.h).multiplyScalar(d).sub(v.u).normalize(); v.y.copy(v.u).normalize().negate(); v.z.copy(v.f).addScaledVector(v.y, -v.f.dot(v.y)); if (v.z.lengthSq() < 1e-6) v.z.copy(v.k).negate().addScaledVector(v.y, v.k.dot(v.y)); v.z.normalize(); v.x.crossVectors(v.y, v.z);
    A.quaternion.setFromRotationMatrix(v.m.makeBasis(v.x, v.y, v.z)); const ang = Math.acos(clamp(-v.f.dot(v.y), -1, 1)); F.quaternion.set(Math.sin(-ang / 2), 0, 0, Math.cos(ang / 2));
    // turning the hand is the forearm's job; the wrist only bends
    if (twist != null) { v.q.set(0, Math.sin(twist / 2), 0, Math.cos(twist / 2)); F.quaternion.multiply(v.q); continue; }
    v.t.copy(A.quaternion).multiply(F.quaternion).invert().multiply(v.hq); if (v.t.w < 0) v.t.set(-v.t.x, -v.t.y, -v.t.z, -v.t.w); let tw = 2 * Math.atan2(v.t.y, v.t.w); if (tw > PI) tw -= TAU; if (tw < -PI) tw += TAU; const t2 = clamp(tw, -1.75, 1.75); v.q.set(0, Math.sin(t2 / 2), 0, Math.cos(t2 / 2)); F.quaternion.multiply(v.q); v.q.set(0, -Math.sin(tw / 2), 0, Math.cos(tw / 2)); H.quaternion.copy(v.q).multiply(v.t); const w = 2 * Math.acos(clamp(H.quaternion.w, -1, 1)); if (w > 1.15) H.quaternion.slerp(v.q.identity(), 1 - 1.15 / w);
  }
}
const FM0 = { closeL: 1, closeR: 1, wide: 1, brow: 1, worry: 1, up: 1, open: 1, smile: 1, sad: 1, grit: 1, purse: 1, snarl: 1 }; // set by the plain moods; the rest only by e.m
// hair is made of separate locks: works out, for every point, where it sits across its lock (mm), how far along it, and which lock it is, so fine strands can follow each one
function locks(g) {
  if (g.attributes.aLock) return g; const P = g.attributes.position, X = g.index.array, N = P.count, seen = new Map(), id = new Int32Array(N), p = []; for (let i = 0; i < N; i++) { const k = P.getX(i).toFixed(5) + P.getY(i).toFixed(5) + P.getZ(i).toFixed(5); let j = seen.get(k); if (j == null) { seen.set(k, j = p.length); p.push(j); } id[i] = j; }
  const f = x => { while (p[x] !== x) x = p[x] = p[p[x]]; return x; }; for (let i = 0; i < X.length; i += 3) { p[f(id[X[i]])] = f(id[X[i + 1]]); p[f(id[X[i + 1]])] = f(id[X[i + 2]]); }
  const G = new Map(), A = new Float32Array(N * 4), at = i => new T3.Vector3().fromBufferAttribute(P, i); for (let i = 0; i < N; i++) { const r = f(id[i]); G.has(r) ? G.get(r).push(i) : G.set(r, [i]); } let n = 0;
  for (const L of G.values()) { const seed = (++n * .618) % 1; if (L.length > 300) { for (const i of L) { const v = at(i), r = Math.hypot(v.x, v.z) || 1; A.set([v.x / r * 62, v.z / r * 62, -1, seed], i * 4); } continue; }
    const V = L.map(at), far = a => V.reduce((m, v) => v.distanceToSquared(a) > m.distanceToSquared(a) ? v : m, V[0]); let a = far(V[0]), b = far(a); if (a.y < b.y) [a, b] = [b, a]; const d = b.clone().sub(a), len = d.length() || 1; d.divideScalar(len); const e1 = new T3.Vector3(Math.abs(d.x) < .8 ? 1 : 0, Math.abs(d.x) < .8 ? 0 : 1, 0).cross(d).normalize(), e2 = d.clone().cross(e1), B = 6, mid = [...Array(B)].map(() => [0, 0, 0]), T = V.map(v => clamp(v.clone().sub(a).dot(d) / len)), U1 = V.map(v => v.dot(e1)), U2 = V.map(v => v.dot(e2));
    T.forEach((t, i) => { const m = mid[Math.min(B - 1, t * B | 0)]; m[0] += U1[i]; m[1] += U2[i]; m[2]++; }); mid.forEach((m, i) => { if (m[2]) { m[0] /= m[2]; m[1] /= m[2]; } else { const q = mid[i - 1] || [0, 0]; m[0] = q[0]; m[1] = q[1]; } });
    L.forEach((i, j) => { const q = clamp(T[j] * B - .5, 0, B - 1), k = Math.min(B - 2, q | 0), u = q - k; A.set([(U1[j] - lerp(mid[k][0], mid[k + 1][0], u)) * 1000, (U2[j] - lerp(mid[k][1], mid[k + 1][1], u)) * 1000, T[j], seed], i * 4); }); }
  g.setAttribute('aLock', new T3.BufferAttribute(A, 4)); return g;
}
const ACT = {}; // per person: skin, eyes, wardrobe painter
const skinTex = {};
function eyeTex(f) { // drawn as inked anime eyes are: a dark rim, fibres running in to the pupil, light pooling at the bottom, the lid's shadow across the top, faint veins in the white
  const S = 512, c = canvas(S, S), g = c.getContext('2d'), r = S / 2 * (f.ir || .52), E = (x, y, a, b2, c1) => { g.fillStyle = c1; g.beginPath(); g.ellipse(x, y, a, b2, 0, 0, TAU); g.fill(); }; g.fillStyle = f.sclera || '#f3f0ea'; g.fillRect(0, 0, S, S); g.translate(S / 2, S / 2);
  const w = g.createRadialGradient(0, 0, r, 0, 0, S * .5); w.addColorStop(0, 'rgba(150,110,110,0)'); w.addColorStop(1, 'rgba(150,96,96,.42)'); g.fillStyle = w; g.fillRect(-S / 2, -S / 2, S, S); g.lineCap = 'round'; for (let i = 0; i < 9; i++) { const s = i % 2 ? 1 : -1; let x = s * S * .46, y = (rnd(i + 3) - .5) * S * .34; g.strokeStyle = `rgba(176,64,60,${.16 + .14 * rnd(i)})`; g.lineWidth = 1.6; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 4; k++) { x -= s * (9 + 9 * rnd(i * 5 + k)); y += (rnd(i * 7 + k) - .5) * 18; g.lineTo(x, y); } g.stroke(); }
  E(0, 0, r, r * 1.08, shade(f.iris, -.76)); E(0, 0, r * .90, r * .97, shade(f.iris, -.30)); g.save(); g.beginPath(); g.ellipse(0, 0, r * .90, r * .97, 0, 0, TAU); g.clip(); const q = g.createRadialGradient(0, r * .42, r * .1, 0, r * .30, r * 1.05); q.addColorStop(0, shade(f.iris, .52)); q.addColorStop(.45, f.iris); q.addColorStop(1, shade(f.iris, -.42)); g.fillStyle = q; g.globalAlpha = .95; g.beginPath(); g.ellipse(0, r * .14, r * .86, r * .86, 0, 0, TAU); g.fill(); g.globalAlpha = 1;
  for (let i = 0; i < 64; i++) { const a = (i + rnd(i) * .8) / 64 * TAU, x = Math.cos(a), y = Math.sin(a) * 1.07, i0 = .40 + .10 * rnd(i + 5), o0 = .60 + .27 * rnd(i + 9), lit = i % 3 === 0; g.strokeStyle = lit ? shade(f.iris, .62) : shade(f.iris, -.55); g.globalAlpha = lit ? .30 + .25 * Math.max(0, y) : .34; g.lineWidth = r * (.014 + .018 * rnd(i + 2)); g.beginPath(); g.moveTo(x * r * i0, y * r * i0); g.lineTo(x * r * o0, y * r * o0); g.stroke(); } g.globalAlpha = 1; g.strokeStyle = shade(f.iris, .45); g.globalAlpha = .35; g.lineWidth = r * .035; g.beginPath(); g.ellipse(0, 0, r * .54, r * .60, 0, .25, PI - .25); g.stroke(); g.globalAlpha = 1; g.restore();
  E(0, 0, r * .42, r * .48, '#07080d'); g.fillStyle = 'rgba(255,255,255,.22)'; g.beginPath(); g.ellipse(r * .34, r * .50, r * .17, r * .09, -.6, 0, TAU); g.fill(); const sh = g.createLinearGradient(0, -S * .20, 0, S * .02); sh.addColorStop(0, 'rgba(20,16,50,.46)'); sh.addColorStop(.62, 'rgba(20,16,50,.40)'); sh.addColorStop(1, 'rgba(20,16,50,0)'); g.fillStyle = sh; g.fillRect(-S, -S, 2 * S, S * 1.02); return tex(c, { flip: 1 }); }
const eyeGeoB = (() => { const g = new T3.SphereGeometry(1, 28, 20), p = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < p.count; i++) p.getZ(i) > -.1 ? u.setXY(i, .5 + p.getX(i) * .5, .5 + p.getY(i) * .5) : u.setXY(i, .02, .02); return g; })();
function Actor(id, o = {}) {
  const { D, root, b, bones, sk } = rigged(o.body || ACT[id]?.body || id), A = o.A || ACT[id], M = D.meshes; this.A = A; this.id = id; this.D = D; this.root = root; this.b = b; this.bones = bones; this.rest = {}; for (const n in b) this.rest[n] = b[n].position.clone(); this.sk = sk; this.s = D.s * (A.s || 1); root.scale.setScalar(this.s); b.head.scale.setScalar(A.head || 1.1);
  const mk = (g, m, g2 = g, recv = true) => { const a = new T3.SkinnedMesh(g, m), k = new T3.SkinnedMesh(g2, INKS); for (const x of [a, k]) { x.frustumCulled = false; x.bind(sk, new T3.Matrix4()); root.add(x); } a.castShadow = true; a.receiveShadow = recv; k.morphTargetInfluences = a.morphTargetInfluences; return a; };
  this.mat = toon({ map: A.tex ||= A.kit || wear(PHONE ? 1024 : A.texS || 1024, A.wear), glowMap: A.tex, glow: '#2e2c34', sway: 1, boot: A.boot, pit: new T3.Vector3().setFromMatrixPosition(D.inv[D.B.armL].clone().invert()).add(new T3.Vector3(0, -.10, .075)) }); this.mesh = mk(M.cloth.geo, this.mat);
  this.fc = canvas(FACE, FACE); this.fg = this.fc.getContext('2d'); this.ft = tex(this.fc); const ft0 = toon({ map: this.ft, glowMap: this.ft, glow: '#3a3238' }); if (M.head.names.includes('sneerL')) toothed(M.head.geo); this.face0 = mk(M.head.geo, M.head.names.includes('sneerL') ? creased(ft0) : ft0, M.head.inkGeo, !!A.faceShadow); this.mi = {}; M.head.names.forEach((n, i) => this.mi[n] = i);
  this.eyes = ['L', 'R'].map(s => { const e = D.eyes[s], m = new T3.Mesh(eyeGeoB, new T3.MeshBasicMaterial({ map: A.eye ||= eyeTex(A.face) })); m.position.set(e[0], e[1], e[2]); m.scale.setScalar(e[3] * .985); b.head.add(m); const hl = new T3.Mesh(new T3.CircleGeometry(.17, 14), new T3.MeshBasicMaterial({ color: '#ffffff' })); hl.position.set(-.18, .24, 1.0); hl.rotation.set(-.24, -.18, 0); hl.userData.hl = 1; m.add(hl); return m; });
  this.hat = {}; for (const k in M) if (M[k].ci != null) { const lk = k === 'hair', m = solid(lk ? locks(M[k].geo) : M[k].geo, toon({ vc: 1, sway: 1, side: T3.DoubleSide, lock: lk }), { sway: 1, recv: k !== 'hair' || true }); b.head.add(m); this.hat[k] = m; if (A.hide?.includes(k)) m.visible = false; if (k === 'hair' && A.tint) m.material.color.set(A.tint); }
  this.h = new T3.Group(); this.h.position.set(0, .105, .012); b.head.add(this.h); const h0 = b.hips, me = this, up = h0.updateMatrixWorld; h0.updateMatrixWorld = function (f) { drive(b, me.rest); up.call(this, f); };
  this.fkey = null; this.seed = id.length * 1.7 + id.charCodeAt(0); this.p = REST; if (A.init) A.init(this); this.pose(REST).face({});
}
Actor.prototype = Object.create(Puppet.prototype);
Object.assign(Actor.prototype, {
  pose(p) { const r = this.rest; this.p = p; r.fing = null; const q = this.rest; const keep = this.rest; this.rest = [r.hips]; Puppet.prototype.pose.call(this, p); this.rest = keep; if (!this.rawArms) elbows(this.b); drive(this.b, q); return this; },
  reach(side, tgt, w = 1, pole, leg) {
    if (w <= 0) return this; const arm = !leg && !this.rawArms, H = this.b['hand' + side], F = this.b['fore' + side], q = side === 'L' ? 1 : -1, i = q > 0 ? 18 : 32, tw = arm ? lerp(2 * Math.atan2(F.quaternion.y, F.quaternion.w), this.p[i + 1] * q, Math.min(1, w)) : 0, h0 = arm && H.quaternion.clone();
    for (let k = 0; k < (leg ? 1 : 2); k++) { Puppet.prototype.reach.call(this, side, tgt, w, pole, leg); if (arm) { elbows(this.b, side, tw); H.rotation.set(-this.p[i + 2], 0, this.p[i + 3] * q); H.quaternion.slerp(h0, 1 - Math.min(1, w)); } if (w < 1) break; drive(this.b, this.rest); } return this;
  },
  talk: (t, on = true) => on ? clamp(Math.abs(Math.sin(t * 11)) * .6 + Math.sin(t * 7.3) * .4) : 0,
  face(e, t) {
    const A = this.A, m = e.mouth || 'flat', br = e.brow || 0; let op = typeof e.open === 'number' ? e.open : 1; if (t != null && op > .2) { const k = (t + this.seed * .37) % 3.7; if (k < .15) op *= Math.abs(k - .075) / .075; } const base = A.lid || 0, tk = e.talk || 0, V = this.face0.morphTargetInfluences, S = (n, v) => { const i = this.mi[n]; if (i != null) V[i] = v; }, cl = clamp(1 - op + base * op, 0, 1);
    S('closeL', e.wink === 1 ? 1 : cl); S('closeR', e.wink === -1 ? 1 : cl); S('wide', clamp((op - 1) * 3 + (A.wide || 0) * clamp(op * 2 - 1), 0, 1.6)); S('brow', Math.max(0, br) * 1.35 + (A.brow0 || 0)); S('worry', Math.max(0, -br) * 1.5); S('up', (e.up || 0) * 1.2 + Math.max(0, op - 1) * 1.5);
    const Q = { flat: {}, smile: { smile: .9 }, grin: { smile: 1.2, open: .3, snarl: .25 }, smirk: { smile: .5 }, sad: { sad: 1.1 }, shout: { open: 1.25, snarl: .7, grit: .3 }, grit: { grit: 1.1, snarl: .8 }, o: { open: .55, purse: .6 }, kiss: { purse: 1.2 } }[m] || {}; for (const n of ['open', 'smile', 'sad', 'grit', 'purse', 'snarl']) S(n, Q[n] || 0); if (tk > .02) S('open', Math.max(m === 'shout' ? .5 + .9 * tk : tk * .75, 0));
    if (e.vis) { // lip-sync read from a recording: how open, how wide (+) or round (-), how much hiss
      const [o, w, z] = e.vis, r = e.rage || 0, on = Math.min(1, o * 2.5); S('open', o * (1 + .22 * r)); S('purse', Math.max(0, -w) * .95 * on); S('smile', Math.max(0, w) * .55 * on); S('snarl', r * (.25 + .55 * o)); S('grit', Math.max(z * .7, r * .75 * (1 - on), .25 * r * o)); S('sad', (e.sad || 0) * .7 * (1 - .6 * on)); }
    if (this.mi.sneerL != null) for (const n in this.mi) { const i = this.mi[n], x = e.m?.[n] || 0; V[i] = n in FM0 ? V[i] + x : x; } crease(this);
    this.eyes.forEach((q, i) => { q.rotation.set(-(e.gy || 0) * .32, (e.gx || 0) * .5, 0); if (e.wet || q.wet) { if (!q.wet) for (const [x, y, r] of [[.22, -.30, .11], [-.02, -.44, .07]]) { const h = new T3.Mesh(new T3.CircleGeometry(r, 12), new T3.MeshBasicMaterial({ color: '#f2fbff' })); h.position.set(x, y, Math.sqrt(1 - x * x - y * y) + .02); h.lookAt(x * 9, y * 9, 9); q.add(h); (q.wet ||= []).push(h); } q.wet.forEach((h, j) => { h.visible = e.wet > 0; h.scale.setScalar((e.wet || 0) * (.85 + .2 * Math.sin((t || 0) * 5 + j * 2 + i))); }); } }); const q = v => typeof v === 'number' ? Math.round(v * 10) : v, k = ['blush', 'gloom', 'sweat', 'tears', 'vein', 'tired'].map(n => q(e[n])).join() + (br > .5); if (k !== this.fkey) { this.fkey = k; paintFace(this.fg, A.face, this.D.lip ? { ...e, lips: this.D.lip } : e); this.ft.needsUpdate = true; } return this;
  }
});
const mixC = (a, b, k) => '#' + C(a).lerp(C(b), k).getHexString();
// skin, lips, stubble and moods, on a canvas laid over the modelled face
function paintFace(g, f, e) {
  const S = FACE, X = fx, Y = fy, sk = f.skin; g.globalAlpha = 1; g.fillStyle = sk; g.fillRect(0, 0, S, S); const soft = (x, y, a, b, c, k) => { g.save(); g.translate(X(x), Y(y)); g.scale(a, b); const q = g.createRadialGradient(0, 0, 0, 0, 0, 1); q.addColorStop(0, c); q.addColorStop(1, c.replace(/[\d.]+\)$/, '0)')); g.globalAlpha = k; g.fillStyle = q; g.fillRect(-1, -1, 2, 2); g.restore(); };
  for (const s of [-1, 1]) soft(s * .07, -.035, 60, 40, 'rgba(230,90,70,1)', .16 + .4 * (e.blush || 0)); soft(0, -.03, 26, 22, 'rgba(225,95,75,1)', .16 + .15 * (e.blush || 0));
  for (const s of [-1, 1]) soft(s * .052, .03, 62, 26, 'rgba(90,40,60,1)', .22 + (e.tired ? .25 : 0)); if (f.paint0) f.paint0(g, X, Y);
  if (e.lips) { // the modelled mouth's own outline: a darker upper lip, a fuller lower one with a soft shine
    const l = e.lips.map(q => q.map(v => v * S)), c = f.lip || shade(sk, -.3), path = (a, b) => { g.beginPath(); l.forEach((q, i) => i ? g.lineTo(q[0], q[a]) : g.moveTo(q[0], q[a])); [...l].reverse().forEach(q => g.lineTo(q[0], q[b])); g.closePath(); }; g.save(); g.lineJoin = 'round'; g.lineWidth = 5; g.globalAlpha = .16; g.strokeStyle = mixC(c, '#7c2f33', .30); path(1, 3); g.stroke(); g.globalAlpha = .50; g.fillStyle = mixC(c, '#7c2f33', .30); path(1, 2); g.fill(); g.globalAlpha = .34; g.fillStyle = mixC(c, '#a8504c', .35); path(2, 3); g.fill(); g.restore();
    const m = l[6]; soft(m[0] / S * .28 - .14, (.52 - (m[2] * .42 + m[3] * .58) / S) * .34, 17, 5, 'rgba(255,225,205,1)', .30); soft(m[0] / S * .28 - .14, (.52 - (m[3] + 9) / S) * .34, 24, 7, 'rgba(70,30,30,1)', .28); g.globalAlpha = 1;
  } else if (f.lip !== 0) { g.fillStyle = f.lip || shade(sk, -.3); g.globalAlpha = .55; g.beginPath(); g.ellipse(X(0), Y(f.my ?? -.077), 40, 11, 0, 0, TAU); g.fill(); g.globalAlpha = 1; }
  if (e.tired) for (const s of [-1, 1]) soft(s * .05, -.014, 44, 16, 'rgba(70,40,90,1)', .5);
  if ((e.brow || 0) > .5) { g.strokeStyle = shade(sk, -.55); g.lineWidth = 4; g.lineCap = 'round'; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(X(s * .009), Y(.056)); g.lineTo(X(s * .012), Y(.036)); g.stroke(); } }
  if (e.sweat) { g.fillStyle = 'rgba(205,235,255,.95)'; g.strokeStyle = '#2b4a66'; g.lineWidth = 3; for (const [x, y, q] of [[.086, .05, 1], [-.094, .02, .8], [.1, -.02, .6]]) { g.beginPath(); g.moveTo(X(x), Y(y) - 22 * q); g.quadraticCurveTo(X(x) + 13 * q, Y(y) + 3, X(x), Y(y) + 11 * q); g.quadraticCurveTo(X(x) - 13 * q, Y(y) + 3, X(x), Y(y) - 22 * q); g.fill(); g.stroke(); } }
  if (e.tears) for (const s of [-1, 1]) { const x = X(s * .056); g.fillStyle = 'rgba(190,226,255,.92)'; g.beginPath(); g.moveTo(x - 9, Y(-.004)); g.lineTo(x + 9, Y(-.004)); g.lineTo(x + 8 + s * 6, Y(-.12)); g.lineTo(x - 6 + s * 6, Y(-.12)); g.fill(); g.fillStyle = '#fff'; g.fillRect(x - 3, Y(-.01), 4, 100); }
  if (e.vein) { g.strokeStyle = '#b3121d'; g.lineWidth = 6; const x = X(.085), y = Y(.075); for (let i = 0; i < 4; i++) { const a = i * PI / 2 + .4; g.beginPath(); g.arc(x + Math.cos(a) * 15, y + Math.sin(a) * 15, 11, a + PI - .8, a + PI + .8); g.stroke(); } }
  if (e.gloom) { const q = g.createLinearGradient(0, Y(.14), 0, Y(-.05)); q.addColorStop(0, `rgba(12,12,40,${.92 * e.gloom})`); q.addColorStop(.62, `rgba(12,12,40,${.6 * e.gloom})`); q.addColorStop(1, 'rgba(12,12,40,0)'); g.fillStyle = q; g.fillRect(0, 0, S, S); }
  [sk, '#3c0d14', '#f7f3ea', '#c4484f', '#120a10', f.brow, f.beard || sk, f.beardHi || sk].forEach((c, i) => { g.fillStyle = c; g.fillRect(i * 32, S - 17, 32, 17); });
}

/* Footballers: three builds from Blender, any real team's kit, any number, any skin. */
const pick = id => { const { n, c, city, ...q } = TEAM[id]; return { ...q, e: id }; };
const NFL = {
  BUF: { n: 'Bills', j: '#1744a0', p: '#f3f3ef', s: '#1744a0', k: '#d02334', h: '#f3f3ef', m: '#1744a0', w: '#ffffff', e: 'george' },
  LAR: { n: 'Rams', j: '#1f3fa8', p: '#ffd21a', s: '#1f3fa8', k: '#ffd21a', h: '#1f3fa8', m: '#1f3fa8', w: '#ffd21a', e: 'horn' },
  SF: { n: '49ers', j: '#b3121d', p: '#c9a566', s: '#b3121d', k: '#f4f1ea', h: '#c9a566', m: '#8b8f98', w: '#ffffff', e: 'nelms' },
  CHI: { n: 'Bears', j: '#131d33', p: '#f3f3ef', s: '#131d33', k: '#dc5412', h: '#131d33', m: '#131d33', w: '#ffffff', e: 'aaron' },
  LAC: { n: 'Chargers', j: '#1c86d6', p: '#f4f4ee', s: '#f4f4ee', k: '#ffc21a', h: '#f4f4ee', m: '#ffc21a', w: '#ffffff', e: 'phil' },
  DEN: { n: 'Broncos', j: '#f2571a', p: '#f3f3ef', s: '#13244a', k: '#13244a', h: '#13244a', m: '#13244a', w: '#ffffff', e: 'bronc' },
  LV: { n: 'Raiders', j: '#111215', p: '#b9bfc6', s: '#111215', k: '#b9bfc6', h: '#b9bfc6', m: '#4b4f57', w: '#d6dbe0', e: 'tommy' },
  BAL: { n: 'Ravens', j: '#2b1a6b', p: '#f3f3ef', s: '#111115', k: '#c9a566', h: '#141418', m: '#141418', w: '#ffffff', e: 'raven' },
  NE: { n: 'Patriots', j: '#12264d', p: '#bfc5cc', s: '#12264d', k: '#c8202f', h: '#bfc5cc', m: '#c8202f', w: '#ffffff', e: 'rosen' },
  DET: { n: 'Lions', ...pick('fiely') }, CLE: { n: 'Browns', ...pick('okeefe') }, MIA: { n: 'Dolphins', ...pick('miguel') }, CIN: { n: 'Bengals', ...pick('ben') },
  WAS: { n: 'Commanders', j: '#5a1414', p: '#f3f3ef', s: '#5a1414', k: '#ffb612', h: '#5a1414', m: '#ffb612', w: '#ffffff', e: 'comm' },
  SEA: { n: 'Seahawks', j: '#0f2a4a', p: '#0f2a4a', s: '#0f2a4a', k: '#69be28', h: '#0f2a4a', m: '#4b5a68', w: '#ffffff', e: 'hawk' },
  GB: { n: 'Packers', j: '#1f4a38', p: '#ffb612', s: '#1f4a38', k: '#ffb612', h: '#ffb612', m: '#1f4a38', w: '#ffffff', e: 'pack' },
  PHI: { n: 'Eagles', j: '#0a4c54', p: '#f3f3ef', s: '#0a4c54', k: '#a5acaf', h: '#0a4c54', m: '#17130f', w: '#ffffff', e: 'eagle' },
  ARI: { n: 'Cardinals', j: '#a11237', p: '#f3f3ef', s: '#a11237', k: '#17130f', h: '#f3f3ef', m: '#17130f', w: '#ffffff', e: 'card' },
  TB: { n: 'Buccaneers', j: '#c8141c', p: '#b9b2a8', s: '#c8141c', k: '#ff7900', h: '#b9b2a8', m: '#17130f', w: '#ffffff', e: 'bucs' }
};
for (const k in NFL) { TEAM[k] = { c: NFL[k].n, city: '', ...NFL[k] }; }
EMB.horn = g => { g.strokeStyle = '#ffd21a'; g.lineWidth = 13; g.lineCap = 'round'; g.beginPath(); g.arc(2, 6, 25, -2.6, 2.1); g.stroke(); g.beginPath(); g.arc(2, 6, 25, -2.6, -2.2); g.stroke(); };
EMB.bronc = g => { pathFill(g, '#f3f3ef', [50, 2], [34, -14, 14, -26, -8, -28], [-30, -30, -46, -14, -52, 14], [-34, 0, -20, 2, -8, 12], [8, 24], [16, 12], [40, 14]); pathFill(g, '#f2571a', [-6, -28], [-34, -38, -54, -14, -58, 12], [-44, -4, -26, -12, -4, -16]); g.fillStyle = '#13244a'; g.beginPath(); g.arc(22, -8, 4, 0, TAU); g.fill(); };
EMB.raven = g => { pathFill(g, '#2b1a6b', [52, 4], [30, -18, 0, -30, -44, -24], [-30, -10, -30, 10, -46, 24], [-10, 26, 10, 18, 22, 10]); g.strokeStyle = '#c9a566'; g.lineWidth = 4; g.stroke(); g.fillStyle = '#e02030'; g.beginPath(); g.arc(18, -5, 4.5, 0, TAU); g.fill(); g.fillStyle = '#fff'; g.font = '900 24px Arial Black,Arial'; g.textAlign = 'center'; g.fillText('B', -14, 10); };
const lett = (t, c, o, z = 58) => g => { g.font = `900 ${z}px Arial Black,Arial`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 9; g.strokeStyle = o; g.strokeText(t, 0, 3); g.fillStyle = c; g.fillText(t, 0, 3); };
EMB.comm = lett('W', '#ffb612', '#3a0c0c'); EMB.pack = g => { g.fillStyle = '#fff'; g.beginPath(); g.ellipse(0, 0, 42, 29, 0, 0, TAU); g.fill(); g.fillStyle = '#1f4a38'; g.beginPath(); g.ellipse(0, 0, 37, 25, 0, 0, TAU); g.fill(); lett('G', '#fff', '#1f4a38', 42)(g); };
EMB.hawk = g => { pathFill(g, '#a5b4bf', [54, -4], [30, -26, -6, -28, -56, -20], [-50, 6], [-20, 18, 14, 16, 30, 10], [38, 16], [40, 4]); pathFill(g, '#0f2a4a', [40, -4], [18, -18, -14, -18, -46, -12], [-42, 0], [-14, 8, 10, 6, 24, 2]); g.fillStyle = '#69be28'; g.beginPath(); g.arc(20, -8, 5, 0, TAU); g.fill(); };
EMB.eagle = g => { for (let i = 0; i < 4; i++) pathFill(g, i % 2 ? '#a5acaf' : '#f3f3ef', [44 - i * 10, -22 + i * 13], [10, -30 + i * 14, -30, -30 + i * 14, -58, -20 + i * 12], [-30, -14 + i * 13, 6, -10 + i * 13, 36 - i * 10, -10 + i * 13]); };
EMB.card = g => { pathFill(g, '#a11237', [48, 6], [36, -14, 16, -24, -8, -24], [-30, -40, -44, -34, -54, -30], [-38, -16], [-44, 10, -20, 24, 6, 20], [26, 18]); pathFill(g, '#ffb612', [52, 4], [34, -4], [28, 8], [40, 14]); g.fillStyle = '#17130f'; g.beginPath(); g.arc(20, -6, 6, 0, TAU); g.fill(); };
EMB.bucs = g => { pathFill(g, '#c8141c', [-40, -30], [-10, -20, 14, -36, 44, -26], [40, 0, 44, 14, 38, 28], [10, 18, -14, 32, -40, 24]); g.fillStyle = '#f3f3ef'; g.beginPath(); g.arc(0, -4, 13, 0, TAU); g.fill(); g.fillRect(-7, 6, 14, 8); g.fillStyle = '#17130f'; for (const s of [-5, 5]) { g.beginPath(); g.arc(s, -5, 3.4, 0, TAU); g.fill(); } };
for (const k in NFL) EMB[k] = EMB[NFL[k].e];
const proCache = {};
function Pro(team, num, o = {}) {
  const sk = o.skin || SKIN[num % SKIN.length], k = team + num + sk + (o.away || ''), A = proCache[k] ||= { boot: (k => k === '#ffffff' || k === '#f4f4ee' ? '#22242a' : k)((TEAM[team] || {}).j || '#22242a'), kit: kit(team, num, o.S || 1024, o.away, sk), head: 1, face: { skin: sk, iris: '#4a2f1c', brow: '#17100d', lip: shade(sk, -.25), paint0: o.beard ? (g, X, Y) => stubble(g, X, Y, '#17100d', .8) : null } };
  Actor.call(this, team, { body: { back: 'pback', qb: 'pback', line: 'pline', end: 'pend' }[o.build || 'back'] + (o.lo && CAST.pback_lo ? '_lo' : ''), A }); this.team = team; const D = this.D, g = new T3.Group(), q = D.hr * 1.24 / .1396, ey = D.eyes.L[1]; g.scale.setScalar(q); g.position.set(0, ey - .004 * q, D.eyes.L[2] - .062 * q); this.b.head.add(g); this.helm = g; g.add(solid(helmGeo, toon({ map: A.kit, glowMap: A.kit, glow: '#1c1c22', sway: 1 }), { recv: false })); g.add(solid(maskGeo, TEAM[team].m, { cast: false, recv: false }));
}
Pro.prototype = Object.create(Actor.prototype); Pro.prototype.glare = function () { };

// the scenes ask for a manager's or a real team's player; everyone is dressed by a real club. S 1024 marks a player the camera goes close to
const CLUB = { phil: 'LAC', nelms: 'SF', ben: 'CIN', tommy: 'LV', rosen: 'NE', fiely: 'DET', okeefe: 'CLE', aaron: 'CHI', miguel: 'MIA', george: 'BUF' };
Player = function (team, num, build = 'back', o = {}) { return new Pro(CLUB[team] || team, num, { build, lo: o.S !== 1024, ...o }); };
Person = function (id) { return new Actor(id); };
