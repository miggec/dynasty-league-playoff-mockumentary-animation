/* George on the slab: shared by the scene and by the cloth simulation, so the sheet always fits him. */
const DEAD = P({ y: -.9, P: [-88, 0, 0], N: [-4, 8, 0], AL: [2, 13, 0], EL: 12, AR: [2, 13, 0], ER: 12, G: .18, TL: [3, 5, -14], TR: [1, 5, -14], KL: 5, KR: 2, F: 24 });
const SLABY = .9;
function layOut(ge, o = {}) { ge.at(-.27, SLABY + .05 + (o.y || 0), 0, PI / 2).pose(o.p ? addP(DEAD, o.p) : DEAD); const u = o.arm || 0; // his right arm hangs off the edge; u lifts the forearm to upright
  ge.reach('R', [lerp(-.50, -.55, u), lerp(.71, 1.40, u), lerp(.56, .50, u)], 1, [.0, -.55, .85]); return ge; }
// George's walk-in patient: on the same slab, knees up under a sheet
const PATP = P({ y: -.95, P: [-88, 0, 0], N: [6, 0, 0], A: [8, 20, 0], E: 20, G: 1, TL: [56, 9, 0], KL: 104, TR: [50, 9, 0], KR: 96, F: 0 });
const PATIENT = (p, q) => { p.at(-.12, SLABY + .055 * p.s + .012, 0, PI / 2).pose(q ? addP(PATP, q) : PATP); return p; };
