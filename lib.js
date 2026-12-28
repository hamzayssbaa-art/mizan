// أدوات الرسم، منسوخة من لوحة النقطة (Nuqta, zoom-board/board/scenes.js) مع تعديل بسيط
const TAU=Math.PI*2,INK='#1a1630';
const rng=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const hsh=s=>{let h=2166136261;for(const c of String(s))h=Math.imul(h^c.codePointAt(0),16777619);return h>>>0};
const hx=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),mx=(a,b,t)=>{a=hx(a);b=hx(b);return'#'+a.map((v,i)=>Math.round(v+(b[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const dk=(c,t=.3)=>mx(c,'#1a1238',t),lt=(c,t=.3)=>mx(c,'#ffffff',t);
let c,R;// سياق الرسم والعشوائية
const rr=(a,b)=>a+(b-a)*R(),pick=a=>a[Math.floor(R()*a.length)];
const st=(w=.004,k=INK)=>{c.lineWidth=w;c.strokeStyle=k;c.lineJoin=c.lineCap='round';c.stroke()};
const pl=(p,f,w)=>{c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();if(f){c.fillStyle=f;c.fill()}if(w)st(w===1?.004:w)};
const ci=(x,y,r,f,w)=>{c.beginPath();c.arc(x,y,r,0,TAU);if(f){c.fillStyle=f;c.fill()}if(w)st(w===1?.004:w)};
const el=(x,y,a,b,f,w,t=0)=>{c.beginPath();c.ellipse(x,y,a,b,t,0,TAU);if(f){c.fillStyle=f;c.fill()}if(w)st(w===1?.004:w)};
const re=(x,y,w,h,f,s)=>{c.beginPath();c.rect(x,y,w,h);if(f){c.fillStyle=f;c.fill()}if(s)st(s===1?.004:s)};
const ln=(p,w,k)=>{c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));st(w,k)};
// منحنى ناعم مغلق أو مفتوح عبر نقاط
const sm=(p,f,w,open,k)=>{c.beginPath();const n=p.length,m=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];if(open){c.moveTo(...p[0]);for(let i=1;i<n-1;i++)c.quadraticCurveTo(...p[i],...m(p[i],p[i+1]));c.lineTo(...p[n-1])}else{c.moveTo(...m(p[n-1],p[0]));for(let i=0;i<n;i++)c.quadraticCurveTo(...p[i],...m(p[i],p[(i+1)%n]));c.closePath()}if(f){c.fillStyle=f;c.fill()}if(w)st(w===1?.004:w,k)};
const inC=(path,fn)=>{c.save();c.beginPath();path();c.clip();fn();c.restore()};
const sky=(...s)=>{const g=c.createLinearGradient(0,-1,0,.7);s.forEach((k,i)=>g.addColorStop(i/(s.length-1),k));re(-1.01,-1.01,2.02,2.02,g)};
const glow=(x,y,r,k,a=1)=>{const g=c.createRadialGradient(x,y,0,x,y,r),q=hx(k).join();g.addColorStop(0,`rgba(${q},${a})`);g.addColorStop(.35,`rgba(${q},${a*.42})`);g.addColorStop(1,`rgba(${q},0)`);ci(x,y,r,g)};
const stars=(n,y1=.2,k='#ffffff')=>{for(let i=0;i<n;i++){const x=rr(-1,1),y=rr(-1,y1),r=.0015+R()*R()*.006;ci(x,y,r,k);if(r>.0062){pl([[x-r*5,y],[x,y-r*.6],[x+r*5,y],[x,y+r*.6]],k);pl([[x,y-r*5],[x+r*.6,y],[x,y+r*5],[x-r*.6,y]],k)}}};
const sun=(x,y,r,k,h)=>{glow(x,y,r*4.5,h||k,.75);ci(x,y,r,k)};
const moon=(x,y,r,k='#fff6d8')=>{glow(x,y,r*3.4,k,.55);ci(x,y,r,k);inC(()=>c.arc(x,y,r,0,TAU),()=>{ci(x+r*.5,y+r*.35,r*1.02,mx(k,'#c9a27c',.22));ci(x-.08*r,y-.05*r,r*.95,k);for(let i=0;i<6;i++)el(x+rr(-.6,.6)*r,y+rr(-.6,.6)*r,r*rr(.07,.2),r*rr(.05,.15),mx(k,'#c9a27c',.3))})};
// غيمة أنمي متراكمة
const cloud=(x,y,w,k='#ffffff',s='#bcd3f2')=>{const n=9,b=[];for(let i=0;i<n;i++){const f=i/(n-1)*2-1,h=(1-f*f);b.push([x+f*w*.82,y-h*w*rr(.12,.34),w*(.12+h*rr(.12,.2))])}for(let i=0;i<5;i++)b.push([x+rr(-.4,.4)*w,y-w*rr(.35,.62),w*rr(.12,.2)]);
 c.save();c.beginPath();c.rect(-2,-2,4,2+y);c.clip();b.forEach(q=>ci(...q,s));b.forEach(q=>ci(q[0]-q[2]*.12,q[1]-q[2]*.16,q[2]*.9,mx(s,k,.6)));b.forEach(q=>ci(q[0]-q[2]*.24,q[1]-q[2]*.3,q[2]*.7,k));c.restore();el(x,y,w*.98,w*.022,mx(s,k,.35))};
const band=(y,k,n=4)=>{for(let i=0;i<n;i++)el(rr(-1,1),y+rr(-.05,.05),rr(.2,.6),rr(.006,.016),k)};
// سلسلة جبال مع وجه مظلل
const ridge=(y,a,k,n=9,snow)=>{const p=[];for(let i=0;i<=n;i++){const x=-1.05+2.1*i/n;p.push([x+rr(-.04,.04),y-(i%2?rr(.6,1):rr(0,.35))*a])}pl([[-1.1,1.1],...p,[1.1,1.1]],k);const d=dk(k,.2);for(let i=1;i<n;i++)if(p[i][1]<p[i-1][1]&&p[i][1]<p[i+1][1]){const[x,Y]=p[i],q=p[i+1];pl([[x,Y],q,[q[0]-.02,y+.25],[x-.05,y+.2],[x+.03,Y+a*.45],[x-.02,Y+a*.2]],d);if(snow){const h=a*.3,f=(q[1]-Y)/(q[0]-x),g=(p[i-1][1]-Y)/(x-p[i-1][0]);pl([[x,Y],[x+h/f,Y+h],[x+h/f*.5,Y+h*.75],[x,Y+h*1.1],[x-h/g*.5,Y+h*.7],[x-h/g,Y+h]],snow)}}};
const hill=(y,a,k,o=0)=>{const p=[[-1.3,1.3]];for(let i=0;i<=8;i++)p.push([-1.2+i*.3,y+Math.sin(i*1.3+o)*a+rr(-.3,.3)*a]);p.push([1.3,1.3]);sm(p,k)};
const sea=(y,k,g)=>{const q=c.createLinearGradient(0,y,0,1);q.addColorStop(0,lt(k,.35));q.addColorStop(.35,k);q.addColorStop(1,dk(k,.35));re(-1.01,y,2.02,1.1-y,q);for(let i=0;i<70;i++){const t=R(),Y=y+t*t*(1-y)+.006;el(rr(-1,1),Y,.02+t*.09,.0015+t*.005,i%3?lt(k,.45):g||'#ffffff')}};
const glint=(x,y,k,w=.12)=>{for(let i=0;i<16;i++){const t=i/16;el(x+rr(-.03,.03),y+.01+t*t*.7,w*(.25+t*.9)*rr(.5,1),.003+t*.005,k)}};
const leaf=(x,y,r,k)=>{for(let i=0;i<7;i++)ci(x+rr(-.7,.7)*r,y+rr(-.5,.5)*r,r*rr(.4,.65),dk(k,.28));for(let i=0;i<7;i++)ci(x+rr(-.75,.5)*r,y+rr(-.7,.2)*r,r*rr(.28,.5),k);for(let i=0;i<6;i++)ci(x+rr(-.7,.25)*r,y+rr(-.75,-.1)*r,r*rr(.12,.26),lt(k,.32))};
const tree=(x,y,h,k,t='#5a3a35')=>{sm([[x-h*.06,y],[x-h*.03,y-h*.4],[x-h*.12,y-h*.7],[x,y-h*.62],[x+h*.13,y-h*.72],[x+h*.035,y-h*.38],[x+h*.075,y]],t);leaf(x,y-h*.78,h*.36,k)};
const pine=(x,y,h,k,sn)=>{re(x-h*.03,y-h*.2,h*.06,h*.2,'#4c3338');for(let i=0;i<4;i++){const Y=y-h*(.12+i*.2),w=h*(.27-i*.055);pl([[x-w,Y],[x,Y-h*.32],[x+w,Y],[x+w*.4,Y-h*.03],[x,Y+h*.02],[x-w*.5,Y-h*.03]],k);pl([[x,Y-h*.32],[x+w,Y],[x+w*.4,Y-h*.03],[x+.02*h,Y]],dk(k,.25));if(sn)pl([[x-w*.62,Y-h*.12],[x,Y-h*.32],[x+w*.3,Y-h*.21],[x,Y-h*.2],[x-w*.25,Y-h*.13]],sn)}};
const win=(x,y,w,h,k,o=INK)=>{re(x,y,w,h,k,Math.min(.003,w*.12));ln([[x+w/2,y],[x+w/2,y+h]],w*.07,o);ln([[x,y+h*.45],[x+w,y+h*.45]],w*.07,o)};
const house=(x,y,w,h,k,f,l='#ffdf8a')=>{re(x,y-h,w,h,k,1);re(x+w*.72,y-h,w*.28,h,dk(k,.18));pl([[x-w*.12,y-h],[x+w*.18,y-h-w*.42],[x+w*.82,y-h-w*.42],[x+w*1.12,y-h]],f,1);pl([[x+w*.66,y-h],[x+w*.6,y-h-w*.42],[x+w*.82,y-h-w*.42],[x+w*1.12,y-h]],dk(f,.2));const n=Math.max(1,Math.round(h/w*1.6));for(let i=0;i<n;i++)for(const q of[.14,.46])if(R()<.85)win(x+w*q,y-h+h*(i+.22)/n,w*.2,h/n*.45,R()<.75?l:dk(k,.45))};
const lamp=(x,y,r,k='#ffd36b')=>{glow(x,y,r*5,k,.6);el(x,y,r*.85,r,k,Math.min(.003,r*.15));ln([[x-r*.5,y-r*.95],[x+r*.5,y-r*.95]],r*.28,INK);ln([[x,y-r*.8],[x,y+r*.8]],r*.08,dk(k,.3))};
const bird=(x,y,s,k=INK)=>{c.beginPath();c.moveTo(x-s,y-s*.35);c.quadraticCurveTo(x-s*.4,y-s*.5,x,y);c.quadraticCurveTo(x+s*.4,y-s*.6,x+s,y-s*.25);c.quadraticCurveTo(x+s*.4,y-s*.3,x,y+s*.18);c.quadraticCurveTo(x-s*.4,y-s*.22,x-s,y-s*.35);c.fillStyle=k;c.fill()};
const tower=(x,y,w,h,k,l,o=.55)=>{re(x,y-h,w,h,k);re(x+w*.7,y-h,w*.3,h,dk(k,.22));ln([[x,y],[x,y-h],[x+w,y-h],[x+w,y]],.0025,dk(k,.55));const cw=w/5,rh=cw*1.35;for(let Y=y-h+rh*.6;Y<Math.min(y,1)-rh*.5;Y+=rh)for(let i=0;i<4;i++)if(R()<o)re(x+cw*(.6+i),Y,cw*.6,rh*.55,pick(l))};
