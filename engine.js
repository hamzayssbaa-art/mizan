// زووم سداسي: كل خلية سبع خلايا، واحدة في الوسط وست حولها، بنصف القطر الثلث.
// منطق الكاميرا مأخوذ من لوحة النقطة (Nuqta, zoom-board/board/board.js) ومعدّل للسداسي.
{
const $=i=>document.getElementById(i),cv=$('cv'),cx=cv.getContext('2d'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let W,H,D;
const S3=Math.sqrt(3),K=1/3;
// مواضع الأبناء السبعة داخل سداسي مسطح الرأس نصف قطره 1
const KID=[[0,0],...[0,1,2,3,4,5].map(i=>{const a=(30+60*i)*Math.PI/180;return[Math.cos(a)*S3/3,Math.sin(a)*S3/3]})];
const hexPath=(g,x,y,r)=>{g.beginPath();for(let i=0;i<6;i++){const a=i*Math.PI/3;i?g.lineTo(x+r*Math.cos(a),y+r*Math.sin(a)):g.moveTo(x+r,y)}g.closePath()};
const inHex=(px,py,x,y,r)=>{const dx=Math.abs(px-x)/r,dy=Math.abs(py-y)/r;return dy<=S3/2&&S3*dx+dy<=S3};
/* ---------- الشجرة: تُولَّد عند الاقتراب فقط ---------- */
function node(id,lv,parent,i,seed,bio){const n={id,lv,parent,i,seed,bio,kids:null};if(lv===0){const a=BIO[bio][2];n.style=a[seed%a.length]}return n}
function kids(n){if(n.kids||n.lv===0)return n.kids||[];if(n.lv===8){const u=node('U',7,n,0,7,0);u.x=0;u.y=0;u.r=GLOBE.R;return n.kids=[u]}
 const r=rng(hsh(n.id));return n.kids=KID.map(([x,y],i)=>{const k=node(n.id+'.'+i,n.lv-1,n,i,Math.floor(r()*1e9),n.lv===7?i:n.bio);k.x=x;k.y=y;k.r=K*.955;return k})}
const root=node('E',8,null,0,8,0);
const SA=['أور','نار','سِد','لي','زُه','رو','تام','هِل','ميد','قاف','شَم','يار'],SB=['ان','ين','ار','ول','يس','ادا','ون','يل'];
const EA=['Or','Nar','Sid','Li','Zuh','Ro','Tam','Hil','Mid','Qaf','Sham','Yar'],EB=['an','in','ar','ul','is','ada','on','il'];
const nm=n=>{const r=rng(n.seed^77),i=Math.floor(r()*12),j=Math.floor(r()*8);return LANG==='en'?EA[i]+EB[j]:SA[i]+SB[j]};
const up=(n,lv)=>{while(n&&n.lv<lv)n=n.parent;return n&&n.lv===lv?n:null};
// رقم البيت داخل الحي (1..343) ورقم الحارة
const path=n=>{const a=[];while(n.parent){a.unshift(n.i);n=n.parent}return a};
function title(n){const p=path(n),L=p.length;switch(n.lv){case 8:return T('الأرض','The Earth');case 7:return T('اتحاد الميزان','Al-Mizan Union');case 6:return T('دولة '+BIO[n.bio][0],'State of the '+tr(BIO[n.bio][0]));case 5:return T('إقليم ','Region ')+nm(n);case 4:return T('مدينة ','City of ')+nm(n);case 3:return T('حي ',nm(n)+' ')+T(nm(n),'Neighbourhood');case 2:return T('الحارة ','Quarter ')+(p[L-1]+1);case 1:return T('جيرة '+(p[L-1]+1)+' في الحارة '+(p[L-2]+1),'Circle '+(p[L-1]+1)+', Quarter '+(p[L-2]+1))}return T('البيت ','House ')+(p[L-3]*49+p[L-2]*7+p[L-1]+1)}
/* ---------- الكاميرا ---------- */
let cur=root,V={x:0,y:0,r:1},dirty=1,moved=0,crisp=0,lens=0,selS=-1,inside=0;
const ask=()=>{dirty=1},fit=()=>Math.hypot(W,H)/2*1.03,rootMin=()=>Math.min(W*.44,(H-230)*.48),Y0=()=>Math.max(H*.4,(H-200)/2+40);
const covers=(x,y,r)=>{for(const a of[0,W])for(const b of[0,H])if(!inHex(a,b,x,y,r))return false;return true};
function settle(){for(let g=0;g<20&&!covers(V.x,V.y,V.r)&&cur.parent;g++){const n=cur,p=n.parent,r=V.r/n.r;V={x:V.x-n.x*r,y:V.y-n.y*r,r};cur=p}
 if(!cur.parent){const m=rootMin();if(V.r<m){V.r=m}const lim=V.r*.6;V.x=Math.min(W/2+lim,Math.max(W/2-lim,V.x));V.y=Math.min(H/2+lim,Math.max(H/2-lim,V.y))}
 for(let g=0;g<20;g++){let hit=null;for(const k of kids(cur)){const x=V.x+k.x*V.r,y=V.y+k.y*V.r,r=k.r*V.r;if(covers(x,y,r)){hit=k;V={x,y,r};break}}if(!hit)break;cur=hit}
 if(cur.lv===0&&V.r>fit()*3.2){const f=fit()*3.2/V.r;V={x:W/2+(V.x-W/2)*f,y:H/2+(V.y-H/2)*f,r:fit()*3.2}}}
// العالم الذي يملأ وسط الشاشة
function focus(){let n=cur,x=V.x,y=V.y,r=V.r;for(let g=0;g<9;g++){const k=kids(n).find(k=>{const X=x+k.x*r,Y=y+k.y*r,q=k.r*r;return q>Math.min(W,H)*.42&&inHex(W/2,H*.45,X,Y,q)});if(!k)break;x+=k.x*r;y+=k.y*r;r*=k.r;n=k}return{n,x,y,r}}
/* ---------- الرسم ---------- */
const BM=new Map;let budget=0,late=0;
function bmp(key,sz,draw){let b=BM.get(key);if(b){BM.delete(key);BM.set(key,b);return b}if(budget<=0){late=1;return null}budget--;b=document.createElement('canvas');b.width=b.height=sz;const g=b.getContext('2d');g.scale(sz/2,sz/2);g.translate(1,1);hexPath(g,0,0,1);g.clip();c=g;draw();BM.set(key,b);const cap={128:48,512:10,1024:2};for(const z of[128,512,1024]){const ks=[...BM.keys()].filter(k=>k.endsWith('|'+z));while(ks.length>cap[z])BM.delete(ks.shift())}return b}
const LAND=['#fff3dc','#f3f9e8','#e9f6dc','#fbf3e2'];
function gaps(x,y,r){// زوايا السداسي: ممرات خضراء
 if(r<90)return;for(let i=0;i<6;i++){const a=i*Math.PI/3,gx=x+Math.cos(a)*r*.86,gy=y+Math.sin(a)*r*.86,q=r*.045;cx.fillStyle='#7ccf6a';cx.beginPath();cx.arc(gx,gy,q,0,TAU);cx.fill();cx.fillStyle='#4aa84a';cx.beginPath();cx.arc(gx-q*.9,gy+q*.5,q*.7,0,TAU);cx.arc(gx+q*.9,gy+q*.4,q*.6,0,TAU);cx.fill()}}
function drawHouse(n,x,y,r){const s=r*D;
 if(s<26){hexPath(cx,x,y,r);cx.fillStyle=roofC[n.style];cx.fill();if(r>4){cx.lineWidth=Math.max(.6,r*.06);cx.strokeStyle='#ffffff';cx.stroke()}return}
 const sz=s<110?128:s<420?512:1024,b=bmp('h'+n.style+'|'+(n.seed%5)+'|'+sz,sz,()=>{R=rng(n.seed);paintHouse({style:n.style,seed:n.seed%5+1})});
 if(b)cx.drawImage(b,x-r,y-r,r*2,r*2);else{hexPath(cx,x,y,r);cx.fillStyle=roofC[n.style];cx.fill()}
 const t=n!==FH?0:Math.min(1,Math.max(0,(r/Math.min(W,H)-.44)/.1));if(t>0){cx.save();hexPath(cx,x,y,r);cx.clip();cx.globalAlpha=t;cx.translate(x,y);cx.scale(r,r);c=cx;paintInside(n);cx.restore()}
 hexPath(cx,x,y,r);cx.lineWidth=Math.max(1,Math.min(4,r*.02));cx.strokeStyle='#1a1630';cx.stroke()}
let GB=null;const ground=n=>n.lv>=3?BIO[n.bio][1]:LAND[n.lv%4];
// صورة مصغرة لعالم بعيد: تُرسم مرة وتُعاد
const MIXC=BIO.map(b=>{const k=b[2].map(i=>hx(roofC[i]));return'#'+[0,1,2].map(j=>Math.round(k.reduce((a,c)=>a+c[j],0)/k.length).toString(16).padStart(2,'0')).join('')});
function tdraw(g,n,x,y,r){if(r<.7)return;if(n.lv>=1&&r<6){if(n.lv>1){hexPath(g,x,y,r);g.fillStyle=ground(n);g.fill()}hexPath(g,x,y,r*(n.lv>1?.62:.9));g.fillStyle=MIXC[n.bio];g.fill();return}if(n.lv===0){hexPath(g,x,y,r);g.fillStyle=roofC[n.style];g.fill();return}hexPath(g,x,y,r);g.fillStyle=ground(n);g.fill();if(r>14){g.lineWidth=Math.max(.5,r*.01);g.strokeStyle='#c9b98f';g.stroke()}if(r>2.2)for(const k of kids(n))tdraw(g,k,x+k.x*r,y+k.y*r,k.r*r)}
function tex(n,px){const sz=px<70?128:256;if(!POOL[sz])POOL[sz]=[];return bmp2('t'+n.id+'|'+sz,sz,g=>{g.setTransform(1,0,0,1,0,0);tdraw(g,n,sz/2,sz/2,sz/2-1)})}
const TX=new Map,POOL={};function bmp2(key,sz,draw){let b=TX.get(key);if(b){TX.delete(key);TX.set(key,b);return b}if(budget<=0){late=1;return null}budget--;b=(POOL[sz]||(POOL[sz]=[])).pop();if(b){const g=b.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,sz,sz)}else{b=document.createElement('canvas');b.width=b.height=sz}draw(b.getContext('2d'));TX.set(key,b);if(TX.size>80){const k=TX.keys().next().value,o=TX.get(k);TX.delete(k);if(o.width<512)(POOL[o.width]||(POOL[o.width]=[])).push(o)}return b}
function decor(n,x,y,r){if(r<90||n.lv<3)return gaps(x,y,r);const b=n.bio,q=r*.06;for(let i=0;i<6;i++){const a=i*Math.PI/3,gx=x+Math.cos(a)*r*.86,gy=y+Math.sin(a)*r*.86;cx.save();cx.translate(gx,gy);cx.scale(q,q);c=cx;BIOD[b]();cx.restore()}}
const BIOD=[()=>{pl([[-1.4,.8],[-.3,-1],[.3,0],[.7,-.5],[1.5,.8]],'#9aa3b0',.06);pl([[-.55,-.6],[-.3,-1],[-.05,-.6]],'#ffffff')},
 ()=>{ln([[0,1],[.1,-.6]],.22,'#8a5a30');for(let i=0;i<5;i++){const a=-Math.PI/2+(i-2)*.6;sm([[.1,-.6],[.1+Math.cos(a)*.6,-.6+Math.sin(a)*.6-.2],[.1+Math.cos(a)*1.1,-.6+Math.sin(a)*1.1+.2]],null,.18,1,'#3fae5a')}},
 ()=>{sm([[-1.5,-.4],[-.5,-.1],[.3,-.5],[1.5,-.1]],null,.35,1,'#3d9df0');sm([[-1.5,.4],[-.5,.7],[.3,.3],[1.5,.7]],null,.35,1,'#7cc7ee')},
 ()=>{ci(0,0,1.1,'#7cc7ee',.06);sm([[-.7,0],[-.35,-.3],[0,0],[.35,-.3],[.7,0]],null,.14,1,'#ffffff')},
 ()=>{pine(-.4,1,1.8,'#2f7a4a');pine(.5,1,1.5,'#3a8a52')},
 ()=>{for(let i=-2;i<=2;i++){ln([[i*.3,1],[i*.3+.05,-.4]],.1,'#c9a23a');el(i*.3+.05,-.55,.1,.25,'#e8c36a')}},
 ()=>{pine(0,1,1.9,'#2f6a5a','#ffffff');ci(.9,-.6,.15,'#ffffff');ci(-.9,-.3,.12,'#ffffff')}];
function drawN(n,x,y,r,dp){if(x+r<0||y+r<0||x-r>W||y-r>H)return;if(r<1.2)return;
 if(n.lv===8){{let gb=GB;if(!gb){gb=GB=document.createElement('canvas');gb.width=gb.height=1100;const g=gb.getContext('2d');g.translate(550,550);g.scale(520,520);paintGlobe(g)}{const k=r/520,X0=x-550*k,Y0_=y-550*k,sx=Math.max(0,-X0/k),sy=Math.max(0,-Y0_/k),ex=Math.min(1100,(W-X0)/k),ey=Math.min(1100,(H-Y0_)/k);if(ex>sx&&ey>sy)cx.drawImage(gb,sx,sy,ex-sx,ey-sy,X0+sx*k,Y0_+sy*k,(ex-sx)*k,(ey-sy)*k)}}const u=kids(n)[0],q=u.r*r;if(q>26){if(q*D<760){const t=bmp2('U|512',512,g=>{g.setTransform(1,0,0,1,0,0);tdraw(g,u,256,256,255)});if(t)cx.drawImage(t,x-q,y-q,q*2,q*2)}else drawN(u,x,y,q,dp+1)}return}
 if(n.lv===0)return drawHouse(n,x,y,r);
 if(r*D<170){const t=tex(n,r*D);if(t)cx.drawImage(t,x-r,y-r,r*2,r*2);else{hexPath(cx,x,y,r);cx.fillStyle=ground(n);cx.fill()}return}
 hexPath(cx,x,y,r);cx.fillStyle=ground(n);cx.fill();if(r>30){cx.lineWidth=Math.max(1,Math.min(3,r*.008));cx.strokeStyle=n.lv===3||n.lv===7?'#1a1630':'#c9b98f';cx.stroke()}
 decor(n,x,y,r);
 for(const k of kids(n))drawN(k,x+k.x*r,y+k.y*r,k.r*r,dp+1)}
let QP=null;function quds(f){QP=null;if(f.n.lv<4||f.n.lv>7||lens)return;const u=kids(root)[0],q=screenOf(u),x=q.x,y=q.y;if(x<0||x>W||y<0||y>H)return;QP=[x,y];cx.save();cx.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,r=i%2?6:14;cx.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r)}cx.closePath();cx.fillStyle='#ffc53d';cx.fill();cx.lineWidth=2.5;cx.strokeStyle='#1a1630';cx.stroke();const t=T('القدس','Jerusalem');cx.font='700 15px Alexandria,Tahoma,sans-serif';cx.textAlign='center';cx.textBaseline='middle';const w=cx.measureText(t).width+16;cx.fillStyle='#1a1630';cx.beginPath();cx.roundRect(x-w/2,y+16,w,24,12);cx.fill();cx.fillStyle='#ffc53d';cx.fillText(t,x,y+29);cx.restore()}
function labels(f){if(f.n.lv<3||lens)return;cx.textAlign='center';cx.textBaseline='middle';for(const k of kids(f.n)){const r=k.r*f.r;if(r<40)continue;const x=f.x+k.x*f.r;let y=f.y+k.y*f.r;if(x<0||x>W||y<0||y>H)continue;if(f.n.lv>=4&&f.n.lv<=7){const u=screenOf(kids(root)[0]);if(Math.hypot(u.x-x,u.y-y)<40)y-=46}const t=title(k),fs=Math.max(12,Math.min(22,r*.16));cx.font=`700 ${fs}px Alexandria,Tahoma,sans-serif`;const w=cx.measureText(t).width+16;cx.fillStyle='rgba(255,255,255,.92)';cx.beginPath();cx.roundRect(x-w/2,y-fs*.8,w,fs*1.6,fs*.8);cx.fill();cx.lineWidth=1.5;cx.strokeStyle='#1a1630';cx.stroke();cx.fillStyle='#1a1630';cx.fillText(t,x,y+1)}}
// عدسة القطاعات فوق العالم المركّز
function drawLens(f){if(f.n.lv===0)return;const{x,y,r}=f,P=kids(f.n).map(k=>[x+k.x*r,y+k.y*r,k.r*r]);
 P.forEach(([X,Y,q],i)=>{hexPath(cx,X,Y,q*.955);cx.globalAlpha=selS<0||selS===i?.9:.45;cx.fillStyle=SEC[i][1];cx.fill();cx.globalAlpha=1;cx.lineWidth=selS===i?5:2;cx.strokeStyle='#1a1630';cx.stroke()});
 const dir=(a,b,k,w)=>{const[x1,y1]=P[a],[x2,y2]=P[b],mx=(x1+x2)/2,my=(y1+y2)/2,nx=-(y2-y1)*.22,ny=(x2-x1)*.22,qx=mx+nx,qy=my+ny;cx.beginPath();cx.moveTo(x1,y1);cx.quadraticCurveTo(qx,qy,x2,y2);cx.lineWidth=w+4;cx.strokeStyle='#ffffff';cx.stroke();cx.lineWidth=w;cx.strokeStyle=k;cx.stroke();
  const t=.82,ax=(1-t)*(1-t)*x1+2*(1-t)*t*qx+t*t*x2,ay=(1-t)*(1-t)*y1+2*(1-t)*t*qy+t*t*y2,an=Math.atan2(y2-qy,x2-qx),s=w*2.6;cx.beginPath();cx.moveTo(ax+Math.cos(an)*s,ay+Math.sin(an)*s);cx.lineTo(ax+Math.cos(an+2.5)*s,ay+Math.sin(an+2.5)*s);cx.lineTo(ax+Math.cos(an-2.5)*s,ay+Math.sin(an-2.5)*s);cx.closePath();cx.fillStyle=k;cx.fill()};
 const w=Math.max(2.5,r*.012);for(const[a,b]of GIVE)if(selS<0||selS===a||selS===b)dir(a,b,dk(SEC[a][1],.15),selS<0?w*.7:w*1.3);
 cx.textAlign='center';cx.textBaseline='middle';P.forEach(([X,Y,q],i)=>{const fs=Math.max(13,Math.min(30,q*.2));cx.font=`700 ${fs}px Alexandria,Tahoma,sans-serif`;cx.lineWidth=4;cx.strokeStyle='#ffffff';cx.strokeText(tr(SEC[i][0]),X,Y);cx.fillStyle='#1a1630';cx.fillText(tr(SEC[i][0]),X,Y)})}
