// الأرض: كرة من خلايا سداسية و12 خلية خماسية (تقسيم عشريني الوجوه بتردد 3، ثم ثنائيه).
// The globe: a Goldberg-style tiling (dual of a frequency-3 geodesic icosahedron): 80 hexagons + 12 pentagons.
const GLOBE=(()=>{
 const p=(1+Math.sqrt(5))/2,N=v=>{const l=Math.hypot(...v);return v.map(x=>x/l)};
 let V=[[-1,p,0],[1,p,0],[-1,-p,0],[1,-p,0],[0,-1,p],[0,1,p],[0,-1,-p],[0,1,-p],[p,0,-1],[p,0,1],[-p,0,-1],[-p,0,1]].map(N);
 const F=[];for(let a=0;a<12;a++)for(let b=a+1;b<12;b++)for(let c=b+1;c<12;c++){const d=(i,j)=>Math.hypot(...V[i].map((x,k)=>x-V[j][k]));if(d(a,b)<1.1&&d(b,c)<1.1&&d(a,c)<1.1)F.push([a,b,c])}
 const f=3,P=[],key=new Map,T=[];
 const id=v=>{v=N(v);const k=v.map(x=>x.toFixed(4)).join();if(!key.has(k)){key.set(k,P.length);P.push(v)}return key.get(k)};
 for(const[a,b,c]of F){const g={};for(let i=0;i<=f;i++)for(let j=0;i+j<=f;j++){const k=f-i-j;g[i+','+j]=id(V[a].map((x,q)=>(i*x+j*V[b][q]+k*V[c][q])/f))}
  for(let i=0;i<f;i++)for(let j=0;i+j<f;j++){T.push([g[i+','+j],g[(i+1)+','+j],g[i+','+(j+1)]]);if(i+j<f-1)T.push([g[(i+1)+','+j],g[(i+1)+','+(j+1)],g[i+','+(j+1)]])}}
 const cen=T.map(t=>N([0,1,2].map(q=>t.reduce((s,v)=>s+P[v][q],0))));
 const cells=P.map((c,vi)=>{const ts=T.map((t,i)=>t.includes(vi)?i:-1).filter(i=>i>=0);
  // ترتيب الرؤوس حول مركز الخلية
  const u=N(Math.abs(c[0])<.9?[0,-c[2],c[1]]:[-c[2],0,c[0]]),w=[c[1]*u[2]-c[2]*u[1],c[2]*u[0]-c[0]*u[2],c[0]*u[1]-c[1]*u[0]];
  const poly=ts.map(i=>cen[i]).sort((A,B)=>Math.atan2(A[0]*w[0]+A[1]*w[1]+A[2]*w[2],A[0]*u[0]+A[1]*u[1]+A[2]*u[2])-Math.atan2(B[0]*w[0]+B[1]*w[1]+B[2]*w[2],B[0]*u[0]+B[1]*u[1]+B[2]*u[2]));
  return{c,poly,pent:ts.length===5}});
 // الخلية التي يقوم عليها الاتحاد: خلية سداسية قريبة من خماسية لتظهر المحميات
 const pents=cells.filter(x=>x.pent);let home=cells.find(x=>!x.pent&&pents.some(q=>Math.hypot(...q.c.map((v,i)=>v-x.c[i]))<.45));
 // دوران يجعل خلية الاتحاد في الوسط ورأسها الأول على الزاوية صفر
 const z=home.c,ref=Math.abs(z[1])<.9?[0,1,0]:[1,0,0],xa=N([ref[1]*z[2]-ref[2]*z[1],ref[2]*z[0]-ref[0]*z[2],ref[0]*z[1]-ref[1]*z[0]]),ya=[z[1]*xa[2]-z[2]*xa[1],z[2]*xa[0]-z[0]*xa[2],z[0]*xa[1]-z[1]*xa[0]];
 let rot=v=>[v[0]*xa[0]+v[1]*xa[1]+v[2]*xa[2],v[0]*ya[0]+v[1]*ya[1]+v[2]*ya[2],v[0]*z[0]+v[1]*z[1]+v[2]*z[2]];
 const v0=rot(home.poly[0]),spin=-Math.atan2(v0[1],v0[0]),cs=Math.cos(spin),sn=Math.sin(spin);
 const prj=v=>{const q=rot(v);return[q[0]*cs-q[1]*sn,q[0]*sn+q[1]*cs,q[2]]};
 // بر وبحر من خيال: مراكز قارات عشوائية ثابتة. لا حدود حقيقية.
 const r=rng(91),con=[home.c,...Array.from({length:5},()=>N([r()-.5,r()-.5,r()-.5]))];
 const out=cells.map((x,i)=>{const land=x===home||con.some((k,j)=>x.c[0]*k[0]+x.c[1]*k[1]+x.c[2]*k[2]>(j?.72:.55));return{pent:x.pent,home:x===home,land,pts:x.poly.map(prj),c:prj(x.c),tone:r()}});
 const H=out.find(x=>x.home),R=H.pts.reduce((s,q)=>s+Math.hypot(q[0],q[1]),0)/6;
 return{cells:out,R}})();
const LANDC=['#bfe3a0','#a8d88a','#d8e7a6','#cfe0b4'],SEAC=['#8fd0f0','#7cc7ee','#9ad8f2'];
// يرسم الكرة في سياق مقاسه نصف القطر 1 حول (0,0)
function paintGlobe(g,sel){const G=g.createRadialGradient(-.3,-.35,.1,0,0,1.15);G.addColorStop(0,'#bfe9fb');G.addColorStop(1,'#4fa8d8');g.beginPath();g.arc(0,0,1,0,TAU);g.fillStyle=G;g.fill();
 for(const x of GLOBE.cells){if(x.c[2]<-.05)continue;g.beginPath();x.pts.forEach((q,i)=>{const s=q[2]<0?1/Math.hypot(q[0],q[1]):1;i?g.lineTo(q[0]*s,q[1]*s):g.moveTo(q[0]*s,q[1]*s)});g.closePath();
  g.fillStyle=x.pent?(x.land?'#3fae5a':'#2d8fc4'):x.home?'#fff3dc':x.land?LANDC[Math.floor(x.tone*4)]:SEAC[Math.floor(x.tone*3)];g.fill();g.lineWidth=.006;g.strokeStyle='#ffffffaa';g.stroke();
  if(x.pent){const[cx_,cy_]=x.c;g.save();g.translate(cx_,cy_);const s=.045*(.4+.6*x.c[2]);g.beginPath();g.moveTo(0,-s);g.quadraticCurveTo(s,0,0,s);g.quadraticCurveTo(-s,0,0,-s);g.fillStyle='#ffffff';g.fill();g.restore()}}
 g.beginPath();g.arc(0,0,1,0,TAU);g.lineWidth=.012;g.strokeStyle='#1a1630';g.stroke();
 const G2=g.createRadialGradient(0,0,.85,0,0,1.06);G2.addColorStop(0,'rgba(255,255,255,0)');G2.addColorStop(1,'rgba(255,255,255,.55)');g.beginPath();g.arc(0,0,1.06,0,TAU);g.fillStyle=G2;g.fill()}
// أي خلية تحت النقطة (بإحداثيات الكرة)
function globeCell(x,y){if(Math.hypot(x,y)>1)return null;let best=null,bd=9;for(const c of GLOBE.cells){if(c.c[2]<0)continue;const d=Math.hypot(c.c[0]-x,c.c[1]-y);if(d<bd){bd=d;best=c}}return best}
