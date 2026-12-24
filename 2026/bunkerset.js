/* The bunker: a wall with a hole in it, the steel door that fills the hole, the passage behind it, and what lies around on the table. */
'use strict';
const BS = n => setPiece('bset', n);
// a wall facing +z with a doorway, textured like the ones room() makes
function wallHole(w, h, wall, x0, x1, y1) { const s = new T3.Shape(); s.moveTo(-w / 2, 0); s.lineTo(x0, 0); s.lineTo(x0, y1); s.lineTo(x1, y1); s.lineTo(x1, 0); s.lineTo(w / 2, 0); s.lineTo(w / 2, h); s.lineTo(-w / 2, h); const g = new T3.ShapeGeometry(s), p = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < p.count; i++) u.setXY(i, p.getX(i) / w + .5, p.getY(i) / h); return new T3.Mesh(g, tmat(wall, w / 5, h / 5)); }
// the door stands in the hole from x to x + .96; it swings away from the room
function bunkerDoor(x, z) {
  const g = group(BS('frame')), leaf = group(BS('leaf')), lev = BS('lever'); lev.position.set(.845, 1.045, 0); leaf.add(lev); leaf.position.set(.016, 0, -.052); g.add(leaf); g.position.set(x, 0, z);
  const n = plane(.29, .11, toon({ map: tex(brush(256, 97, '#caa24a', (c, w, h) => { c.strokeStyle = '#17130f'; c.lineWidth = 6; c.strokeRect(8, 8, w - 16, h - 16); c.fillStyle = '#17130f'; c.font = '900 60px "Saira Extra Condensed","Arial Narrow",Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('WAY OUT', w / 2, h / 2 + 4, w - 40); }), { flip: true }) })); n.position.set(.465, 1.60, .0305); leaf.add(n);
  g.leaf = leaf; g.set = (open, press = 0) => { leaf.rotation.y = open; lev.rotation.z = press * .62; };
  // a point on the grip, on the room side (1) or the passage side (-1), in world space; and which way the grip and the face of the door point
  g.grip = (s, d = .085) => { g.updateMatrixWorld(true); return lev.localToWorld(V(-.075, 0, s * d)).toArray(); }; g.way = (a) => V(...a).transformDirection(leaf.matrixWorld).toArray(); return g;
}
// a dead-end passage behind the door, just deep enough to walk off into
function passage(x0, x1, z, d, wall, floor) { const g = group(), w = x1 - x0, h = 2.35, add = (m, x, y, zz, rx, ry) => { m.position.set(x, y, zz); m.rotation.set(rx, ry, 0); g.add(m); }, T = (c, a, b) => tmat(c, a / 5, b / 5); add(plane(w, d, T(floor, w, d)), (x0 + x1) / 2, 0, z - d / 2, -PI / 2, 0); add(plane(w, d, T(wall, w, d)), (x0 + x1) / 2, h, z - d / 2, PI / 2, 0); add(plane(w, h, T(wall, w, h)), (x0 + x1) / 2, h / 2, z - d, 0, 0); add(plane(d, h, T(wall, d, h)), x0, h / 2, z - d / 2, 0, PI / 2); add(plane(d, h, T(wall, d, h)), x1, h / 2, z - d / 2, 0, -PI / 2); return g; }
const cageLamp = (c = '#ffd98a', s = 1) => { const g = group(BS('cage')), b = new T3.Mesh(castData('bset').meshes.bulb.geo, new T3.MeshBasicMaterial({ color: C(c).multiplyScalar(1.6) })), l = glow(.9 * s, c, .5); l.position.z = .12; g.add(b, l); g.k = k => { b.material.color.copy(C(c).multiplyScalar(.3 + 1.3 * k)); l.material.opacity = .5 * k; }; return g; };
// walking a route: [[time, x, z], ...]. The steps are measured off the ground covered, so the feet do not skate
function walker(K, stride = 1.32, dt = 1 / 60) {
  const t0 = K[0][0], t1 = K[K.length - 1][0], n = Math.ceil((t1 - t0) / dt), A = []; let s = 0, a = null; const q = K.map(k => [k[0], [k[1], k[2]]]);
  for (let i = 0; i <= n; i++) { const t = t0 + i * dt, p = kf(q, t), o = kf(q, t - .10), e = kf(q, t + .16), dx = e[0] - o[0], dz = e[1] - o[1], v = Math.hypot(...kf(q, t + dt).map((c, j) => c - kf(q, t - dt)[j])) / dt / 2; if (i) s += Math.hypot(p[0] - A[i - 1].x, p[1] - A[i - 1].z); if (Math.hypot(dx, dz) > .02) { const b = Math.atan2(dx, dz); a = a === null ? b : a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * .22; } A.push({ x: p[0], z: p[1], a: a ?? 0, s, v }); }
  return t => { const u = clamp((t - t0) / dt, 0, n), i = Math.min(n - 1, Math.floor(u)), f = u - i, P0 = A[i], P1 = A[i + 1], g = k => lerp(P0[k], P1[k], f); return { x: g('x'), z: g('z'), a: P0.a + Math.atan2(Math.sin(P1.a - P0.a), Math.cos(P1.a - P0.a)) * f, ph: g('s') / stride, v: g('v') }; };
}
