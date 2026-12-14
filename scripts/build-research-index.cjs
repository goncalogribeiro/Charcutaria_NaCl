'use strict';
const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
function buildIndex(dir){
 const records=new Map(), replaced=new Map(), files=[];
 for(const file of fs.readdirSync(dir).filter(n=>/-11[ab]\.json$/.test(n)).sort()){
  const d=JSON.parse(fs.readFileSync(path.join(dir,file),'utf8'));
  files.push(file);
  for(const [offset,rec] of (d.records||[]).entries()){
   if(!rec.id)continue;
   assert.ok(!records.has(rec.id),'duplicate id '+rec.id);
   records.set(rec.id,{id:rec.id,file,offset,status:d.status,recordStatus:rec.status??null,verificationStatus:rec.verificationStatus??null,quarantined:d.status!=='research_only'||(rec.status!=null&&rec.status!=='research_only')||rec.quarantined===true||/conflict|quarantin/i.test(rec.verificationStatus??''),supersedes:rec.supersedes??null,safetyValidation:false,operationalUse:false});
   if(rec.supersedes){assert.ok(typeof rec.supersedes==='string');assert.ok(!replaced.has(rec.supersedes),'ambiguous successors for '+rec.supersedes);replaced.set(rec.supersedes,rec.id);}
  }
 }
 for(const [target] of replaced){assert.ok(records.has(target),'missing target '+target);const seen=new Set();let next=target;while(next){assert.ok(!seen.has(next),'cycle '+target);seen.add(next);next=replaced.get(next);}}
 const entries=[...records.values()].map(rec=>({...rec,supersededBy:replaced.get(rec.id)??null,canonicalCandidate:!replaced.has(rec.id)&&!rec.quarantined}));
 return {schemaVersion:1,status:'research_only',safetyValidation:false,operationalUse:false,scope:'top-level identified records in -11a.json and -11b.json; not scientific validation',files,counts:{identified:entries.length,superseded:replaced.size,quarantined:entries.filter(x=>x.quarantined).length,excludedNonSuperseded:entries.filter(x=>x.quarantined&&!x.supersededBy).length,canonicalCandidates:entries.filter(x=>x.canonicalCandidate).length},entries};
}
module.exports={buildIndex};
if(require.main===module){const result=buildIndex(process.argv[2]||'data/research');const serialized=JSON.stringify(result,null,2)+'\n';if(process.argv[3])fs.writeFileSync(process.argv[3],serialized);else process.stdout.write(serialized);}
