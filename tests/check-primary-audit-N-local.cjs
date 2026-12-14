const assert=require('node:assert/strict');
const a=require('../data/research/harmonization-primary-audit-N-local-12a03.json');
const m=require('../data/research/harmonization-brazilian-reconciliation-M-local-12a03.json');
assert.equal(a.records.length,4); assert.equal(new Set(a.records.map(r=>r.sourceId)).size,4);
assert.deepEqual(a.records.map(r=>r.sourceId).sort(),m.records.filter(r=>!r.auditHistory.length).map(r=>r.sourceId).sort());
for(const r of a.records){assert.equal(r.safetyValidation,false);assert.equal(r.synergyConfirmed,false);assert.deepEqual(r.approvedDosages,[]);assert.equal(r.sourceSpecificSensoryReviewComplete,false);}
assert.equal(a.records[2].details.treatments.T2,'coriander essential oil');assert.equal(a.records[3].details.independentExperimentalReplication,false);assert.deepEqual(a.promotedAssociations,[]);console.log('N: OK');
