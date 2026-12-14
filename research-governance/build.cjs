'use strict';
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const {buildInventory}=require('../scripts/build-research-inventory.cjs');
const root=path.resolve(__dirname,'..'),dir=path.join(root,'data/research');
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
const names=fs.readdirSync(dir).filter(n=>n.endsWith('.json')).sort();
const docs=new Map(names.map(n=>[n,JSON.parse(fs.readFileSync(path.join(dir,n),'utf8'))]));
function role(n){
 if(/audit|recheck|reconciliation|validation|deduplication|conflicts/.test(n))return 'audit_reconciliation';
 if(/inventory|coverage|crosswalk|matrix|sources|international-12a03|generic-form-resolution/.test(n))return 'inventory_matrix_source_registry';
 if(/conservation-|curing-|vegetable-|maturation-|meat-process-|regulatory|rubric|gates|screening|dependency|estimability|primary-methods/.test(n))return 'methodology_context_governance';
 return 'documentary_evidence_or_context';
}
function build(){
 const inventory=buildInventory(dir), references=[], identifiers=[];
 const esc=s=>String(s).replace(/~/g,'~0').replace(/\//g,'~1');
 function walk(v,p,file){if(v===null||typeof v!=='object')return; for(const [k,x] of Object.entries(v)){const pointer=p+'/'+esc(k);if(/^(id|sourceId|studyId)$/.test(k)&&typeof x==='string')identifiers.push({file,pointer,value:x,kind:k});if(/supersed|precedence|provenance|auditHistory|sourceId|sourceFile|locator|sha256|sourcePrimaryExtraction|replacement|duplicate|metadataChanges/i.test(k))references.push({file,pointer,value:x});walk(x,pointer,file);}}
 const files=names.map(n=>{const d=docs.get(n),b=fs.readFileSync(path.join(dir,n));walk(d,'',n);return {file:n,path:'data/research/'+n,sha256:sha(b),bytes:b.length,role:role(n),stage:d.stage??null,status:d.status??null,classification:d.classification??null,sourceFields:Object.keys(d),declaredRestrictions:Object.fromEntries(Object.entries(d).filter(([k])=>/^(scienceValidated|safetyValidation|legalApproval|operationalUse|approvedDosages|promotedAssociations|recipeApproved)$/.test(k)))};});
 const fileByName=new Map(files.map(f=>[f.file,f]));
 const vName='harmonization-global-reconciliation-V-local-12a03.json',v=docs.get(vName);
 const ids=[...docs.get('harmonization-sources-12a03.json').evidenceRecords,...docs.get('harmonization-international-12a03.json').sources].map(r=>r.id).sort();
 assert.deepEqual(v.records.map(r=>r.sourceId).sort(),ids);assert.equal(new Set(ids).size,38);
 let auditCount=0;for(const r of v.records){assert.equal(r.safetyValidation,false);assert.equal(r.operationalUse,false);assert.deepEqual(r.approvedDosages,[]);for(const h of r.auditHistory){assert.equal(fileByName.get(h.file).sha256,h.sha256);assert.equal(docs.get(h.file).records[h.index].sourceId,r.sourceId);auditCount++;}}
 for(const m of v.metadataChanges)assert.equal(docs.get(m.file).records[m.index].sourceId,m.sourceId);
 assert.equal(auditCount,48);assert.equal(v.metadataChanges.length,13);assert.equal(files.length,inventory.files.length);assert.deepEqual(files.map(f=>f.file),inventory.files.map(f=>f.file));
 for(const e of inventory.entries){const x=docs.get(e.file)[e.field][e.offset];assert.equal(e.originalId,x&&typeof x==='object'&&typeof x.id==='string'&&x.id.trim()?x.id:null);}
 return {'manifest.json':{schemaVersion:1,scope:'Derived structural classification only; original JSON authoritative',scienceValidated:false,safetyValidation:false,operationalUse:false,files,counts:{files:files.length,roles:Object.fromEntries([...new Set(files.map(f=>f.role))].sort().map(r=>[r,files.filter(f=>f.role===r).length]))}},'inventory.json':inventory,'provenance.json':{scope:'Literal declarations, not resolved semantic links; repeated and unresolved references retained',references,identifiers},'checkpoint-v.json':{source:vName,sha256:fileByName.get(vName).sha256,counts:v.counts,records:v.records.map((r,i)=>({sourceId:r.sourceId,pointer:'/records/'+i,auditHistory:r.auditHistory})),metadataChanges:v.metadataChanges,precedence:v.precedence,metadataConflicts:v.metadataConflicts,scienceValidated:false,safetyValidation:false,operationalUse:false}};
}
if(require.main===module){const result=build();const check=process.argv.includes('--check');for(const [n,d] of Object.entries(result)){const p=path.join(__dirname,n),s=JSON.stringify(d,null,2)+'\n';if(check)assert.equal(fs.readFileSync(p,'utf8'),s,n+' differs');else fs.writeFileSync(p,s);}console.log(JSON.stringify({mode:check?'check':'build',manifest:result['manifest.json'].counts,inventory:result['inventory.json'].counts,references:result['provenance.json'].references.length,identifiers:result['provenance.json'].identifiers.length,V:result['checkpoint-v.json'].counts}));}
module.exports={build};
