// الخريطة والزووم ومبنى الطيور وخلية اللعب. الوحدة متر تقريبي، والأحجام مكبرة للتوضيح.
window.GARDEN=(()=>{
const $=i=>document.getElementById(i),cv=$('cv'),cx=cv.getContext('2d'),reduce=matchMedia('(prefers-reduced-motion:reduce)').matches,DEG=Math.PI/180;
const S={t:0,run:!reduce,night:false,flu:false,open:1};
const pol=(r,a)=>[r*Math.cos(a*DEG),r*Math.sin(a*DEG)],sm=(a,b,v)=>{v=Math.max(0,Math.min(1,(v-a)/(b-a)));return v*v*(3-2*v)};
let W=1,H=1,D=1,cyc=false,sel=null,aud='',view='map';
/* ---------- الأماكن ---------- */
const HX=[],P=[];const hex=(id,x,y,R,kind)=>HX.push({id,x,y,R,kind});
hex('birds',0,0,100,'z');[['koi',-30],['rain',-90],['pasture',210],['compost',150],['kitchen',30]].forEach(([i,a])=>hex(i,...pol(182,a),100,'z'));
const PC0=[0,312];hex('hub',...PC0,60,'p');['ball','climb','water','gym','calm','tiny'].forEach((i,k)=>{const q=pol(109,-90+k*60);hex(i,PC0[0]+q[0],PC0[1]+q[1],60,'p')});
hex('sport',-222,316,66,'z');hex('elder',222,316,66,'z');
const HB=Object.fromEntries(HX.map(h=>[h.id,h]));
// أجزاء مبنى الطيور: x,y مركز اللمس، وw عرضه
const PT={roof:[0,-52,40],net:[24,-39,36],high:[-44,-60,14],low:[44,33,12],sens:[-26,2,8],glass:[0,16,22],hide:[-59,-24,16],wall:[22,-14,6],door:[-70,22,9],quar:[40,63,30],plan:[-26,62,16]};
for(const k in PT)P.push({id:k,x:PT[k][0],y:PT[k][1],w:PT[k][2],n:PARTS[k][0],d:PARTS[k][1],s:PARTS[k][2]});
for(const z in ZP)for(const k in ZP[z]){const q=ZP[z][k],h=HB[z],m=z==='sport'||z==='elder'?1:1;P.push({id:z+'-'+k,zp:z,x:h.x+q[0]*m,y:h.y+q[1]*m,w:q[2],n:q[3],d:q[4],s:q[5]})}
/* ---------- الكاميرا ---------- */
const V={x:0,y:0,s:1};let fly=null;
const free=()=>{const r=$('pan').getBoundingClientRect(),m=$('pan').classList.contains('min');if(W<760)return{x:W/2,y:60+(H-60-r.height)/2,w:W-12,h:H-66-r.height};const p=m?0:394;return{x:LANG==='en'?(W-p)/2:p+(W-p)/2,y:H/2+22,w:W-p-24,h:H-76}};
const fit=(w,h)=>{const f=free();return Math.min(f.w/w,f.h/h)};
const VW={map:[0,108,590,792],birds:[0,3,182,164],play:[0,312,344,332]};
function to(x,y,w,h,now){const s=fit(w,h);if(now||reduce){V.x=x;V.y=y;V.s=s;fly=null;return}fly={a:{...V},b:{x,y,s},k:0,d:Math.min(1.7,.6+Math.abs(Math.log(s/V.s))*.45)}}
function stepFly(dt){fly.k=Math.min(1,fly.k+dt/fly.d);const{a,b}=fly,u=fly.k*fly.k*(3-2*fly.k),s=a.s*Math.pow(b.s/a.s,u),q=Math.abs(Math.log(b.s/a.s))<.15?u:(1/s-1/a.s)/(1/b.s-1/a.s);V.s=s;V.x=a.x+(b.x-a.x)*q;V.y=a.y+(b.y-a.y)*q;if(fly.k>=1)fly=null}
const scr=(x,y)=>{const f=free();return[(x-V.x)*V.s+f.x,(y-V.y)*V.s+f.y]},wor=(x,y)=>{const f=free();return[(x-f.x)/V.s+V.x,(y-f.y)/V.s+V.y]};
const setT=()=>{const f=free();g.setTransform(V.s*D,0,0,V.s*D,(f.x-V.x*V.s)*D,(f.y-V.y*V.s)*D)};
/* ---------- مبنى الطيور: مقطع ---------- */
const FL=[];for(let h=0;h<3;h++)HALLS[h].b.forEach((id,i)=>{const n=h===0?(i<2?5:0):h===1?(i===2?5:1):2;for(let k=0;k<n;k++)FL.push({h,b:BY[id],p:rnd(h*31+i*7+k)*9,sp:.35+rnd(k+i*3+h)*.3,yy:-27+rnd(k*5+i+h*2)*27,a:13+rnd(k+h)*5})});
const ST=[];const stand=(h,id,x,y,f)=>ST.push({h,b:BY[id],x,y,f});
stand(0,'dove',-52,35.5,0);stand(0,'dove',-40,36.4,1);stand(0,'dove',-31,35.6,0);stand(0,'gould',-50,-9,0);stand(0,'zebra',-36,-14.4,1);
stand(1,'goura',-10,36,0);stand(1,'goura',9,35.8,1);stand(1,'nico',0,36.6,0);stand(1,'nico',17,36,1);stand(1,'java',-8,-10,0);stand(1,'java',6,-15,1);
stand(2,'flam',31,36.4,0);stand(2,'flam',39,35.4,1);stand(2,'flam',47,36.6,0);stand(2,'spoon',55,36,1);stand(2,'ibis',62,35.6,1);
const vents=(x,y,n,c,t)=>{for(let i=0;i<n;i++){const u=(t*.5+i/n)%1;g.globalAlpha=1-u;S_(c,.8,()=>{const yy=y-u*11,xx=x+(i%3-1)*2.4;g.moveTo(xx-1.3,yy+1.5);g.lineTo(xx,yy);g.lineTo(xx+1.3,yy+1.5)})}g.globalAlpha=1};
function avBack(){const n=S.night;
 el('#17324a1c',2,40,80,5);
 HALLS.forEach((h,i)=>{const x=-66+i*44,q=g.createLinearGradient(0,-40,0,36);q.addColorStop(0,n?'#24305e':h.sky[0]);q.addColorStop(1,n?'#5a628f':h.sky[1]);g.fillStyle=q;g.fillRect(x,-40,44,78);
  F(n?'#4b5a58':h.gr,()=>{g.moveTo(x,38);g.lineTo(x,22);g.quadraticCurveTo(x+22,15+i*2,x+44,22);g.lineTo(x+44,38)});if(i===2){F(n?'#33589a':'#6fc6ea',()=>{g.moveTo(x,38);g.lineTo(x,33);g.quadraticCurveTo(x+22,31,x+44,33);g.lineTo(x+44,38)})}});
 g.save();g.beginPath();g.rect(-66,-40,132,79);g.clip();
 // نبات وأغصان
 tree(-57,20,44,2);tree(-31,20,24,2);for(let i=0;i<9;i++)ln('#c9b84a',.7,-64+i*4.6,24,-65+i*4.6,17);ln('#8a5a34',1.1,-54,-9,-30,-9);ln('#8a5a34',1.1,-44,-14.4,-28,-14.4);
 tree(-14,20,50,1);tree(15,20,46,0);palm(3,20,38);ln('#8a5a34',1.1,-15,-10,0,-10);ln('#8a5a34',1.1,2,-15,14,-15);
 palm(58,20,48);for(let i=0;i<7;i++){ln('#5b9a3c',.9,26+i*2,24,25+i*2,10+(i%3)*3);el('#8a5a34',25+i*2,10+(i%3)*3,.7,2)}
 // ركن الاختباء
 for(const x of[-62,-17.5,26.5]){for(let k=0;k<5;k++)ci(['#1f7a44','#2f9e4f','#27884b'][k%3],x+(k%3)*3-1,-27+k*2.6,4.6);rc('#a4622d',x-2,-30,6,6,1);ci('#3a2314',x+1,-27,1.5)}
 g.restore();
}
function avFly(t){const n=S.night;
 // طيور
 for(const b of FL){const x0=-44+b.h*44;if(n){birdStand(b.b,x0-14+b.p*3.2%28,(b.h===0?-9:b.h===1?-10:36.5),3.4,b.p>4);continue}const a=t*b.sp+b.p,x=x0+Math.sin(a)*b.a,y=Math.min(6,b.yy+Math.sin(a*2.3)*4);birdFly(b.b,x,y,4.6,Math.cos(a)<0,t*(b.h===0?17:b.h===1&&b.b.id==='java'?16:7)+b.p)}
}
function avFront(){const n=S.night;
 // النفق
 F('#ffffff66',()=>{g.moveTo(-72,32);g.lineTo(-72,18);g.quadraticCurveTo(-72,10,-64,10);g.lineTo(64,10);g.quadraticCurveTo(72,10,72,18);g.lineTo(72,32)});rc('#c98a4b',-72,30,144,2.6);
 for(let x=-66;x<=66;x+=6)ln('#1277c9',.5,x,10.4,x,30);S_('#1277c9',1,()=>{g.moveTo(-72,30);g.lineTo(-72,18);g.quadraticCurveTo(-72,10,-64,10);g.lineTo(64,10);g.quadraticCurveTo(72,10,72,18);g.lineTo(72,30)});
 if(V.s>4){g.fillStyle='#ffffffd0';for(let x=-70;x<71;x+=1.5)for(let y=12;y<30;y+=1.5)g.fillRect(x-.14,y-.14,.28,.28)}
 // جدران
 for(const x of[-67,-22,22,67])rc('#5a4636',x-1,-41,2,80);
 for(const x of[-22,22])rc('#ffffff',x-1.4,11,2.8,19),ln('#1277c9',.4,x,11,x,30);
 rc('#17324a',-68,37,136,2);
 // فتحات الهواء
 for(let i=0;i<3;i++){const x=-44+i*44;for(const d of[-19,19]){rc('#17324a',x+d-2,30,4,5,.5);for(let k=0;k<3;k++)rc('#9adbe6',x+d-1.6,30.6+k*1.5,3.2,.7);}rc('#46586a',x-5,-59,10,6,1);for(let k=0;k<4;k++)rc('#cfd8de',x-4+k*2.2,-58,1,4);
  // حساس
  const sx=x+18,on=0;rc('#17324a',sx-.4,2,.8,18);rc('#fff',sx-3,-3,6,7.4,1);rc(on?'#5fbf5a':'#2f7a3e',sx-2.2,-2,1.4,1.4,.7);rc('#ef4466',sx-.4,-2,2.6,1.1);rc('#3d9df0',sx-2.2,.4,4.4,1.1);rc('#f2a900',sx-2.2,2.4,3.2,1.1)}
 // الشبكة والسقف
 S_('#2b3a4a',.28,()=>{for(let x=-66;x<=66;x+=3){g.moveTo(x,-41);g.lineTo(x+3,-44.6);g.moveTo(x+3,-41);g.lineTo(x,-44.6)}g.moveTo(-67,-41);g.lineTo(67,-41);g.moveTo(-67,-44.6);g.lineTo(67,-44.6)});
 for(let i=0;i<6;i++){const x=-66+i*22,l=i%2===0;g.save();g.translate(l?x:x+22,-46);g.rotate((l?-1:1)*S.open*1.1);rc('#ef4466',l?0:-22,-2.6,22,3,.8);rc('#ff8a9d',l?0:-22,-2.6,22,1,.5);g.restore()}
 // الباب المزدوج
 for(const x of[-74,-70]){rc('#8a5a34',x-1.2,14,2.4,17,.6);ci('#ffc53d',x+.4,23,.5)}
 // الحجر واللوحة
 at(40,72,.42,()=>{shadow(76);rc('#fff',-36,-34,72,34);po('#19b5a5',-40,-34,-28,-48,28,-48,40,-34);rc('#13916a',-30,-26,5,14);rc('#13916a',-34.5,-21.5,14,5);rc('#bfe8f0',-10,-26,40,17,2);arch('#0b8074',-27,0,0,0);rc('#17324a',-10,-26,40,1)});birdStand(BY.zebra,43,68.4,3.4,0);birdStand(BY.java,48,68.4,3.4,1);person(29,73,9,'#fff',{robe:1,scarf:'#9adbe6'});
 rc('#8a5a34',-32,62,1.2,11);rc('#8a5a34',-21,62,1.2,11);rc(S.flu?'#ef4466':'#fff',-34,54,16,10.4,1);S_('#17324a',.5,()=>g.rect(-34,54,16,10.4));for(let i=0;i<4;i++)ln(S.flu?'#fff':'#ef4466',.7,-32,56.6+i*2,-22+(i%2)*2,56.6+i*2);
 if(S.flu){rc('#ef4466',-77,19,10,6,1);ln('#fff',1,-75,22,-69,22)}}
function avLive(t){
 if(!S.flu)for(let i=0;i<9;i++){const u=((t*1.6+i*16)%144)-72;randP(u,30.4,11,i+3,{w:S.run?t*7+i:0})}
 for(const b of ST)birdStand(b.b,b.x,b.y,b.b.k>1.4?5.2:4.6,b.f,t*1.3+b.x);
 for(let i=0;i<3;i++){const x=-44+i*44;for(const d of[-19,19])vents(x+d,30,3,'#1277c9',t+d);vents(x,-59,3,'#ef4466',t+i);if(Math.sin(t*3+i)>0)rc('#8dff8a',x+15.8,-2,1.4,1.4,.7)}}
/* ---------- خلية اللعب ---------- */
const wheel=wheelP,kid=(x,y,h,i,t,o={})=>randP(x,y,h,i,{robe:0,w:S.run?t*8+i:0,...o});
const PLD={
hub(t){F('#ffe08a',()=>g.ellipse(0,18,40,18,0,0,TAU));for(let i=0;i<8;i++)S_('#19b5a5',.8,()=>{g.moveTo(0,18);const q=pol(38,i*45);g.lineTo(q[0],18+q[1]*.46)});rc('#8a5a34',-30,-30,2.4,44);rc('#8a5a34',27.6,-30,2.4,44);for(let i=0;i<6;i++)po(i%2?'#fff':'#ef4466',-34+i*11.4,-28,-22.6+i*11.4,-28,-3.8+i*1.2,-42);rc('#c98a4b',-20,2,24,9,1.5);person(-8,3,13,'#13916a',{scarf:'#fff'});rc('#c98a4b',-20,2,24,9,1.5);rc('#fff',-14,4,10,5,1);rc('#fff',11,-8,15,20,2);rc('#13916a',16.8,-5,3.4,11);rc('#13916a',13,-1.2,11,3.4);wheel(-26,25,13,'#ef4466',1);kid(16,28,11,4,0);kid(24,26,9,6,0);person(6,29,15,'#b56ee0',{robe:1,scarf:'#ffd75e'})},
ball(t){po('#f0a060',-46,24,46,24,34,-24,-34,-24);S_('#fff',.9,()=>{g.moveTo(-46,24);g.lineTo(46,24);g.lineTo(34,-24);g.lineTo(-34,-24);g.closePath();g.moveTo(0,-24);g.lineTo(0,24);g.moveTo(10,0);g.ellipse(0,0,10,5,0,0,TAU)});for(const d of[-1,1]){ln('#46586a',1.6,d*42,4,d*42,-32,d*36,-34);rc('#fff',d*35-4.5,-42,9,7);S_('#ef4466',1,()=>g.ellipse(d*33,-33,3.2,1.2,0,0,TAU))}const u=(t*.55)%1,bx=-20+u*40,by=-8-Math.sin(u*Math.PI)*24;kid(-22,4,13,2,t);wheel(21,8,13,'#1277c9',2,1);kid(-6,17,13,7,t);wheel(6,-6,12,'#f2a900',1);kid(30,20,12,11,t);ci('#17324a30',bx,6,1.6);ci('#ff7a1a',bx,by,2.6);S_('#a4420a',.4,()=>{g.arc(bx,by,2.6,0,TAU);g.moveTo(bx-2.6,by);g.lineTo(bx+2.6,by)})},
climb(t){rc('#8a5a34',-14,-32,3,58);rc('#8a5a34',11,-32,3,58);rc('#c98a4b',-16,-8,32,3);po('#5fbf5a',-20,-30,0,-46,20,-30);rc('#a86f38',-14,-18,28,2);S_('#e8b45a',.9,()=>{for(let i=0;i<=5;i++){g.moveTo(-14,-8+i*5);g.lineTo(-42+i*1.6,24-i*.2);}for(let i=0;i<=5;i++){const u=i/5;g.moveTo(-14-28*u,-8+32*u);g.lineTo(-14-20*u,17+7*u)}});S_('#3d9df0',5,()=>{g.moveTo(14,-7);g.quadraticCurveTo(24,14,42,18)});S_('#9ad0f7',1.6,()=>{g.moveTo(14,-8);g.quadraticCurveTo(25,13,42,16.6)});po('#d9a066',-12,30,-12,25,44,33,44,37,-12,34);const u=(t*.4)%1;kid(14+u*27,-9+Math.pow(u,.7)*26,11,5,0);kid(-30,14-Math.abs(Math.sin(t))*5,11,8,t);kid(-3,-8,11,13,0);wheel(6,-8,11,'#b56ee0',1);const a=Math.sin(t*1.7)*.4;ln('#8a5a34',2,28,-34,28,14);ln('#8a5a34',2,46,-34,46,14);ln('#8a5a34',2,26,-33,48,-33);g.save();g.translate(37,-33);g.rotate(a);ln('#46586a',.8,-4,0,-4,30);ln('#46586a',.8,4,0,4,30);rc('#ef4466',-5.4,28,11,3,1);kid(0,29,10,17,0);g.restore()},
water(t){el('#bfe9fb',0,6,48,28);el('#8fd6f2',0,6,40,22);for(let i=0;i<7;i++){const q=pol(i?26:0,i*60),x=q[0],y=6+q[1]*.52,h=9+Math.sin(t*2+i*1.3)*6;el('#3d9df0',x,y,2.2,.9);S_('#ffffff',1.3,()=>{g.moveTo(x,y);g.lineTo(x,y-h);g.moveTo(x,y-h);g.quadraticCurveTo(x+3,y-h-3,x+4,y-h+4);g.moveTo(x,y-h);g.quadraticCurveTo(x-3,y-h-3,x-4,y-h+4)})}kid(-14,14,12,3,t);kid(13,20,11,9,t);kid(3,-2,10,12,t);wheel(-30,12,12,'#f2a900',3);rc('#8a5a34',37,-34,2,34);rc('#8a5a34',46,-34,2,34);for(let i=0;i<4;i++)rc('#a86f38',37,-26+i*7,11,1.4);rc('#ef4466',35,-36,15,3,1);person(42.5,-36,14,'#ef4466',{cap:'#fff'})},
gym(t){rc('#b56ee0',-44,10,40,9,2);rc('#d6a9f2',-44,8,40,4,2);rc('#c98a4b',2,2,42,3,1);rc('#8a5a34',6,5,2.4,12);rc('#8a5a34',38,5,2.4,12);el('#46586a',-24,-14,18,7);el('#22303d',-24,-14.6,15.4,5.4);const j=Math.abs(Math.sin(t*2.4))*13;kid(-24,-14-j,11,6,0);kid(14+Math.sin(t*.8)*9,2.4,11,10,t);g.save();const u=(t*.45)%1;g.translate(-40+u*30,4.6);g.rotate(u*TAU);ci('#1277c9',0,0,3.4);ci('#d9a27a',2,-2,1.9);g.restore();ln('#8a5a34',2,8,-44,8,-14);ln('#8a5a34',2,40,-44,40,-14);ln('#8a5a34',2,6,-43,42,-43);for(const x of[20,28]){ln('#e0c08a',.8,x,-43,x,-30);S_('#ffc53d',1.2,()=>g.arc(x,-28,2.2,0,TAU))}kid(24,-15,11,15,0);person(-6,30,15,'#13916a',{cap:'#17324a'});wheel(18,31,12,'#ef4466',2)},
calm(t){for(let i=0;i<5;i++)for(let j=0;j<4;j++){const x=-34+i*7+j*1.4,y=8+j*5;po((i+j)%2?'#17324a':'#fff',x,y,x+7,y,x+8.4,y+5,x+1.4,y+5)}for(const[x,y,c]of[[-28,12,'#17324a'],[-14,17,'#ffc53d'],[-4,12,'#17324a'],[-20,26,'#ffc53d']]){po(c,x-2,y,x+2,y,x+1,y-6,x-1,y-6);ci(c,x,y-7,1.8)}po('#19b5a5',12,20,30,-22,48,20);po('#0b8074',30,-22,48,20,36,20);po('#fff3cf',24,20,30,0,35,20);person(29,19,8,'#e0559a',{});ln('#8a5a34',1.8,-42,-34,-42,2);ln('#8a5a34',1.8,-4,-34,-4,2);ln('#8a5a34',1.8,-43,-33,-3,-33);for(let i=0;i<6;i++){const a=Math.sin(t*1.4+i)*.07,h=10+i*2.2;g.save();g.translate(-37+i*5.6,-33);g.rotate(a);rc(PC[i],-1.3,0,2.6,h,1);g.restore()}kid(-24,0,10,14,0);wheel(-38,28,12,'#1277c9',0);kid(4,27,11,18,0);for(let i=0;i<4;i++)ci(['#b56ee0','#ffc53d'][i%2],10+i*10,30,2.2)},
tiny(t){po('#f7dfa0',-40,16,-8,16,-4,32,-44,32);S_('#c98a4b',2,()=>{g.moveTo(-40,16);g.lineTo(-8,16);g.lineTo(-4,32);g.lineTo(-44,32);g.closePath()});po('#e9c46a',-32,28,-26,19,-20,28);rc('#ef4466',-15,23,4,4,1);rc('#8a5a34',2,-18,2.4,26);rc('#8a5a34',13,-18,2.4,26);po('#ffc53d',-1,-17,8.6,-26,18,-17);rc('#c98a4b',2,-5,14,2.4);S_('#ef6f9d',4,()=>{g.moveTo(16,-4);g.quadraticCurveTo(24,6,36,7)});const a=Math.sin(t*2.6)*.16;g.save();g.translate(-24,2);S_('#46586a',1.4,()=>{for(let i=0;i<5;i++)g.lineTo(i%2?2.4:-2.4,-i*1.8)});g.translate(0,-8);g.rotate(a);el('#5fbf5a',0,-3,9,5);ci('#5fbf5a',8,-9,4);ci('#17324a',9.4,-10,.8);kid(-1,-5,9,21,0);g.restore();kid(-30,25,8,22,0);kid(-16,29,8,23,0);kid(9,-5,8,24,0);for(let i=0;i<13;i++)rc(PC[i%6],-48+i*8,35,4,8,1.4);person(30,29,15,'#1277c9',{robe:1,scarf:'#fff3cf'});rc('#c98a4b',20,24,20,2.4,1)}};
/* ---------- اللوحة كاملة ---------- */
function board(){rc('#fff',0,0,cv.width,cv.height)}
function base(c,t,only){g=c;const s=V.s;g.setTransform(1,0,0,1,0,0);board();setT();const A=wor(0,0),B=wor(W,H);
 // نقاط السبورة
 if(s<4){g.fillStyle='#e3e8ee';const q=s>1.4?20:40,r=1/s;for(let x=Math.max(-700,Math.floor(A[0]/q)*q);x<Math.min(700,B[0]);x+=q)for(let y=Math.max(-700,Math.floor(A[1]/q)*q);y<Math.min(900,B[1]);y+=q)g.fillRect(x-r,y-r,2*r,2*r)}
 // الممرات
 g.lineCap='round';for(const h of HX)if(h.kind==='z'&&h.id!=='birds'&&h.R>90)ln('#f1dfb4',13,0,0,h.x,h.y);ln('#f1dfb4',17,0,60,0,312);for(let i=1;i<7;i++)ln('#f1dfb4',10,0,312,HX[6+i].x,HX[6+i].y);ln('#f1dfb4',10,-222,316,222,316);g.lineCap='butt';
 S_('#ffc53d',2.4,()=>{g.setLineDash([7,6]);hexP(0,312,186,30)});g.setLineDash([]);
 for(const h of HX){if(h.x+h.R<A[0]||h.x-h.R>B[0]||h.y+h.R<A[1]||h.y-h.R>B[1])continue;const c=h.kind==='z'?ZONES[h.id]:PLAY[h.id],i=h.kind==='z'?3:2,dim=h.kind==='p'&&aud&&!ACT[h.id][aud];F(c[i],()=>hexP(h.x,h.y,h.R));S_(h.kind==='p'&&aud&&!dim?'#1a1630':c[i+1],(h.kind==='p'&&aud&&!dim?3:2)*(h.R/100+.2),()=>hexP(h.x,h.y,h.R-1));
  g.save();g.beginPath();hexP(h.x,h.y,h.R-2);g.clip();g.translate(h.x,h.y);if(h.id==='birds'){avBack();if(!only&&(Math.hypot(V.x,V.y)<100||V.s<fit(300,300))){avFly(t);avFront();avLive(t)}}else if(h.kind==='z')ZS[h.id](t);else{g.scale(.86,.86);PLD[h.id](t)}g.restore();if(dim)F('#ffffffc8',()=>hexP(h.x,h.y,h.R))}
 if(cyc&&s<fit(300,300)*1.2)flows(t)}
const lay=[0,0].map(()=>{const c=document.createElement('canvas');return[c,c.getContext('2d')]});let lk='';
function draw(){const t=S.t,still=view==='birds'&&!fly&&!pt.size&&(S.open===0||S.open===1);
 if(still){const k=[V.x,V.y,V.s,W,H,S.night,S.flu,S.open,free().x].join();if(k!==lk){lk=k;for(const[c]of lay){c.width=W*D;c.height=H*D}base(lay[0][1],t,true);g=lay[1][1];setT();avFront()}
  g=cx;g.setTransform(1,0,0,1,0,0);g.drawImage(lay[0][0],0,0);setT();avFly(t);g.setTransform(1,0,0,1,0,0);g.drawImage(lay[1][0],0,0);setT();avLive(t)}
 else base(cx,t,false);g=cx;labels()}
const flowC=f=>{const a=HB[f[0]],b=HB[f[1]],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy),n=f[4]*(d>250?-.16:.26),x0=a.x+dx/d*34,y0=a.y+dy/d*34,x1=b.x-dx/d*38,y1=b.y-dy/d*38,cx_=(x0+x1)/2-dy*n,cy_=(y0+y1)/2+dx*n;return[x0,y0,cx_,cy_,x1,y1,x0*.41+cx_*.461+x1*.13,y0*.41+cy_*.461+y1*.13]};
function flows(t){for(const f of FLOW){const[x0,y0,a,b,x1,y1]=flowC(f);for(const[c,w]of[['#fff',9],[f[3],5]])S_(c,w,()=>{g.lineCap='round';g.moveTo(x0,y0);g.quadraticCurveTo(a,b,x1,y1)});g.setLineDash([3,11]);g.lineDashOffset=-t*16;S_('#fff',2,()=>{g.moveTo(x0,y0);g.quadraticCurveTo(a,b,x1,y1)});g.setLineDash([]);g.lineCap='butt';const h=Math.atan2(y1-b,x1-a);g.save();g.translate(x1,y1);g.rotate(h);po('#fff',14,0,-6,-11,-6,11);po(f[3],10,0,-4,-7.5,-4,7.5);g.restore()}}
function labels(){g.setTransform(D,0,0,D,0,0);g.direction=LANG==='en'?'ltr':'rtl';g.textAlign='center';g.textBaseline='middle';const L=[],s=V.s,big=s>fit(230,210)*.98,mn=Math.min(free().w,free().h),near=HX.reduce((a,h)=>{const d=Math.hypot(h.x-V.x,h.y-V.y)/h.R;return d<a[0]?[d,h.id]:a},[9e9,''])[1];
 if(cyc&&s<fit(300,300)*1.2)FLOW.forEach((f,i)=>{const q=flowC(f);L.push([q[6],q[7],t_(f[2]),12,7,''])});
 for(const h of HX){const c=h.kind==='z'?ZONES[h.id]:PLAY[h.id],w=h.R*2*s;if(w<76||w>1500)continue;if((h.id==='birds'&&big)||(h.kind==='z'&&w>mn*.8)||(cyc&&h.kind==='p'))continue;L.push([h.x,h.y+h.R*(h.kind==='z'?.62:.6),t_(c[0]),h.kind==='z'&&h.R>90?15:13,h.kind==='z'?5:4,''])}
 if(s<fit(344,332)*.8)L.push([0,312+176,u_('all'),15,6,'']);
 for(const p of P){const q=sel&&sel.id===p.id;if((p.zp||'birds')!==near)continue;if(p.zp?HB[p.zp].R*2*s>mn*.75&&(q||p.id==='rain-sign'||p.w*s>(W<760?24:13)):big&&(q||p.w*s>(W<760?30:13)))L.push([p.x,p.y,t_(p.n),13,p.id==='rain-sign'?9:3+(q?5:p.w/60),''])}if(big){if(near==='birds'&&s>fit(182,164)*1.5)HALLS.forEach((h,i)=>L.push([-44+i*44,-34,t_(h.n),14,2,'']))}
 L.sort((a,b)=>b[4]-a[4]);const U=[];for(const[x,y,n,z,,tag]of L){const[u,v]=scr(x,y);if(u<-50||u>W+50||v<54||v>H)continue;g.font=`700 ${z}px Alexandria,Tahoma,sans-serif`;const w=Math.max(g.measureText(n).width,tag?58:0)/2+9,h=z+12+(tag?15:0),b=[u-w,v-h/2,u+w,v+h/2];if(U.some(q=>q[0]<b[2]+2&&q[2]>b[0]-2&&q[1]<b[3]+2&&q[3]>b[1]-2))continue;U.push(b);g.fillStyle=sel&&t_(sel.n)===n?'#ffc53d':'#ffffff';g.strokeStyle='#1a1630';g.lineWidth=1.5;g.beginPath();g.roundRect(b[0],b[1],w*2,h,11);g.fill();g.stroke();g.fillStyle='#1a1630';g.fillText(n,u,v+(tag?-6:1));if(tag){g.font='600 12px "IBM Plex Sans Arabic",Tahoma';g.fillStyle='#8a5a00';g.fillText(tag,u,v+11)}}}
/* ---------- اللوحة الجانبية ---------- */
const btn=(a,v,n,p,c='')=>`<button data-a="${a}" data-v="${v}" class="${c}"${p===undefined?'':` aria-pressed="${!!p}"`}>${t_(n)}</button>`,link=k=>GS[k]?`<a href="${GS[k][1]}" target="_blank" rel="noopener">${t_(GS[k][0])}</a>`:'';
const U_={gar:B('الحديقة','Garden'),hive:B('خلية اللعب','Play hive'),back:B('رجوع','Back'),pic:B('رسم','Drawing of'),hear:B('اسمع صوته','Hear its call'),syn:B('تقليد إلكتروني، لا تسجيل','Synthesised, not a recording'),snd:B('صوته','Call'),eat:B('طعامه','Food'),home:B('موطنه','Home'),stat:B('حالته','Status'),src:B('المصدر','Source'),srcs:B('المصادر','Sources'),seen:B('اطُّلع عليه في ديسمبر 2026.','Read in December 2026.'),dsg:B('اقتراح تصميم.','A design proposal.'),al:B('إنذار','Alert'),alOff:B('أنهِ الإنذار','End the alert'),al1:B('إنذار: مرض قريب','Alert: disease nearby'),nt:B('الليل','Night'),dy:B('النهار','Day time'),walk:B('امشِ في النفق','Walk the tunnel'),shut:B('النفق مغلق للزوار','Tunnel closed to visitors'),any:B('المس أي جزء من المبنى.','Touch any part of the building.'),hyb:B('الأنواع المتقاربة قد تتهاجن، والسلوك يتغير في موسم التعشيش. هذا الجمع اقتراح، ولا يُنفذ قبل أن يراجعه بيطري طيور.','Closely related species may hybridise, and behaviour changes in the nesting season. This grouping is a proposal and must be reviewed by an avian vet before anyone tries it.'),
all:B('خلية اللعب للجميع','A play hive for everyone'),allp:B('سبع ساحات متصلة. لكل طفل ساعات متساوية، وكل ساحة فيها ما يناسب أكثر من طفل. المس ساحة، أو اختر لمن تبحث:','Seven connected areas. Every child gets equal hours, and each area suits more than one kind of child. Touch an area, or choose who you are looking for:'),safe:B('قواعد الأمان','Safety rules'),s1:B('أرض لينة حول كل لعبة، لمسافة لا تقل عن 1.8 متر.','Soft ground around every piece of equipment, for at least 1.8 metres.'),s2:B('ألعاب الصغار من 2 إلى 5 مفصولة بسياج عن ألعاب الأكبر.','Play for ages 2 to 5 is fenced off from play for older children.'),s3:B('مشرف ظاهر في كل ساحة، ومشرف إنقاذ عند الماء.','A visible supervisor in every area, and a lifeguard at the water.'),s4:B('الأجزاء الحاملة يراجعها مهندس قبل البناء.','An engineer checks load-bearing parts before anything is built.'),
h:B('كل شيء هنا يعود إلى غيره','Everything here feeds something else'),hp:B('ثماني مناطق حول الناس والطيور والحيوان. المس أي مكان لتدخله.','Eight areas around people, birds and animals. Touch any place to go in.'),cyc:B('أظهر الدورة','Show the cycle'),cycOff:B('أخفِ الدورة','Hide the cycle'),cycp:B('روث الحيوان يصير سمادًا، والسماد يغذي المرعى، والمرعى يعطي الطعام، وبقايا الطعام تعود إلى السماد. وماء المطر يسقي ويدور. لا يوضع الروث طازجًا على ما يؤكل.','Manure becomes compost, compost feeds the pasture, the pasture gives food, and food scraps return to the compost. Rainwater waters and circulates. Fresh manure never goes on food crops.'),go:B('زر منطقة','Visit an area'),note:B('تصوّر للنقاش، والأحجام مكبرة للتوضيح. بناء حقيقي يحتاج إلى بيطري ومهندس وتراخيص.','A vision for discussion, with sizes enlarged for clarity. Building it for real needs a vet, an engineer and permits.')},u_=k=>t_(U_[k]);
function panel(){$('lv').innerHTML=[['map','gar'],['birds',0],['play','hive']].map(([v,n])=>`<button data-a="go" data-v="${v}" aria-current="${view===v}">${n?u_(n):t_(ZONES.birds[0])}</button>`).join('');let h='';
 const CALLS=window.SOUND?.CALL||{},back=btn(sel&&sel.zp?'zone':'go',sel&&(sel.zp||sel.up)||'map',U_.back);
 if(sel&&sel.bird){const b=sel.bird,s=BSRC[b.src];h=`<canvas id="pt" role="img" aria-label="${u_('pic')} ${t_(b.n)}"></canvas><h2>${t_(b.n)}</h2><p class="sm"><i dir="ltr">${b.sci}</i> · ${t_(HALLS[b.h].n)}</p>${CALLS[b.id]?`<div class="row" style="align-items:center">${btn('hear',b.id,U_.hear,undefined,'go')}<span class="sm">${u_('syn')}</span></div>`:''}<dl><dt>${u_('snd')}</dt><dd>${t_(b.v)}</dd><dt>${u_('eat')}</dt><dd>${t_(b.f)}</dd><dt>${u_('home')}</dt><dd>${t_(b.w)}</dd><dt>${u_('stat')}</dt><dd><span class="tag">${t_(b.s)}</span></dd></dl><p class="sm">${u_('src')}: <a href="${s[1]}" target="_blank" rel="noopener">${s[0]}</a>. ${u_('seen')}</p><div class="row">${back}</div>`}
 else if(sel&&sel.part)h=`<h2>${t_(sel.n)}</h2><p>${t_(sel.d)}</p>${sel.s?`<p class="sm">${u_('src')}: ${link(sel.s)}. ${u_('seen')}</p>`:`<p class="sm">${u_('dsg')}</p>`}<div class="row">${sel.id==='plan'?btn('flu',1,S.flu?U_.alOff:U_.al1,undefined,'go'):''}${!sel.zp&&sel.id==='roof'?btn('night',1,S.night?U_.dy:U_.nt,undefined,'go'):''}${sel.id==='glass'?btn('walk',0,U_.walk,undefined,'go'):''}${back}</div>`;
 else if(sel&&sel.cell){const a=ACT[sel.id];h=`<h2>${t_(PLAY[sel.id][0])}</h2><p>${t_(PLAY[sel.id][1])}</p><dl>${Object.keys(AUD).filter(k=>a[k]).map(k=>`<dt>${t_(AUD[k])}</dt><dd>${t_(a[k])}</dd>`).join('')}</dl><div class="row">${back}</div>`}
 else if(sel&&sel.zone){const z=ZONES[sel.id];h=`<h2>${t_(z[0])}</h2><p>${t_(z[1])}</p>${zonePanel(sel.id)}<div class="row">${back}</div>`}
 else if(view==='birds')h=`<h2>${t_(ZONES.birds[0])}</h2><p>${t_(ZONES.birds[1])} ${u_('any')}</p>${S.flu?`<div class="al"><b>${u_('al1')}</b><ul>${FLU.map(x=>`<li>${t_(x)}</li>`).join('')}</ul><p class="sm">${u_('srcs')}: ${link('aphis')}. ${link('farm')}.</p></div><p></p>`:''}<div class="row">${S.flu?`<button disabled>${u_('shut')}</button>`:btn('walk',0,U_.walk,undefined,'go')}${btn('night',1,S.night?U_.dy:U_.nt)}${btn('flu',1,S.flu?U_.alOff:U_.al)}</div>${HALLS.map((x,i)=>`<h3>${t_(x.n)}</h3><p>${t_(x.d)}</p><div class="row">${x.b.map(b=>btn('bird',b,BY[b].n)).join('')}</div>`).join('')}<p class="sm">${u_('hyb')} ${link('zaa')}</p>`;
 else if(view==='play')h=`<h2>${u_('all')}</h2><p>${u_('allp')}</p><div class="row">${Object.entries(AUD).map(([k,n])=>btn('aud',k,n,aud===k)).join('')}</div>${aud?`<dl>${Object.keys(PLAY).filter(k=>ACT[k][aud]).map(k=>`<dt>${t_(PLAY[k][0])}</dt><dd>${t_(ACT[k][aud])}</dd>`).join('')}</dl>`:`<div class="row">${Object.keys(PLAY).map(k=>btn('cell',k,PLAY[k][0])).join('')}</div>`}<h3>${u_('safe')}</h3><ul><li>${u_('s1')} ${link('cpsc')}</li><li>${u_('s2')}</li><li>${u_('s3')}</li><li>${u_('s4')}</li></ul>`;
 else h=`<h2>${u_('h')}</h2><p>${cyc?u_('cycp'):u_('hp')}</p><div class="row">${btn('cyc',1,cyc?U_.cycOff:U_.cyc,undefined,'go')}</div><h3>${u_('go')}</h3><div class="row">${btn('go','birds',ZONES.birds[0])}${btn('go','play',U_.hive)}${['rain','koi','pasture','compost','kitchen','sport','elder'].map(k=>btn('zone',k,ZONES[k][0])).join('')}</div><p class="sm">${u_('note')}</p><details><summary>${u_('srcs')}</summary><ul class="sm">${Object.keys(GS).map(k=>`<li>${link(k)}</li>`).join('')}</ul></details>`;
 $('body').innerHTML=h;if($('pt'))port()}
function port(){const c=$('pt'),b=sel.bird,w=c.clientWidth,k=Math.min(2,devicePixelRatio||1);c.width=w*k;c.height=170*k;const o=g;g=c.getContext('2d');g.setTransform(k,0,0,k,0,0);const h=HALLS[b.h],q=g.createLinearGradient(0,0,0,170);q.addColorStop(0,h.sky[0]);q.addColorStop(1,h.sky[1]);g.fillStyle=q;g.fillRect(0,0,w,170);el(h.gr,w/2,168,w*.7,34);const tall=b.leg+b.neck+9,z=Math.min(11,128/tall)*10/b.k;birdStand(b,w/2-(b.neck>3?0:8),150,z,0,1);g=o}
/* ---------- الأوامر ---------- */
const top0=()=>{$('body').scrollTop=0};
function go(v){view=v;sel=null;if(v!=='play')aud='';panel();top0();to(...VW[v])}
function pickPart(id){const p=P.find(q=>q.id===id);if(p.zp){view='map';sel={...p,part:1,up:'map'};panel();top0();const h=HB[p.zp];if(V.s<fit(h.R*2.1,h.R*1.9)*.8)to(h.x,h.y,h.R*2.1,h.R*1.9);return}view='birds';sel={...p,part:1,up:'birds'};panel();top0();if(V.s<fit(182,164)*.9)to(...VW.birds)}
function pickBird(id){view='birds';sel={bird:BY[id],up:'birds',n:BY[id].n};panel();top0()}
function pickCell(id){view='play';sel={cell:1,id,up:'play'};panel();top0();const h=HB[id];to(h.x,h.y,128,116)}
function pickZone(id){view='map';sel={zone:1,id,up:'map'};panel();top0();const h=HB[id];to(h.x,h.y,h.R*2.12,h.R*1.9)}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const a=b.dataset.a,v=b.dataset.v;
 if(a==='go')go(v);if(a==='bird')pickBird(v);if(a==='cell')pickCell(v);if(a==='zone')pickZone(v);if(a==='walk')WALK.open();if(a==='cyc'){cyc=!cyc;sel=null;keep();to(...VW.map)}if(a==='hear')SOUND.hear(v);
 if(a==='night'){S.night=!S.night;keep()}if(a==='flu'){S.flu=!S.flu;keep()}if(a==='aud'){aud=aud===v?'':v;keep()}
 if(a&&!b.isConnected)document.querySelector(`[data-a="${a}"][data-v="${v}"]`)?.focus({preventScroll:true});
 if(b.id==='run'){S.run=!S.run;ui()}
 const z=b.dataset.z;if(z){if(z==='pump')GZ.pump=!GZ.pump;if(z==='days')GZ.play=!GZ.play;if(z.startsWith('rec'))GZ.rec=+z[3];keep();document.querySelector(`[data-z="${z}"]`)?.focus({preventScroll:true})}
 if(b.id==='lng'){LANG=LANG==='en'?'ar':'en';try{localStorage.mlang=LANG}catch(e){}ui();panel();window.SOUND?.ui();sig='';lk='';if(!sel)to(...VW[view],true)}
 if(b.id==='zi'||b.id==='zo'){const s=clamp((fly?fly.b.s:V.s)*(b.id==='zi'?1.7:1/1.7)),f=free();to(V.x,V.y,f.w/s,f.h/s)}
 if(b.id==='hide'){$('pan').classList.toggle('min');ui()}});
