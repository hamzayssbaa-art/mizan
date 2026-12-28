// الطيور: بياناتها ورسمها. الحالة في الطبيعة من المصدر المذكور لكل طائر، بتاريخ الاطلاع.
const BIRDS=[
{id:'zebra',h:0,n:'الزيبرا فينش',sci:'Taeniopygia guttata',v:'نداء قصير مرح كالصفير، والذكر يغني لحنًا موقعًا.',f:'بذور الأعشاب، وبعض النمل والأرضة.',w:'مراعي أستراليا الجافة قرب الماء.',s:'غير مهدد',src:'zebra',
 k:.62,b:'#b9bfc7',be:'#fff4e2',hd:'#b9bfc7',ck:'#f08a3c',wg:'#8d959f',tl:'#2b2b33',bill:'cone',bc:'#e8452f',leg:3,lc:'#f08a3c',neck:0},
{id:'gould',h:0,n:'فينش غولد',sci:'Chloebia gouldiae',v:'صامت غالبًا، وله صفير رفيع خافت.',f:'بذور الأعشاب.',w:'سافانا شمال أستراليا، ولا يبتعد عن الماء.',s:'مهدد بالانقراض',src:'gould',
 k:.66,b:'#35a94c',be:'#ffd23d',hd:'#e23b2e',ck:'#1d1d26',ch:'#8a4bc4',wg:'#24863a',tl:'#1d2a55',bill:'cone',bc:'#fff0d8',leg:3,lc:'#f0b090',neck:0},
{id:'dove',h:0,n:'الحمامة الماسية',sci:'Geopelia cuneata',v:'هديل بطيء ناعم: نغمتان طويلتان ثم سكتة.',f:'بذور الأعشاب، وبعض النمل. تلتقطها عن الأرض.',w:'الأراضي شبه الجافة قرب الماء في أستراليا.',s:'غير مهدد',src:'dove',
 k:.8,b:'#aab8c6',be:'#eef2f5',hd:'#aab8c6',ck:'#e8452f',wg:'#8a7f78',sp:'#fff',tl:'#7d8894',bill:'thin',bc:'#6b6470',leg:2.4,lc:'#e78a8a',neck:.4,long:1},
{id:'goura',h:1,n:'الحمام المتوّج',sci:'Goura victoria',v:'نداء عميق مكتوم يشبه همهمة الإنسان، وخفق مدوٍّ حين يطير.',f:'ثمار ساقطة وبذور.',w:'غابات شمال غينيا الجديدة المنخفضة.',s:'قريب من التهديد',src:'goura',
 k:1.9,b:'#5c86ad',be:'#7d3b52',hd:'#5c86ad',ck:'#1b2a44',wg:'#46698c',sp:'#cfe0ea',tl:'#3f5f80',bill:'thin',bc:'#4a4f5a',leg:4,lc:'#b0475c',neck:1.4,crest:1},
{id:'nico',h:1,n:'حمام نيكوبار',sci:'Caloenas nicobarica',v:'قليل الصوت. لم نجد وصفًا موثوقًا لندائه في مصادرنا.',f:'ثمار ساقطة وبذور، وأحيانًا حشرات.',w:'غابات الجزر الصغيرة من نيكوبار إلى جزر سليمان.',s:'قريب من التهديد',src:'nico',
 k:1.25,b:'#1f8f7a',be:'#2c4e63',hd:'#37475c',ck:'#1b2430',wg:'#c07a2c',sp:'#4fc79a',tl:'#ffffff',bill:'thin',bc:'#2c2c33',leg:3,lc:'#a8485a',neck:1,hack:1},
{id:'java',h:1,n:'عصفور جاوة',sci:'Lonchura oryzivora',v:'زقزقة «تشيب»، وأغنية تبدأ كالجرس ثم تتسارع.',f:'الأرز وبذور الأعشاب.',w:'الأراضي المفتوحة في جاوة وبالي.',s:'مهدد بالانقراض',src:'java',
 k:.72,b:'#8fa0b3',be:'#e9b7b4',hd:'#1d1d26',ck:'#ffffff',wg:'#74869a',tl:'#1d1d26',bill:'cone',bc:'#e2475c',leg:3,lc:'#ea9a9a',neck:0},
{id:'flam',h:2,n:'النحام الكبير',sci:'Phoenicopterus roseus',v:'صياح يشبه صوت الإوز.',f:'قشريات صغيرة وطحالب وبذور يصفيها من الطين ورأسه مقلوب.',w:'البحيرات المالحة الضحلة في أفريقيا وجنوب أوروبا وآسيا.',s:'غير مهدد',src:'flam',
 k:1.6,b:'#ffc2cf',be:'#ffe3e8',hd:'#ffc2cf',ck:'#ffc2cf',wg:'#f2607f',tl:'#1d1d26',bill:'bent',bc:'#ff8fa6',leg:13,lc:'#f27a94',neck:9},
{id:'spoon',h:2,n:'أبو ملعقة',sci:'Platalea leucorodia',v:'صامت غالبًا. يطقطق منقاره في موسم التعشيش.',f:'حشرات الماء وقشريات وأسماك صغيرة، يمسح الماء بمنقاره يمينًا ويسارًا.',w:'الأراضي الرطبة الضحلة والمستنقعات.',s:'غير مهدد',src:'spoon',
 k:1.45,b:'#ffffff',be:'#f3f0e6',hd:'#ffffff',ck:'#ffd98a',wg:'#e9edf2',tl:'#e4e8ee',bill:'spoon',bc:'#22252e',leg:8,lc:'#22252e',neck:4},
{id:'ibis',h:2,n:'أبو منجل الأصلع',sci:'Geronticus eremita',v:'صوت حلقي أجش عند الأعشاش، وصامت في غيرها.',f:'سحالٍ وخنافس وحيوانات صغيرة يلتقطها من الرمل.',w:'منحدرات وسهوب شبه جافة. أكثر من 95% من الطيور البرية الحقيقية في المغرب.',s:'مهدد بالانقراض',src:'ibis',
 k:1.35,b:'#25303a',be:'#2f4a45',hd:'#e2685c',ck:'#e2685c',wg:'#3a5f58',sp:'#8b4f7a',tl:'#1b242c',bill:'curve',bc:'#d9584c',leg:6,lc:'#c65a50',neck:2.6,ruff:1}];
