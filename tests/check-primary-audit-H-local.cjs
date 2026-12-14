const assert=require('node:assert/strict');
const a=require('../data/research/harmonization-primary-audit-H-local-12a03.json');
const registry=require('../data/research/harmonization-sources-12a03.json');
assert.equal(a.records.length,5); assert.equal(new Set(a.records.map(x=>x.sourceId)).size,5);
for(const x of a.records){assert(registry.evidenceRecords.some(y=>y.id===x.sourceId)); assert(x.sourceUrl && x.sourceLocator && x.reviewBasis); assert.equal(x.synergyConfirmed,false); assert.equal(x.safetyValidation,false); assert.equal(x.operationalUse,false); assert.deepEqual(x.approvedDosages,[]); assert.deepEqual(x.promotedAssociations,[]); if(x.reviewBasis==='primary_abstract') assert.equal(x.consumerOrUntrainedPanelSize,null);}
console.log('H audit guards passed');
