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
function node(id,lv,parent,i,seed){const n={id,lv,parent,i,seed,kids:null};if(lv===0){n.style=seed%HOUSE.length}return n}
function kids(n){if(n.kids||n.lv===0)return n.kids||[];const r=rng(hsh(n.id));return n.kids=KID.map(([x,y],i)=>{const k=node(n.id+'.'+i,n.lv-1,n,i,Math.floor(r()*1e9));k.x=x;k.y=y;k.r=K;return k})}
const root=node('H',3,null,0,343);
// رقم البيت داخل الحي (1..343) ورقم الحارة
const path=n=>{const a=[];while(n.parent){a.unshift(n.i);n=n.parent}return a};
function title(n){const p=path(n);if(n.lv===3)return'حي الميزان';if(n.lv===2)return'الحارة '+(p[0]+1);if(n.lv===1)return'جيرة '+(p[1]+1)+' في الحارة '+(p[0]+1);const h=p[0]*49+p[1]*7+p[2]+1;return'البيت '+h}
/* ---------- الكاميرا ---------- */
let cur=root,V={x:0,y:0,r:1},dirty=1,moved=0,crisp=0,lens=0,selS=-1,inside=0;
const ask=()=>{dirty=1},fit=()=>Math.hypot(W,H)/2*1.03,rootMin=()=>Math.min(W*.47,(H-230)*.5),Y0=()=>Math.max(H*.4,(H-200)/2+40);
const covers=(x,y,r)=>{for(const a of[0,W])for(const b of[0,H])if(!inHex(a,b,x,y,r))return false;return true};
function settle(){for(let g=0;g<20&&!covers(V.x,V.y,V.r)&&cur.parent;g++){const n=cur,p=n.parent,r=V.r/n.r;V={x:V.x-n.x*r,y:V.y-n.y*r,r};cur=p}
 if(!cur.parent){const m=rootMin();if(V.r<m){V.r=m}const lim=V.r*.9;V.x=Math.min(W/2+lim,Math.max(W/2-lim,V.x));V.y=Math.min(H/2+lim,Math.max(H/2-lim,V.y))}
 for(let g=0;g<20;g++){let hit=null;for(const k of kids(cur)){const x=V.x+k.x*V.r,y=V.y+k.y*V.r,r=k.r*V.r;if(covers(x,y,r)){hit=k;V={x,y,r};break}}if(!hit)break;cur=hit}
 if(cur.lv===0&&V.r>fit()*3.2){const f=fit()*3.2/V.r;V={x:W/2+(V.x-W/2)*f,y:H/2+(V.y-H/2)*f,r:fit()*3.2}}}
// العالم الذي يملأ وسط الشاشة
function focus(){let n=cur,x=V.x,y=V.y,r=V.r;for(let g=0;g<4;g++){const k=kids(n).find(k=>{const X=x+k.x*r,Y=y+k.y*r,q=k.r*r;return q>Math.min(W,H)*.42&&inHex(W/2,H*.45,X,Y,q)});if(!k)break;x+=k.x*r;y+=k.y*r;r*=k.r;n=k}return{n,x,y,r}}
/* ---------- الرسم ---------- */
const BM=new Map;let budget=0,late=0;
function bmp(key,sz,draw){let b=BM.get(key);if(b){BM.delete(key);BM.set(key,b);return b}if(budget<=0){late=1;return null}budget--;b=document.createElement('canvas');b.width=b.height=sz;const g=b.getContext('2d');g.scale(sz/2,sz/2);g.translate(1,1);hexPath(g,0,0,1);g.clip();c=g;draw();BM.set(key,b);const cap={128:60,512:20,1024:5};for(const z of[128,512,1024]){const ks=[...BM.keys()].filter(k=>k.endsWith('|'+z));while(ks.length>cap[z])BM.delete(ks.shift())}return b}
const LAND=['#fff3dc','#f3f9e8','#e9f6dc','#fbf3e2'];
function gaps(x,y,r){// زوايا السداسي: ممرات خضراء
 if(r<90)return;for(let i=0;i<6;i++){const a=i*Math.PI/3,gx=x+Math.cos(a)*r*.86,gy=y+Math.sin(a)*r*.86,q=r*.045;cx.fillStyle='#7ccf6a';cx.beginPath();cx.arc(gx,gy,q,0,TAU);cx.fill();cx.fillStyle='#4aa84a';cx.beginPath();cx.arc(gx-q*.9,gy+q*.5,q*.7,0,TAU);cx.arc(gx+q*.9,gy+q*.4,q*.6,0,TAU);cx.fill()}}
