const assert=require('node:assert/strict');
const a=require('../data/research/harmonization-primary-audit-J-local-12a03.json');
const registry=require('../data/research/harmonization-sources-12a03.json');
assert.equal(a.records.length,4);
assert.equal(new Set(a.records.map(x=>x.sourceId)).size,4);
for(const x of a.records){assert(registry.evidenceRecords.some(y=>y.id===x.sourceId));assert.equal(x.safetyValidation,false);assert.equal(x.synergyConfirmed,false);assert.equal(x.operationalUse,false);assert.deepEqual(x.approvedDosages,[]);assert.deepEqual(x.promotedAssociations,[]);}
console.log('J local: 4 records, provenance and negative gates verified');
