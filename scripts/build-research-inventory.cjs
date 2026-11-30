'use strict';
// Documentary inventory, not a scientific or operational approval.
const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const {buildIndex}=require('./build-research-index.cjs');
function buildInventory(dir){
 const files=[], entries=[], byId=new Map(), keys=new Set();
 const legacy=buildIndex(dir);
 const canonical=new Map(legacy.entries.map(e=>[e.file+'::'+e.id,e]));
 for(const file of fs.readdirSync(dir).filter(n=>n.endsWith('.json')).sort()){
  const d=JSON.parse(fs.readFileSync(path.join(dir,file),'utf8'));
  const arrays=Object.entries(d).filter(([,v])=>Array.isArray(v));
  files.push({file,status:d.status??null,arrays:arrays.map(([field,v])=>({field,count:v.length}))});
  for(const [field,values] of arrays){
   // Preserve locations of auxiliary arrays too; metadata is not an observation.
   for(const [offset,rec] of values.entries()){
    const obj=rec!==null&&typeof rec==='object'&&!Array.isArray(rec);
    const id=obj&&typeof rec.id==='string'&&rec.id.trim()?rec.id:null;
    const key=JSON.stringify([file,field,offset]);
    assert.ok(!keys.has(key));keys.add(key);
    const qualifiedId=id?JSON.stringify([file,field,id]):null;
    if(id){if(!byId.has(id))byId.set(id,[]);byId.get(id).push(key);}
    const old=field==='records'&&id?canonical.get(file+'::'+id):null;
    const quarantine=d.status==='quarantined'||(obj&&(rec.status==='quarantined'||rec.quarantined===true||/conflict|quarantin/i.test(rec.verificationStatus??'')));
    entries.push({key,qualifiedId,file,field,offset,originalId:id,sourceId:obj?(rec.sourceId??null):null,locator:obj?(rec.locator??null):null,ingredient:obj?(rec.ingredient??rec.conditions?.catalog??null):null,verificationStatus:obj?(rec.verificationStatus??null):null,originalSupersedes:obj?(rec.supersedes??null):null,quarantined:Boolean(quarantine||old?.quarantined),legacyCanonicalCandidate:old?.canonicalCandidate??null,legacySupersededBy:old?.supersededBy??null,classification:field==='records'?'research_record':'auxiliary_documentation',safetyValidation:false,operationalUse:false});
   }
  }
 }
 const collisions=[...byId].filter(([,v])=>v.length>1).map(([id,locations])=>({id,locations}));
 return {schemaVersion:1,status:'research_only',safetyValidation:false,operationalUse:false,scope:'All top-level arrays of JSON files in data/research; original files authoritative; no new canonical promotion. Legacy deduplication and file-level supersession remain in original documents.',files,entries,collisions,counts:{files:files.length,locations:entries.length,recordLocations:entries.filter(e=>e.field==='records').length,identifiedRecordLocations:entries.filter(e=>e.field==='records'&&e.originalId!==null).length,collisionIds:collisions.length,legacyCanonicalCandidates:legacy.counts.canonicalCandidates}};
}
module.exports={buildInventory};
if(require.main===module){
 const result=buildInventory(process.argv[2]||'data/research');
 const serialized=JSON.stringify(result,null,2)+'\n';
 if(process.argv[3])fs.writeFileSync(process.argv[3],serialized);else process.stdout.write(serialized);
}