const PT=window.__pt=[],PX=window.__px=[];function paint(){const t0=performance.now(),b0=BM.size,t1=TX.size;paint0();const d=performance.now()-t0;PT.push(d);if(d>8)PX.push([d|0,focus().n.lv,cur.lv,crisp,FH?1:0]);if(PT.length>2000)PT.splice(0,1000)}
let FH=null;function paint0(){budget=crisp?6:2;late=0;{const f=focus();FH=f.n.lv===0?f.n:null}cx.setTransform(D,0,0,D,0,0);cx.fillStyle='#ffffff';cx.fillRect(0,0,W,H);drawN(cur,V.x,V.y,V.r,0);const f=focus();labels(f);quds(f);if(lens)drawLens(f);if(window.AM&&AM.on)AM.draw(cx,W,H);bar(f)}
/* ---------- الشريط ---------- */
let shown='';
function bar(f){const n=f.n,ins=n.lv===0&&f.r>Math.min(W,H)*.5,key=n.id+lens+selS+ins+(pick?pick.a:'');if(key===shown)return;shown=key;inside=ins;
 const J=[[8,T('الأرض','Earth')],[7,T('الاتحاد','Union')],[6,T('الدولة','State')],[3,T('الحي','District')]],at=n.lv>=8?8:n.lv>=7?7:n.lv>=4?6:3;
 $('crumb').replaceChildren(...J.map(([l,t])=>{const b=document.createElement('button');b.textContent=t;b.setAttribute('aria-pressed',l===at);b.onclick=()=>jump(l);return b}));
 $('lens').hidden=n.lv===0||n.lv===8;if(n.lv===8&&lens){lens=0;$('lens').setAttribute('aria-pressed','false')}$('enter').hidden=!(lens&&selS>=0);
 if(lens&&selS>=0){const s=selS,gv=GIVE.filter(g=>g[0]===s).map(g=>T('يعطي ','Gives ')+tr(SEC[g[1]][0])+': '+tr(g[2])),tk=GIVE.filter(g=>g[1]===s).map(g=>T('يأخذ من ','Takes from ')+tr(SEC[g[0]][0])+': '+tr(g[2]));$('kind').textContent=T('قطاع','Sector');$('nm').textContent=tr(SEC[s][0]);$('tx').textContent=[...gv,...tk].join(T('، ','; '))+'.';return}
 if(lens){$('kind').textContent=T('القطاعات السبعة','The seven sectors');$('nm').textContent=title(n);$('tx').textContent=T('العدل في الوسط، وحوله الستة. المس قطاعًا لترى ما يعطيه وما يأخذ.','Justice in the centre, the six around it. Touch a sector to see what it gives and takes.');return}
 if((ins||n.lv===8)&&pick&&pick.id===n.id){$('kind').textContent=n.lv===8?T('الأرض','The Earth'):title(n)+T(' · من الداخل',' · inside');$('nm').textContent=pick.a;$('tx').textContent=pick.b;return}if(!ins&&n.lv!==8)pick=null;$('kind').textContent=tr(LV[n.lv]);$('nm').textContent=title(n);$('tx').textContent=ins?T('المس أي شيء داخل البيت ليشرح نفسه.','Touch anything inside the house and it explains itself.'):(n.lv===0?tr(HOUSE[n.style][1])+T(' المسه لتدخله.',' Touch it to go inside.'):tr(LVTXT[n.lv]))}