function drawHouse(n,x,y,r){const s=r*D;
 if(s<26){hexPath(cx,x,y,r);cx.fillStyle=roofC[n.style];cx.fill();if(r>4){cx.lineWidth=Math.max(.6,r*.06);cx.strokeStyle='#ffffff';cx.stroke()}return}
 const sz=s<110?128:s<420?512:1024,b=bmp('h'+n.style+'|'+(n.seed%5)+'|'+sz,sz,()=>{R=rng(n.seed);paintHouse({style:n.style,seed:n.seed%5+1})});
 if(b)cx.drawImage(b,x-r,y-r,r*2,r*2);else{hexPath(cx,x,y,r);cx.fillStyle=roofC[n.style];cx.fill()}
 const t=n!==FH?0:Math.min(1,Math.max(0,(r/Math.min(W,H)-.44)/.1));if(t>0){cx.save();hexPath(cx,x,y,r);cx.clip();cx.globalAlpha=t;cx.translate(x,y);cx.scale(r,r);c=cx;paintInside(n);cx.restore()}
 hexPath(cx,x,y,r);cx.lineWidth=Math.max(1,Math.min(4,r*.02));cx.strokeStyle='#1a1630';cx.stroke()}
function drawN(n,x,y,r,dp){if(x+r<0||y+r<0||x-r>W||y-r>H)return;if(r<1.2)return;
 if(n.lv===0)return drawHouse(n,x,y,r);
 hexPath(cx,x,y,r);cx.fillStyle=LAND[n.lv%4];cx.fill();if(r>30){cx.lineWidth=Math.max(1,Math.min(3,r*.008));cx.strokeStyle=n.lv===3?'#1a1630':'#c9b98f';cx.stroke()}
 gaps(x,y,r);
 for(const k of kids(n))drawN(k,x+k.x*r,y+k.y*r,k.r*r*.955,dp+1)}
// عدسة القطاعات فوق العالم المركّز
function drawLens(f){if(f.n.lv===0)return;const{x,y,r}=f,P=kids(f.n).map(k=>[x+k.x*r,y+k.y*r,k.r*r]);
 P.forEach(([X,Y,q],i)=>{hexPath(cx,X,Y,q*.955);cx.globalAlpha=selS<0||selS===i?.9:.45;cx.fillStyle=SEC[i][1];cx.fill();cx.globalAlpha=1;cx.lineWidth=selS===i?5:2;cx.strokeStyle='#1a1630';cx.stroke()});
 const dir=(a,b,k,w)=>{const[x1,y1]=P[a],[x2,y2]=P[b],mx=(x1+x2)/2,my=(y1+y2)/2,nx=-(y2-y1)*.22,ny=(x2-x1)*.22,qx=mx+nx,qy=my+ny;cx.beginPath();cx.moveTo(x1,y1);cx.quadraticCurveTo(qx,qy,x2,y2);cx.lineWidth=w+4;cx.strokeStyle='#ffffff';cx.stroke();cx.lineWidth=w;cx.strokeStyle=k;cx.stroke();
  const t=.82,ax=(1-t)*(1-t)*x1+2*(1-t)*t*qx+t*t*x2,ay=(1-t)*(1-t)*y1+2*(1-t)*t*qy+t*t*y2,an=Math.atan2(y2-qy,x2-qx),s=w*2.6;cx.beginPath();cx.moveTo(ax+Math.cos(an)*s,ay+Math.sin(an)*s);cx.lineTo(ax+Math.cos(an+2.5)*s,ay+Math.sin(an+2.5)*s);cx.lineTo(ax+Math.cos(an-2.5)*s,ay+Math.sin(an-2.5)*s);cx.closePath();cx.fillStyle=k;cx.fill()};
 const w=Math.max(2.5,r*.012);for(const[a,b]of GIVE)if(selS<0||selS===a||selS===b)dir(a,b,dk(SEC[a][1],.15),selS<0?w*.7:w*1.3);
 cx.textAlign='center';cx.textBaseline='middle';P.forEach(([X,Y,q],i)=>{const fs=Math.max(13,Math.min(30,q*.2));cx.font=`700 ${fs}px Alexandria,Tahoma,sans-serif`;cx.lineWidth=4;cx.strokeStyle='#ffffff';cx.strokeText(SEC[i][0],X,Y);cx.fillStyle='#1a1630';cx.fillText(SEC[i][0],X,Y)})}
