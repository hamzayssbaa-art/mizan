{
const $=i=>document.getElementById(i),cv=$('cv'),main=cv.getContext('2d'),{RI,RM,RO,RT,DEG}=SIM,KM=1000;
let W=1,H=1,D=1,lang='ar';try{const q=new URLSearchParams(location.search).get('lang');lang=(q||localStorage.nlang)==='en'?'en':'ar'}catch(e){}
const x_=a=>a[lang==='ar'?0:1],t_=k=>x_(T[k]),pol=(r,a)=>[r*Math.cos(a*DEG),r*Math.sin(a*DEG)],sm=(a,b,v)=>{v=Math.max(0,Math.min(1,(v-a)/(b-a)));return v*v*(3-2*v)};
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
let t=0,run=!reduce,phase=1,sectors=true,trips=30000,single=false,sel=null,dirty=true,view='lv',lev=4;const down=new Set;
let simO,simS,net;const calc=()=>{simO=SIM.city(trips,false);simS=SIM.city(trips,true)},calcN=()=>{net=SIM.net(down,single)};calc();calcN();
/* ---------- الأماكن ---------- */
const places=[];const add=(id,lv,x,y,w,h,k,draw,o={})=>places.push({id,lv,x,y,w,h,k,draw,n:PL[id]?.[0],d:PL[id]?.[1],...o});
add('mosque',4,0,-58,132,122,1,r=>mosque(r,phase===0||phase===2),{in:1,cy:-92,cr:140,inr:63,iny:-81});
CELLS.forEach(([id,n,d],i)=>{const[x,y]=pol(118,-18+i*36);add(id,4,x,y,50,36,1,r=>cell(id,r),{n,d,in:1,cr:53,inr:31})});
add('flowers',4,60,-46,22,20,1,flowers,{cr:36});add('ice',4,-52,24,30,24,1,icecream,{cr:40});add('fountain',4,0,14,34,20,1,()=>fountain(t),{dyn:1,cr:44});
add('circle',4,48,28,26,18,1,()=>{tree(0,-4,30,1);for(let i=0;i<7;i++){const a=.3+i*.42;person(Math.cos(a)*12,Math.sin(a)*4.5+1,7.4,PC[i],{robe:1,scarf:i%2?PC[(i+4)%8]:0})}},{cr:38});
[['farm','green'],['care','birds'],['homes','rain'],['work','wind'],['uni','gym'],['hospital','herbs']].forEach((p,i)=>p.forEach((id,j)=>{const[x,y]=pol(1010,i*60+(j?-16:16));add(id,2,x,y+60,300,150,1.5,()=>LM[id](t),{dyn:id==='wind'||id==='birds',cr:260})}));
add('depot',2,...pol(2530,210),330,150,1,()=>{shadow(330);rc('#ffc53d',-160,-90,320,90);po('#e6a412',-170,-90,-130,-126,130,-126,170,-90);for(let i=0;i<5;i++){rc('#17324a',-146+i*60,-54,46,54);rc('#7d8d96',-142+i*60,-50,38,18)}for(let i=0;i<3;i++){rc(PC[i],-120+i*90,6,54,26,3);rc('#fff',-66+i*90,12,16,20,3)}},{cr:300});
add('ship',2,470,3120,390,300,1.55,r=>ship(r,t),{dyn:1,in:1,cr:400,inr:190,iny:3080});
add('port',2,-420,2860,330,160,1,()=>{rc('#a4622d',-170,-34,340,26,4);for(let i=0;i<9;i++)rc('#7f4719',-160+i*39,-10,8,26);rc('#fff',-130,-100,120,66);po('#e8452f',-142,-100,-70,-138,2,-100);arch('#1277c9',-70,-34,30,44);rc('#fff',104,-150,34,116);rc('#e8452f',104,-120,34,22);rc('#e8452f',104,-76,34,22);rc('#17324a',100,-154,42,6);ci('#ffe08a',121,-164,12);po('#e8452f',106,-172,121,-188,136,-172);po('#c98a4b',10,-34,70,-34,90,6,40,6);for(const x of[-90,20,100])at(x,40,3,()=>boat(PC[(x+90)%5]))},{cr:270});
SIM.HUB.forEach(([x,y],i)=>places.push({id:'hub'+i,hub:i,lv:1,x,y:y+1300,w:6200,h:5200,k:1,cr:9000,get n(){return T.hubs[i]},draw:()=>hubArt(i)}));
const SA=[null,30,90,150,210,270,330],ST=SA.map(a=>a===null?[0,0]:pol(63*KM,a));ST.forEach(([x,y],i)=>places.push({id:'st'+i,st:i,lv:0,x,y:y+9*KM,w:44*KM,h:30*KM,cr:40*KM,n:T.states[i],d:T.stated[i],draw:null}));
const by=Object.fromEntries(places.map(p=>[p.id,p]));
function hubArt(i){const off=down.has(i);g.save();if(off)g.globalAlpha=.45;el('#17324a30',200,300,3700,1300);el(off?'#9aa7b0':'#fff3da',0,0,3500,1250);
 if(i===0)at(0,300,36,()=>mosque(0,0));else{for(let k=0;k<6;k++)at(-2300+k*920,(k%2)*500-150,1,()=>house(i*9+k,900,2));
 const S={1:()=>LM.farm(),2:()=>ship(0,t),3:()=>ship(0,t+2),4:()=>{for(let k=0;k<6;k++)tree(-80+k*32,(k%2)*8,70,k)},5:()=>{po('#7d8fa8',-100,0,-30,-110,40,0);po('#93a5bd',-20,0,50,-85,110,0);po('#fff',-48,-82,-30,-110,-13,-82,-30,-74)},6:()=>{for(let k=0;k<4;k++)palm(-70+k*46,(k%2)*8,80);el('#38b6e0',10,14,50,10)}}[i];at(0,900,i===2||i===3?15:19,S)}
 if(i===2||i===5){g.save();g.translate(3300,900);g.rotate(-.35);rc('#5b6b78',-1700,-190,3400,380,60);ln('#fff',50,-1500,0,1500,0);g.restore()}
 g.restore();if(off){ln('#e8452f',420,-1500,-2800,1500,200);ln('#e8452f',420,1500,-2800,-1500,200)}}
/* ---------- البيوت والأشجار ---------- */
const items=[];places.forEach(p=>{if(p.draw)items.push({y:p.y,x:p.x,w:p.w,h:p.h,p})});
{let n=1;const LMs=places.filter(p=>p.lv===2);const put=(r,a,w,tr)=>{const[x,y]=pol(r,a);n++;items.push({x,y,w,h:w,tr,i:n})};
for(let r=214;r<500;r+=50)for(let a=0;a<360;a+=48/r/DEG){const m=Math.abs((a+15)%30-15)*DEG*r;n++;if(m<20)continue;const q=rnd(n);if(q<.12)continue;put(r+rnd(n+.5)*8,a,q<.42?30:36,q<.42)}
for(let i=0;i<24;i++)put(159,i*15+7,25,true);for(let i=0;i<36;i++)put(578,i*10+5,34,true);
for(let r=740;r<1930;r+=92)for(let a=0;a<360;a+=96/r/DEG){const o=((a+30)%60-30),s=Math.abs(o)*DEG*r,b=(30-Math.abs(o))*DEG*r;n++;const[x,y]=pol(r,a);if(s<78||Math.abs(r-RM)<62||LMs.some(p=>Math.abs(p.x-x)<205&&y>p.y-215&&y<p.y+85))continue;if(b<84){if(Math.abs(x)>60||y<0)put(r+rnd(n)*40,a+rnd(n+.2)*2,58,true);continue}const q=rnd(n);if(q<.1)continue;put(r+rnd(n+.5)*16,a,q<.3?58:62,q<.3)}
for(let i=0;i<110;i++){const a=i*360/110;if(Math.abs(a-90)>14&&Math.abs(a%60-0)>4&&Math.abs(a%60-60)>4)put(2180+rnd(i)*60,a,80,true)}
for(let i=0;i<260;i++){const a=rnd(i+77)*360,r=2560+rnd(i+31)*2600,[x,y]=pol(r,a);if(!inGulf(x,y,170)&&Math.abs((a+30)%60-30)*DEG*r>120&&Math.hypot(x+2190,y+1265)>330)items.push({x,y,w:110,h:110,tr:true,i:i+3})}
for(let i=0;i<900;i++){const a=rnd(i+5)*360,r=3600+Math.sqrt(rnd(i+9))*26e3,[x,y]=pol(r,a);if(inHex(x,y,31*KM)&&!inGulf(x,y,900)&&SIM.HUB.every(([u,v])=>Math.hypot(u-x,(v-y)*1.4)>4600)&&!nearRoad(x,y))items.push({x,y,w:1500,h:1500,i,sc:[...SIM.HUB].map(([u,v],k)=>[k?Math.hypot(u-x,v-y):1e9,k]).sort((p,q)=>p[0]-q[0])[0][1]})}
items.sort((a,b)=>a.y-b.y)}
function inHex(x,y,R){x=Math.abs(x);y=Math.abs(y);return y<R*.866&&x*1.732+y<R*1.732}
function gulfW(y){return y<2500?0:900*Math.sqrt((y-2500)/300)+(y-2500)*.13}function inGulf(x,y,m=0){return y>2300&&Math.abs(x)<gulfW(y)+m}
function nearRoad(x,y){return SIM.LINKS.some(l=>{const[a,b]=[SIM.HUB[l.a],SIM.HUB[l.b]];if(l.k!=='land')return false;const dx=b[0]-a[0],dy=b[1]-a[1],u=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy)));return Math.hypot(a[0]+dx*u-x,a[1]+dy*u-y)<900})}
/* ---------- مسارات ---------- */
function path(pts,closed){const P=[];for(let i=0;i<pts.length-1;i++){const[r0,a0]=pts[i],[r1,a1]=pts[i+1],n=Math.max(2,Math.ceil(Math.abs(a1-a0)/3)+1);for(let k=i?1:0;k<=n;k++)P.push(pol(r0+(r1-r0)*k/n,a0+(a1-a0)*k/n))}const L=[0];for(let i=1;i<P.length;i++)L.push(L[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));return{P,L,len:L[L.length-1]}}
function on(p,d){d=(d%p.len+p.len)%p.len;let a=0,b=p.L.length-1;while(b-a>1){const m=a+b>>1;p.L[m]>d?b=m:a=m}const u=(d-p.L[a])/(p.L[b]-p.L[a]||1),A=p.P[a],B=p.P[b];return[A[0]+(B[0]-A[0])*u,A[1]+(B[1]-A[1])*u,Math.atan2(B[1]-A[1],B[0]-A[0])]}
const loop=r=>path([[r,0],[r,360]]),TR=loop(RT),TRb=path([[RT,360],[RT,0]]),CAN=loop(540),CS=path([[540,90],[3000,90]]),TI=loop(RI),BK=loop(RM),AMB=path([[1010,300],[RI,300],[RI,240],[RM,240],[RI,240],[RI,300],[1010,300]]),VAN=[240,180].map(a=>path([[RT,210],[RT,a],[RI,a],[RT,a],[RT,210]]));
const eAng=n=>n%6*60,eR=n=>[RI,RM,RO][n/6|0];
function onEdge(e,u){const a0=eAng(e.a);let da=eAng(e.b)-a0;if(da>180)da-=360;if(da<-180)da+=360;const r0=eR(e.a),r1=eR(e.b),a=a0+da*u,[x,y]=pol(r0+(r1-r0)*u,a);const h=da?a*DEG+Math.sign(da)*Math.PI/2:a*DEG+(r1<r0?Math.PI:0);return[x-Math.sin(h)*8,y+Math.cos(h)*8,h]}
/* ---------- الكاميرا ---------- */
const V={x:0,y:-8,s:1};let fly=null;
const free=()=>{const m=$('pan').classList.contains('min'),r=$('pan').getBoundingClientRect();if(W<760)return{x:W/2,y:62+(H-62-r.height)/2,w:W,h:H-62-r.height};const pw=m?0:392;return{x:lang==='ar'?pw+(W-pw)/2:(W-pw)/2,y:H/2+20,w:W-pw,h:H-70}};
const fitS=r=>{const f=free();return Math.min(f.w,f.h)/2/r};
const LV=[[0,0,100*KM],[0,1500,30500],[0,330,2850],[0,0,610],[0,-8,166]];
function to(x,y,r,instant){const s=fitS(r);if(instant||reduce){V.x=x;V.y=y;V.s=s;dirty=true;return}const a={...V},ls=Math.abs(Math.log(s/a.s));fly={a,b:{x,y,s},k:0,d:Math.min(2.6,.7+ls*.33)}}
function stepFly(dt){fly.k=Math.min(1,fly.k+dt/fly.d);const{a,b}=fly,u=fly.k*fly.k*(3-2*fly.k),s=a.s*Math.pow(b.s/a.s,u),q=Math.abs(Math.log(b.s/a.s))<.15?u:(1/s-1/a.s)/(1/b.s-1/a.s);V.s=s;V.x=a.x+(b.x-a.x)*q;V.y=a.y+(b.y-a.y)*q;dirty=true;if(fly.k>=1){fly=null}}
const SMIN=()=>fitS(125*KM),SMAX=()=>fitS(14);
const scr=(x,y)=>{const f=free();return[(x-V.x)*V.s+f.x,(y-V.y)*V.s+f.y]},wor=(x,y)=>{const f=free();return[(x-f.x)/V.s+V.x,(y-f.y)/V.s+V.y]};
const setT=c=>{const f=free();c.setTransform(V.s*D,0,0,V.s*D,(f.x-V.x*V.s)*D,(f.y-V.y*V.s)*D)};
const vis=(x,y,w,h,B)=>x+w>B[0]&&x-w<B[2]&&y+w*.3>B[1]&&y-h*1.6<B[3];
const uni=()=>{const f=free();return Math.min(f.w,f.h)/2/V.s>55*KM};
const revOf=p=>p.in?sm(.5,.64,p.w*V.s/Math.min(free().w,free().h)):0;
/* ---------- الطبقة الثابتة ---------- */
const st=document.createElement('canvas'),sc=st.getContext('2d');let stV=null,cost=0,last=0;
const ring=(c,w,r)=>S_(c,w,()=>g.arc(0,0,r,0,TAU));
const SC=[['#ffe09a','#f4cf74'],['#ffe9a8','#e8d27c'],['#9be0d6','#65c9bd'],['#e2ee8c','#c4db57'],['#c9cfdb','#aab4c6'],['#eaf5fb','#c9dfec'],['#ffd08a','#f2b45e']];
function coast(cx,cy,R,seed){F('#ffffff70',()=>blob(cx,cy,R*1.045,seed));F('',()=>{});blob(cx,cy,R,seed)}
function blob(cx,cy,R,seed){const P=[];for(let i=0;i<6;i++)for(let k=0;k<5;k++){const a=pol(R,i*60),b=pol(R,i*60+60),u=k/5,j=1+(rnd(seed*31+i*5+k)-.5)*.05-(k===0?.045:0);P.push([(a[0]+(b[0]-a[0])*u)*j+cx,(a[1]+(b[1]-a[1])*u)*j+cy])}const n=P.length;g.moveTo((P[n-1][0]+P[0][0])/2,(P[n-1][1]+P[0][1])/2);for(let i=0;i<n;i++){const q=P[(i+1)%n];g.quadraticCurveTo(P[i][0],P[i][1],(P[i][0]+q[0])/2,(P[i][1]+q[1])/2)}g.closePath()}
function gulf(e){const n=60;for(let i=-n;i<=n;i++){const u=i/n,y=2500+37500*u*u*Math.abs(u);g.lineTo(Math.sign(i)*(gulfW(y)+e*Math.min(1,Math.abs(u)*6)),y-e*(1-Math.min(1,Math.abs(u)*6)))}g.closePath()}
function stArt(i){const[x,y]=ST[i],A={1:()=>{for(let k=0;k<9;k++)palm(-90+k*22,-40+(k*37%70),62+k%3*12);el('#38b6e0',10,44,46,11)},2:()=>{for(const[u,v,r]of[[-60,10,30],[40,-30,24],[70,36,20]]){el('#ffe9a8',u,v,r*1.3,r*.6);palm(u,v,46)}at(-6,46,.42,()=>ship(0,1))},3:()=>{at(-36,24,.95,LM.farm);for(let k=0;k<7;k++)po(k%2?'#f2c230':'#8ccf4d',-100+k*28,70,-72+k*28,70,-68+k*26,40,-94+k*26,40)},4:()=>{for(const[u,v,h]of[[-60,20,100],[60,26,90],[0,46,130]]){po('#7587a3',u-h*.62,v,u,v-h,u+h*.62,v);po('#93a5bd',u-h*.62,v,u,v-h,u-h*.1,v);po('#fff',u-h*.16,v-h*.74,u,v-h,u+h*.16,v-h*.74,u,v-h*.66)}S_('#38b6e0',7,()=>{g.moveTo(6,46);g.quadraticCurveTo(30,60,4,78)})},5:()=>{for(const[u,v,h]of[[-40,0,90],[46,6,74]]){po('#b8d3e6',u-h*.7,v,u,v-h,u+h*.7,v);po('#fff',u-h*.7,v,u,v-h,u+h*.05,v)}for(let k=0;k<9;k++){const u=-90+k*22,v=30+(k*29%40);po('#1f8a6b',u-13,v,u,v-38,u+13,v);po('#fff',u-7,v-20,u,v-38,u+7,v-20)}},6:()=>{for(let k=0;k<4;k++)F(k%2?'#f2b45e':'#e69a3c',()=>{g.moveTo(-105+k*10,-10+k*22);g.quadraticCurveTo(-40+k*20,-56+k*22,10+k*10,-6+k*22);g.quadraticCurveTo(60,-40+k*22,105,k*22)});for(let k=0;k<4;k++)po('#1d4e89',-60+k*32,60,-36+k*32,60,-28+k*32,42,-52+k*32,42);ci('#e8452f',60,-62,16)}}[i];at(x,y,170,A)}
function drawStatic(){QUIET=phase===0||phase===2;const t0=performance.now();g=sc;g.setTransform(1,0,0,1,0,0);rc('#1aa7c4',0,0,st.width,st.height);setT(g);const s=V.s,A=wor(0,0),Bq=wor(W,H),B=[A[0],A[1],Bq[0],Bq[1]],px=1/s;
 // البحر والدول
 if(s<.06){if(s<.02)for(let i=0;i<260;i++){const x=(rnd(i)-.5)*420*KM,y=(rnd(i+.5)-.5)*420*KM;S_('#ffffff40',px*1.6,()=>{g.arc(x,y,2600,Math.PI*1.15,Math.PI*1.85)})}
  if(s<.012){g.globalAlpha=.4;for(let q=-3;q<=3;q++)for(let r=-3;r<=3;r++){const d=(Math.abs(q)+Math.abs(r)+Math.abs(q+r))/2;if(d<2||d>3)continue;const x=(q*pol(63*KM,30)[0]+r*pol(63*KM,90)[0]),y=(q*pol(63*KM,30)[1]+r*pol(63*KM,90)[1]);F(SC[1+Math.abs(q*3+r*5)%6][0],()=>blob(x,y,33.6*KM,q*9+r))}g.globalAlpha=1;
  for(let i=1;i<7;i++){F('#ffffff80',()=>blob(...ST[i],35*KM,i));F(SC[i][0],()=>blob(...ST[i],33.8*KM,i));S_(SC[i][1],700,()=>hexP(...ST[i],27*KM));for(let k=0;k<6;k++){const q=pol(27*KM,k*60);ln(SC[i][1],500,...ST[i],ST[i][0]+q[0],ST[i][1]+q[1])}stArt(i)}}
  F('#ffffff80',()=>blob(0,0,35*KM,0))}
 F('#a6dc74',()=>blob(0,0,33.8*KM,0));
 if(s<.06){g.save();g.beginPath();blob(0,0,33.8*KM,0);g.clip();const HC2=['','#ffe27a','#f6e3a1','#f6e3a1','#5fbf6b','#c3cbd8','#ffd08a'];for(let i=1;i<7;i++){const[x,y]=SIM.HUB[i];F(HC2[i]+'b0',()=>g.ellipse(x*1.12,y*1.12,11500,9500,0,0,TAU))}g.restore();
  // حقول
  for(let i=0;i<34;i++){const[x,y]=pol(17500+rnd(i)*11000,-26+rnd(i+.3)*52);if(nearRoad(x,y)||Math.hypot(x-22000,y)<4800)continue;for(let k=0;k<4;k++)rc(['#f2c230','#8ccf4d','#e9a63a','#6fbb48'][(k+i)%4],x-1100+k*550,y-700,550,1400)}}
 F('#fff0c0',()=>gulf(s<.02?500:130));F('#1aa7c4',()=>gulf(0));S_('#ffffff60',Math.max(20,px*1.4),()=>gulf(-90));
 // طرق الدولة
 const lw=w=>Math.max(w,px*(w/260+1.6));
 for(const l of SIM.LINKS){const a=SIM.HUB[l.a],b=SIM.HUB[l.b],dead=down.has(l.a)||down.has(l.b)||(single&&l.a!==0);let[x0,y0]=a;if(l.a===0){const u=Math.hypot(...b);x0=b[0]/u*RT;y0=b[1]/u*RT}
  if(l.k==='land'){g.setLineDash(dead?[900,700]:[]);ln(dead?'#9aa7b0':'#fff',lw(620)*(s>.02?.18:1),x0,y0,b[0],b[1]);if(!dead){ln('#5b3b2a',lw(400)*(s>.02?.18:1),x0,y0,b[0],b[1]);ln('#ffc53d',lw(60)*(s>.02?.18:1),x0,y0,b[0],b[1])}}
  else if(s<.05){g.setLineDash(l.k==='sea'?[700,700]:[260,900]);S_(dead?'#ffffff70':l.k==='sea'?'#fff':'#e8452f',lw(200),()=>{const c=ctl(l);g.moveTo(a[0],a[1]);g.quadraticCurveTo(c[0],c[1],b[0],b[1])})}g.setLineDash([])}
 // المدينة
 if(B[2]>-3200&&B[0]<3200&&B[3]>-3200&&B[1]<3600&&s>.004){
  ci('#8fd06a',0,0,2290);WEDGE.forEach((w,i)=>F(w.c,()=>{g.moveTo(0,0);g.arc(0,0,1965,(i*60-30)*DEG,(i*60+30)*DEG)}));for(let i=0;i<6;i++){const p=pol(1965,i*60+30);ln('#8fd06a',150,0,0,...p);ln('#f6efd2',16,0,0,...p)}
  WEDGE.forEach((w,i)=>{for(let r=RI+75;r<1940;r+=92)if(Math.abs(r-RM)>50)S_('#ffffff80',12,()=>g.arc(0,0,r+42,(i*60-30)*DEG+100/r,(i*60+30)*DEG-100/r))});
  // حلقة الشاحنات
  ring('#fff',54,RT);ring('#5b3b2a',42,RT);g.setLineDash([60,46]);ring('#ffc53d',5,RT);g.setLineDash([]);
  // قناة
  ln('#e6d9bd',62,0,560,0,2440);ln('#2bb3d6',44,0,560,0,2470);po('#1aa7c4',-22,2440,22,2440,60,2540,-60,2540);
  // الدائري
  ring('#fff',58,RO);ring('#46586a',48,RO);g.setLineDash([44,34]);ring('#ffffffd0',3.5,RO);g.setLineDash([]);
  const res=sectors?simS:simO,lane=sectors?'#16a085':'#46586a';
  for(const r of[RM,RI]){ring('#fff',36,r);ring(lane,27,r);g.setLineDash(sectors?[10,14]:[30,24]);ring('#ffffffc0',2.4,r);g.setLineDash([])}
  for(let i=0;i<6;i++){const a=i*60*DEG;g.save();g.rotate(a);rc('#fff',RI-10,-24,RO-RI+20,72);rc('#46586a',RI-10,-18,RO-RI+20,36);rc('#16a085',RI-10,24,RO-RI+20,18);g.setLineDash([26,22]);ln('#ffffffc0',2.4,RI,0,RO,0);g.setLineDash([]);ln('#ffffffa0',1.4,RI,30,RO,30);ln('#ffffffa0',1.4,RI,36,RO,36);
   rc('#46586a',RO,-15,RT-RO,30);g.restore();const[p,q]=pol(2150,i*60);rc('#fff',p-62,q-62,124,124,18);rc('#1277c9',p-54,q-54,108,108,14);g.fillStyle='#fff';g.font='700 84px Arial';g.textAlign='center';g.textBaseline='middle';g.direction='ltr';g.fillText('P',p,q+5)}
  for(const e of SIM.E)if(res.flow[e.i]>1&&res.vc[e.i]>.75){const c=res.vc[e.i]>1?'#e8452f':'#ffb02e';S_(c,9,()=>{for(let k=0;k<=14;k++){const[x,y]=onEdge(e,k/14);g.lineTo(x,y)}})}
  // الوسط
  ci('#e6d9bd',0,0,572);ci('#2bb3d6',0,0,562);ci('#e6d9bd',0,0,520);ci('#fbefd0',0,0,512);
  if(s>.03){for(let i=0;i<12;i++){const a=i*30;if(a===90)continue;ln('#f1dda6',30,...pol(150,a),...pol(RI-16,a));if(i%2===0){const[p,q]=pol(541,a);g.save();g.translate(p,q);g.rotate(a*DEG);rc('#c98a4b',-30,-17,60,34,4);for(let k=0;k<6;k++)rc('#a86f38',-28+k*10,-17,2,34);g.restore()}}for(let r=239;r<500;r+=50)ring('#f1dda6',12,r);for(let i=0;i<22;i++){const a=i*16.4+4;koi(...pol(540+Math.sin(i*2)*13,a),2.1,a*DEG+1.57,i%2?'#ff7a1a':'#e8452f')}}
  ring('#d9c08a',5,152);ci('#fff8e6',0,0,150);
  if(s>.35){g.save();g.beginPath();g.arc(0,0,148,0,TAU);g.clip();S_('#f0dfb4',1.1,()=>{for(let q=-13;q<=13;q++)for(let r=-13;r<=13;r++){const x=q*13.5,y=(r+(q&1)/2)*15.6;if(x*x+y*y<23000){g.moveTo(x+9,y);hexP(x,y,9)}}});g.restore();ring('#0e8f83',1.6,30);ring('#f2b705',1,33);for(let i=0;i<8;i++){const[p,q]=pol(26,i*45);star8('#0e8f8340',p,q,3)}
   CELLS.forEach(([id],i)=>{const[x,y]=pol(118,-18+i*36);F(CELL[id][0]+'38',()=>hexP(x,y-4,33));S_(CELL[id][0],1,()=>hexP(x,y-4,33))});po('#0b8074',-9,-52,9,-52,9,-30,-9,-30);S_('#f2b705',.8,()=>g.rect(-7.6,-51,15.2,20));
   rc('#0e8f83',38,24,24,9,2)}}
 const lod=w=>w*s>34?2:w*s>9?1:0;
 for(const o of items){if(o.w*s<1.5||!vis(o.x,o.y,o.w,o.h,B))continue;if(o.sc!==undefined){if(s>.03)continue;at(o.x,o.y,1,()=>{const k=o.sc;if(k===5&&rnd(o.i)>.3){po('#8496b0',-900,0,0,-1700,900,0);po('#fff',-240,-1250,0,-1700,240,-1250)}else if(k===6)palm(0,0,1500);else if(k===4||k===5||rnd(o.i)>(k===1?.45:.14))tree(0,0,1500,o.i);else at(0,0,90,()=>(o.i%2?cow:sheep)(0,0,1))});continue}
  if(o.p){const p=o.p;if(p.dyn&&p.w*s>24)continue;if(p.lv===2&&s<.012)continue;if(p.hub===0){const a=1-sm(.014,.03,s);if(a<=0)continue;g.globalAlpha=a}else if(p.lv===4&&s<.05)continue;at(p.x,p.y,p.k,()=>p.draw(revOf(p)));g.globalAlpha=1;continue}
  if(s<.012)continue;at(o.x,o.y,1,()=>o.tr?tree(0,0,o.w,o.i):house(o.i,o.w,lod(o.w)))}
 if(s>.5){for(const[x,y,c]of[[-30,44,'#e8452f'],[28,58,'#1277c9'],[-62,-14,'#f2a900'],[70,2,'#8b46c2'],[-12,66,'#13916a']])umb(x,y,13,c);if(phase===4){for(let i=0;i<7;i++){const a=pol(143,i*51-20),b=pol(143,i*51+31);S_('#17324a80',.5,()=>{g.moveTo(a[0],a[1]-24);g.quadraticCurveTo((a[0]+b[0])/2,(a[1]+b[1])/2-14,b[0],b[1]-24)});for(let k=1;k<10;k++){const u=k/10,x=a[0]+(b[0]-a[0])*u,y=a[1]+(b[1]-a[1])*u-24+u*(1-u)*20;po(PC[(k+i)%6],x-2,y,x+2,y,x,y+4.6)}}rc('#fff',-26,70,64,6,1);for(let i=0;i<8;i++){el('#f2a900',-22+i*8,72,2.6,1);randP(-22+i*8,70,8.6,200+i)}}}
 stV={...V};cost=performance.now()-t0;last=performance.now();dirty=false}
