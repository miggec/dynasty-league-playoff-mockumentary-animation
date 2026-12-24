// node smoke.js : build and draw every part of next.html at 3 moments, list errors; node smoke.js "" 0/3 draws every third part, so three can share the work
const ROOT = require('path').resolve(__dirname, '../2026') + '/';
const { chromium } = require('playwright'); (async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--allow-file-access-from-files'] }); const p = await b.newPage({ viewport: { width: 320, height: 180 } }); p.on('pageerror', e => console.log('ERR', e.message, (e.stack || '').slice(0, 300))); await p.route(/fonts\.g/, r => r.abort());
  await p.goto('file://' + ROOT + 'next.html'); await p.waitForTimeout(300);
  const L = await p.evaluate(() => film.scenes.map(s => [s.name, s.dur, s.t0, s.parts.map(q => [q.t0, q.dur])])); let only = process.argv[2]; const [sh, of] = (process.argv[3] || '0/1').split('/').map(Number); let part = 0;
  for (const [n, d, t0, ps] of L) { if (only && !n.startsWith(only)) continue; for (const [a, l] of ps) { if (part++ % of !== sh) continue; const r = await p.evaluate(([t0, a, l]) => { const o = []; for (const u of [.05, .5, .95]) try { film.seek(t0 + a + l * u); } catch (e) { o.push(u + ' ' + e.message + ' @ ' + (e.stack || '').split('\n').slice(1, 4).map(x => x.trim().replace(/file:.*warriors./, '')).join(' < ')); } return o; }, [t0, a, l]); console.log(n, a, '+' + l, r.length ? r.join('\n   ') : 'ok'); } }
  await b.close(); })();
