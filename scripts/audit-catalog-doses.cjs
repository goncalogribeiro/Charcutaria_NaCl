'use strict';
// Structural audit of the historical reference registry. Does not validate primary-source transcription or safety.
const fs=require('node:fs');
const assert=require('node:assert/strict');
function auditCatalogDoses(data){
 const ids=new Set(),sources=new Set(data.sources.map(s=>s.id)),counts={};
 assert.equal(sources.size,data.sources.length,'duplicate sources');
 const validRange=v=>Array.isArray(v)&&v.length===2&&v.every(x=>Number.isFinite(x)&&x>=0)&&v[0]<=v[1];
 for(const c of data.claims){
  assert.ok(!ids.has(c.id),'duplicate claim');ids.add(c.id);
  assert.ok(sources.has(c.sourceId),'missing source');
  for(const k of ['id','ingredient','locator','product','denominator','originalUnit','verificationStatus','curingAgents','safetyValidation'])assert.ok(typeof c[k]==='string'&&c[k].trim(),'missing '+k);
  assert.ok(validRange(c.originalValue),'invalid original value');
  assert.ok(c.commercialForm===null||(typeof c.commercialForm==='string'&&c.commercialForm.trim()),'invalid form');
  assert.ok(['documented_practice','experimental_observation','published_culinary_practice'].includes(c.doseEvidenceClass));
  assert.ok(/^não demonstrada/.test(c.safetyValidation),'unexpected safety status');
  const factor={'g/kg':1,'% m/m':10,'kg/100 kg':10}[c.originalUnit];
  if(c.originalUnit==='mL/kg'){assert.equal(c.normalizedValue,null);assert.equal(c.normalizedUnit,null);}
  else{assert.ok(factor&&validRange(c.normalizedValue),'invalid normalization');assert.equal(c.normalizedUnit,'g/kg');assert.ok(c.originalValue.every((x,i)=>Math.abs(x*factor-c.normalizedValue[i])<1e-9),'conversion mismatch');}
  if(c.comparisonPolicy==='mixture_context_only'){assert.equal(c.sourceId,'FAO-1991');assert.equal(c.locator,'Tabela 7');assert.equal(c.denominator,'mistura do embutido');assert.equal(c.originalUnit,'g/kg');assert.ok(['Embutido seco','Embutido de matéria-prima pré-cozida','Embutido de matéria-prima não cozida'].includes(c.product));}
  else if(c.comparisonPolicy==='mass_basis_display_only'){assert.equal(c.id,'EU-2016-JUN-36');assert.equal(c.denominator,'carne');assert.equal(c.normalizedUnit,'g/kg');}
  else assert.equal(c.comparisonPolicy,'display_only');
  counts[c.comparisonPolicy]=(counts[c.comparisonPolicy]||0)+1;
 }
 return {claims:ids.size,counts};
}
module.exports={auditCatalogDoses};
if(require.main===module)console.log(JSON.stringify(auditCatalogDoses(JSON.parse(fs.readFileSync(process.argv[2]||'data/references/audit.json','utf8'))),null,2));
