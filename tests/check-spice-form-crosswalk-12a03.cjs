'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const src=JSON.parse(fs.readFileSync('data/research/harmonization-sources-12a03.json','utf8'));
const intl=JSON.parse(fs.readFileSync('data/research/harmonization-international-12a03.json','utf8'));
const mat=JSON.parse(fs.readFileSync('data/research/spice-coverage-matrix-12a03.json','utf8'));
const cross=JSON.parse(fs.readFileSync('data/research/spice-form-crosswalk-12a03.json','utf8'));
const ledger=JSON.parse(fs.readFileSync('data/research/spice-gap-reconciliation-12a03.json','utf8'));
assert.equal(mat.entries.length,37);
assert.equal(cross.records.length,8);
assert.equal(new Set(cross.records.map(x=>x.spice)).size,8);
for(const x of cross.records){assert.ok(mat.entries.some(z=>z.name===x.spice));assert.equal(x.transferable,false);assert.ok(x.reason);for(const id of x.sourceIds)assert.ok(src.evidenceRecords.some(s=>s.id===id)||intl.sources.some(s=>s.id===id));}
for(const id of ['BR-CAPSICUM-BACCATUM-2022','BR-CLEAN-LABEL-LINGUICA-2024','BR-NATURAL-COLORANTS-2021']){const r=src.evidenceRecords.find(s=>s.id===id);assert.ok(r);assert.equal(r.directCatalogProductEvidence,false);assert.equal(r.safetyValidation,false);assert.equal(r.operationalUse,false);}
const celery=src.evidenceRecords.find(x=>x.id==='BR-CLEAN-LABEL-LINGUICA-2024');
assert.equal(celery.curingClassification,'C3_indirect_curing_with_nitrite');
assert.ok(!celery.ingredients.includes('Semente de aipo'));
const pepper=src.evidenceRecords.find(x=>x.id==='BR-CAPSICUM-BACCATUM-2022');
assert.ok(!pepper.ingredients.includes('Pimenta-calabresa'));
const paprika=intl.sources.find(x=>x.id==='INT-PAPRIKA-CHORIZO-2019');
assert.ok(paprika);
assert.equal(paprika.verificationStatus,'institutional_manuscript_and_publisher_bibliography_crosschecked');
assert.equal(paprika.country,'Spain');
assert.equal(paprika.countryValidatedAgainstAffiliation,true);
assert.ok(intl.sources.length>=6);
assert.equal(intl.sourceCount,intl.sources.length);
assert.equal(ledger.records.length,13);
for(const obj of [cross,intl])for(const key of ['scienceValidated','safetyValidation','legalApproval','operationalUse'])assert.equal(obj[key],false);
for(const key of ['scienceValidated','safetyValidation','legalApproval','operationalUse'])assert.equal(cross[key],false);
assert.deepEqual(cross.promotedAssociations,[]);assert.deepEqual(cross.approvedDosages,[]);
console.log('12A.03.02-E: crosswalk of 8 nontransferable forms, plant nitrite and international registry passed');