const ctl=l=>{const a=SIM.HUB[l.a],b=SIM.HUB[l.b];return l.k==='air'?[9000,-3000]:[(a[0]+b[0])/2,(a[1]+b[1])/2+3000]};
/* ---------- المتحركات ---------- */
const walkers=Array.from({length:34},(_,i)=>({i,x:0,y:0,tx:0,ty:0,w:rnd(i)*2,in:0}));
const OB=[[0,8,21,17],[-52,20,19,12],[48,22,17,14]];const spot=()=>{for(;;){const a=Math.random()*TAU,r=Math.sqrt(Math.random()),x=Math.cos(a)*r*80,y=6+Math.sin(a)*r*48;if(Math.hypot(x,(y-10)*1.6)>26&&!(x<-32&&x>-72&&y>4&&y<30)&&!(x>32&&x<64&&y>8&&y<38))return[x,y]}};walkers.forEach(w=>{[w.x,w.y]=spot();[w.tx,w.ty]=spot()});
function stepW(dt){const pray=phase===0||phase===2;for(const w of walkers){if(w.w>0){w.w-=dt;continue}const dx=w.tx-w.x,dy=w.ty-w.y,d=Math.hypot(dx,dy);if(d<1.5){if(w.go){w.in=1;w.go=0;w.w=2;continue}if(w.in&&pray){w.w=1;continue}w.in=0;w.w=Math.random()*4;[w.tx,w.ty]=spot();if(pray&&w.i%7){w.go=1;w.tx=w.i%2?33:-33;w.ty=-57;w.w=0}continue}const v=11*dt;let vx=dx/d,vy=dy/d;for(const[ox,oy,rx,ry]of OB){const px=(w.x-ox)/rx,py=(w.y-oy)/ry,q=Math.hypot(px,py);if(q<1.25){const k=(1.25-q)*5;vx+=px/q*k-py/q*k*.8;vy+=py/q*k+px/q*k*.8}}for(const o of walkers)if(o!==w&&!o.in){const ex=w.x-o.x,ey=(w.y-o.y)*2,q=ex*ex+ey*ey;if(q<22&&q>0){const k=1.4/Math.sqrt(q);vx+=ex*k;vy+=ey*k*.6}}const m=Math.hypot(vx,vy)||1;w.x+=vx/m*v;w.y+=vy/m*v;w.f=vx<0}}
function veh(x,y,a,L,w,c,c2,min){const k=Math.max(1,min/(L*V.s));g.save();g.translate(x,y);g.rotate(a);g.scale(k,k);rc('#17324a30',-L/2+1,-w/2+2,L,w,w*.3);rc(c,-L/2,-w/2,L,w,w*.3);if(L*k*V.s>7)rc(c2,L*.12,-w*.36,L*.2,w*.72,w*.12);g.restore()}
const truck=(x,y,a,c)=>{const k=Math.max(1,9/(46*V.s));g.save();g.translate(x,y);g.rotate(a);g.scale(k,k);rc(c,-23,-8,32,16,2);rc('#fff',11,-7,12,14,3);rc('#17324a',16,-6,3,12);g.restore()};
const tram=(x,y,a)=>{for(let j=0;j<3;j++){const k=Math.max(1,4/(20*V.s));veh(x-Math.cos(a)*j*20*k,y-Math.sin(a)*j*20*k,a,19,11,'#ffc53d','#17324a',4)}};
function plane(x,y,a,k){g.save();g.translate(x,y);g.rotate(a);g.scale(k,k);el('#17324a30',-2,9,11,2.4);po('#1277c9',4,0,-5,-11,-8.5,-11,-3.5,0,-8.5,11,-5,11);po('#e8452f',-8,0,-12,-5,-14,-5,-11.5,0,-14,5,-12,5);el('#fff',0,0,13,2.7);el('#9adbe6',9.4,0,1.8,1.4);g.restore()}
function sail(x,y,k,c,f){g.save();g.translate(x,y);g.scale(f?-k:k,k);el('#ffffff70',0,1,11,2);F('#a4622d',()=>{g.moveTo(-9,-4);g.lineTo(9,-4);g.quadraticCurveTo(6,1,3,1);g.lineTo(-6,1)});ln('#7a4a24',1,0,-4,0,-17);F(c,()=>{g.moveTo(.6,-17);g.quadraticCurveTo(9,-10,.6,-6)});F('#fff',()=>{g.moveTo(-.8,-15);g.quadraticCurveTo(-8,-9,-.8,-6)});g.restore()}
function movers(){const s=V.s,A=wor(0,0),Bq=wor(W,H),B=[A[0],A[1],Bq[0],Bq[1]],px=1/s,inn=(x,y,m)=>x>B[0]-m&&x<B[2]+m&&y>B[1]-m&&y<B[3]+m;
 if(s<.012){for(let i=0;i<9;i++){const u=(t*.012+i/9)%1,R=35.6*KM,k=Math.floor(u*6),f=u*6-k,a=pol(R,k*60),b=pol(R,k*60+60);sail(a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,px*1.15,PC[i%6],b[0]<a[0])}
  for(let i=1;i<7;i++){const a=ST[i],b=ST[i%6+1],u=(t*.05+i*.17)%1,x=a[0]+(b[0]-a[0])*u,y=a[1]+(b[1]-a[1])*u;plane(x,y-Math.sin(u*Math.PI)*6*KM,Math.atan2(b[1]-a[1],b[0]-a[0]),px*1.1)}}
 if(s<.05&&s>.0025)for(const[l,q]of net.load)for(let d=0;d<2;d++){const n=Math.min(6,Math.ceil(q[d]/3)),a=SIM.HUB[d?l.b:l.a],b=SIM.HUB[d?l.a:l.b],c=ctl(l);for(let i=0;i<n;i++){const u=(t/(l.m*.36)+i/n+d*.13)%1;let x,y,h=Math.atan2(b[1]-a[1],b[0]-a[0]);if(l.k==='land'){const o=Math.max(130,px*2.6);x=a[0]+(b[0]-a[0])*u-Math.sin(h)*o;y=a[1]+(b[1]-a[1])*u+Math.cos(h)*o;if(inn(x,y,900)&&Math.hypot(x,y)>RT)truck(x,y,h,PC[(i+l.a+l.b)%6])}else{const m=1-u;x=m*m*a[0]+2*m*u*c[0]+u*u*b[0];y=m*m*a[1]+2*m*u*c[1]+u*u*b[1];if(l.k==='sea')sail(x,y,px*1.2,PC[i],b[0]<a[0]);else plane(x,y,Math.atan2(m*(c[1]-a[1])+u*(b[1]-c[1]),m*(c[0]-a[0])+u*(b[0]-c[0])),px*1.3)}}}
 if(s>.03&&s<4&&B[2]>-2700&&B[0]<2700&&B[3]>-2700&&B[1]<3300){const res=sectors?simS:simO;
  if(s<1.6)for(const e of SIM.E){const q=res.flow[e.i];if(q<1)continue;const n=q*res.time[e.i]/600,v=20*e.L/(res.time[e.i]*60);const N=Math.floor(n+rnd(e.i));for(let i=0;i<N;i++){const u=((t*v/e.L+(i+rnd(i*7+e.i)*.7)/N)%1),[x,y,h]=onEdge(e,u);if(inn(x,y,40))veh(x,y,h,24,12,PC[(i*5+e.i)%8]==='#ffffff'?'#fff':PC[(i*5+e.i)%8],'#17324a',5.5)}}
  for(let i=0;i<3;i++){const[x,y,h]=on(TI,t*70+i*TI.len/3);if(inn(x,y,90))tram(x,y,h)}
  for(let i=0;i<6;i++)for(let k=0;k<2;k++){const u=(t*.05+k*.5+i*.13)%1,f=u<.5?u*2:2-u*2,r=RI+30+(RO-RI-60)*f,[x,y]=pol(r,i*60),a=i*60*DEG;if(inn(x,y,90))tram(x-Math.sin(a)*33,y+Math.cos(a)*33,a+(u<.5?0:Math.PI))}
  if(sectors)for(let i=0;i<34;i++){const[x,y,h]=on(BK,t*(48+rnd(i)*16)+rnd(i+.5)*BK.len);if(inn(x,y,30))veh(x,y,h,11,4.4,PC[i%6],'#fff',2.6)}
  for(let i=0;i<13;i++){const[x,y,h]=on(i%2?TR:TRb,t*110+i*TR.len/13),o=i%2?-9:-9;if(inn(x,y,60))truck(x+Math.sin(h)*o,y-Math.cos(h)*o,h,PC[i%6])}
  VAN.forEach((p,j)=>{for(let i=0;i<4;i++){const[x,y,h]=on(p,t*62+i*p.len/4);if(inn(x,y,40))veh(x-Math.sin(h)*14,y+Math.cos(h)*14,h,18,11,'#7be0a0','#0b6b4f',4)}});
  {const[x,y,h]=on(AMB,t*150);if(inn(x,y,60)){veh(x,y,h,28,14,'#fff','#e8452f',6);if(Math.sin(t*14)>0)ci('#1277c9',x,y,Math.max(4,px*1.6))}}
  for(let i=0;i<7;i++){const[x,y,h]=on(CAN,t*15+i*CAN.len/7);if(inn(x,y,60))at(x,y,Math.max(1.35,px*.3),()=>{if(Math.cos(h)<0)g.scale(-1,1);boat(PC[i%6])})}
  for(let i=0;i<5;i++){const u=(t*.022+i/5)%1,y=600+u*2300;if([RI,RM,RO,RT].some(r=>Math.abs(y-r)<44))continue;if(inn(0,y,90))at(i%2?9:-9,y,1.7,()=>boat(PC[i]))}}
 for(const p of places)if(p.dyn&&p.w*s>24&&vis(p.x,p.y,p.w,p.h,B))at(p.x,p.y,p.k,()=>p.draw(revOf(p)));
 if(s>.55&&B[2]>-150&&B[0]<150&&B[3]>-150&&B[1]<170&&revOf(by.mosque)<.5){const ws=walkers.filter(w=>!w.in).sort((a,b)=>a.y-b.y);for(const w of ws)person(w.x,w.y,8.4,PC[w.i%8],{w:w.w>0?0:t*9+w.i,flip:w.f,robe:w.i%3===0,scarf:w.i%2?PC[(w.i*3+1)%8]:0,sk:SK[w.i%4]});
  if(phase!==3)for(let i=0;i<8;i++){const a=t*.35+i*.24;bird(Math.cos(a)*(96+i*3),-92+Math.sin(a*1.6)*22+i*2,7,'#fff',t*10+i)}
  if(phase===4)for(let i=0;i<9;i++){const x=pol(120,i*40)[0],y=60-((t*7+i*31)%210);ln('#17324a60',.4,x,y+5,x+Math.sin(t+i),y+16);el(PC[i%6],x,y,4.2,5)}}}
