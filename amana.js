// سلسلة الأمانة: غرض ينتقل من بيت إلى بيت بطريقتين، مع عدد الأيدي والوقت والأختام.
// The trust chain: an item travels hand to hand, or up and down the sevenfold centres.
{
const $=i=>document.getElementById(i),S3=Math.sqrt(3),KR=1/3*.955;
// افتراضات تصميم: بيت كل 20 مترًا، ودقيقة لكل يد، وسرعة الناقل حسب المستوى
const SP=20,HAND=1,SPEED=lv=>lv<=3?5:lv===4?15:40;// كم/ساعة: مشي، دراجة، عربة
const RM=lv=>SP/(S3/3)/Math.pow(KR,lv-1);// نصف قطر الخلية بالمتر
const AM=window.AM={on:0,playing:0,a:null,b:null,res:null,mode:null,t:0};
const m=()=>window.__m;
const fitView=n=>{const M=m(),W=innerWidth,H=innerHeight;if(W>=900){const side=460,avail=H-110,r=Math.min((W-side)*.46,avail/1.8);return M.to(n,1.4,r,100+avail/2,side+(W-side)/2)}const ph=$('am').firstElementChild.offsetHeight||300,top=100,avail=Math.max(160,H-ph-top-20),r=Math.min(W*.46,avail/1.8);M.to(n,1.4,r,top+avail/2)};
const pos=(n,anc)=>{let x=0,y=0;while(n!==anc){x=n.x+n.r*x;y=n.y+n.r*y;n=n.parent}return[x,y]};
const anc=n=>{const a=[];while(n){a.push(n);n=n.parent}return a};
function lca(a,b){const s=new Set(anc(a));let n=b;while(!s.has(n))n=n.parent;return n}
const centreName=n=>T(({1:'مركز الجيرة',2:'مركز الحارة',3:'مركز الحي',4:'مركز المدينة',5:'مركز الإقليم',6:'مركز الدولة',7:'مركز الاتحاد'})[n.lv],({1:'Circle centre',2:'Quarter centre',3:'Neighbourhood centre',4:'City centre',5:'Region centre',6:'State centre',7:'Union centre'})[n.lv])+' · '+m().title(n);
const fmtT=min=>min<90?Math.round(min).toLocaleString('en')+T(' دقيقة',' min'):min<60*48?(min/60).toFixed(min<600?1:0)+T(' ساعة',' hours'):Math.round(min/1440).toLocaleString('en')+T(' يومًا',' days');
const yd=n=>LANG==='en'?n.toLocaleString('en')+(n===1?' hand':' hands'):n===1?'يد واحدة':n===2?'يدان':n<=10?n+' أيدٍ':n.toLocaleString('en')+' يدًا';
const fmtD=mt=>mt<1000?Math.round(mt).toLocaleString('en')+T(' مترًا',' m'):(mt/1000).toFixed(mt<1e4?2:1)+T(' كم',' km');
function compute(){const a=AM.a,b=AM.b,L=lca(a,b),R=RM(L.lv),pa=pos(a,L),pb=pos(b,L),d=Math.hypot(pa[0]-pb[0],pa[1]-pb[1])*R;
 const h1=Math.max(1,Math.round(d/SP));
 // السلسلة: صعود من بيت المرسل إلى مراكز آبائه حتى السلف المشترك، ثم نزول إلى بيت المستلم
 const up=anc(a).slice(1,anc(a).indexOf(L)+1),dn=anc(b).slice(1,anc(b).indexOf(L)).reverse();
 const pts=[{n:a,name:()=>T('بيت المرسل · ','Sender\'s house · ')+m().title(a)},...up.map(n=>({n,name:()=>centreName(n)})),...dn.map(n=>({n,name:()=>centreName(n)})),{n:b,name:()=>T('باب المستلم · ','Receiver\'s door · ')+m().title(b)}];
 // مركز كل خلية هو موضعها؛ نحذف النقاط المتطابقة
 const P=[];for(const q of pts){const p=pos(q.n,L);const last=P[P.length-1];if(last&&Math.hypot(last.p[0]-p[0],last.p[1]-p[1])<1e-9)continue;P.push({...q,p,lv:q.n.lv})}
 let tm=0;const st=[{name:P[0].name,t:0}];for(let i=1;i<P.length;i++){const lv=Math.max(P[i-1].lv,P[i].lv),km=Math.hypot(P[i].p[0]-P[i-1].p[0],P[i].p[1]-P[i-1].p[1])*R/1000;tm+=km/SPEED(lv)*60+HAND;st.push({name:P[i].name,t:tm})}
 AM.res={L,d,h1,t1:h1*HAND,P,h2:P.length-1,t2:tm,st};AM.mode=null;AM.playing=0;$('amC').textContent='';show()}
function show(){const r=AM.res;if(!r){$('amS').textContent=AM.a?T('المس بيت المستلم.','Touch the receiver\'s house.'):T('المس بيت المرسل، أو اختر «طرفا الدولة».','Touch the sender\'s house, or choose "Two ends of the state".');$('amR').hidden=true;return}
 $('amS').textContent=T('المسافة بين البيتين ','Distance between the houses: ')+fmtD(r.d)+'.';$('amR').hidden=false;
 $('am1').innerHTML=T(`<b>من يد إلى يد:</b> ${yd(r.h1)}، ونحو ${fmtT(r.t1)}.`,`<b>Hand to hand:</b> ${yd(r.h1)}, about ${fmtT(r.t1)}.`);
 $('am2').innerHTML=T(`<b>السلسلة السباعية:</b> ${yd(r.h2)}، ونحو ${fmtT(r.t2)}.`,`<b>The sevenfold chain:</b> ${yd(r.h2)}, about ${fmtT(r.t2)}.`);
 $('amW').textContent=r.d<=2*RM(3)?T('المسافة داخل حي أو قريبة منه، فاليد إلى اليد تكفي.','The distance is within a neighbourhood or close to it, so hand to hand is enough.'):T('المسافة بعيدة، فالسلسلة السباعية أسرع بكثير.','The distance is long, so the sevenfold chain is much faster.');stamps()}
function stamps(){const r=AM.res;if(!r||!AM.mode){$('amT').innerHTML='';return}
 if(AM.mode===2){const k=Math.round(AM.t*(r.st.length-1));$('amT').innerHTML=r.st.slice(0,k+1).map(s=>`<li><b>${T('ختم','Stamp')}</b> ${s.name()} <span>${T('بعد','after')} ${fmtT(s.t)}</span></li>`).join('')}
 else{const k=Math.round(AM.t*r.h1);const L=[1,2,3].filter(i=>i<=k).map(i=>`<li><b>${T('ختم','Stamp')} ${i}</b> ${T('جار رقم','neighbour')} ${i} <span>${T('بعد','after')} ${fmtT(i*HAND)}</span></li>`);if(k>4)L.push(`<li>… ${(k-4).toLocaleString('en')} ${T(k-4<=10?'أختام أخرى':'ختمًا آخر','more stamps')} …</li>`);if(k>3)L.push(`<li><b>${T('ختم','Stamp')} ${k.toLocaleString('en')}</b> ${k===r.h1?T('باب المستلم','the receiver\'s door'):T('اليد التي تحمله الآن','the hand holding it now')} <span>${T('بعد','after')} ${fmtT(k*HAND)}</span></li>`);$('amT').innerHTML=L.join('')}
 $('amT').scrollTop=1e5}
// أعمق بيت تحت نقطة على الشاشة
function houseAt(px,py){const M=m();let f=M.focus();if(f.n.lv>=8)return null;let n=f.n,x=f.x,y=f.y,r=f.r;while(n.lv>0){const ks=M.kids(n);let best=null,bd=1e18;for(const k of ks){const X=x+k.x*r,Y=y+k.y*r,d=Math.hypot(X-px,Y-py);if(d<bd){bd=d;best=[k,X,Y,k.r*r]}}[n,x,y,r]=best}return n}
AM.tap=(px,py)=>{const h=houseAt(px,py);if(!h)return true;if(!AM.a||AM.res){AM.a=h;AM.b=null;AM.res=null;AM.mode=null}else{AM.b=h;compute()}show();m().ask();return true};
function ends(){const M=m();let s=M.focus().n;while(s.lv<6&&s.parent)s=s.parent;if(s.lv>6)s=M.kids(M.kids(M.root)[0])[0];const go=p=>{let n=s,j=0;while(n.lv>0)n=M.kids(n)[p[j++%p.length]];return n};AM.a=go([2,3]);AM.b=go([5,6]);compute();fitView(s);AM.mode=null;stamps()}
function play(k){const r=AM.res;if(!r)return;AM.mode=k;AM.t=0;AM.playing=1;const t0=performance.now(),dur=7000;const M=m();fitView(r.L);
 const step=t=>{if(!AM.playing||AM.mode!==k)return;AM.t=Math.min(1,(t-t0-900)/dur);if(AM.t<0)AM.t=0;stamps();const H=k===1?r.h1:r.h2,TT=k===1?r.t1:r.t2;$('amC').textContent=T('الأيدي: ','Hands: ')+Math.round(AM.t*H).toLocaleString('en')+T(' من ',' of ')+H.toLocaleString('en')+T(' · الوقت: ',' · Time: ')+fmtT(AM.t*TT);if(AM.t<1)requestAnimationFrame(step);else{AM.playing=0;M.ask()}};requestAnimationFrame(step)}
// الرسم فوق اللوحة
const scr=n=>{const q=m().screenOf(n);return[q.x,q.y]};
function pin(g,x,y,t,k){g.beginPath();g.arc(x,y,9,0,Math.PI*2);g.fillStyle=k;g.fill();g.lineWidth=3;g.strokeStyle='#1a1630';g.stroke();g.font='700 14px Alexandria,Tahoma,sans-serif';g.textAlign='center';g.textBaseline='bottom';const w=g.measureText(t).width+14;g.fillStyle='#ffffff';g.beginPath();g.roundRect(x-w/2,y-38,w,24,12);g.fill();g.lineWidth=1.5;g.stroke();g.fillStyle='#1a1630';g.fillText(t,x,y-18)}
function parcel(g,x,y){g.save();g.translate(x,y);g.fillStyle='#ffc53d';g.strokeStyle='#1a1630';g.lineWidth=2.5;g.beginPath();g.roundRect(-11,-9,22,18,3);g.fill();g.stroke();g.beginPath();g.moveTo(0,-9);g.lineTo(0,9);g.moveTo(-11,0);g.lineTo(11,0);g.stroke();g.restore()}
const along=(pts,t)=>{const L=[];let s=0;for(let i=1;i<pts.length;i++){const d=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);L.push(d);s+=d}let q=t*s;for(let i=1;i<pts.length;i++){if(q<=L[i-1]||i===pts.length-1){const u=L[i-1]?Math.min(1,q/L[i-1]):1;return[pts[i-1][0]+(pts[i][0]-pts[i-1][0])*u,pts[i-1][1]+(pts[i][1]-pts[i-1][1])*u]}q-=L[i-1]}return pts[pts.length-1]};
AM.draw=(g,W,H)=>{const r=AM.res;g.save();
 if(r){const A=scr(AM.a),B=scr(AM.b);
  // الطريقة الأولى: خط متقطع مستقيم
  g.setLineDash([6,7]);g.lineWidth=AM.mode===1?4:2.5;g.strokeStyle=AM.mode===2?'#1a163055':'#1a1630';g.beginPath();g.moveTo(...A);g.lineTo(...B);g.stroke();g.setLineDash([]);
  // الطريقة الثانية: صعود ونزول عبر المراكز
  const C=r.P.map(q=>scr(q.n));g.lineWidth=AM.mode===2?6:3.5;g.strokeStyle=AM.mode===1?'#ffc53d88':'#e0a000';g.beginPath();C.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.stroke();
  const k2=AM.mode===2?Math.round(AM.t*(C.length-1)):-1;C.forEach((p,i)=>{if(!i||i===C.length-1)return;g.beginPath();g.arc(p[0],p[1],7,0,Math.PI*2);g.fillStyle=i<=k2?'#19b5a5':'#ffffff';g.fill();g.lineWidth=2.5;g.strokeStyle='#1a1630';g.stroke()});
  pin(g,...A,T('المرسل','Sender'),'#5fbf5a');pin(g,...B,T('المستلم','Receiver'),'#ef4466');
  if(AM.mode){const p=AM.mode===1?[A[0]+(B[0]-A[0])*AM.t,A[1]+(B[1]-A[1])*AM.t]:along(C,AM.t);parcel(g,...p)}}
 else if(AM.a){const A=scr(AM.a);pin(g,...A,T('المرسل','Sender'),'#5fbf5a')}
 g.restore()};
