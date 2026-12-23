'use strict';
// When one move hands over to another, a body keeps its momentum and eases into the new pose instead of snapping to it.
const Smooth = (() => {
  const I = new T3.Quaternion(), a = new T3.Quaternion(), b = new T3.Quaternion(), pv = V(0, 0, 0), dp = V(0, 0, 0), ease = u => u >= 1 ? 0 : 1 - u * u * (3 - 2 * u);
  const shown = o => { for (; o; o = o.parent) if (!o.visible) return false; return true; };
  // one record per body; meshes on the same body can share bones, so each bone is listed once
  function collect(w) {
    const L = [], S = new Set(), R = new Map();
    w.s.traverse(m => { if (!m.isSkinnedMesh) return; let r = m; while (r.parent && !r.parent.isBone && r.parent !== w.s) r = r.parent; let s = R.get(r); if (!s) { R.set(r, s = { r, par: r.parent, n: 0, B: [], p0: V(0, 0, 0), p1: V(0, 0, 0), poff: V(0, 0, 0), praw: V(0, 0, 0), r0: new T3.Quaternion(), r1: new T3.Quaternion(), roff: new T3.Quaternion(), rraw: new T3.Quaternion(), re: new T3.Euler(), t: 9, T: .2, ago: 9, run: 0 }); L.push(s); }
      m.skeleton.bones.forEach((o, i) => { if (S.has(o)) return; S.add(o); s.B.push({ o, small: i > 40, w: m.skeleton.bones.length < 40 ? 5 : i === 19 || i === 22 ? 3 : i === 18 || i === 21 ? 1.8 : 1, q0: new T3.Quaternion(), q1: new T3.Quaternion(), off: new T3.Quaternion(), raw: new T3.Quaternion(), e: new T3.Euler() }); }); });
    return L;
  }
  const jump = (q0, q1, q, out) => { out.copy(q1).multiply(a.copy(q0).invert()).multiply(q1); return out.angleTo(q); }; // out = where it was heading
  function apply(w, t, cam) {
    const L = w.sm ||= collect(w), dt = t - (w.smT ?? -9), still = Math.abs(dt) < 1e-6, k = clamp(dt * 60, 1, 6); let cut = !(dt > 0 && dt < .12) && !still;
    if (!still) { if (w.smC && (w.smC[0].distanceTo(cam.position) > Math.max(.8, 26 * dt) || w.smC[1].angleTo(cam.quaternion) > Math.max(.12, 5 * dt))) cut = true; w.smC = [cam.position.clone(), cam.quaternion.clone()]; w.smT = t; }
    for (const s of L) {
      const vis = shown(s.r); s.praw.copy(s.r.position); s.rraw.copy(s.r.quaternion); s.re.copy(s.r.rotation); for (const j of s.B) { j.raw.copy(j.o.quaternion); j.e.copy(j.o.rotation); } s.on = false;
      if (!still) {
        if (cut || !vis || s.r.parent !== s.par) { s.par = s.r.parent; s.n = 0; s.t = 9; }
        s.t += dt; s.ago += dt; let pop = 0;
        if (s.n > 0) { const lim = .22 * Math.min(k, 2.5) * (s.n > 1 ? 1 : 1.6); for (const j of s.B) if (!j.small) { const d = jump(j.q0, j.q1, j.raw, b); if (d > lim * j.w) pop = Math.max(pop, d); } if (jump(s.r0, s.r1, s.rraw, b) > lim) pop = Math.max(pop, 1); pv.copy(s.p1).multiplyScalar(2).sub(s.p0); const d = pv.distanceTo(s.praw); if (d > 2.6) { s.n = 0; s.t = 9; pop = 0; } else if (d > (s.n > 1 ? .06 : .45) * Math.min(k, 2.5)) pop = Math.max(pop, .5 + d); }
        if (pop) { const e = ease(s.t / s.T); for (const j of s.B) { jump(j.q0, j.q1, j.raw, b); a.copy(I).slerp(j.off, e).multiply(b); j.off.copy(a).multiply(b.copy(j.raw).invert()); if (j.off.w < 0) j.off.set(-j.off.x, -j.off.y, -j.off.z, -j.off.w); } jump(s.r0, s.r1, s.rraw, b); a.copy(I).slerp(s.roff, e).multiply(b); s.roff.copy(a).multiply(b.copy(s.rraw).invert()); if (s.roff.w < 0) s.roff.set(-s.roff.x, -s.roff.y, -s.roff.z, -s.roff.w); dp.copy(s.poff).multiplyScalar(e); s.poff.copy(s.p1).multiplyScalar(2).sub(s.p0).add(dp).sub(s.praw); s.t = 0; s.T = clamp(.18 + .10 * pop, .18, .36); s.held = true; s.run = s.ago < .05 ? s.run + 1 : 1; s.ago = 0; }
        if (s.held && s.run < 2) { // after a jump, remember the speed from before it
          s.held = false; s.p0.sub(s.p1).add(s.praw); s.p1.copy(s.praw); a.copy(s.r1).multiply(b.copy(s.r0).invert()).invert(); s.r0.copy(a).multiply(s.rraw); s.r1.copy(s.rraw); for (const j of s.B) { a.copy(j.q1).multiply(b.copy(j.q0).invert()).invert(); j.q0.copy(a).multiply(j.raw); j.q1.copy(j.raw); }
        } else { if (s.held) s.n = 0; s.held = false; s.p0.copy(s.n ? s.p1 : s.praw); s.p1.copy(s.praw); s.r0.copy(s.n ? s.r1 : s.rraw); s.r1.copy(s.rraw); for (const j of s.B) { j.q0.copy(s.n ? j.q1 : j.raw); j.q1.copy(j.raw); } } if (vis && !cut) s.n++;
      }
      const e = ease(s.t / s.T); if (e > 0) { s.on = true; for (const j of s.B) j.o.quaternion.copy(a.copy(I).slerp(j.off, e)).multiply(j.raw); s.r.quaternion.copy(a.copy(I).slerp(s.roff, e)).multiply(s.rraw); s.r.position.addScaledVector(s.poff, e); }
    }
  }
  function restore(w) { for (const s of w.sm || []) if (s.on) { s.r.position.copy(s.praw); s.r.rotation.copy(s.re); for (const j of s.B) j.o.rotation.copy(j.e); } }
  return { apply, restore };
})();