/* ---------- الضوء ---------- */
const TINT=['#aebfee',null,'#ffc08f','#6878bd',null],GL=[.35,0,.6,1,0];const glow=document.createElement('canvas');glow.width=glow.height=64;{const c=glow.getContext('2d'),r=c.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(255,214,120,.9)');r.addColorStop(.35,'rgba(255,190,90,.35)');r.addColorStop(1,'rgba(255,180,80,0)');c.fillStyle=r;c.fillRect(0,0,64,64)}
const LAMP=[];for(let i=0;i<12;i++)LAMP.push([...pol(140,i*30+15),34]);for(const x of[-33,0,33])LAMP.push([x,-70,34]);LAMP.push([0,-110,60]);CELLS.forEach((c,i)=>{const[x,y]=pol(118,-18+i*36);LAMP.push([x,y-8,40])});
items.filter(o=>o.i&&!o.tr&&o.sc===undefined&&rnd(o.i+.9)>.45).forEach(o=>LAMP.push([o.x,o.y-o.w*.3,o.w*1.9]));places.filter(p=>p.lv===2).forEach(p=>LAMP.push([p.x,p.y-60,330]));SIM.HUB.forEach(([x,y])=>LAMP.push([x,y,9000]));
function light(){if(!TINT[phase])return;g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='multiply';rc(TINT[phase],0,0,cv.width,cv.height);g.globalCompositeOperation='lighter';setT(g);g.globalAlpha=GL[phase]*.62;const A=wor(0,0),B=wor(W,H);for(const[x,y,r]of LAMP)if(r*V.s>5&&r*V.s<900&&x>A[0]-r&&x<B[0]+r&&y>A[1]-r&&y<B[1]+r)g.drawImage(glow,x-r,y-r,r*2,r*2);g.globalAlpha=1;g.globalCompositeOperation='source-over'}
/* ---------- الأسماء ---------- */
function labels(){g.setTransform(D,0,0,D,0,0);g.direction=lang==='ar'?'rtl':'ltr';g.textAlign='center';g.textBaseline='middle';const s=V.s,L=[],f=free(),mn=Math.min(f.w,f.h);
 if(s>.045&&s<.5)WEDGE.forEach((w,i)=>L.push([...pol(1690,i*60),x_(w.n),15,3]));
 if(uni())ST.forEach(([x,y],i)=>L.push([x,y+18*KM,x_(T.states[i]),14,3]));
 for(const p of places){if(p.st!==undefined)continue;const w=p.w*s;if(p.hub!==undefined){if(uni()||s>.03)continue;L.push([p.x,p.y+900,x_(p.n),14,4]);continue}if(w<(p.lv===2?19:42)||w>mn*.62||(p.lv===4&&p.w<26&&w<34))continue;L.push([p.x,p.y+(p.lv===2?30:5),x_(p.n),p.lv===2?13:14,p===by.mosque?5:p.w>40?2:1])}
 L.sort((a,b)=>b[4]-a[4]);const used=[];for(const[x,y,n,z]of L){const[u,v]=scr(x,y);if(u<-40||u>W+40||v<50||v>H)continue;g.font=`700 ${z}px Alexandria,Tahoma,sans-serif`;const w=g.measureText(n).width/2+7,b=[u-w,v-2,u+w,v+z+9];if(used.some(q=>q[0]<b[2]&&q[2]>b[0]&&q[1]<b[3]&&q[3]>b[1]))continue;used.push(b);rc('#ffffffee',b[0],b[1],w*2,z+10,8);g.fillStyle=INK;g.fillText(n,u,v+z/2+4)}}
/* ---------- الحلقة ---------- */
let prev=0,anim=0;function frame(n){requestAnimationFrame(frame);const dt=Math.min(.05,(n-prev)/1000);prev=n;if(run){t+=dt;stepW(dt)}if(fly)stepFly(dt);ants(dt);if(!run&&!dirty&&!fly&&anim===2)return;anim=run||fly||dirty?1:2;paint()}
function paint(){if(dirty&&(cost<16||performance.now()-last>Math.min(220,cost*3)||!stV))drawStatic();g=main;g.setTransform(1,0,0,1,0,0);if(stV.s===V.s&&stV.x===V.x&&stV.y===V.y)g.drawImage(st,0,0);else{rc('#1aa7c4',0,0,cv.width,cv.height);const f=free(),k=V.s/stV.s;g.setTransform(k,0,0,k,((stV.x-V.x)*V.s+f.x-f.x*k)*D,((stV.y-V.y)*V.s+f.y-f.y*k)*D);g.drawImage(st,0,0)}setT(g);movers();light();labels();sync()}
function sync(){const f=free(),r=Math.min(f.w,f.h)/2/V.s,l=r>55*KM?0:r>8*KM?1:r>1150?2:r>300?3:4;if(l!==lev&&!fly){lev=l;if(view==='lv')panel();else nav()}}
function size(){W=innerWidth;H=innerHeight;D=Math.min(2,devicePixelRatio||1);for(const c of[cv,st]){c.width=W*D;c.height=H*D}stV=null;dirty=true;anim=0}
/* ---------- اللوحة ---------- */
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),btn=(a,v,n,p,c='')=>`<button data-a="${a}" data-v="${v}" class="${c}"${p===undefined?'':` aria-pressed="${!!p}"`}>${esc(n)}</button>`;
function nav(){$('lv').innerHTML=T.lv.map((n,i)=>`<button data-a="lv" data-v="${i}" aria-current="${i===lev}">${x_(n)}</button>`).join('')}
const nf=(v,d=0)=>v.toLocaleString('en',{maximumFractionDigits:d,minimumFractionDigits:d});
function cityT(){const o=simO,s=simS,R=[[o.mean,s.mean,1,t_('min')],[o.inside,s.inside,0,t_('km')],[o.km,s.km,0,t_('km')],[o.car*100,s.car*100,0,'%']],gap=s.mean-o.mean;
 const say=lang==='ar'?`لا تعبر سيارة بين القطاعات من الداخل، لكن الرحلة ${Math.abs(gap)<.05?'بالطول نفسه':gap>0?`أطول بنحو ${nf(gap*60)} ثانية`:`أقصر بنحو ${nf(-gap*60)} ثانية`}، والسيارات تقطع مسافة أكبر لأنها تدور حول المدينة. نربح الهدوء والأمان، وندفع ثمنه من الطريق.`:`No car crosses between sectors on inner streets, but the average trip is ${Math.abs(gap)<.05?'the same length':gap>0?`about ${nf(gap*60)} seconds longer`:`about ${nf(-gap*60)} seconds shorter`}, and cars cover more distance because they go around. We gain calm and safety, and pay for it in distance.`;
 $('ct').innerHTML=`<table><thead><tr><th></th><th>${t_('open')}</th><th>${t_('sect')}</th></tr></thead><tbody>${R.map((r,i)=>`<tr><th>${x_(T.m[i])}</th>${[0,1].map(k=>`<td class="${r[k]<r[1-k]-.04?'b':''}">${nf(r[k],r[2])} ${r[3]}</td>`).join('')}</tr>`).join('')}</tbody></table><p>${say}</p>`}
