'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const d=JSON.parse(fs.readFileSync('data/research/harmonization-sources-12a03.json','utf8'));
const inv=JSON.parse(fs.readFileSync('data/research/harmonization-inventory-12a03.json','utf8'));
const txt=fs.readFileSync('data/catalog/ingredients.js','utf8');
const entries=JSON.parse(txt.split('const ingredientCatalog = ')[1].replace(/;\s*$/,'')).entries;
assert.equal(d.stage,'12A.03.02');
assert.equal(d.scope,'first_brazilian_literature_screening_not_exhaustive');
assert.equal(d.coverage.catalogSpices,entries.filter(x=>x.category==='spice').length);
assert.equal(d.coverage.completedSpiceSpecificCoverage,false);
assert.equal(d.coverage.internationalSearchCompleted,false);
assert.equal(d.coverage.uploadedProjectPdfsSystematicallyReviewed,false);
assert.ok(d.evidenceRecords.length>=7);
assert.equal(new Set(d.evidenceRecords.map(x=>x.id)).size,d.evidenceRecords.length);
for(const r of d.evidenceRecords){assert.equal(r.country,'Brazil');assert.ok(r.title&&r.url&&r.locator&&r.matrix&&r.limits);assert.ok(['hedonic_acceptance_test','experimental_sensory_comparison','consumer_profile_process_context','academic_experimental_sensory_and_microbiology','condiment_mixture_acceptance_context','process_matrix_confounder','in_vitro_antimicrobial_not_meat'].includes(r.evidenceType));if(r.evidenceType==='in_vitro_antimicrobial_not_meat'){assert.equal(r.sensoryMethod,null);assert.equal(r.productIds.length,0);}assert.equal(r.directCatalogProductEvidence,false);for(const k of ['scienceValidated','safetyValidation','legalApproval','operationalUse','synergyValidated'])assert.equal(r[k],false);for(const name of r.ingredients)assert.ok(entries.some(x=>x.name===name),'unmatched catalog ingredient '+name);}
for(const k of ['scienceValidated','safetyValidation','legalApproval','operationalUse'])assert.equal(d[k],false);
assert.deepEqual(d.promotedAssociations,[]);assert.deepEqual(d.operationalDosages,[]);
assert.ok(d.excludedExtrapolations.some(x=>x.includes('Ocimum selloi')));
assert.equal(inv.counts.spices,37);
console.log('12A.03.02 screening: source traceability and non-operational gates passed');

// 12A.03.02 second Brazilian round: four catalog meat groups represented, with no safety promotion.
assert.deepEqual(new Set(d.coverage.coveredMeatGroups),new Set(['suina','bovina','ovina','aves']));
for(const id of ['BR-PONSANO-BURGER-2020','BR-CARVALHO-2013','BR-CARRARO-2012','BR-FRANCOIS-2009','BR-PELEGRINI-2008'])assert.ok(d.evidenceRecords.some(x=>x.id===id));
assert.ok(d.evidenceRecords.length>=12);
