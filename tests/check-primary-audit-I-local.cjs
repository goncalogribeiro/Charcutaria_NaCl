const assert=require('node:assert/strict');
const a=require('../data/research/harmonization-primary-audit-I-local-12a03.json');
const registry=require('../data/research/harmonization-sources-12a03.json');
assert.equal(a.records.length,2);
assert.equal(new Set(a.records.map(x=>x.sourceId)).size,2);
for(const x of a.records){assert(registry.evidenceRecords.some(y=>y.id===x.sourceId));assert.equal(x.safetyValidation,false);assert.equal(x.synergyConfirmed,false);assert.equal(x.operationalUse,false);assert.deepEqual(x.approvedDosages,[]);assert.deepEqual(x.promotedAssociations,[]);}
assert.equal(a.records[1].taxonomicConflict.resolved,false);
console.log('I local: 2 records, provenance and negative gates verified');