const BY=Object.fromEntries(BIRDS.map(b=>[b.id,b]));
const BSRC={zebra:['Wikipedia: Australian zebra finch','https://en.wikipedia.org/wiki/Australian_zebra_finch'],gould:['BirdLife Australia: Gouldian Finch','https://birdlife.org.au/bird-profiles/gouldian-finch/'],dove:['Wikipedia: Diamond dove','https://en.wikipedia.org/wiki/Diamond_dove'],goura:['BirdLife DataZone: Victoria Crowned-pigeon','https://datazone.birdlife.org/species/factsheet/victoria-crowned-pigeon-goura-victoria/text'],nico:['BirdLife DataZone: Nicobar Pigeon','https://datazone.birdlife.org/species/factsheet/nicobar-pigeon-caloenas-nicobarica/text'],java:['BirdLife DataZone: Java Sparrow','https://datazone.birdlife.org/species/factsheet/java-sparrow-padda-oryzivora/text'],flam:['BirdLife DataZone: Greater Flamingo','https://datazone.birdlife.org/species/factsheet/greater-flamingo-phoenicopterus-roseus/details'],spoon:['BirdLife DataZone: Eurasian Spoonbill','https://datazone.birdlife.org/species/factsheet/eurasian-spoonbill-platalea-leucorodia/text'],ibis:['BirdLife DataZone: Northern Bald Ibis','https://datazone.birdlife.org/species/factsheet/northern-bald-ibis-geronticus-eremita/text']};
/* الرسم: الطائر ينظر إلى اليمين. الوقوف: الأصل عند القدمين. الطيران: الأصل عند الجسم. طول الجسم نحو 10 وحدات. */
function bill(b,x,y){const c=b.bc;if(b.bill==='cone')po(c,x,y-1.3,x+2.6,y+.3,x,y+1.4);
 else if(b.bill==='thin')S_(c,.8,()=>{g.moveTo(x,y);g.lineTo(x+2.3,y+.5)});
 else if(b.bill==='curve')S_(c,.75,()=>{g.moveTo(x-.3,y);g.quadraticCurveTo(x+4.6,y-.3,x+6.6,y+4)});
 else if(b.bill==='spoon'){S_(c,.95,()=>{g.moveTo(x-.3,y);g.lineTo(x+6,y+2.6)});el(c,x+7,y+3,1.8,1.05);el('#ffd23d',x+7.8,y+3.3,.7,.5)}
 else{F(c,()=>{g.moveTo(x-.4,y-1.1);g.quadraticCurveTo(x+2.4,y-.8,x+2.8,y+1.4);g.lineTo(x+1.4,y+1.5);g.quadraticCurveTo(x+.8,y+.8,x-.4,y+.9)});po('#1d1d26',x+2.8,y+1.2,x+2.1,y+3.8,x+1.3,y+1.4)}}
function headB(b,x,y,r){ci(b.hd,x,y,r);
 if(b.id==='zebra'){ci(b.ck,x-.5,y+.6,r*.55);ln('#1d1d26',.4,x+r*.55,y-.5,x+r*.45,y+1.3)}
 if(b.id==='gould'){S_(b.ck,.55,()=>g.arc(x,y,r*.95,2,4.4))}
 if(b.id==='java')el(b.ck,x-.4,y+.5,r*.62,r*.45);
 if(b.id==='goura'){po(b.ck,x+r,y-.9,x-r*.3,y-.4,x-r*.3,y+.4,x+r,y+.5);for(let i=0;i<9;i++){const a=-2.75+i*.24;ln('#6f97ba',.28,x-.4,y-r*.6,x-.4+Math.cos(a)*4.2,y-r*.6+Math.sin(a)*4.2);ci('#f2f8fb',x-.4+Math.cos(a)*4.3,y-r*.6+Math.sin(a)*4.3,.42)}}
 if(b.id==='spoon')for(let i=0;i<4;i++)S_('#fff',.6,()=>{g.moveTo(x-r*.5,y-r*.4);g.quadraticCurveTo(x-3,y-1+i*.5,x-3.8,y+1.4+i*.8)});
 bill(b,x+r*.85,y);ci(b.id==='dove'?'#e8452f':'#fff',x+r*.35,y-r*.2,r*.32);ci('#14141c',x+r*.4,y-r*.2,r*.2)}
