// Stage-4 final review: fixed rules, honesty notes, link from the Mizan home. Needs: npm i @sparticuz/chromium playwright-core. Serve the repo root, then: node tawaf/dev/test-final.js http://127.0.0.1:8765/
const chromium=require('@sparticuz/chromium').default||require('@sparticuz/chromium');const {chromium:pw}=require('playwright-core');
let pass=0,fail=0;const ok=(c,m)=>{c?pass++:fail++;console.log((c?'PASS ':'FAIL ')+m)};const ROOT=process.argv[2];
(async()=>{const b=await pw.launch({executablePath:await chromium.executablePath(),args:chromium.args});
const c=await b.newContext({viewport:{width:360,height:780},deviceScaleFactor:2,isMobile:true,hasTouch:true});const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto(ROOT+'tawaf/',{waitUntil:'load'});await p.waitForTimeout(300);
const r=await p.evaluate(()=>{const o={},txt=document.body.textContent,RG=TZ.RG;
 o.rings=RG.k[1]<RG.w[0]&&RG.w[1]<RG.m[0]&&RG.k[0]<RG.w[0]&&RG.w[0]<RG.m[0];
 o.ccw=[...document.querySelectorAll('#zm animateTransform')].every(a=>a.getAttribute('to').startsWith('-360'));
 o.left=txt.includes('الكعبة عن يسارك')&&txt.includes('عكس عقارب الساعة')&&txt.includes('خارج الحِجر');
 // 1 year: 7 periods from Fajr to next Fajr; paused only at prayer
 const d0=Math.floor(Date.UTC(2026,0,1)/864e5);let cont=true,maxPause=0,openOutside=true;
 for(let d=d0;d<d0+366;d++){const e=T.edges(d),n=T.edges(d+1);if(e.length!==8||e[7]!==n[0]+1440)cont=false;
  let pz=0;for(let t=e[0];t<e[7];t++){const s=T.state(d,t%1440+(t>=1440?0:0));}
  for(let p=0;p<7;p++){for(let t=e[p];t<e[p+1];t++){const tt=t>=1440?t-1440:t,dd=t>=1440?d+1:d,s=T.state(dd,tt);if(s.pray){pz++;if(t-e[p]>60)openOutside=false}}}maxPause=Math.max(maxPause,pz)}
 o.cont=cont;o.maxPause=maxPause;o.openOutside=openOutside;
 o.halfFull=txt.includes('وكلا الشوطين صحيح');
 o.rakaat=txt.includes('خلف المقام')&&txt.includes('في أي مكان من المسجد');
 o.firstCome=txt.includes('من لم يلمس الحجر من قبل يُقدَّم على من يريد أن يعود');
 o.notice=(txt.match(/ليس نظامًا رسميًا ولا مرتبطًا بإدارة الحرم/g)||[]).length;
 const sec=[...document.querySelectorAll('h2')].find(h=>h.textContent.includes('ما ثبت، وما هو اجتهاد'));o.sec=!!sec;
 const hrefs=[...document.querySelectorAll('a')].map(a=>a.href);
 o.orig=['https://hadeethenc.com/ar/browse/hadith/3024','https://hadeethenc.com/ar/browse/hadith/65648','https://sunnah.com/bukhari:1618','https://dorar.net/h/VIypEUWs?sims=1'].every(u=>hrefs.includes(u));
 o.oldOrder=txt.includes('«الكافرون» في الأولى');o.rev=txt.includes('يحتاج مراجعة عالم');
 o.ext=[...new Set(hrefs.filter(h=>/^https:/.test(h)&&!h.includes('127.0.0.1')))];o.back=hrefs.some(h=>/127\.0\.0\.1:\d+\/$/.test(h));
 // each mention of a hadith number sits next to a link
 o.bare=[...document.querySelectorAll('p,li')].filter(e=>/(البخاري|مسلم|أبو داود|الترمذي) \d+/.test(e.textContent)&&!e.querySelector('a')).map(e=>e.textContent.slice(0,40));
 return o});
ok(r.rings,'rule 1: three separate rings, children closest, then women, then men');
ok(r.ccw&&r.left,'rule 2: anticlockwise, Kaaba on the left, outside the Hijr');
ok(r.cont,'rule 3: seven periods from Fajr to the next Fajr every day of 2026');
ok(r.openOutside&&r.maxPause<4*60,`rule 3: rings pause only at prayer (at most ${r.maxPause} min a day)`);
ok(r.firstCome,'rule 5: first-timers before those returning');ok(r.halfFull,'rule 6: half circle = point, full = touch, both valid');ok(r.rakaat,'rule 7: two rak\'ahs behind the Maqam, or anywhere when crowded');
ok(r.sec&&r.orig,'section "what is established" kept with its original four links');
ok(r.notice>=2,'notice "not an official system" shown at the top and the bottom');
ok(!r.oldOrder,'the unsourced surah order is gone');ok(r.rev,'open questions marked "needs a scholar\'s review"');
ok(r.bare.length===0,'every hadith number has a link next to it '+r.bare.join(' | '));
ok(r.back,'link back to the Mizan board');
ok(errs.length===0,'no script errors on the tawaf page '+errs);
console.log('INFO external links: '+r.ext.length+'\n'+r.ext.join('\n'));
// Mizan home links to tawaf, in Arabic and English
const e2=[];p.on('pageerror',e=>e2.push(e.message));await p.goto(ROOT,{waitUntil:'load'});await p.waitForTimeout(800);
const h=await p.evaluate(()=>{const a=document.querySelector('a.pg[href="tawaf/"]');return a&&{t:a.textContent,vis:a.getClientRects().length>0}});
ok(h&&h.t==='نظام الطواف السباعي'&&h.vis,'Mizan home shows a link to the tawaf page');
await p.goto(ROOT+'?lang=en',{waitUntil:'load'});await p.waitForTimeout(800);
const he=await p.evaluate(()=>document.querySelector('a.pg[href="tawaf/"]')?.textContent);ok(he==='Seven-fold tawaf (Arabic)','English label: '+he);
await p.goto(ROOT,{waitUntil:'load'});await p.click('a.pg[href="tawaf/"]');await p.waitForLoadState('load');ok(p.url().endsWith('/tawaf/')&&await p.title()==='نظام الطواف السباعي','tapping the link opens the tawaf page');
ok(e2.length===0,'no script errors on the Mizan home '+e2);
for(const u of ['garden/','madina/','fikra/','last/']){const q=await c.newPage();const er=[];q.on('pageerror',e=>er.push(e.message));const res=await q.goto(ROOT+u,{waitUntil:'load'});await q.waitForTimeout(500);ok(res.status()===200&&er.length===0,`other page ${u} still loads without errors`);await q.close()}
await b.close();console.log(`\n${pass} PASS, ${fail} FAIL`)})().catch(e=>{console.error(e);process.exit(1)});