const keep=()=>{const y=$('body').scrollTop;panel();$('body').scrollTop=y},clamp=s=>Math.max(fit(660,900),Math.min(fit(22,22),s));
/* ---------- اللمس ---------- */
const pt=new Map;let mv=0,pd=0;const lim=()=>{V.x=Math.max(-300,Math.min(300,V.x));V.y=Math.max(-300,Math.min(500,V.y))},zoomAt=(x,y,k)=>{const a=wor(x,y);V.s=clamp(V.s*k);const b=wor(x,y);V.x+=a[0]-b[0];V.y+=a[1]-b[1];lim()};
cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);pt.set(e.pointerId,[e.clientX,e.clientY]);if(pt.size===1)mv=0;fly=null;pd=0});
cv.addEventListener('pointermove',e=>{const o=pt.get(e.pointerId);if(!o)return;const n=[e.clientX,e.clientY],k=pt.size===2?2:1;mv+=Math.hypot(n[0]-o[0],n[1]-o[1]);pt.set(e.pointerId,n);if(k===2){const[a,b]=[...pt.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pd)zoomAt((a[0]+b[0])/2,(a[1]+b[1])/2,d/pd);pd=d;mv=99}if(mv>7){V.x-=(n[0]-o[0])/k/V.s;V.y-=(n[1]-o[1])/k/V.s;lim()}});
const up=e=>{if(!pt.delete(e.pointerId))return;pd=0;if(e.type==='pointerup'&&!pt.size&&mv<=7)tap(e.clientX,e.clientY)};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
function tap(px,py){const[u,v]=wor(px,py),s=V.s;const h=HX.find(h=>{const x=Math.abs(u-h.x),y=Math.abs(v-h.y);return y<h.R*.866&&x*1.732+y<h.R*1.732});if(!h){if(Math.hypot(u,v-312)<190)go('play');return}
 if(h.kind==='z'&&h.id!=='birds'&&h.R*2*s>Math.min(free().w,free().h)*.7){let b=null,bd=26;for(const p of P)if(p.zp===h.id){const d=Math.hypot(Math.max(0,Math.abs(u-p.x)-p.w/2),Math.max(0,Math.abs(v-p.y)-p.w/2.4))*s+Math.hypot(u-p.x,v-p.y)*s*.02;if(d<bd){bd=d;b=p}}if(b)return pickPart(b.id)}
 if(h.kind==='p')return view!=='play'&&s*120<150?go('play'):pickCell(h.id);if(h.id!=='birds')return pickZone(h.id);if(s<fit(182,164)*.8)return go('birds');
 let best=null,bd=1e9;for(const b of ST){const d=Math.hypot(u-b.x,v-(b.y-(b.b.leg+4+b.b.neck/2)*b.b.k*.5))*s;if(d<Math.max(18,b.b.k*4*s)&&d<bd){bd=d;best=()=>pickBird(b.b.id)}}
 for(const p of P)if(!p.zp){const dx=Math.max(0,Math.abs(u-p.x)-p.w/2)*s,dy=Math.max(0,Math.abs(v-p.y)-Math.min(6,p.w/3))*s,d=Math.hypot(dx,dy)+7;if(d<24&&d<bd){bd=d;best=()=>pickPart(p.id)}}
 if(best)best()}
