// Stage-2 tests for the zoom map. Needs: npm i @sparticuz/chromium playwright-core. Serve the repo root, then: node tawaf/dev/test-map.js http://127.0.0.1:8765/tawaf/
const chromium=require('@sparticuz/chromium').default||require('@sparticuz/chromium');const {chromium:pw}=require('playwright-core');
let pass=0,fail=0;const ok=(c,m)=>{c?pass++:fail++;console.log((c?'PASS ':'FAIL ')+m)};
(async()=>{const b=await pw.launch({executablePath:await chromium.executablePath(),args:chromium.args});
for(const [w,h] of [[360,780],[412,915],[1280,800]])for(const sc of ['light','dark']){
 const c=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:2,isMobile:w<500,hasTouch:w<500,colorScheme:sc});const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto(process.argv[2],{waitUntil:'load'});await p.waitForTimeout(300);
 for(let l=1;l<=4;l++){const r=await p.evaluate(async l=>{TZ.go(l,1);await new Promise(r=>setTimeout(r,450));const Z=document.getElementById('zm'),zb=Z.getBoundingClientRect();
   const vis=[...Z.querySelectorAll('text')].filter(t=>getComputedStyle(t).opacity==='1'&&t.textContent.trim());
   const bb=vis.map(t=>{const q=t.getBoundingClientRect(),m=(q.top+q.bottom)/2,hh=(q.bottom-q.top)/4;return{s:t.textContent,l:q.left,r:q.right,t:m-hh,b:m+hh,T:q.top,B:q.bottom}});
   const clip=bb.filter(q=>q.l<zb.left-1||q.r>zb.right+1||q.t-(q.b-q.t)*.6<zb.top-1||q.b+(q.b-q.t)*.6>zb.bottom+1).map(q=>q.s);
   const ov=[];for(let i=0;i<bb.length;i++)for(let j=i+1;j<bb.length;j++){const a=bb[i],c=bb[j],x=Math.min(a.r,c.r)-Math.max(a.l,c.l),y=Math.min(a.b,c.b)-Math.max(a.t,c.t);if(x>3&&y>3)ov.push(a.s+' / '+c.s)}
   const sizes=bb.map(q=>(q.B-q.T)/1.7);return{n:bb.length,clip,ov,minH:Math.min(...sizes),vb:Z.getAttribute('viewBox'),cap:document.getElementById('zc').textContent.slice(0,20),pressed:document.querySelector('#zl [aria-pressed=true]').dataset.z,sw:document.documentElement.scrollWidth,cw:document.documentElement.clientWidth}},l);
  const tag=`${w}px ${sc} level ${l}`;
  ok(r.clip.length===0,`${tag}: no label cut off at the map edge ${r.clip.join(',')}`);
  ok(r.ov.length===0,`${tag}: no two labels overlap ${r.ov.join(' | ')}`);
  ok(r.minH>=11,`${tag}: smallest label is ${r.minH.toFixed(1)}px tall (at least 11)`);
  ok(r.pressed==l&&r.vb===TZL(l),`${tag}: button and view match the level`);
  ok(r.sw<=r.cw,`${tag}: no sideways scroll`);
 }
 ok(errs.length===0,`${w}px ${sc}: no script errors ${errs}`);await c.close()}