function hubT(){const o=SIM.net(down,true),w=SIM.net(down,false);$('ht').innerHTML=`<table><thead><tr><th></th><th>${t_('web')}</th><th>${t_('one')}</th></tr></thead><tbody><tr><th>${t_('arr')}</th>${[w,o].map((r,i)=>`<td class="big ${r.want&&r.got>[o,w][i].got?'b':''}">${nf(r.want?r.got/r.want*100:0)}%</td>`).join('')}</tr><tr><th>${t_('avg')}</th>${[w,o].map(r=>`<td>${r.got?nf(r.mean)+' '+t_('min'):'—'}</td>`).join('')}</tr></tbody></table>`}
const go=ids=>`<h3>${t_('go')}</h3><div class="row">${ids.map(i=>btn('pl',i,x_(by[i].n))).join('')}</div>`;
function panel(){nav();const b=$('body');let h='';antC=null;
 if(view==='pl'&&sel){const p=sel,ins=inside;h=`<h2>${x_(p.n)}</h2><p>${x_(p.d)}</p>${p.st!==undefined&&p.st?`<p class="sm">${t_('stnote')}</p>`:''}<div class="row">${p.st===0?btn('lv',1,t_('enter'),undefined,'go'):p.in?btn(ins?'outp':'in',p.id,ins?t_('out'):t_('enter'),undefined,'go'):''}${btn('back',0,t_('back'))}</div>`}
 else if(view==='tad')h=`<h2>${t_('tad')}</h2>${AYAT.map(a=>`<div class="ay"><p class="v" lang="ar" dir="rtl">﴿${a.t}﴾</p><p class="sm">${x_(a.r)}</p>${lang==='en'?`<p>${esc(a.e)}</p>`:''}<p>${x_(a.m)}</p></div>`).join('')}<p class="sm">${t_('tadn')}</p>${btn('back',0,t_('back'))}`;
 else{h=`<h2>${x_(T.h[lev])}</h2><p>${x_(T.p[lev])}</p>`;
  if(lev===4)h+=`<h3>${t_('day')}</h3><div class="row">${T.days.map((d,i)=>btn('day',i,x_(d),i===phase)).join('')}</div><p class="sm">${x_(T.dayp[phase])}</p><div class="row">${btn('tad',0,t_('tad'),undefined,'go')}</div>`+go(['mosque',...CELLS.map(c=>c[0]),'flowers','ice','circle']);
  if(lev===3)h+=go(['mosque','fountain','birds','rain']);
  if(lev===2)h+=`<label for="tr"><span>${t_('trips')}</span><output id="to">${nf(trips)}</output></label><input type="range" id="tr" min="5000" max="70000" step="1000" value="${trips}"><div class="row" role="group" aria-label="${t_('onmap')}">${btn('mode',1,t_('sect'),sectors)}${btn('mode',0,t_('open'),!sectors)}</div><div id="ct"></div><p>${t_('real')} <a href="https://www.transportenvironment.org/articles/how-belgian-city-cutting-rush-hour-traffic" target="_blank" rel="noopener">${t_('src')}</a></p><details><summary>${t_('how')}</summary><p class="sm">${t_('howc')}</p></details><h3>${t_('ant')}</h3><p>${t_('antp')}</p><label for="an"><span>${t_('antn')}</span><output id="ao">${antN}</output></label><input type="range" id="an" min="5" max="50" value="${antN}"><canvas id="ants" role="img" aria-label="${t_('ant')}"></canvas><p class="sm">${t_('antm')} <a href="https://elifesciences.org/articles/48945" target="_blank" rel="noopener">${t_('src')}</a></p>`+go(places.filter(p=>p.lv===2).map(p=>p.id));
  if(lev===1)h+=`<h3>${t_('off')}</h3><div class="row">${T.hubs.map((n,i)=>btn('hub',i,x_(n),!down.has(i))).join('')}</div><div id="ht"></div><div class="row" role="group" aria-label="${t_('shape')}">${btn('net',0,t_('web'),!single)}${btn('net',1,t_('one'),single)}${down.size?btn('reset',0,t_('reset')):''}</div><p class="sm">${t_('safe')}</p>`;
  if(lev===0)h+=go(ST.map((_,i)=>'st'+i))}
 b.innerHTML=h;if($('ct')){cityT();antC=$('ants')}if($('ht'))hubT()}
