// Stage-3 tests for the visitor journey and safety sections. Needs: npm i @sparticuz/chromium playwright-core. Serve the repo root, then: node tawaf/dev/test-journey.js http://127.0.0.1:8765/tawaf/ (pictures go to /tmp/tawaf)
const chromium=require('@sparticuz/chromium').default||require('@sparticuz/chromium');const {chromium:pw}=require('playwright-core');
let pass=0,fail=0;const ok=(c,m)=>{c?pass++:fail++;console.log((c?'PASS ':'FAIL ')+m)};
(async()=>{const b=await pw.launch({executablePath:await chromium.executablePath(),args:chromium.args});
const c=await b.newContext({viewport:{width:360,height:780},deviceScaleFactor:2,isMobile:true,hasTouch:true});const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto(process.argv[2],{waitUntil:'load'});await p.waitForTimeout(300);
const r=await p.evaluate(async()=>{const $=i=>document.getElementById(i),o={},click=s=>document.querySelector(s).click();
 const day=Math.floor(Date.UTC(2026,11,29)/864e5),tm=$('tm');const at=m=>{tm.value=m;tm.dispatchEvent(new Event('input'))};
 const find=f=>{for(let m=0;m<1440;m+=5){const s=T.state(day,m);if(s.d===day&&f(s,m))return m}return -1};
 for(const g of ['m','w','k','e']){click(`#jr .who [data-g="${g}"]`);const li=[...$('jst').children];
  o[g]={n:li.length,titles:li.map(x=>x.querySelector('h3').textContent),txt:$('jst').textContent,sex:$('jsex').hidden,pressed:document.querySelector('#jr .who [aria-pressed=true]').dataset.g,turns:$('jnow').querySelectorAll('li').length}}
 // turn list matches the schedule for each group
 o.sched={};for(const g of ['m','w','k']){click(`#jr .who [data-g="${g}"]`);const st=T.st;const exp=[0,1,2,3,4,5,6].filter(p=>T.slot(st.d,p)===g).map(p=>T.hm(st.e[p])+' – '+T.hm(st.e[p+1]));
  const got=[...$('jnow').querySelectorAll('li')].map(x=>x.textContent.split(': ').slice(1).join(': ').replace(' (الآن)',''));o.sched[g]=JSON.stringify(exp)===JSON.stringify(got)?'ok':JSON.stringify([exp,got])}
 // elderly follows the chosen group's turn
 click('#jr .who [data-g="e"]');click('#jsex [data-s="w"]');const st=T.st;o.eW=$('jnow').querySelectorAll('li').length===[0,1,2,3,4,5,6].filter(p=>T.slot(st.d,p)==='w').length&&$('jnow').textContent.includes('النساء');
 // "now" flag during a men period, and prayer notice
 click('#jr .who [data-g="m"]');at(find(s=>s.g==='m'&&!s.pray));o.nowM=$('jnow').querySelector('b').textContent.includes('دور الرجال عند الحجر الآن')&&!!$('jnow').querySelector('li.cur');
 at(find(s=>s.g!=='m'&&!s.pray));o.notNowM=!$('jnow').querySelector('b').textContent.includes('دور الرجال');
 at(find((s,m)=>s.pray&&T.state(day,m+5).pray));o.pray=$('jnow').textContent.includes('وقت صلاة')&&$('jst').textContent.includes('يتوقف دخول طائفين جدد');
 // map buttons
 const mb=[...$('jst').querySelectorAll('button[data-z]')];o.mapBtn=mb.map(x=>{x.click();return TZ.level===+x.dataset.z}).every(Boolean)&&mb.length>=5;
 // saved choice
 click('#jr .who [data-g="k"]');o.saved=JSON.parse(localStorage.getItem('tawaf7j')).g==='k';
 // links
 click('#jr .who [data-g="m"]');const links=[...document.querySelectorAll('#jr a,#safe a')];o.links=links.length;o.badLinks=links.filter(a=>!/^https:\/\//.test(a.href)||!a.textContent.trim()).length;
 o.safe=$('safe').textContent;o.rev=$('jst').innerHTML.includes('يحتاج مراجعة عالم');return o});
for(const g of ['m','w','k','e'])ok(r[g].n===7&&r[g].pressed===g,`${g}: seven steps, button marked`);
const need=['اختر فئتك','الدخول','الأشواط السبعة','دورك عند الحجر','ركعتا الطواف خلف المقام','الخروج','العودة'];ok(JSON.stringify(r.m.titles)===JSON.stringify(need),'step order: category, entry, seven laps, turn, two rak\'ahs, exit, return');
ok(r.m.txt.includes('الخارجية')&&r.w.txt.includes('الوسطى')&&r.k.txt.includes('الأقرب إلى الكعبة'),'each group is sent to its own ring (children closest, then women, then men)');
ok(r.w.txt.includes('ادخلي')&&r.w.txt.includes('اخرجي')&&!r.w.txt.includes('اخرج من مخرج'),'women\'s steps are addressed to a woman');
for(const g of ['m','w','e'])ok(r[g].txt.includes('عكس عقارب الساعة')&&r[g].txt.includes('عن يسار')&&r[g].txt.includes('خارج الحِجر'),`${g}: anticlockwise, Kaaba on the left, outside the Hijr`);
ok(r.k.txt.includes('دون السابعة')&&r.k.txt.includes('مشرف')&&r.k.txt.includes('سوار'),'children: under seven stay with a parent, supervisor, wristband');
ok(r.e.sex===false&&r.m.sex===true&&r.e.txt.includes('الدور الأول'),'elderly/wheelchair: first-floor route, and asks whose turn to follow');
for(const g of ['m','w','k'])ok(r.sched[g]==='ok',`${g}: Stone periods listed match the weekly schedule ${r.sched[g]}`);
ok(r.m.turns===3&&r.w.turns===3&&r.k.turns===1,'men and women see 3 periods today, children 1');
ok(r.eW,'elderly following the women\'s turn sees the women\'s periods');
ok(r.nowM,'during a men period the journey says it is the men\'s turn now');ok(r.notNowM,'outside it, it does not');
ok(r.pray,'at prayer time the journey says entry is paused');
ok(r.mapBtn,'"on the map" buttons move the map to the right level');
ok(r.saved,'the chosen group is remembered on this device');
ok(r.links>=6&&r.badLinks===0,`all ${r.links} source links are https with text`);
ok(r.rev,'the open fiqh question is marked "needs a scholar\'s review"');
ok(r.safe.includes('لا يطوف طفل وحده')&&r.safe.includes('سوار برقم الأهل')&&r.safe.includes('حاجز ومخرج طوارئ')&&r.safe.includes('كبار السن وذوو الكراسي مع مرافقيهم لهم مسار مستقل في الأدوار العليا'),'original safety and wheelchair sentences are kept');
ok(errs.length===0,'no script errors '+errs);
// shots
for(const g of ['m','w','k','e'])for(const sc of ['light','dark']){await p.emulateMedia({colorScheme:sc});await p.evaluate(g=>{document.querySelector(`#jr .who [data-g="${g}"]`).click()},g);const el=await p.$('#jr');await el.screenshot({path:`/tmp/tawaf/j_${g}_${sc}.png`})}
await p.emulateMedia({colorScheme:'light'});const el=await p.$('#safe');await el.screenshot({path:'/tmp/tawaf/safe_light.png'});
await b.close();console.log(`\n${pass} PASS, ${fail} FAIL`)})().catch(e=>{console.error(e);process.exit(1)});