let pick=null;const line=(a,b)=>{pick={id:focus().n.id,a,b};shown='';ask()};
/* ---------- الحركة ---------- */
let an=null;
function screenOf(n){let x=V.x,y=V.y,r=V.r,m=cur;while(m.parent){r=r/m.r;x-=m.x*r;y-=m.y*r;m=m.parent}const p=[];m=n;while(m.parent){p.unshift(m);m=m.parent}for(const k of p){x+=k.x*r;y+=k.y*r;r*=k.r}return{x,y,r}}
function to(n,d=1.3,G,YY,XX){const{x,y,r}=screenOf(n),X=XX||W/2,Y=YY||(n.parent?H/2-20:Y0()),g=G||(n.parent?fit():rootMin()*1.05);if(calm){cur=n;V={x:X,y:Y,r:g};settle();moved=1;ask();return}an={n,x,y,r,X,Y,G:g,t:0,d}}
function stepAn(dt){const a=an;a.t=Math.min(1,a.t+dt/a.d);const e=a.t*a.t*(3-2*a.t),r=a.r*Math.pow(a.G/a.r,e),q=a.G===a.r?1-e:(1/r-1/a.G)/(1/a.r-1/a.G),z=r/a.r*q;V={x:a.X+(a.x-a.X)*z,y:a.Y+(a.y-a.Y)*z,r};cur=a.n;settle();if(a.t>=1)an=null}
function zoom(f,x=W/2,y=H/2){an=null;V={x:x+(V.x-x)*f,y:y+(V.y-y)*f,r:V.r*f};settle();touch()}
const touch=()=>{moved=1;crisp=0;ask()};
let last=0,idle=0;
function frame(t){requestAnimationFrame(frame);const dt=Math.min(.05,(t-last)/1000||0);last=t;if(document.hidden)return;if(an){const q=performance.now();stepAn(dt);const z=performance.now()-q;if(z>20)(window.__sa=window.__sa||[]).push([z|0,cur.lv,V.r|0]);moved=1;crisp=0;dirty=1}if(moved){moved=0;idle=t}if(!crisp&&!an&&t-idle>160&&!ptr.size){crisp=1;dirty=1}if(window.AM&&AM.playing)dirty=1;if(dirty||late){dirty=0;paint()}}
/* ---------- اللمس ---------- */
const ptr=new Map;let pin=null,dn=null;
cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);an=null;ptr.set(e.pointerId,[e.clientX,e.clientY]);dn=ptr.size===1?{x:e.clientX,y:e.clientY,m:0,t:performance.now()}:null;pin=null};
cv.onpointermove=e=>{const p=ptr.get(e.pointerId);if(!p)return;const dx=e.clientX-p[0],dy=e.clientY-p[1];p[0]=e.clientX;p[1]=e.clientY;if(ptr.size===2){const[a,b]=[...ptr.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]),m=[(a[0]+b[0])/2,(a[1]+b[1])/2];if(pin){V.x+=m[0]-pin.m[0];V.y+=m[1]-pin.m[1];zoom(d/pin.d,...m)}pin={d,m}}else{if(dn)dn.m+=Math.abs(dx)+Math.abs(dy);if(!dn||dn.m>8){V.x+=dx;V.y+=dy;settle();touch()}}};
cv.onpointerup=cv.onpointercancel=e=>{ptr.delete(e.pointerId);pin=null;if(e.type==='pointerup'&&dn&&dn.m<9&&performance.now()-dn.t<600)tap(e.clientX,e.clientY);dn=null;idle=performance.now();ask()};
cv.addEventListener('wheel',e=>{e.preventDefault();zoom(Math.exp(-Math.max(-120,Math.min(120,e.deltaY))*.0028),e.clientX,e.clientY)},{passive:false});
function tap(px,py){if(window.AM&&AM.on&&AM.tap(px,py))return;if(QP&&Math.hypot(px-QP[0],py-QP[1])<20&&window.GOV){GOV.open('gov','quds');return}const f=focus();
 if(f.n.lv===8){const u=kids(f.n)[0];if(inHex(px,py,f.x,f.y,u.r*f.r))return to(u,1.6);const c=globeCell((px-f.x)/f.r,(py-f.y)/f.r);if(!c)return;pick={id:f.n.id,a:c.pent?(c.land?T('محمية طبيعية برية','Land nature reserve'):T('محمية طبيعية بحرية','Marine nature reserve')):c.land?T('أرض أخرى','Other land'):T('بحر مفتوح','Open sea'),b:c.pent?T('واحدة من 12 خلية خماسية. الكرة لا تُغطى بالسداسيات وحدها، فتُترك هذه الخلايا للنبات والحيوان.','One of 12 pentagonal cells. A sphere cannot be covered by hexagons alone, so these cells are left to plants and animals.'):c.land?T('يمكن أن يقوم فيها اتحاد آخر بالبناء نفسه، إن اختار أهلها ذلك.','Another union could grow here the same way, if its people chose to.'):T('بحر مفتوح للجميع، لا يملكه أحد.','A sea open to all and owned by no one.')};shown='';ask();return}
 if(f.n.lv===0){if(inside){const lx=(px-f.x)/f.r,ly=(py-f.y)/f.r;let b=null,bd=.14;for(const it of INSIDE){const d=Math.hypot(it[2]-lx,it[3]-ly);if(d<bd){bd=d;b=it}}if(b)line(tr(b[0]),tr(b[1]));return}to(f.n,1.2,Math.min(W,H)*.56);return}
 const ks=kids(f.n);let hit=null;for(const k of ks)if(inHex(px,py,f.x+k.x*f.r,f.y+k.y*f.r,k.r*f.r))hit=k;
 if(lens){if(hit){selS=hit.i;shown='';ask()}return}
 if(hit){if(hit.lv===0){to(hit,1.4,Math.min(W,H)*.56)}else to(hit,1.4)}}