const PT=window.__pt=[];function paint(){const t0=performance.now();paint0();PT.push(performance.now()-t0);if(PT.length>2000)PT.splice(0,1000)}
let FH=null;function paint0(){budget=crisp?40:5;late=0;{const f=focus();FH=f.n.lv===0?f.n:null}cx.setTransform(D,0,0,D,0,0);cx.fillStyle='#ffffff';cx.fillRect(0,0,W,H);drawN(cur,V.x,V.y,V.r,0);const f=focus();if(lens)drawLens(f);bar(f)}
/* ---------- الشريط ---------- */
let shown='';
function bar(f){const n=f.n,ins=n.lv===0&&f.r>Math.min(W,H)*.5,key=n.id+lens+selS+ins+(pick?pick.a:'');if(key===shown)return;shown=key;inside=ins;
 const crumbs=[];let m=n;while(m){crumbs.unshift(m);m=m.parent}
 $('crumb').replaceChildren(...crumbs.map((q,i)=>{const b=document.createElement('button');b.textContent=i?title(q).replace(/ في الحارة \d+/,''):'الحي';b.onclick=()=>{lens=0;selS=-1;$('lens').setAttribute('aria-pressed','false');to(q)};return b}));
 $('lens').hidden=n.lv===0;$('enter').hidden=!(lens&&selS>=0);
 if(lens&&selS>=0){const s=selS,gv=GIVE.filter(g=>g[0]===s).map(g=>'يعطي '+SEC[g[1]][0]+': '+g[2]),tk=GIVE.filter(g=>g[1]===s).map(g=>'يأخذ من '+SEC[g[0]][0]+': '+g[2]);$('kind').textContent='قطاع';$('nm').textContent=SEC[s][0];$('tx').textContent=[...gv,...tk].join('، ')+'.';return}
 if(lens){$('kind').textContent='القطاعات السبعة';$('nm').textContent=title(n);$('tx').textContent='العدل في الوسط، وحوله الستة. المس قطاعًا لترى ما يعطيه وما يأخذ.';return}
 if(ins&&pick&&pick.id===n.id){$('kind').textContent=title(n)+' · من الداخل';$('nm').textContent=pick.a;$('tx').textContent=pick.b;return}if(!ins)pick=null;$('kind').textContent=LV[n.lv];$('nm').textContent=title(n);$('tx').textContent=ins?'المس أي شيء داخل البيت ليشرح نفسه.':(n.lv===0?HOUSE[n.style][1]+' المسه لتدخله.':LVTXT[n.lv])}
