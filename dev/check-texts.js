// يتحقق أن كل آية في data.js موجودة حرفيًا في نص حفص من quran-json.
// usage: node dev/check-texts.js /path/to/quran-json/dist/quran.json
const fs=require('fs'),vm=require('vm'),q=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
const ctx={};vm.createContext(ctx);vm.runInContext(fs.readFileSync(__dirname+'/../data.js','utf8')+';this.AYA=AYA',ctx);const AYA=ctx.AYA;
const S={'الرحمن':55,'هود':11,'الحشر':59,'الماعون':107,'المائدة':5,'الشورى':42,'البقرة':2,'الغاشية':88,'الأنعام':6};
let bad=0;for(const[k,a]of Object.entries(AYA)){const m=a.r.match(/^(\S+) (\d+)(?:-(\d+))?/),s=S[m[1]],v1=+m[2],v2=+(m[3]||m[2]);
 const parts=a.t.split(' ۝ ');let ok=parts.every((p,i)=>{const t=q[s-1].verses[v1+i-1].text;return a.r.includes('من الآية')?t.includes(p):t===p})&&parts.length===v2-v1+1;
 console.log(ok?'OK ':'BAD',k,a.r);if(!ok)bad++}
process.exit(bad?1:0);
