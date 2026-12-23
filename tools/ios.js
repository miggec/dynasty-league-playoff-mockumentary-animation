// node tools/ios.js : checks the two iPhone sound fixes with a stand-in for iOS, since no real iPhone is available here
const ROOT = require('path').resolve(__dirname, '../2026') + '/', { chromium } = require('playwright'); (async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  await Promise.all(['new', 'old', 'other'].map(async kind => {
    const p = await b.newPage({ viewport: { width: 320, height: 200 } }), bad = []; p.on('pageerror', e => bad.push(e.message)); await p.route(/fonts\.g/, r => r.abort());
    await p.addInitScript(kind => { const log = window.LOG = []; Object.defineProperty(navigator, 'audioSession', { value: kind === 'new' ? { set type(v) { log.push('session ' + v); } } : undefined });
      if (kind === 'old') { const o = CSS.supports.bind(CSS); CSS.supports = (...a) => a[0] === '-webkit-touch-callout' || o(...a); }
      const A = AudioContext; window.AudioContext = class extends A { constructor() { super(); log.push('context'); window.AC = this; } }; const P = HTMLMediaElement.prototype.play; HTMLMediaElement.prototype.play = function () { log.push('silent loop'); window.EL = this; return P.call(this); }; }, kind);
    await p.goto('file://' + ROOT + 'next.html'); await p.waitForFunction(() => !document.querySelector('#go').disabled); await p.click('#go'); await p.waitForTimeout(2500);
    const st = () => p.evaluate(() => AC.state + (window.EL ? ' loop ' + (EL.paused ? 'paused' : 'playing') : '')), out = [await st()];
    await p.evaluate(() => AC.suspend()); await p.waitForTimeout(1500); out.push('after an interruption: ' + await st());
    await p.click('#play'); await p.waitForTimeout(1500); out.push('paused: ' + await st()); await p.click('#play'); await p.waitForTimeout(1500); out.push('again: ' + await st());
    console.log(kind, await p.evaluate(() => LOG.join(', ')), '|', out.join(' | '), '| errors', bad.length, bad.join());
  })); await b.close(); })();
