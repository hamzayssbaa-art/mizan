// Stage-1 tests for tawaf/index.html. Needs: npm i @sparticuz/chromium playwright-core adhan. Serve the repo root, then: node tawaf/dev/test.js http://127.0.0.1:8765/tawaf/ /tmp/tawaf
const chromium = require('@sparticuz/chromium').default || require('@sparticuz/chromium');
const { chromium: pw } = require('playwright-core');
const adhan = require('adhan');
const fs = require('fs');
const URL = process.argv[2], OUT = process.argv[3] || '/tmp/tawaf';
fs.mkdirSync(OUT, { recursive: true });
let pass = 0, fail = 0; const log = [];
const ok = (c, m) => { (c ? pass++ : fail++); log.push((c ? 'PASS ' : 'FAIL ') + m); };

(async () => {
  const browser = await pw.launch({ executablePath: await chromium.executablePath(), args: chromium.args, headless: true });

  // ---------- layout at phone sizes, light and dark ----------
  for (const [w, h] of [[360, 780], [412, 915], [1280, 800]]) for (const scheme of ['light', 'dark']) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: w < 500 ? 2 : 1, isMobile: w < 500, hasTouch: w < 500, colorScheme: scheme });
    const p = await ctx.newPage(); const errs = [];
    p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && !/fonts\.g/.test(m.text()) && errs.push(m.text()));
    await p.goto(URL, { waitUntil: 'load' }); await p.waitForTimeout(600);
    const r = await p.evaluate(() => {
      const sw = document.documentElement.scrollWidth, cw = document.documentElement.clientWidth;
      const over = [...document.querySelectorAll('body *')].filter(e => { const b = e.getBoundingClientRect(); return b.width && (b.right > cw + 1 || b.left < -1) && !e.closest('svg'); }).map(e => e.tagName + '#' + e.id + '.' + e.className).slice(0, 5);
      const small = [...document.querySelectorAll('button,input')].filter(e => e.getClientRects().length && e.getBoundingClientRect().height < 44).map(e => e.id);
      return { dir: document.documentElement.dir, lang: document.documentElement.lang, sw, cw, over, small, bg: getComputedStyle(document.body).backgroundColor, now: document.getElementById('now').textContent };
    });
    const tag = `${w}px ${scheme}`;
    ok(errs.length === 0, `${tag}: no script errors ${errs.join(' | ')}`);
    ok(r.dir === 'rtl' && r.lang === 'ar', `${tag}: Arabic right-to-left`);
    ok(r.sw <= r.cw, `${tag}: no sideways scroll (${r.sw} vs ${r.cw}) ${r.over.join(',')}`);
    ok(r.small.length === 0, `${tag}: buttons/inputs at least 44px tall ${r.small.join(',')}`);
    ok(scheme === 'dark' ? r.bg === 'rgb(12, 12, 14)' : r.bg === 'rgb(255, 255, 255)', `${tag}: background follows ${scheme} mode (${r.bg})`);
    ok(r.now.length > 10, `${tag}: "now" panel filled`);
    await p.screenshot({ path: `${OUT}/${w}_${scheme}_top.png` });
    if (w < 500) await p.screenshot({ path: `${OUT}/${w}_${scheme}_full.png`, fullPage: true });
    await ctx.close();
  }

  // ---------- logic, using the page's own functions ----------
  const ctx = await browser.newContext({ viewport: { width: 412, height: 915 } });
  const p = await ctx.newPage(); await p.goto(URL, { waitUntil: 'load' });
  const day0 = Math.floor(Date.UTC(2026, 0, 1) / 864e5);
  const days = [...Array(366)].map((_, i) => day0 + i);
  const pt = await p.evaluate(ds => ds.map(d => window.T.times(d)), days);

  // 1. prayer times vs the adhan library (Umm al-Qura, Shafi Asr), Makkah, whole of 2026
  const co = new adhan.Coordinates(21.4225, 39.8262), prm = adhan.CalculationMethod.UmmAlQura();
  const names = ['الفجر', 'الشروق', 'الظهر', 'العصر', 'المغرب', 'العشاء'];
  const worst = [0, 0, 0, 0, 0, 0], worstDay = ['', '', '', '', '', ''];
  days.forEach((d, i) => {
    const dt = new Date(d * 864e5), y = dt.getUTCFullYear(), mo = dt.getUTCMonth(), da = dt.getUTCDate();
    const t = new adhan.PrayerTimes(co, new Date(y, mo, da), prm);
    const ref = [t.fajr, t.sunrise, t.dhuhr, t.asr, t.maghrib, t.isha].map(x => { const m = (x.getTime() + 108e5) % 864e5 / 6e4; return m; });
    ref.forEach((r, k) => { const diff = Math.abs(pt[i][k] - r); if (diff > worst[k]) { worst[k] = diff; worstDay[k] = dt.toISOString().slice(0, 10); } });
  });
  names.forEach((n, k) => ok(worst[k] <= 3, `مواقيت مكة ${n}: largest gap from the adhan library over 2026 = ${worst[k].toFixed(1)} min (${worstDay[k]})`));
  const today = Math.floor(Date.UTC(2026, 11, 29) / 864e5);
  const tt = await p.evaluate(d => window.T.times(d).map(window.T.hm), today);
  log.push('INFO 2026-12-29 page times: ' + names.map((n, k) => n + ' ' + tt[k]).join('، '));

  // 2. Friday stop (Dhuhr stop 60 min on Friday, 35 otherwise)
  const fr = await p.evaluate(ds => ds.map(d => {
    const w = (((d + 4) % 7) + 7) % 7, z = window.T.times(d)[2];
    const at = m => window.T.state(d, z + m).pray;
    return { w, s30: at(30), s40: at(40), s59: at(59), s61: at(61) };
  }), days.slice(0, 28));
  ok(fr.every(x => x.s30), 'every day: tawaf paused 30 min after Dhuhr');
  ok(fr.filter(x => x.w === 5).every(x => x.s40 && x.s59 && !x.s61), 'Friday: pause lasts until 60 min after Dhuhr, then reopens');
  ok(fr.filter(x => x.w !== 5).every(x => !x.s40), 'other days: reopened 40 min after Dhuhr');
  const fridayCheck = await p.evaluate(() => new Date(Date.UTC(2027, 0, 1)).getUTCDay());
  ok(fr.filter(x => x.w === 5).length === 4, 'the page\'s weekday 5 is Friday (4 Fridays in 28 days)');
  ok((((Math.floor(Date.UTC(2027, 0, 1) / 864e5) + 4) % 7) === 5) && fridayCheck === 5, '1 Jan 2027 (a Friday) maps to weekday 5');
  // rings stay open apart from prayer: no period other than prayer pauses
  const open = await p.evaluate(ds => ds.every(d => { const e = window.T.edges(d); let paused = 0; for (let t = e[0]; t < e[7]; t++) if (window.T.state(d, t % 1440 + (t >= 1440 ? 0 : 0)) && window.T.state(d, t).pray) paused++; return paused < 4 * 60; }), days.slice(0, 7));
  ok(open, 'paused time is under 4 hours a day (rings open otherwise)');

  // 3. weekly fairness of the Black Stone turn
  const fair = await p.evaluate(ds => {
    const res = []; for (const s0 of ds) {
      const cnt = {}, mins = { m: 0, w: 0, k: 0 }; let allPeriods = true;
      for (const g of ['m', 'w', 'k']) for (let pp = 0; pp < 7; pp++) { let seen = false; for (let i = 0; i < 7; i++) if (window.T.slot(s0 + i, pp) === g) seen = true; if (!seen) allPeriods = false; }
      for (let i = 0; i < 7; i++) { const e = window.T.edges(s0 + i); for (let pp = 0; pp < 7; pp++) { const g = window.T.slot(s0 + i, pp); cnt[g] = (cnt[g] || 0) + 1; mins[g] += e[pp + 1] - e[pp]; } }
      let shift = true; for (let i = 0; i < 7; i++) for (let pp = 0; pp < 6; pp++) if (window.T.slot(s0 + i + 1, pp) !== window.T.slot(s0 + i, pp + 1)) shift = false;
      res.push({ allPeriods, cnt, mins, shift });
    } return res;
  }, days.filter((_, i) => i % 13 === 0));
  ok(fair.every(f => f.allPeriods), 'every group gets every one of the 7 periods within any 7 days');
  ok(fair.every(f => f.shift), 'the turn moves forward one period each day');
  ok(fair.every(f => f.cnt.m === 21 && f.cnt.w === 21 && f.cnt.k === 7), 'per week: men 21 periods, women 21, children 7');
  const avg = g => fair.reduce((a, f) => a + f.mins[g], 0) / fair.length / 60;
  log.push(`INFO average weekly hours at the Stone: men ${avg('m').toFixed(1)}, women ${avg('w').toFixed(1)}, children ${avg('k').toFixed(1)}`);
  ok(Math.abs(avg('m') - avg('w')) < 2, `men and women get about the same hours a week (${avg('m').toFixed(1)} vs ${avg('w').toFixed(1)})`);

  // 4. turn order in the queue (first-timers before returners, arrival order kept, only current group, closed at prayer)
  await p.evaluate(() => localStorage.clear()); await p.reload({ waitUntil: 'load' });
  const q = await p.evaluate(async () => {
    const $ = i => document.getElementById(i), out = {};
    // pick a time when men have the Stone and no prayer: scan today
    const day = Math.floor(Date.UTC(2026, 11, 29) / 864e5); let min = -1;
    for (let m = 0; m < 1440; m += 5) { const s = window.T.state(day, m); if (s.g === 'm' && !s.pray && s.d === day) { min = m; break; } }
    const tm = $('tm'); tm.value = min; tm.dispatchEvent(new Event('input'));
    const served = []; for (let i = 0; i < 4; i++) { if ($('next').disabled) break; $('next').click(); served.push($('msg').textContent); }
    out.served = served; out.nextDisabledWhenNoMen = $('next').disabled;
    // returners: the seed has man 4 as returner (r=1); first-timers 1 and 6 must come first
    // prayer time: next disabled
    let pm = -1; for (let m = 0; m < 1440; m += 1) { const s = window.T.state(day, m); if (s.pray && s.d === day && m % 5 === 0 && window.T.state(day, m + 5).pray) { pm = m; break; } }
    $('aM').click(); tm.value = pm; tm.dispatchEvent(new Event('input')); out.prayDisabled = $('next').disabled; out.prayMsg = $('msg').textContent;
    return out;
  });
  ok(/ر 1/.test(q.served[0]) && /ر 6/.test(q.served[1]) && /ر 4/.test(q.served[2]), `queue order for men: 1, 6 (first time, by arrival), then 4 (returning). Got: ${q.served.slice(0, 3).join(' / ')}`);
  ok(q.served.length === 3 && q.nextDisabledWhenNoMen, 'women and children are not called during the men\'s period');
  ok(q.prayDisabled && /متوقف/.test(q.prayMsg), 'during prayer the turn is stopped');
  // returner added after a first-timer of same group still goes after
  const q2 = await p.evaluate(() => {
    localStorage.clear(); return true;
  });
  await p.reload({ waitUntil: 'load' });
  const q3 = await p.evaluate(() => {
    const $ = i => document.getElementById(i); const day = Math.floor(Date.UTC(2026, 11, 29) / 864e5); let min = -1;
    for (let m = 0; m < 1440; m += 5) { const s = window.T.state(day, m); if (s.g === 'w' && !s.pray && s.d === day) { min = m; break; } }
    const tm = $('tm'); tm.value = min; tm.dispatchEvent(new Event('input'));
    $('next').click(); const a = $('msg').textContent; $('back').click(); $('aW').click(); $('next').click(); const b = $('msg').textContent; $('next').click(); const c = $('msg').textContent; $('next').click(); const d = $('msg').textContent;
    return [a, b, c, d];
  });
  ok(/ن 2/.test(q3[0]) && /ن 5/.test(q3[1]) && /ن 8/.test(q3[2]) && /ن 7/.test(q3[3]), `women: 2 touches, returns as 7; new woman 8 arrives; order 5, 8, then returner 7. Got ${q3.join(' / ')}`);

  // lap counter: 7 laps, half and full both count
  const lp = await p.evaluate(() => { const $ = i => document.getElementById(i); for (let i = 0; i < 4; i++) $('half').click(); for (let i = 0; i < 3; i++) $('full').click(); return [$('lt').textContent, $('half').disabled]; });
  ok(/تم الطواف/.test(lp[0]) && lp[1], 'lap counter: 4 waves + 3 touches = 7 complete');

  await browser.close();
  fs.writeFileSync(OUT + '/results.txt', log.join('\n') + `\n\n${pass} PASS, ${fail} FAIL\n`);
  console.log(log.join('\n')); console.log(`\n${pass} PASS, ${fail} FAIL`);
})().catch(e => { console.error(e); process.exit(1); });
