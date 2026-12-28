addEventListener('load', async () => {
  const W = ms => new Promise(z => setTimeout(z, ms)), q = []; let n = 0;
  const say = (k, v) => { q.push('PROBE ' + (++n) + ' ' + k + ' ' + JSON.stringify(v)); };
  (async () => { for (;;) { if (q.length) { const s = q.shift(); document.title = s; await W(60); if (s === 'PROBE-END') return; } else await W(20); } })();
  const T = async (k, f) => { try { say(k, await f()); } catch (e) { say(k, { error: String(e && e.message || e) }); } }, errs = [];
  addEventListener('error', e => errs.push(e.message + ' @' + e.lineno)); addEventListener('unhandledrejection', e => errs.push('promise: ' + (e.reason && e.reason.message || e.reason)));
  const btn = t => [...document.querySelectorAll('button')].find(b => b.textContent.trim().startsWith(t));
  await W(5000);
  await T('engine', () => ({ ua: navigator.userAgent, origin: location.origin, secure: isSecureContext, decoder: typeof VideoDecoder, offscreen: typeof OffscreenCanvas, clipboard: !!navigator.clipboard, first: (document.querySelector('section') || {}).id, ver: document.querySelector('#ver').textContent, size: innerWidth + 'x' + innerHeight, dpr: devicePixelRatio, kept: localStorage.xorProbe || null, stored: Object.keys(localStorage).length }));
  localStorage.xorTut = '1'; localStorage.xorProbe = 'kept'; await W(500);
  if (/second/.test(PROBE_ENV)) { q.push('PROBE-END'); return; }
  await T('timer', async () => {
    const G = 'lg'; S.game = G; S.system = 1; S.kind = 'Starter'; S.species = 'Squirtle'; document.body.dataset.game = G; S.pre = 0; S.boot = { 1: 1580, 2: 1580 };
    const B = book(G), u = B.tabs.find(T => T.title === 1 && !T.extra && !T.held && T.sound === 'Stereo' && T.mode === 'Help'), k0 = 700, r = { title: u.first + k0, adv: 3395, tab: u, seed: u.seeds[k0], nature: 'Modest', sound: u.sound, mode: u.mode, press: u.press, held: u.held, t: 1, iv: [31, 30, 31, 31, 29, 31], pid: 0 };
    replan(r); result([r]); await W(1500); btn('Start').click(); const p0 = performance.now(), ts = [], au = [];
    await new Promise(done => { const f = t => { ts.push(t); if (ts.length % 20 === 0 && ac) { const o = ac.getOutputTimestamp ? ac.getOutputTimestamp() : {}, now = performance.now(); au.push([+(ac.currentTime * 1000 - now).toFixed(2), o.performanceTime > 0 ? +(o.contextTime * 1000 - o.performanceTime).toFixed(2) : null]); } t - ts[0] >= 15000 ? done() : requestAnimationFrame(f); }; requestAnimationFrame(f); });
    const d = ts.slice(1).map((t, i) => t - ts[i]), s = d.slice().sort((x, y) => x - y), spread = i => { const v = au.map(a => a[i]).filter(x => x != null); return v.length ? [Math.min(...v), Math.max(...v)] : null; };
    const o = { frames: d.length, medianMs: +s[d.length >> 1].toFixed(2), p99: +s[Math.floor(d.length * .99)].toFixed(2), maxMs: +s[d.length - 1].toFixed(2), clock: document.querySelector('#clock').textContent, audio: ac && ac.state, rate: ac && ac.sampleRate, base: ac && ac.baseLatency, out: ac && ac.outputLatency, clockVsAudio: spread(0), clockVsHeard: spread(1), planned: beeps && beeps.todo.length, handed: beeps && beeps.out.length, popTimes: beeps && beeps.todo.slice(0, 14).map(x => +(x.at - p0).toFixed(0)), steps: document.querySelectorAll('ol.run li').length };
    btn('Stop').click(); return o;
  });
  await T('search', async () => { S.held = S.adv = S.tv = S.lazy = false; S.fsound = S.fmode = ''; S.game = 'lg'; S.system = 2; S.kind = 'Starter'; S.species = 'Squirtle'; const t = performance.now(), R = await search({ lo: Array(6).fill(31), hi: Array(6).fill(31), nm: 1 << NAT.indexOf('Modest'), tsv: 54321 ^ 16900 }); return { n: R.length, first: [R[0].seed.toString(16), R[0].adv, R[0].pid.toString(16)], ms: Math.round(performance.now() - t) }; });
  await T('codec', async () => { const o = {}; for (const c of ['avc1.640020', 'avc1.64001f', 'avc1.4d401f', 'avc1.42e01e']) try { o[c] = (await VideoDecoder.isConfigSupported({ codec: c, codedWidth: 1280, codedHeight: 720 })).supported; } catch (e) { o[c] = String(e); } return o; });
  await T('clip', async () => {
    const b = await (await fetch('testclip.mp4')).blob(), f = new File([b], 'clip.mp4', { type: 'video/mp4' }), set = (el, v) => { el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); };
    S.game = 'lg'; S.system = 2; S.boot = { 1: 1580, 2: 1580 }; S.idmode = 'tid'; ids(); await W(1500); set(document.querySelector('#ids .row input'), '54321'); await W(600); btn('Already did').click(); await W(600); set(document.querySelector('#ids input[placeholder]'), '54321'); btn('Check my result').click(); await W(1000);
    const inp = document.querySelector('#clip input[type=file]'), dt = new DataTransfer(); dt.items.add(f); inp.files = dt.files; inp.dispatchEvent(new Event('change', { bubbles: true })); const t = performance.now();
    for (let i = 0; i < 240 && !document.querySelectorAll('#clip .screen button').length; i++) { await W(500); if (i > 12 && /can.t open|isn.t|too few/.test(document.querySelector('#clip').textContent)) break; }
    return { bytes: b.size, ms: Math.round(performance.now() - t), says: document.querySelector('#clip [aria-live]').textContent, sids: [...document.querySelectorAll('#clip .screen button')].map(b => b.textContent), want: [1574, 1575, 1573].map(f => sidAfter(54321, f)) };
  });
  await T('golden', async () => { S.idmode = 'exact'; S.tid = '54321'; ids(); await W(1200); document.querySelector('#gold input').click(); await W(500); const b = [...document.querySelectorAll('#gold button')]; b[0].click(); await W(500); return { list: b.slice(0, 3).map(x => x.textContent), box: document.querySelectorAll('#ids .row input')[1].value, steps: document.querySelectorAll('#ids ol.run li.tm').length }; });
  await T('layout', async () => { const o = {}; for (const [k, f] of [['what', () => what()], ['target', () => target()], ['ids', () => ids()]]) { f(); await W(1200); o[k] = { tooWide: document.documentElement.scrollWidth - innerWidth, buttons: document.querySelectorAll('button').length }; say('look ' + k, 1); await W(2500); } return o; });
  say('errors', errs); q.push('PROBE-END');
});
