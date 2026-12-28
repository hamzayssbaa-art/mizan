// النماذج الحسابية: لا رسم هنا. كل رقم يظهر في الموقع يخرج من هذا الملف.
const SIM=(()=>{
const DEG=Math.PI/180,RI=620,RM=1310,RO=2000,RT=2350;
/* ---------- أقصر طريق (Dijkstra) ---------- */
function route(n,adj,src,cost){const d=Array(n).fill(Infinity),pe=Array(n).fill(-1),done=Array(n).fill(false);d[src]=0;
 for(;;){let u=-1;for(let i=0;i<n;i++)if(!done[i]&&d[i]<Infinity&&(u<0||d[i]<d[u]))u=i;if(u<0)break;done[u]=true;
  for(const e of adj[u]){const c=d[u]+cost(e);if(c<d[e.b]-1e-12){d[e.b]=c;pe[e.b]=e}}}return{d,pe}}
/* ---------- المدينة ----------
 العقد: 0-5 داخلية، 6-11 وسطى، 12-17 على الطريق الدائري. الأطوال بالمتر، والسعة سيارة/ساعة لكل اتجاه. */
const E=[];const add=(a,b,L,cap,v,kind)=>{E.push({a,b,L,cap,v,kind,i:E.length});E.push({a:b,b:a,L,cap,v,kind,i:E.length})};
for(let i=0;i<6;i++){const j=(i+1)%6;add(i,6+i,RM-RI,1400,30,'spoke');add(6+i,12+i,RO-RM,1400,30,'spoke');add(6+i,6+j,60*DEG*RM,800,30,'cross');add(i,j,60*DEG*RI,800,25,'inner');add(12+i,12+j,60*DEG*RO,3600,60,'ring')}
const min=(L,v)=>L/1000/v*60;
const P={acc:5,wait:4,walk:4,tram:18,bike:14,theta:.2,occ:1.2,toCentre:.35};
function city(D,sectors){// D: رحلة/ساعة. توازن بين السيارة والترام والدراجة، ثم توزيع على أسرع طريق (MSA)
 const use=E.filter(e=>!sectors||(e.kind!=='cross'&&e.kind!=='inner')),adj=Array.from({length:18},()=>[]);use.forEach(e=>adj[e.a].push(e));
 const tadj=Array.from({length:18},()=>[]);E.filter(e=>e.kind==='spoke'||e.kind==='inner').forEach(e=>tadj[e.a].push(e));
 const badj=Array.from({length:18},()=>[]);E.filter(e=>e.kind!=='ring').forEach(e=>badj[e.a].push(e));
 const f=new Float64Array(E.length),tt=e=>min(e.L,e.v)*(1+.15*(f[e.i]/e.cap)**4);
 const od=[];for(let i=0;i<6;i++){od.push([i,i,D/6*P.toCentre]);for(let j=0;j<6;j++)if(j!==i)od.push([i,6+j,D/6*(1-P.toCentre)/5])}
 let out;
 for(let k=1;k<=160;k++){const y=new Float64Array(E.length);let T=0,car=0,tram=0,bike=0,Tc=0;
  for(let i=0;i<6;i++){const c=route(18,adj,6+i,tt),
   // الترام في مسار خاص على الشعاع. وعلى الحلقة الداخلية يشارك السيارات في المدينة المفتوحة فيتأخر معها
   t=route(18,tadj,6+i,e=>e.kind==='inner'&&!sectors?Math.max(min(e.L,P.tram),tt(e)):min(e.L,P.tram)),b=route(18,badj,6+i,e=>min(e.L,P.bike));
   for(const[o,d,q]of od)if(o===i){const tc=c.d[d]+P.acc,tr=t.d[d]+P.wait+P.walk,tb=b.d[d]+2,m=Math.min(tc,tr,tb),x=[tc,tr,tb].map(z=>Math.exp(-P.theta*(z-m))),s=x[0]+x[1]+x[2];
    const qc=q*x[0]/s;car+=qc;tram+=q*x[1]/s;bike+=q*x[2]/s;Tc+=qc*tc;T+=qc*tc+q*x[1]/s*tr+q*x[2]/s*tb;
    for(let n=d;n!==6+i;){const e=c.pe[n];y[e.i]+=qc/P.occ;n=e.a}}}
  out={mean:T/D,carTime:Tc/car,car:car/D,tram:tram/D,bike:bike/D};
  const w=1/(k+1);for(let i=0;i<f.length;i++)f[i]+=w*(y[i]-f[i])}
 let inside=0,km=0;for(const e of E){const v=f[e.i]*e.L/1000;km+=v;if(e.kind==='cross'||e.kind==='inner')inside+=v}
 return{...out,flow:f,time:Float64Array.from(E,tt),vc:Float64Array.from(E,e=>f[e.i]/e.cap),inside,km}}
/* ---------- شبكة الدولة ----------
 0 العاصمة، 1-6 المراكز. الزمن بالدقائق. */
const HUB=[[0,0]];for(let i=0;i<6;i++)HUB.push([22000*Math.cos(i*60*DEG),22000*Math.sin(i*60*DEG)]);
const LINKS=[];for(let i=1;i<=6;i++)LINKS.push({a:0,b:i,k:'land',m:22});
for(let i=1;i<=6;i++){const j=i%6+1;LINKS.push({a:i,b:j,k:i===2?'sea':'land',m:i===2?55:26})}
LINKS.push({a:2,b:5,k:'air',m:48});
function net(down,single){// كل مركز يرسل شحنة إلى كل مركز عامل
 const L=LINKS.filter(l=>(!single||l.a===0)&&!down.has(l.a)&&!down.has(l.b)),adj=Array.from({length:7},()=>[]);
 L.forEach(l=>{adj[l.a].push({b:l.b,a:l.a,l});adj[l.b].push({b:l.a,a:l.b,l})});
 const load=new Map(LINKS.map(l=>[l,[0,0]])),thru=Array(7).fill(0);let want=0,got=0,T=0;
 for(let i=0;i<7;i++)if(!down.has(i)){const r=route(7,adj,i,e=>e.l.m);for(let j=0;j<7;j++)if(j!==i&&!down.has(j)){want++;if(r.d[j]<Infinity){got++;T+=r.d[j];for(let n=j;n!==i;){const e=r.pe[n];load.get(e.l)[e.a===e.l.a?0:1]++;if(e.a!==i)thru[e.a]++;n=e.a}}}}
 return{want,got,mean:got?T/got:0,load,thru}}
/* ---------- درس النمل: نموذج Nagel–Schreckenberg ---------- */
class Lane{constructor(n,cars,cap){this.n=n;this.c=Array(n).fill(-1);this.set(cars,cap);this.f=[]}
 set(cars,cap){this.total=cars;this.cap=cap;let on=this.c.filter(v=>v>=0).length;const goal=Math.min(cars,cap);
  while(on>goal){const i=this.c.findIndex(v=>v>=0);this.c[i]=-1;on--}
  while(on<goal){let i=Math.floor(Math.random()*this.n);while(this.c[i]>=0)i=(i+1)%this.n;this.c[i]=0;on++}this.wait=cars-goal;this.f=[]}
 step(){const n=this.n,c=this.c,o=Array(n).fill(-1);let moved=0;for(let i=0;i<n;i++)if(c[i]>=0){let g=1;while(g<=4&&c[(i+g)%n]<0)g++;let v=Math.min(c[i]+1,3,g-1);if(v>0&&Math.random()<.25)v--;o[(i+v)%n]=v;moved+=v}
  this.c=o;this.f.push(moved/n);if(this.f.length>150)this.f.shift()}
 get flow(){return this.f.length?this.f.reduce((a,b)=>a+b,0)/this.f.length:0}}
return{E,P,city,HUB,LINKS,net,Lane,RI,RM,RO,RT,DEG}})();
if(typeof module!=='undefined')module.exports=SIM;