/* ---------- درس النمل ---------- */
let antN=34,antC=null,la=new SIM.Lane(60,34,99),lb=new SIM.Lane(60,34,14),aT=0;for(let i=0;i<220;i++){la.step();lb.step()}
function ants(dt){if(!antC)return;if(run){aT+=dt;while(aT>.12){aT-=.12;la.step();lb.step()}}const w=antC.clientWidth,h=150,k=Math.min(2,devicePixelRatio||1);if(antC.width!==Math.round(w*k)){antC.width=w*k;antC.height=h*k}const c=antC.getContext('2d');c.setTransform(k,0,0,k,0,0);c.clearRect(0,0,w,h);c.font='600 14px "IBM Plex Sans Arabic",Tahoma,sans-serif';const ar=lang==='ar';c.direction=ar?'rtl':'ltr';
 [[la,t_('anta')],[lb,t_('antb')]].forEach(([l,n],r)=>{const y=r*76;c.fillStyle=INK;c.textAlign='start';c.fillText(n+(l.wait?` · ${l.wait} ${t_('wait')}`:''),ar?w:0,y+15);c.textAlign='end';c.fillStyle=r?'#0b7a4b':'#c2351f';c.fillText(`${Math.round(l.flow*60)} ${t_('fl')}`,ar?0:w,y+36);c.fillStyle='#46586a';c.beginPath();c.roundRect(0,y+44,w,22,6);c.fill();const q=w/60;l.c.forEach((v,i)=>{if(v<0)return;c.fillStyle=v===0?'#ff6a52':v===1?'#ffc53d':'#7be0a0';c.fillRect(i*q+.6,y+50,Math.max(2,q-1.4),10)})})}
