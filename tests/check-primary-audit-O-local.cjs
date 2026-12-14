const assert=require('node:assert/strict');
const x=require('../data/research/harmonization-primary-audit-O-local-12a03.json');
assert.equal(new Set(x.records.map(r=>r.sourceId)).size,4);
for(const r of x.records){assert.equal(r.safetyValidation,false);assert.equal(r.synergyConfirmed,false);assert.deepEqual(r.approvedDosages,[]);assert.equal(r.sourceSpecificSensoryReviewComplete,false)}
assert.equal(x.records[1].details.interactionSignificant,false);assert.equal(x.records[3].details.panelSize,50);
console.log('O audit structural checks passed');