function open_(v){AM.on=v;AM.playing=0;$('am').hidden=!v;$('bar').hidden=v;$('amB').setAttribute('aria-pressed',v);if(v){const M=m();let f=M.focus().n;if(f.lv<3)while(f.lv<6)f=f.parent;if(f.lv>6)f=M.kids(M.kids(M.root)[0])[0];show();setTimeout(()=>fitView(f),30)}m().ask()}
$('amB').onclick=()=>open_(!AM.on);$('amX').onclick=()=>open_(0);$('amE').onclick=ends;$('amP1').onclick=()=>play(1);$('amP2').onclick=()=>play(2);
const ex=()=>{$('amEx').textContent=T('مثال: على 1,000 كم، وبيت كل 20 مترًا، ودقيقة لكل يد، تحتاج اليد إلى اليد '+(1e6/SP).toLocaleString('en')+' يد، ونحو '+Math.round(1e6/SP*HAND/1440)+' يومًا. لذلك تُستعمل داخل الحي، وتُستعمل السلسلة السباعية للبعيد.','Example: over 1,000 km, with a house every 20 metres and one minute per hand, hand to hand needs '+(1e6/SP).toLocaleString('en')+' hands and about '+Math.round(1e6/SP*HAND/1440)+' days. So it is used inside a neighbourhood, and the sevenfold chain for long distances.')};ex();addEventListener('mlang',()=>{ex();show()});
}