/* ---------- الأزرار ---------- */
$('in').onclick=()=>{const f=focus();if(f.n.lv===8)return to(kids(f.n)[0],1.6);if(f.n.lv===0){to(f.n,1.1,Math.min(W,H)*.56);return}const k=kids(f.n)[0];k.lv===0?to(k,1.3,Math.min(W,H)*.56):to(k,1.3)};
$('out').onclick=()=>{const f=focus();if(f.n.parent)to(f.n.parent,f.n.lv===7?1.6:1.3);else to(f.n,1)};
function jump(l){lens=0;selS=-1;$('lens').setAttribute('aria-pressed','false');const f=focus().n;let t=up(f,l);if(!t){t=l===8?root:kids(root)[0];while(t.lv>l)t=kids(t)[0]}to(t,Math.min(3.2,1+Math.abs(f.lv-l)*.35))}
$('lens').onclick=()=>{lens=!lens;selS=-1;$('lens').setAttribute('aria-pressed',lens);shown='';ask();if(lens){const f=focus();to(f.n,.9,rootMin(),Y0())}};
$('enter').onclick=()=>openScene(selS,focus().n.lv);
function size(){D=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*D;cv.height=H*D;if(!V.r||V.r===1)V={x:W/2,y:Y0(),r:rootMin()};settle();crisp=0;idle=performance.now();ask()}
addEventListener('resize',size);size();requestAnimationFrame(frame);
addEventListener('keydown',e=>{if(!$('sc').hidden)return;if(e.key==='+'||e.key==='=')zoom(1.3);if(e.key==='-')zoom(1/1.3)});
addEventListener('mlang',()=>{shown='';ask()});
window.__m={get an(){return an},get ptrs(){return ptr.size},screenOf,ask,inHex,get fit(){return fit()},rootMin,Y0,get W(){return W},get H(){return H},bench(rr){cur=root;V={x:W/2,y:Y0(),r:rr};const T={};const tm=(k,f)=>{const t=performance.now();for(let i=0;i<20;i++)f();T[k]=((performance.now()-t)/20).toFixed(2)};crisp=1;for(let i=0;i<30;i++)paint0();tm('all',paint0);tm('globe',()=>drawN(root,V.x,V.y,V.r,0));tm('focus',()=>focus());const f=focus();tm('labels',()=>labels(f));tm('bar',()=>{shown='';bar(f)});return JSON.stringify(T)},TX,root,kids,to,jump,focus,get cur(){return cur},get V(){return V},setLens(v,s){lens=v;selS=s;shown='';ask()},title};
}