cv.addEventListener('wheel',e=>{e.preventDefault();fly=null;zoomAt(e.clientX,e.clientY,Math.exp(-Math.max(-120,Math.min(120,e.deltaY))*.0022))},{passive:false});
cv.addEventListener('keydown',e=>{const d=50/V.s,m={ArrowLeft:[-d,0],ArrowRight:[d,0],ArrowUp:[0,-d],ArrowDown:[0,d]}[e.key],f=free();if(m){V.x+=m[0];V.y+=m[1];lim();e.preventDefault()}if(e.key==='+'||e.key==='=')zoomAt(f.x,f.y,1.3);if(e.key==='-')zoomAt(f.x,f.y,1/1.3)});
/* ---------- الحلقة ---------- */
let prev=0,sig='',lastD=0,dacc=0;function frame(n){requestAnimationFrame(frame);const dt=Math.max(0,Math.min(.05,(n-prev)/1000));prev=n;if(document.hidden||window.WALK?.on)return;if(S.run)S.t+=dt;if(GZ.play&&S.run){dacc+=dt;if(dacc>.35){dacc=0;GZ.day=GZ.day%56+1;const e=$('zD');if(e){e.value=GZ.day;$('zDO').textContent=GZ.day+' '+l_('of');$('zR').innerHTML=pastR()}}}const goal=S.night||S.flu?0:1;if(S.open!==goal)S.open=reduce?goal:Math.max(0,Math.min(1,S.open+Math.sign(goal-S.open)*dt*.8));if(fly)stepFly(dt);if(!fly&&!pt.size&&n-lastD<30)return;lastD=n;const q=[S.t,S.open,V.x,V.y,V.s,W,H,S.night,S.flu,aud,cyc,sel&&sel.id,GZ.A,GZ.mm,GZ.day,GZ.yr,GZ.pump,$('pan').offsetHeight].join();if(q===sig)return;sig=q;draw()}
function size(){W=innerWidth;H=innerHeight;D=Math.min(2,devicePixelRatio||1);cv.width=W*D;cv.height=H*D;sig=''}addEventListener('resize',()=>{size();if(!fly&&!sel)to(...VW[view],true)});document.fonts?.ready.then(()=>{sig=''});
const TX={ttl:B('حديقة الميزان','Al-Mizan Garden'),home:B('الميزان','Al-Mizan'),st:B('أوقف','Pause'),go:B('شغّل','Play'),hd:B('أخفِ اللوحة','Hide panel'),shw:B('أظهر اللوحة','Show panel'),cv:B('لوحة زووم للحديقة: اسحب للتحرك، وقرّب إصبعيك للتكبير، والمس أي شيء ليشرح نفسه','Zoom board of the garden: drag to move, pinch to zoom, and touch anything to learn about it'),zi:B('اقترب','Zoom in'),zo:B('ابتعد','Zoom out')};
function ui(){const d=document.documentElement;d.lang=LANG;d.dir=LANG==='en'?'ltr':'rtl';document.title=$('ttl').textContent=t_(TX.ttl);$('home').textContent=t_(TX.home);$('run').textContent=t_(S.run?TX.st:TX.go);$('hide').textContent=t_($('pan').classList.contains('min')?TX.shw:TX.hd);cv.setAttribute('aria-label',t_(TX.cv));$('zi').setAttribute('aria-label',t_(TX.zi));$('zo').setAttribute('aria-label',t_(TX.zo));$('lng').textContent=LANG==='en'?'ع':'EN';$('lng').setAttribute('aria-label',LANG==='en'?'العربية':'English')}
size();ui();panel();to(...VW.map,true);requestAnimationFrame(frame);
return{S,V,go,pickBird,pickPart,pickCell,pickZone,scr,P,HX,ST,fit,get sel(){return sel},get view(){return view},panel}})();