/* ---------- الأوامر ---------- */
let inside=false;function open(p){inside=false;sel=p;view='pl';panel();$('body').scrollTop=0;to(p.x,p.cy??(p.st!==undefined?p.y-9*KM:p.y-p.h*.42),p.cr)}
function goLv(i){view='lv';sel=null;lev=i;panel();$('body').scrollTop=0;to(...LV[i])}
const togg=i=>{down.has(i)?down.delete(i):down.add(i);calcN();dirty=true;panel()};
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const a=b.dataset.a,v=b.dataset.v;
 if(a==='lv')goLv(+v);else if(a==='pl')open(by[v]);else if(a==='in'){const p=by[v];inside=true;to(p.x,p.iny??p.y-p.h*.38,p.inr);panel()}else if(a==='outp')open(by[v]);else if(a==='back'){const l=sel?sel.lv:lev;goLv(l)}
 else if(a==='day'){phase=+v;dirty=true;walkers.forEach(w=>{w.in=0;w.go=0;w.w=0;[w.tx,w.ty]=[w.x,w.y]});panel()}else if(a==='tad'){view='tad';panel();$('body').scrollTop=0}
 else if(a==='mode'){sectors=v==='1';dirty=true;const y=$('body').scrollTop;panel();$('body').scrollTop=y}else if(a==='hub'){const y=$('body').scrollTop;togg(+v);$('body').scrollTop=y}else if(a==='net'){single=v==='1';calcN();dirty=true;panel()}else if(a==='reset'){down.clear();calcN();dirty=true;panel()}
 if(a&&!b.isConnected){const q=[...document.querySelectorAll(`[data-a="${a}"][data-v="${v}"]`)][0];q?.focus({preventScroll:true})}
 if(b.id==='run'){run=!run;ui()}if(b.id==='lng'){lang=lang==='ar'?'en':'ar';try{localStorage.nlang=lang}catch(e){}ui();panel();dirty=true}
 if(b.id==='zi'||b.id==='zo'){const k=b.id==='zi'?2:.5;to(V.x,V.y,Math.min(free().w,free().h)/2/Math.max(SMIN(),Math.min(SMAX(),(fly?fly.b.s:V.s)*k)))}
 if(b.id==='hide'){$('pan').classList.toggle('min');ui();stV=null;dirty=true;anim=0}});