function TZL(l){return ({1:'-240.00 -240.00 480.00 480.00',2:'-66.00 -66.00 132.00 132.00',3:'1.00 -21.50 50.00 50.00',4:'24.70 -3.70 7.00 7.00'})[l]}
// behaviour
const c=await b.newContext({viewport:{width:412,height:915},isMobile:true,hasTouch:true});const p=await c.newPage();await p.goto(process.argv[2],{waitUntil:'load'});
const g=await p.evaluate(async()=>{const o={};TZ.go(1,1);const Z=document.getElementById('zm');Z.dispatchEvent(new MouseEvent('click',{bubbles:true}));await new Promise(r=>setTimeout(r,1000));o.tap=TZ.level;o.vbAfterAnim=Z.getAttribute('viewBox');
 for(let i=0;i<5;i++){Z.dispatchEvent(new MouseEvent('click',{bubbles:true}));await new Promise(r=>setTimeout(r,900))}o.maxL=TZ.level;
 const A=(p)=>Math.atan2(-p[1],p[0])*180/Math.PI,d=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
 o.bsA=A(TZ.BS);o.ymA=A(TZ.YM);o.lvA=A(TZ.LV);o.wsA=A(TZ.WS);o.door=d(TZ.BS,TZ.LV);o.side=d(TZ.BS,TZ.YM);o.mqA=TZ.MQa;o.mqR=TZ.MQr;
 // Hijr: furthest point of its curve from the Kaaba centre
 const path=[...Z.querySelectorAll('path')].find(q=>/e7e1d2/.test(q.getAttribute('fill')||''));let mx=0;const L=path.getTotalLength();for(let i=0;i<=200;i++){const q=path.getPointAtLength(L*i/200);mx=Math.max(mx,Math.hypot(q.x,q.y));const a=Math.atan2(-q.y,q.x)*180/Math.PI;if(i===100)o.hijrA=a}o.hijrR=mx;o.kIn=TZ.RG.k[0];
 o.names=['الحجر الأسود','الركن اليماني','الحِجر','مقام إبراهيم','مداخل','المخارج','ممر الحجر','خط الحجر','دخول الأطفال','خروج النساء','المسعى','باب الملك','الأدوار العليا'].filter(n=>![...Z.querySelectorAll('text')].some(t=>t.textContent.includes(n)));
 o.ccw=[...Z.querySelectorAll('animateTransform')].every(a=>a.getAttribute('to').startsWith('-360'));o.nAnim=Z.querySelectorAll('animateTransform').length;
 // live state: find a men period and a prayer time today
 const day=Math.floor(Date.UTC(2026,11,29)/864e5),tm=document.getElementById('tm');const lane=()=>document.querySelector('#zlane path').getAttribute('stroke');
 for(const [g,col] of [['m','var(--m)'],['w','var(--w)'],['k','var(--k)']]){let m=-1;for(let x=0;x<1440;x+=5){const s=T.state(day,x);if(s.g===g&&!s.pray&&s.d===day){m=x;break}}
  if(m<0){o['lane_'+g]='none today';continue}tm.value=m;tm.dispatchEvent(new Event('input'));o['lane_'+g]=lane()===col&&document.getElementById('zlane').textContent.includes(['الرجال','النساء','الأطفال'][['m','w','k'].indexOf(g)])}
 let pm=-1;for(let x=0;x<1440;x+=5){if(T.state(day,x).pray&&T.state(day,x+5).pray&&T.state(day,x).d===day){pm=x;break}}tm.value=pm;tm.dispatchEvent(new Event('input'));
 o.prayLane=lane()==='var(--soft)'&&document.getElementById('zlane').textContent.includes('متوقف');o.paused=Z.animationsPaused();
 tm.value=pm+120;tm.dispatchEvent(new Event('input'));o.resumed=!Z.animationsPaused();return o});
console.log('tap',g.tap,g.vbAfterAnim);ok(g.tap===2&&g.vbAfterAnim==='-66.00 -66.00 132.00 132.00','tapping the map at level 1 zooms smoothly to level 2');
ok(g.maxL===4,'tapping keeps zooming in and stops at level 4');
ok(Math.abs(g.bsA)<1,`Black Stone corner points east (${g.bsA.toFixed(1)}°)`);
ok(g.ymA<-60&&g.ymA>-110,`Yamani corner is to the south (${g.ymA.toFixed(1)}°)`);
ok(g.lvA>60&&g.lvA<110,`door wall runs from the Black Stone northward (${g.lvA.toFixed(1)}°)`);
ok(Math.abs(g.door-11.9)<.05&&Math.abs(g.side-10.1)<.05,`door wall ${g.door.toFixed(2)} m, Black Stone to Yamani ${g.side.toFixed(2)} m (sources: 11.68 and 10.18)`);
ok(g.hijrA>100&&g.hijrA<170,`Hijr bulges to the north-west (${g.hijrA.toFixed(0)}°)`);
ok(g.hijrR<g.kIn,`children ring (from ${g.kIn} m) passes outside the Hijr (reaches ${g.hijrR.toFixed(1)} m)`);
ok(g.mqA>20&&g.mqA<70,`Maqam in front of the door, north-east (${g.mqA.toFixed(0)}°, ${g.mqR.toFixed(1)} m from the centre)`);
ok(g.names.length===0,`all names are on the map ${g.names}`);
ok(g.ccw&&g.nAnim===3,'crowd in all three rings turns anticlockwise');
for(const k of ['m','w','k'])ok(g['lane_'+k]===true,`Stone lane shows the group whose turn it is: ${k} → ${g['lane_'+k]}`);
ok(g.prayLane&&g.paused,'at prayer the lane shows paused and the crowd stops');
ok(g.resumed,'after prayer the crowd moves again');
await b.close();console.log(`\n${pass} PASS, ${fail} FAIL`)})().catch(e=>{console.error(e);process.exit(1)});
