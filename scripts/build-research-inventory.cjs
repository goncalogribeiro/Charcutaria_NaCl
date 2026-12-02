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

 // Historical links are explicit documentary relations, not new scientific approvals.
 const relations=[];
 const manifest=path.join(dir,'deduplication-10i.json');
 if(fs.existsSync(manifest)){
  const d=JSON.parse(fs.readFileSync(manifest,'utf8'));
  const locate=(file,id)=>{
   const matches=entries.filter(e=>e.file===file&&e.field==='records'&&e.originalId===id);
   assert.equal(matches.length,1,'ambiguous or missing historical target '+file+'::'+id);
   return matches[0];
  };
  assert.equal(d.paths.length,2);
  const [left,right]=d.paths.map(p=>path.basename(p));
  const load=file=>JSON.parse(fs.readFileSync(path.join(dir,file),'utf8'));
  const A=load(left),B=load(right);
  assert.equal(A.sources[0].doi,B.sources[0].doi);
  const used=new Set(),targets=new Set();
  for(const l of d.links){
   const a=locate(left,l.canonical),b=locate(right,l.duplicate);
   assert.ok(!used.has(b.key)&&!targets.has(a.key),'duplicate historical link');
   used.add(b.key);targets.add(a.key);
   const x=A.records[a.offset],y=B.records[b.offset];
   const numericMatch=JSON.stringify(x.originalValue)===JSON.stringify(y.originalValue)&&x.originalUnit===y.originalUnit&&x.sd===y.conditions?.sd;
   const claimMatch=(x.claim==='Clostridium sporogenes'?'C. sporogenes':x.claim)===y.claim;
   const groupMatch=(x.conditions?.group==='control'?'NaCl':x.conditions?.group)===y.conditions?.treatment;
   const censorMatch=(x.qualifier??null)===(y.conditions?.censor??null);
   const status=l.match&&l.valuesAgree&&numericMatch&&claimMatch&&groupMatch&&censorMatch?'documentary_duplicate':'unresolved';
   relations.push({kind:'duplicate',from:b.key,to:a.key,status,numericMatch,claimMatch,groupMatch,censorMatch,source:'deduplication-10i.json'});
   b.historicalRelation=status;
  }
  for(const s of d.superseded||[]){
   const replacement=path.basename(s.replacement),raw=load(replacement);
   assert.equal(path.basename(raw.supersedes.path),path.basename(s.path));
   for(const id of s.ids){
    assert.ok(raw.supersedes.ids.includes(id));
    const e=locate(path.basename(s.path),id);
    e.historicalRelation='disputed_superseded';e.quarantined=true;
    relations.push({kind:'file_supersession',from:e.key,replacementFile:replacement,status:'disputed_superseded',source:'deduplication-10i.json'});
   }
  }
 }
 const collisions=[...byId].filter(([,v])=>v.length>1).map(([id,locations])=>({id,locations}));
 return {schemaVersion:1,status:'research_only',safetyValidation:false,operationalUse:false,scope:'All top-level arrays of JSON files in data/research; original files authoritative; no new canonical promotion. Explicit historical relations indexed without canonical promotion.',files,entries,collisions,relations,counts:{files:files.length,locations:entries.length,recordLocations:entries.filter(e=>e.field==='records').length,identifiedRecordLocations:entries.filter(e=>e.field==='records'&&e.originalId!==null).length,collisionIds:collisions.length,historicalDuplicates:relations.filter(r=>r.status==='documentary_duplicate').length,historicalUnresolved:relations.filter(r=>r.status==='unresolved').length,historicalDisputed:relations.filter(r=>r.status==='disputed_superseded').length,legacyCanonicalCandidates:legacy.counts.canonicalCandidates}};
}
module.exports={buildInventory};
if(require.main===module){
 const result=buildInventory(process.argv[2]||'data/research');
 const serialized=JSON.stringify(result,null,2)+'\n';
 if(process.argv[3])fs.writeFileSync(process.argv[3],serialized);else process.stdout.write(serialized);
}
