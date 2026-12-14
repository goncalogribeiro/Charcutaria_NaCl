const assert=require("node:assert/strict");
const d=require("../data/research/harmonization-primary-audit-G-local-12a03.json");
const r=require("../data/research/harmonization-evidence-rubric-12a03.json");
assert.equal(d.records.length,5);assert.equal(new Set(d.records.map(x=>x.sourceId)).size,5);
for(const x of d.records){assert(r.records.some(y=>y.sourceId===x.sourceId));assert(x.sourceUrl&&x.sourceLocator);assert.equal(x.synergyConfirmed,false);assert.equal(x.safetyValidation,false);assert.equal(x.operationalUse,false);assert.equal(x.approvedDosages.length,0);assert.equal(x.promotedAssociations.length,0);}
console.log("G audit checks passed");