let pick=null;const line=(a,b)=>{pick={id:focus().n.id,a,b};shown='';ask()};
/* ---------- الحركة ---------- */
let an=null;
function screenOf(n){let p=[],m=n,ok=0;while(m){if(m===cur){ok=1;break}p.unshift(m);m=m.parent}let x=V.x,y=V.y,r=V.r;if(ok)for(const k of p){x+=k.x*r;y+=k.y*r;r*=k.r}else{m=cur;while(m!==n){r=r/m.r;x-=m.x*r;y-=m.y*r;m=m.parent}}return{x,y,r}}
function to(n,d=1.3,G){const{x,y,r}=screenOf(n),X=W/2,Y=n.parent?H/2-20:Y0(),g=G||(n.parent?fit():rootMin()*1.05);if(calm){cur=n;V={x:X,y:Y,r:g};settle();moved=1;ask();return}an={n,x,y,r,X,Y,G:g,t:0,d}}
function stepAn(dt){const a=an;a.t=Math.min(1,a.t+dt/a.d);const e=a.t*a.t*(3-2*a.t),r=a.r*Math.pow(a.G/a.r,e),q=a.G===a.r?1-e:(1/r-1/a.G)/(1/a.r-1/a.G),z=r/a.r*q;V={x:a.X+(a.x-a.X)*z,y:a.Y+(a.y-a.Y)*z,r};cur=a.n;settle();if(a.t>=1)an=null}
function zoom(f,x=W/2,y=H/2){an=null;V={x:x+(V.x-x)*f,y:y+(V.y-y)*f,r:V.r*f};settle();touch()}
const touch=()=>{moved=1;crisp=0;ask()};
let last=0,idle=0;
function frame(t){requestAnimationFrame(frame);const dt=Math.min(.05,(t-last)/1000||0);last=t;if(document.hidden)return;if(an){stepAn(dt);moved=1;crisp=0;dirty=1}if(moved){moved=0;idle=t}if(!crisp&&!an&&t-idle>160&&!ptr.size){crisp=1;dirty=1}if(dirty||late){dirty=0;paint()}}
/* ---------- اللمس ---------- */
const ptr=new Map;let pin=null,dn=null;
cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);an=null;ptr.set(e.pointerId,[e.clientX,e.clientY]);dn=ptr.size===1?{x:e.clientX,y:e.clientY,m:0,t:performance.now()}:null;pin=null};
cv.onpointermove=e=>{const p=ptr.get(e.pointerId);if(!p)return;const dx=e.clientX-p[0],dy=e.clientY-p[1];p[0]=e.clientX;p[1]=e.clientY;if(ptr.size===2){const[a,b]=[...ptr.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]),m=[(a[0]+b[0])/2,(a[1]+b[1])/2];if(pin){V.x+=m[0]-pin.m[0];V.y+=m[1]-pin.m[1];zoom(d/pin.d,...m)}pin={d,m}}else{if(dn)dn.m+=Math.abs(dx)+Math.abs(dy);if(!dn||dn.m>8){V.x+=dx;V.y+=dy;settle();touch()}}};
cv.onpointerup=cv.onpointercancel=e=>{ptr.delete(e.pointerId);pin=null;if(e.type==='pointerup'&&dn&&dn.m<9&&performance.now()-dn.t<600)tap(e.clientX,e.clientY);dn=null;idle=performance.now();ask()};
cv.addEventListener('wheel',e=>{e.preventDefault();zoom(Math.exp(-Math.max(-120,Math.min(120,e.deltaY))*.0028),e.clientX,e.clientY)},{passive:false});
function tap(px,py){const f=focus();
 if(f.n.lv===0){if(inside){const lx=(px-f.x)/f.r,ly=(py-f.y)/f.r;let b=null,bd=.14;for(const it of INSIDE){const d=Math.hypot(it[2]-lx,it[3]-ly);if(d<bd){bd=d;b=it}}if(b)line(b[0],b[1]);return}to(f.n,1.2,Math.min(W,H)*.56);return}
 const ks=kids(f.n);let hit=null;for(const k of ks)if(inHex(px,py,f.x+k.x*f.r,f.y+k.y*f.r,k.r*f.r))hit=k;
 if(lens){if(hit){selS=hit.i;shown='';ask()}return}
 if(hit){if(hit.lv===0){to(hit,1.4,Math.min(W,H)*.56)}else to(hit,1.4)}}
/* ---------- الأزرار ---------- */
$('in').onclick=()=>{const f=focus();if(f.n.lv===0){to(f.n,1.1,Math.min(W,H)*.56);return}const k=kids(f.n)[0];k.lv===0?to(k,1.3,Math.min(W,H)*.56):to(k,1.3)};
$('out').onclick=()=>{const f=focus();if(f.n.parent)to(f.n.parent,1.3);else to(f.n,1)};
$('lens').onclick=()=>{lens=!lens;selS=-1;$('lens').setAttribute('aria-pressed',lens);shown='';ask()};
$('enter').onclick=()=>openScene(selS,focus().n.lv);
function size(){D=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*D;cv.height=H*D;if(!V.r||V.r===1)V={x:W/2,y:Y0(),r:rootMin()};settle();crisp=0;idle=performance.now();ask()}
addEventListener('resize',size);size();requestAnimationFrame(frame);
addEventListener('keydown',e=>{if(!$('sc').hidden)return;if(e.key==='+'||e.key==='=')zoom(1.3);if(e.key==='-')zoom(1/1.3)});
window.__m={root,kids,to,focus,get cur(){return cur},get V(){return V},setLens(v,s){lens=v;selS=s;shown='';ask()},title};
}
