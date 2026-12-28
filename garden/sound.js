// أصوات الحديقة: كلها مصنوعة هنا بالحساب (Web Audio)، دون تسجيلات. تقليد مبسط يتبع وصف الصوت في لوحة كل طائر.
window.SOUND=(()=>{
const SN={mute:B('أسكت الصوت','Mute'),snd:B('الصوت','Sound'),on:B('شغّل الصوت','Turn sound on')};
const $=i=>document.getElementById(i),R=(a,b)=>a+Math.random()*(b-a);let C=null,out=null,on=false,bed=null,place='',next=0,timer=0;
/* ---------- لبنات ---------- */
const buf=new WeakMap;function noise(c){if(!buf.has(c)){const b=c.createBuffer(1,c.sampleRate*3,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;buf.set(c,b)}const n=c.createBufferSource();n.buffer=buf.get(c);n.loop=true;return n}
const env=(c,o,t,d,v,a=.012,r)=>{const g=c.createGain();r=r||Math.min(.09,d*.4);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.setValueAtTime(v,Math.max(t+a,t+d-r));g.gain.linearRampToValueAtTime(0,t+d);g.connect(o);return g};
// نغمة: مسار ترددات [زمن نسبي، هرتز]
function tone(c,o,t,d,fs,v,type='sine',a,vib){const s=c.createOscillator();s.type=type;fs.forEach(([u,f],i)=>i?s.frequency.exponentialRampToValueAtTime(f,t+d*u):s.frequency.setValueAtTime(f,t));if(vib){const l=c.createOscillator(),q=c.createGain();l.frequency.value=vib[0];q.gain.value=vib[1];l.connect(q);q.connect(s.frequency);l.start(t);l.stop(t+d)}s.connect(env(c,o,t,d,v,a));s.start(t);s.stop(t+d+.02);return s}
function puff(c,o,t,d,f,q,v,type='bandpass'){const n=noise(c),b=c.createBiquadFilter();b.type=type;b.frequency.value=f;b.Q.value=q;n.connect(b);b.connect(env(c,o,t,d,v,.004));n.start(t,Math.random()*2);n.stop(t+d+.02)}
const band=(c,o,f,q)=>{const b=c.createBiquadFilter();b.type='bandpass';b.frequency.value=f;b.Q.value=q;b.connect(o);return b};
/* ---------- نداء كل طائر: يعيد مدته بالثواني ---------- */
const CALL={
zebra(c,o,t){let x=t;for(let i=0;i<3;i++){tone(c,o,x,.09,[[0,3100],[.5,3700],[1,2900]],.16,'triangle');x+=.17}for(let i=0;i<6;i++){tone(c,o,x,.07,[[0,2500+i%3*700],[1,3300-i%2*600]],.14,'triangle');x+=i%2?.13:.09}return x-t},
gould(c,o,t){tone(c,o,t,.32,[[0,5200],[.4,5700],[1,5000]],.07);tone(c,o,t+.55,.2,[[0,5600],[1,5200]],.05);return .8},
dove(c,o,t){for(const[x,d]of[[0,.75],[1,.85]]){tone(c,o,t+x,d,[[0,520],[.25,600],[1,540]],.2,'sine',.1,[5,7]);tone(c,o,t+x,d,[[0,1040],[.25,1200],[1,1080]],.025,'sine',.1)}return 2},
goura(c,o,t){const b=band(c,o,300,.8);tone(c,b,t,1.05,[[0,150],[.3,172],[1,146]],.38,'triangle',.18);tone(c,o,t,1.05,[[0,300],[.3,344],[1,292]],.17,'sine',.18);return 1.2},
java(c,o,t){let x=t;tone(c,o,x,.05,[[0,3600],[1,2600]],.15,'triangle');x+=.35;for(let i=0;i<3;i++){tone(c,o,x,.2,[[0,2350],[1,2330]],.12,'sine',.004);tone(c,o,x,.12,[[0,4700],[1,4660]],.035,'sine',.004);x+=.27-i*.05}for(let i=0;i<9;i++){tone(c,o,x,.05,[[0,i%3===2?1900:3000],[1,i%2?3500:2500]],.11,'triangle');x+=.085}return x-t},
flam(c,o,t){let x=t;for(let i=0;i<3;i++){const d=R(.16,.24),f=R(330,390),a=band(c,o,950,3),b=band(c,o,1700,5);tone(c,a,x,d,[[0,f],[.3,f*1.25],[1,f*.85]],.5,'sawtooth');tone(c,b,x,d,[[0,f],[.3,f*1.25],[1,f*.85]],.4,'sawtooth');x+=d+.07}return x-t},
spoon(c,o,t){let x=t;for(let i=0;i<9;i++){puff(c,o,x,.022,1500+i%2*500,3,.75);x+=.075+Math.abs(i-4)*.008}return x-t},
ibis(c,o,t){const b=band(c,o,620,1.6);tone(c,b,t,.34,[[0,190],[.35,240],[1,130]],.8,'sawtooth',.03,[34,26]);puff(c,b,t,.3,700,1,.3);return .4}};
/* ---------- أصوات الساحات والمناطق ---------- */
const FX={
splash(c,o,t){puff(c,o,t,.5,1700,.7,.16);for(let i=0;i<7;i++){const f=R(500,1300);tone(c,o,t+R(.05,.7),.07,[[0,f],[1,f*1.9]],.07)}return 1},
drop(c,o,t){const f=R(600,1500);tone(c,o,t,.06,[[0,f],[1,f*2]],.08);return .1},
ball(c,o,t){let x=t,g=.42;for(let i=0;i<4;i++){tone(c,o,x,.11,[[0,210],[1,105]],.4,'sine',.003);puff(c,o,x,.03,900,1,.18);x+=g;g*=.86}return x-t},
wood(c,o,t){for(let i=0;i<3;i++){const x=t+i*.21,f=[420,520,470][i];tone(c,o,x,.08,[[0,f],[1,f*.94]],.24,'triangle',.002);tone(c,o,x,.03,[[0,f*2.7],[1,f*2.6]],.08,'sine',.002)}return .7},
spring(c,o,t){for(let i=0;i<2;i++)tone(c,o,t+i*.62,.34,[[0,170],[.4,390],[1,190]],.15,'triangle',.01,[17,16]);return 1.3},
bell(c,o,t){const s=[523,587,659,784,880,1047];let x=t;for(let i=0;i<5;i++){const f=s[Math.random()*6|0];for(const[m,v,d]of[[1,.06,1.7],[2.76,.018,.9],[5.4,.007,.4]])tone(c,o,x,d,[[0,f*m],[1,f*m]],v,'sine',.004);x+=R(.24,.5)}return x-t+1.6},
chime(c,o,t){[659,784,988].forEach((f,i)=>tone(c,o,t+i*.2,.8,[[0,f],[1,f]],.09,'sine',.005));return 1.4},
toy(c,o,t){[784,880,988,784,1175].forEach((f,i)=>{tone(c,o,t+i*.23,.35,[[0,f],[1,f]],.08,'triangle',.004)});return 1.6},
cow(c,o,t){const b=band(c,o,520,.9);tone(c,b,t,1.3,[[0,125],[.3,165],[.75,150],[1,105]],.42,'sawtooth',.15);return 1.4},
sheep(c,o,t){const b=band(c,o,1000,1.4);tone(c,b,t,.75,[[0,370],[1,320]],.5,'sawtooth',.05,[9,28]);return .8},
hen(c,o,t){let x=t;const b=band(c,o,1200,1.5);for(let i=0;i<4;i++){tone(c,b,x,i===3?.22:.07,[[0,i===3?520:430],[1,i===3?800:360]],.4,'sawtooth',.006);x+=.2}return .9},
bee(c,o,t){tone(c,o,t,1.3,[[0,215],[.5,245],[1,205]],.05,'sawtooth',.4,[21,9]);return 1.4},
clink(c,o,t){for(let i=0;i<2;i++){const f=R(2100,2900);tone(c,o,t+i*.16,.3,[[0,f],[1,f]],.05,'sine',.002);tone(c,o,t+i*.16,.14,[[0,f*2.3],[1,f*2.3]],.02,'sine',.002)}return .5},
rustle(c,o,t){for(let i=0;i<3;i++)puff(c,o,t+i*.2,.16,R(2500,4200),.7,.07);return .7},
cricket(c,o,t){for(let i=0;i<3;i++)for(let k=0;k<3;k++)tone(c,o,t+i*.3+k*.035,.022,[[0,4300],[1,4300]],.045,'sine',.004);return 1}};
/* ---------- لكل مكان خلفية وأصوات متفرقة: [ريح، ماء، مطر، [أصوات]، أقل فاصل، أكثر فاصل] ---------- */
const SPOT={
map:[.05,0,0,['zebra','dove','rustle','bee','wood'],1.6,3.6],
birds:[.035,.02,0,['zebra','gould','dove','goura','java','flam','spoon'],.9,2.2],
hall0:[.06,0,0,['zebra','zebra','gould','dove','rustle'],.7,1.9],
hall1:[.05,0,0,['goura','java','java','rustle'],.8,2.2],
hall2:[.025,.09,0,['flam','spoon','ibis','drop','flam'],.8,2.2],
rain:[.02,.03,.13,['drop','drop','zebra'],.3,1.1],koi:[.015,.12,0,['drop','splash','dove'],.8,2.4],
pasture:[.06,0,0,['cow','sheep','hen','bee'],1.4,3.4],compost:[.05,0,0,['rustle','wood','bee'],1.2,3],kitchen:[.02,0,0,['clink','bee','clink'],1.1,2.8],
sport:[.05,0,0,['ball','wood','zebra','rustle'],1,2.8],elder:[.04,0,0,['bell','dove','zebra','rustle'],1.6,3.6],
play:[.03,.03,0,['ball','splash','bell','toy','wood'],1.2,2.8],
hub:[.03,0,0,['chime','zebra'],2.4,4.6],ball:[.02,0,0,['ball'],.5,1.6],climb:[.05,0,0,['wood','rustle'],.8,2],water:[.01,.13,0,['splash','drop'],.4,1.3],gym:[.015,0,0,['spring','wood'],.8,2],calm:[.03,0,0,['bell'],.6,2.4],tiny:[.025,0,0,['toy','rustle'],1.4,3.2],
night:[.03,0,0,['cricket','cricket','cricket','dove'],.5,1.5]};
const where=()=>{const G=window.GARDEN,n=G.S.night;if(window.WALK.on)return n?'night':'hall'+Math.min(2,Math.floor(WALK.z/40));const V=G.V,k=V.s/G.fit(344,332);if(n)return'night';if(k<.72)return'map';let b=null,bd=1e9;for(const h of G.HX){const d=Math.hypot(h.x-V.x,h.y-V.y)/h.R;if(d<bd){bd=d;b=h}}return b.kind==='p'&&k<1.6?'play':b.id};
function mkBed(c,o){const mk=(type,f,q)=>{const n=noise(c),b=c.createBiquadFilter(),v=c.createGain();b.type=type;b.frequency.value=f;b.Q.value=q;v.gain.value=0;n.connect(b);b.connect(v);v.connect(o);n.start();return{b,v}};
 const w=mk('lowpass',420,.4),a=mk('bandpass',900,.6),r=mk('highpass',2600,.3);
 for(const[p,f,d]of[[w.b.frequency,.11,170],[a.b.frequency,.37,260]]){const l=c.createOscillator(),q=c.createGain();l.frequency.value=f;q.gain.value=d;l.connect(q);q.connect(p);l.start()}return[w.v,a.v,r.v]}
function boot(){if(!C){const A=window.AudioContext||window.webkitAudioContext;if(!A)return false;C=new A;out=C.createGain();out.gain.value=.9;const k=C.createDynamicsCompressor();k.threshold.value=-14;k.ratio.value=5;out.connect(k);k.connect(C.destination)}C.resume?.();return true}
function via(pan,vol){const v=C.createGain();v.gain.value=vol;if(C.createStereoPanner){const p=C.createStereoPanner();p.pan.value=Math.max(-.85,Math.min(.85,pan));v.connect(p);p.connect(out)}else v.connect(out);return v}
function play(id,pan=0,vol=1){if(!C)return 0;const f=CALL[id]||FX[id];return f?f(C,via(pan,vol),C.currentTime+.03):0}
function tick(){if(!on||document.hidden)return;const w=where(),s=SPOT[w];if(w!==place){place=w;bed.forEach((g,i)=>g.gain.setTargetAtTime(s[i],C.currentTime,.6));next=C.currentTime+.4}
 if(C.currentTime>=next){let id=s[3][Math.random()*s[3].length|0],pan=R(-.7,.7),vol=R(.35,.75);
  if(WALK.on&&CALL[id]){const h=WALK.hot.filter(q=>q[3]===id);if(h.length){const q=h[Math.random()*h.length|0];pan=q[0]/innerWidth*2-1;vol=Math.min(1,.3+q[2]/90)}else vol*=.6}
  next=C.currentTime+play(id,pan,vol)+R(s[4],s[5])}}
function set(v){if(v&&!boot())return;on=v;if(on){if(!bed)bed=mkBed(C,out);place='';clearInterval(timer);timer=setInterval(tick,120)}else{clearInterval(timer);bed?.forEach(g=>g.gain.setTargetAtTime(0,C.currentTime,.12))}try{localStorage.gsound=on?1:''}catch(e){}ui()}
function hear(id){if(!CALL[id]||!boot())return;play(id,0,1);if(on)next=C.currentTime+3}
function ui(){for(const i of['snd','ws']){const b=$(i);b.setAttribute('aria-pressed',on);if(i==='ws')b.textContent=t_(on?SN.mute:SN.snd);else{b.setAttribute('aria-label',t_(on?SN.mute:SN.on));b.innerHTML=`<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.500v-13L7.500 9.500z" fill="currentColor"/>${on?'<path d="M15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>':'<path d="M16 9.500l5 5M21 9.500l-5 5"/>'}</svg>`}}}
$('snd').onclick=$('ws').onclick=()=>set(!on);ui();
document.addEventListener('visibilitychange',()=>{if(!C)return;document.hidden?C.suspend():on&&C.resume()});
// من شغّل الصوت سابقًا يعود إليه عند أول لمسة، لأن المتصفح يمنعه قبلها
let was='';try{was=localStorage.gsound}catch(e){}if(was)addEventListener('click',e=>{if(!on&&!e.target.closest('#snd,#ws'))set(true)},{once:true});
return{ui,hear,set,has:id=>!!CALL[id],CALL,FX,SPOT,where,mkBed,get on(){return on},get place(){return place},get ctx(){return C}}})();
