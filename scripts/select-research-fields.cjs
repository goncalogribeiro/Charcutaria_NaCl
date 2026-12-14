'use strict';
// Field-level approval gate. No automatic scientific approval, no safety validation.
const fs=require('node:fs');
const path=require('node:path');
const crypto=require('node:crypto');
const assert=require('node:assert/strict');
const {buildInventory}=require('./build-research-inventory.cjs');
const digest=s=>crypto.createHash('sha256').update(s).digest('hex');
const nonblank=s=>typeof s==='string'&&s.trim().length>0;
const blocked=e=>e.quarantined||e.legacySupersededBy!==null||e.legacyCanonicalCandidate===false||['documentary_duplicate','unresolved','disputed_superseded'].includes(e.historicalRelation);
function selectFields(dir,decisions){
 const inventory=buildInventory(dir), out=[], used=new Set();
 assert.ok(Array.isArray(decisions),'decisions must be array');
 for(const d of decisions){
  assert.ok(d&&typeof d==='object');
  for(const k of ['ingredient','form','field','sourceFile','recordId','sourceSha256','locator','reviewNote','applicability','sourceReference'])assert.ok(nonblank(d[k]),'missing '+k);
  assert.ok(['documented_practice','experimental_observation','qualitative_description'].includes(d.evidenceClass),'unsupported evidence class');
  assert.ok(['identity','plantPart','aroma','taste','pungency','documentedDose','processing','restriction'].includes(d.field),'unsupported field');
  assert.equal(d.decision,'approved_for_field');
  assert.equal(d.safetyValidation,false);
  assert.equal(d.operationalUse,false);
  assert.equal(d.sourceFile,path.basename(d.sourceFile),'invalid source path');
  const hits=inventory.entries.filter(e=>e.file===d.sourceFile&&e.field==='records'&&e.originalId===d.recordId);
  assert.equal(hits.length,1,'missing or ambiguous record');
  const e=hits[0];
  assert.ok(!blocked(e),'blocked research record');
  const bytes=fs.readFileSync(path.join(dir,e.file));
  assert.equal(d.sourceSha256,digest(bytes),'source changed; review required');
  const raw=JSON.parse(bytes).records[e.offset];
  assert.equal(raw.locator,d.locator,'locator mismatch');
  assert.ok(Object.prototype.hasOwnProperty.call(d,'value')&&d.value!==null,'missing value');
  if(d.field==='documentedDose'){
   for(const k of ['unit','denominator','product'])assert.ok(nonblank(d[k]),'missing '+k);
   assert.equal(d.evidenceClass,'documented_practice');
   const v=Array.isArray(d.value)?d.value:[d.value];
   assert.ok(v.length>=1&&v.length<=2&&v.every(x=>Number.isFinite(x)&&x>=0)&&(v.length===1||v[0]<=v[1]),'invalid dose');
   assert.deepEqual(d.value,raw.originalValue,'dose must preserve original value');
   assert.equal(d.unit,raw.originalUnit,'unit mismatch');
   assert.equal(d.denominator,raw.denominator,'denominator mismatch');
   assert.equal(d.product,raw.product,'product mismatch');
   assert.equal(d.ingredient,raw.ingredient,'ingredient mismatch');
   assert.equal(d.form,raw.form,'form mismatch');
  }else{
   assert.ok(nonblank(d.value),'qualitative fields must be text');
  }
  const key=JSON.stringify([d.ingredient,d.form,d.field,d.product??null,d.sourceFile,d.recordId]);
  assert.ok(!used.has(key),'duplicate selection');used.add(key);
  out.push({...d,recordKey:e.key,status:'documentary_display_only',safetyValidation:false,operationalUse:false});
 }
 return {schemaVersion:1,status:'reviewed_documentary_selection',safetyValidation:false,operationalUse:false,entries:out};
}
// Existing references are reviewed for documentary display, never promoted to safety guidance.
// Explicit decisions must match the original record, including unknown form (null).
function selectHistoricalDoses(file,decisions){
 const bytes=fs.readFileSync(file), data=JSON.parse(bytes);
 require('./audit-catalog-doses.cjs').auditCatalogDoses(data);
 assert.ok(Array.isArray(decisions),'decisions must be array');
 const byId=new Map(data.claims.map(c=>[c.id,c])),used=new Set();
 return decisions.map(d=>{
  assert.equal(d.decision,'approved_for_documentary_display');
  assert.equal(d.safetyValidation,false);
  assert.equal(d.operationalUse,false);
  assert.equal(d.sourceSha256,digest(bytes),'source changed; review required');
  assert.ok(nonblank(d.reviewNote),'missing review note');
  const c=byId.get(d.recordId);
  assert.ok(c&&!used.has(c.id),'missing or duplicate claim');
  assert.ok(!/quarantin|conflict|supersed|disput|pending/i.test(c.verificationStatus),'blocked claim');
  assert.ok(['table_verified','formula_verified','methods_verified','recipe_verified'].includes(c.verificationStatus),'unreviewed claim');
  for(const k of ['ingredient','locator','sourceId','denominator','product','originalUnit','commercialForm','doseEvidenceClass','comparisonPolicy'])assert.deepEqual(d[k],c[k],'mismatch '+k);
  assert.deepEqual(d.originalValue,c.originalValue,'value mismatch');
  assert.deepEqual(d.normalizedValue,c.normalizedValue,'normalization mismatch');
  assert.deepEqual(d.normalizedUnit,c.normalizedUnit,'normalized unit mismatch');
  used.add(c.id);
  return {recordId:c.id,ingredient:c.ingredient,status:'historical_documentary_display',safetyValidation:false,operationalUse:false,comparisonPolicy:c.comparisonPolicy};
 });
}
module.exports={selectFields,selectHistoricalDoses};
if(require.main===module){
 const [, ,dir,decisionFile,output]=process.argv;
 assert.ok(dir&&decisionFile&&output,'usage: node scripts/select-research-fields.cjs SOURCE DECISIONS OUTPUT');
 const resolved=path.resolve(output),source=path.resolve(dir);
 assert.ok(resolved!==source&&!resolved.startsWith(source+path.sep),'output cannot overwrite research');
 assert.notEqual(resolved,path.resolve(decisionFile),'output cannot overwrite decisions');
 const result=selectFields(dir,JSON.parse(fs.readFileSync(decisionFile,'utf8')));
 fs.mkdirSync(path.dirname(resolved),{recursive:true});
 fs.writeFileSync(resolved,JSON.stringify(result,null,2)+'\n');
}
