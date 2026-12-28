// المشي داخل النفق: منظور من عين الزائر. المتر وحدة، والطيور مكبرة قليلًا.
window.WALK=(()=>{
const W_={hint:B('المس أي طائر لتقرأ لوحته. واسحب يمينًا ويسارًا لتنظر حولك.','Touch any bird to read its plate. Drag left or right to look around.'),stop:B('قف','Stop'),walk:B('امشِ','Walk'),out:B('اخرج','Leave'),pos:B('مكانك في النفق','Where you are in the tunnel'),ttl:B('المشي داخل نفق الطيور','Walking inside the bird tunnel')};
const $=i=>document.getElementById(i),c=$('wc'),x2=c.getContext('2d'),LEN=40,R=2.5,EY=1.6;let W,H,D,F0,on=false,z=0,go=true,yaw=0,ty=0,t=0,prev=0,hot=[],hall=-1,from=null;
const OB=[[],[],[]],BD=[[],[],[]];
for(let h=0;h<3;h++){for(let i=0;i<26;i++){const s=i%2?1:-1,x=s*(4.2+rnd(i*3+h*50)*13),zz=1+rnd(i*7+h*31)*37;OB[h].push({x,z:zz,k:h===0?(rnd(i+h)>.62?'tree':'grass'):h===1?(rnd(i)>.35?'tree':'palm'):(rnd(i)>.62?'palm':'reed'),h:(h===0?4:h===1?7:5)*(.7+rnd(i*9)*.6),i})}
 HALLS[h].b.forEach((id,j)=>{const b=BY[id],n=h===2?4:h===1&&j<2?3:6;for(let k=0;k<n;k++){const r=q=>rnd(h*97+j*41+k*13+q),ground=(id==='dove'&&k<4)||(h===1&&j<2&&k<2)||(h===2&&k<3);BD[h].push({b,ground,x:(k%2?1:-1)*(3.3+r(1)*(ground?4.5:7)),z:2+r(2)*35,y:4.4+r(3)*4.4,a:4+r(4)*5,s:.35+r(5)*.35,p:r(6)*6.28})}})}
const pr=(x,y,d)=>[W/2+(x+yaw*d)*F0/d,H*.44-(y-EY)*F0/d,F0/d];
function archP(d){const[a,b]=pr(-R,0,d),[c1]=pr(R,0,d),[,e]=pr(0,1.2,d),r=(c1-a)/2;g.moveTo(a,b);g.lineTo(a,e);g.arc((a+c1)/2,e,r,Math.PI,TAU);g.lineTo(c1,b)}
function bg(h,d1){const A=HALLS[h],n=GARDEN.S.night,[,hy]=pr(0,0,d1),q=g.createLinearGradient(0,0,0,hy);q.addColorStop(0,n?'#141c3e':A.sky[0]);q.addColorStop(1,n?'#3a4470':A.sky[1]);g.fillStyle=q;g.fillRect(0,0,W,hy+1);const w=g.createLinearGradient(0,hy,0,H);w.addColorStop(0,n?'#39474a':A.gr);w.addColorStop(1,n?'#242f33':h===2?'#d9c48a':h===1?'#4c9442':'#b8b04a');g.fillStyle=w;g.fillRect(0,hy,W,H-hy);if(h===2)rc(n?'#27457a':'#66bfe6',0,hy+(H-hy)*.02,W,(H-hy)*.98)}
function wallAt(d,h,next){const[l,b]=pr(-140,0,d),[r]=pr(140,0,d),[,tp]=pr(0,13,d);g.fillStyle=GARDEN.S.night?'#3b3a55':HALLS[h].wall;g.beginPath();g.rect(l,tp,r-l,b-tp);archP(d);g.fill('evenodd');
 g.save();g.beginPath();g.rect(l,tp,r-l,b-tp);archP(d);g.clip('evenodd');for(let i=0;i<9;i++){const[u,v,s]=pr(-26+i*6.5,0,d);g.fillStyle=GARDEN.S.night?'#ffffff10':'#ffffff4d';g.beginPath();g.ellipse(u,v,5.2*s,(3.4+rnd(i+h*9)*4)*s,0,0,TAU);g.fill()}g.restore();
 // لوحة اسم القاعة التالية
 const[u,v,k]=pr(0,5,d);if(next&&k>14){g.fillStyle='#fff';g.beginPath();g.roundRect(u-1.9*k,v-.55*k,3.8*k,1.1*k,.2*k);g.fill();g.fillStyle='#1a1630';g.font=`700 ${.58*k}px Alexandria,Tahoma`;g.textAlign='center';g.textBaseline='middle';g.direction=LANG==='en'?'ltr':'rtl';g.fillText(next,u,v+.04*k)}}
function scene(h,z0,z1,clip){// كل ما بين z0 وz1 من القاعة h
 const n=GARDEN.S.night,L=[];const base=h*LEN;for(const o of OB[h])L.push([base+o.z-z,o,0]);for(const b of BD[h]){let x=b.x,zz=b.z,y=0,f=0;if(!b.ground&&!n){const a=t*b.s+b.p;x=Math.sin(a)*(b.a+2);zz=b.z+Math.cos(a)*4;zz=Math.max(1,Math.min(39,zz));y=b.y+Math.sin(a*2.1)*.6;f=Math.cos(a)<0}else if(n&&!b.ground)y=h===2?0:3.2+b.p*.2;else f=b.x>0;L.push([base+zz-z,b,1,x,y,f])}
 L.sort((a,b)=>b[0]-a[0]);
 // عوارض السقف والشبكة
 for(let k=10;k>=0;k--){const d=base+k*4-z;if(d<.9||d>z1+.1)continue;const[a,y]=pr(-22,13,d),[b2]=pr(22,13,d);S_(n?'#8892b5':'#ffffffb0',Math.max(.7,F0/d*.09),()=>{g.moveTo(a,y);g.lineTo(b2,y)})}
 for(const[d,o,k,x,y,f]of L){if(d<.8||d>z1)continue;if(!k){const[u,v,s]=pr(o.x,0,d);if(u<-o.h*s||u>W+o.h*s)continue;const hh=o.h*s;if(o.k==='tree')tree(u,v,hh,o.i);else if(o.k==='palm')palm(u,v,hh);else for(let i=0;i<7;i++){const q=(i-3)*.09*s;ln(o.k==='reed'?'#5b9a3c':'#c9b84a',Math.max(.8,.04*s),u+q,v,u+q*1.5+Math.sin(t+i+o.i)*.04*s,v-(.8+rnd(i+o.i))*s);if(o.k==='reed'&&i%2)el('#8a5a34',u+q*1.5,v-(.8+rnd(i+o.i))*s,.05*s,.16*s)}continue}
  const[u,v,s]=pr(x,y,d),kk=s*(o.b.k<1?1.35:1);if(u<-kk*2||u>W+kk*2)continue;const st=o.ground||n;if(st){if(y>0){ln('#8a5a34',Math.max(1,s*.09),u-s*1.1,v,u+s*1.1,v);ln('#8a5a34',Math.max(1,s*.07),u+s*.8,v,u+s*1.2,v+y*s)}birdStand(o.b,u,v,kk,f,t*1.4+o.p)}else birdFly(o.b,u,v,kk,f,t*(o.b.k<1?16:6.5)+o.p);if(d<24)hot.push([u,v-(st?(o.b.leg+4+o.b.neck*.5)*o.b.k*kk/10:0),Math.max(24,o.b.k*kk*.6),o.b.id])}}
function draw(){g=x2;g.setTransform(D,0,0,D,0,0);hot=[];const h=Math.min(2,Math.floor(z/LEN)),end=(h+1)*LEN-z,n=GARDEN.S.night;bg(h,Math.max(end,6));
 if(end<LEN){const d=Math.max(end,.35);if(h<2){g.save();g.beginPath();archP(d);g.clip();bg(h+1,d+LEN);scene(h+1,0,d+LEN);g.restore();wallAt(d,h,t_(HALLS[h+1].n))}else{g.save();g.beginPath();archP(d);g.clip();rc('#fff8e0',0,0,W,H);g.restore();wallAt(d,h,t_('خلية اللعب'))}}
 scene(h,0,end);
 // النفق: الأرضية ثم الأقواس من البعيد إلى القريب
 const far=Math.max(end,.4);{const[a,b]=pr(-R,0,far),[c1]=pr(R,0,far),[p,q]=pr(-R,0,.7),[r]=pr(R,0,.7);po(n?'#5b4630':'#d9a066',a,b,c1,b,r,q,p,q);for(let k=Math.ceil(z);k<z+far;k++){const d=k-z;if(d<.7)continue;const[u,v]=pr(-R,0,d),[w]=pr(R,0,d);ln('#a86f3890',Math.max(.6,F0/d*.02),u,v,w,v)}}
 // زوار أمامك
 [[-1,9,2],[.9,15,5],[1.2,26,8]].forEach(([x,dz,i])=>{const zz=((dz+t*.5*(i%2?1:-1))%LEN+LEN)%LEN+h*LEN-z;if(zz>1.6&&zz<end){const[u,v,s]=pr(x,0,zz);randP(u,v,1.7*s,i+40,{w:t*6+i})}});
 for(let k=Math.floor((z+far)/4)*4;k>z;k-=4){const d=k-z;if(d<.75)continue;S_(n?'#5f86c0':'#1277c9',Math.max(1,F0/d*.07),()=>archP(d));if(d<13){g.fillStyle=n?'#ffffff40':'#ffffffa0';for(let m=0;m<4;m++){const dd=d-m;if(dd<.8)continue;const rr=Math.max(.6,F0/dd*.012);for(let i=1;i<22;i++){const a=Math.PI*i/22,[u,v]=pr(-Math.cos(a)*R,1.2+Math.sin(a)*R,dd);g.fillRect(u-rr,v-rr,rr*2,rr*2)}for(const sx of[-R,R])for(const yy of[.3,.6,.9]){const[u,v]=pr(sx,yy,dd);g.fillRect(u-rr,v-rr,rr*2,rr*2)}}}}
 for(const sx of[-R+.25,R-.25]){const[a,b]=pr(sx,1,far),[u,v]=pr(sx,1,.8);ln('#8a5a34',Math.max(3,W*.008),a,b,u,v)}
 if(n){g.fillStyle='#0a123060';g.fillRect(0,0,W,H)}
 if(h!==hall){hall=h;$('wh').textContent=t_(HALLS[h].n);$('wd').textContent=t_(HALLS[h].d);say()}}
function say(id){const b=BY[id];$('wp').dataset.b=id||'';$('wp').innerHTML=b?`<b>${t_(b.n)}</b> <span class="tag">${t_(b.s)}</span><br>${t_(b.v)} ${t_('طعامه')}: ${t_(b.f)}`:t_(W_.hint)}
function ui(){$('wg').textContent=t_(go?W_.stop:W_.walk);$('wn').textContent=t_(GARDEN.S.night?'النهار':'الليل');$('wx').textContent=t_(W_.out);$('wl').textContent=t_(W_.pos);$('walk').setAttribute('aria-label',t_(W_.ttl))}
function size(){W=innerWidth;H=innerHeight;D=Math.min(2,devicePixelRatio||1);c.width=W*D;c.height=H*D;F0=Math.min(W*1.05,H*.72)}
function frame(n){if(!on)return;requestAnimationFrame(frame);const dt=Math.max(0,Math.min(.05,(n-prev)/1000));prev=n;if(document.hidden)return;t+=GARDEN.S.run?dt:0;if(go){z+=dt*1.7;if(z>=118){z=118;go=false;ui()}$('wz').value=z}yaw+=(ty-yaw)*Math.min(1,dt*6);draw()}
function open(){if(GARDEN.S.flu)return;on=true;from=document.activeElement;$('walk').hidden=false;if(z>=117)z=0;go=!matchMedia('(prefers-reduced-motion:reduce)').matches;hall=-1;ty=yaw=0;say();size();ui();prev=performance.now();requestAnimationFrame(frame);$('wx').focus({preventScroll:true})}
function close(){on=false;$('walk').hidden=true;document.querySelector('[data-a=walk]')?.focus({preventScroll:true})}
$('wx').onclick=close;$('wg').onclick=()=>{go=!go;if(go&&z>=117)z=0;ui()};$('wn').onclick=()=>{GARDEN.S.night=!GARDEN.S.night;GARDEN.panel();ui()};$('wz').oninput=e=>{z=+e.target.value;go=false;ui()};
let p=null;c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);p={x:e.clientX,y:e.clientY,t:ty,z,m:0}};c.onpointermove=e=>{if(!p)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;p.m=Math.max(p.m,Math.hypot(dx,dy));if(p.m>7){ty=Math.max(-.6,Math.min(.6,p.t+dx/W*1.3));if(Math.abs(dy)>30){z=Math.max(0,Math.min(118,p.z+(dy>0?dy-30:dy+30)*.03));$('wz').value=z}}};
c.onpointerup=e=>{if(p&&p.m<=7){let b=null,bd=1e9;for(const[x,y,r,id]of hot){const d=Math.hypot(e.clientX-x,e.clientY-y);if(d<r+8&&d<bd){bd=d;b=id}}if(b){go=false;ui();say(b);if(window.SOUND?.on)SOUND.hear(b)}}p=null};c.onpointercancel=()=>{p=null};
addEventListener('keydown',e=>{if(!on)return;if(e.key==='Escape')close();if(e.key==='Tab'){const f=[$('wx'),$('wz'),$('wg'),$('wn'),$('ws')],i=f.indexOf(document.activeElement);e.preventDefault();f[(i+(e.shiftKey?4:1)+5)%5].focus()}});addEventListener('resize',()=>on&&size());
return{open,close,get on(){return on},get hot(){return hot},set z(v){z=v;go=false;ui()},get z(){return z}}})();