function birdStand(b,x,y,k,flip,ph=0){const K=b.k*k/10,L=b.leg,N=b.neck,r=b.neck>3?1.55:2.1,bob=Math.sin(ph)*.25;g.save();g.translate(x,y);g.scale(flip?-K:K,K);
 el('#17324a26',0,0,4.6,.8);for(const d of[-.8,.9])ln(b.lc,b.leg>6?.55:.6,d,-L-1.6,d+(b.leg>9?.3:0),0),ln(b.lc,.5,d-.7,0,d+1.6,0);
 g.translate(0,-L-3.4+bob);const t=b.long?6.2:4.2;po(b.tl,-3.4,-.8,-4.4-t,1.6,-4+-t,3,-3,1.6);if(b.id==='zebra')for(let i=0;i<3;i++)ln('#fff',.4,-5.4-i,1+i*.3,-5.6-i,2.4+i*.3);
 el(b.b,0,0,5,3.3);F(b.be,()=>g.ellipse(1,1,3.8,2.2,.1,0,TAU));if(b.ch)el(b.ch,2.6,.4,2.2,1.9);
 let hx=4.4+N*.12,hy=-3-N;if(N>3){S_(b.hd===b.ck||b.id!=='ibis'?b.b:'#25303a',N>6?1.5:1.7,()=>{g.moveTo(3.4,-.8);g.bezierCurveTo(7.4,-2.4-N*.1,1.6,-3-N*.62,hx,hy)})}else F(b.id==='ibis'?'#25303a':b.hd===b.ck?b.b:b.id==='goura'||b.id==='nico'||b.id==='dove'||b.id==='zebra'?b.hd:b.b,()=>{g.moveTo(1,-2.6);g.quadraticCurveTo(2.6,-3.4,hx-1.5,hy);g.lineTo(hx+1.3,hy+.8);g.quadraticCurveTo(5.6,-.6,4.2,1.4)});
 if(b.hack)for(let i=0;i<6;i++)S_(['#4fc79a','#2f7f9a','#c07a2c'][i%3],.6,()=>{g.moveTo(3-i*.35,-3.6);g.quadraticCurveTo(3-i*.8,-.6,3.4-i*1.1,2)});
 if(b.ruff)for(let i=0;i<6;i++)ln('#1b242c',.6,3.6,-4+i*.4,-.6-i*.3,-4.6+i*1.1);
 F(b.wg,()=>{g.moveTo(2.4,-1.7);g.quadraticCurveTo(-1,-3.2,-5.4,.6);g.quadraticCurveTo(-2,2.6,2,1.2);g.quadraticCurveTo(3.4,-.2,2.4,-1.7)});if(b.sp)for(let i=0;i<5;i++)ci(b.sp,-3.4+i*1.1,-.4+(i%2)*.8,.34);
 headB(b,hx,hy,r);g.restore()}
function birdFly(b,x,y,k,flip,ph,tilt=0){const K=b.k*k/10,w=Math.sin(ph),N=b.neck,r=b.neck>3?1.4:1.9;g.save();g.translate(x,y);g.scale(flip?-K:K,K);g.rotate(tilt);
 const wing=(c,o)=>F(c,()=>{g.moveTo(2.2,-1);g.quadraticCurveTo(1+o,-4-w*4.6,-1.6+o,-8.6*w-1.6);g.quadraticCurveTo(-3.6+o,-5*w,-3.4,.2)});g.globalAlpha*=1;wing(b.tl==='#ffffff'?'#c07a2c':b.id==='flam'?'#1d1d26':b.wg,1.6);
 if(b.leg>5)ln(b.lc,.5,-3,.8,-5-b.leg*.75,1.6);po(b.tl,-3.6,-1,-9-(b.long?2:0),-.6,-9-(b.long?2:0),1.4,-3.4,1.4);el(b.b,0,0,5,2.4);el(b.be,.6,.9,3.8,1.4);if(b.ch)el(b.ch,2.6,.6,2,1.4);
 const hx=5+N*.9,hy=-.8;if(N>1)ln(b.id==='ibis'?'#25303a':b.b,1.5,3.4,-.4,hx,hy);headB(b,hx,hy,r);wing(b.id==='flam'?'#f2607f':b.wg,0);g.restore()}