document.addEventListener('input',e=>{if(e.target.id==='tr'){trips=+e.target.value;$('to').textContent=nf(trips);calc();cityT();dirty=true}if(e.target.id==='an'){antN=+e.target.value;$('ao').textContent=antN;la.set(antN,99);lb.set(antN,14);for(let i=0;i<150;i++){la.step();lb.step()}}});
function ui(){document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';document.title=$('ttl').textContent=t_('title');$('lng').textContent=t_('lang');$('run').textContent=t_(run?'pause':'play');$('hide').textContent=t_($('pan').classList.contains('min')?'show':'hide');cv.setAttribute('aria-label',t_('cv'));anim=0}
/* ---------- اللمس ---------- */
const pt=new Map;let moved=0,pd=0;const zoomAt=(x,y,k)=>{const s=Math.max(SMIN(),Math.min(SMAX(),V.s*k)),a=wor(x,y);V.s=s;const b=wor(x,y);V.x+=a[0]-b[0];V.y+=a[1]-b[1];lim()},lim=()=>{const m=150*KM;V.x=Math.max(-m,Math.min(m,V.x));V.y=Math.max(-m,Math.min(m,V.y));dirty=true};
cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);pt.set(e.pointerId,[e.clientX,e.clientY]);if(pt.size===1)moved=0;fly=null;pd=0});
cv.addEventListener('pointermove',e=>{const o=pt.get(e.pointerId);if(!o)return;const n=[e.clientX,e.clientY];moved+=Math.hypot(n[0]-o[0],n[1]-o[1]);pt.set(e.pointerId,n);if(pt.size===1){if(moved>7){V.x-=(n[0]-o[0])/V.s;V.y-=(n[1]-o[1])/V.s;lim()}}else if(pt.size===2){const[a,b]=[...pt.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pd)zoomAt((a[0]+b[0])/2,(a[1]+b[1])/2,d/pd);pd=d;V.x-=(n[0]-o[0])/2/V.s;V.y-=(n[1]-o[1])/2/V.s;lim();moved=99}});
const up=e=>{if(!pt.delete(e.pointerId))return;pd=0;if(e.type==='pointerup'&&!pt.size&&moved<=7)tap(e.clientX,e.clientY)};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
function tap(x,y){const[u,v]=wor(x,y),s=V.s,mn=Math.min(free().w,free().h);let best=null;for(const p of places){const w=p.w*s;if(p.st!==undefined){if(!uni())continue;if(!inHex(u-ST[p.st][0],v-ST[p.st][1],33*KM))continue}else{if(w<13||w>mn*1.2)continue;if(p.hub!==undefined&&(s>.03||uni()))continue;const m=Math.max(0,(40-w)/2)/s;if(Math.abs(u-p.x)>p.w/2+m||v>p.y+p.h*.18+m||v<p.y-p.h*1.05-m)continue}if(!best||p.w<best.w)best=p}
 if(!best)return;if(best.hub!==undefined){if(best.hub===0&&s>.012)return goLv(2);if(view!=='lv'||lev!==1){view='lv';lev=1}return togg(best.hub)}if(sel===best&&best.in){inside=true;to(best.x,best.iny??best.y-best.h*.38,best.inr);return panel()}open(best)}
cv.addEventListener('wheel',e=>{e.preventDefault();fly=null;zoomAt(e.clientX,e.clientY,Math.exp(-Math.max(-120,Math.min(120,e.deltaY))*.0022))},{passive:false});
cv.addEventListener('keydown',e=>{const d=60/V.s,m={ArrowLeft:[-d,0],ArrowRight:[d,0],ArrowUp:[0,-d],ArrowDown:[0,d]}[e.key];if(m){V.x+=m[0];V.y+=m[1];lim();e.preventDefault()}if(e.key==='+'||e.key==='=')zoomAt(free().x,free().y,1.3);if(e.key==='-')zoomAt(free().x,free().y,1/1.3)});
addEventListener('resize',size);new ResizeObserver(()=>{stV=null;dirty=true}).observe($('pan'));document.fonts?.ready.then(()=>{anim=0});
size();ui();panel();to(...LV[4],true);window.__c={V,to,LV,goLv,open,by,free,get cost(){return cost},get lev(){return lev},get sel(){return sel},setT:v=>{t=v},down,scr};requestAnimationFrame(frame);
}
