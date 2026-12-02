'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const ledger=JSON.parse(fs.readFileSync('data/research/spice-gap-reconciliation-12a03.json','utf8'));
const international=JSON.parse(fs.readFileSync('data/research/harmonization-international-12a03.json','utf8'));
const sources=JSON.parse(fs.readFileSync('data/research/harmonization-sources-12a03.json','utf8'));
const matrix=JSON.parse(fs.readFileSync('data/research/spice-coverage-matrix-12a03.json','utf8'));
const catalog=JSON.parse(fs.readFileSync('data/catalog/ingredients.js','utf8').split('const ingredientCatalog = ')[1].replace(/;\s*$/,''));
assert.equal(ledger.records.length,13);
assert.equal(new Set(ledger.records.map(r=>r.name)).size,13);
assert.equal(matrix.entries.length,catalog.entries.filter(r=>r.category==='spice').length);
for(const row of ledger.records){
 const m=matrix.entries.find(r=>r.name===row.name);assert.ok(m);
 assert.equal(row.previousState,'gap_not_yet_verified');
 assert.equal(row.currentState,m.coverageState);
 assert.deepEqual(row.brazilianSourceIds,m.brazilianScreeningIds);
 assert.equal(row.matrixAndFormEquivalent,false);
 assert.equal(row.sensoryCompatibilityScore,null);
 for(const k of ['scienceValidated','safetyValidation','legalApproval','operationalUse'])assert.equal(row[k],false);
 for(const id of row.internationalSourceIds)assert.ok(international.sources.some(s=>s.id===id));
}
assert.equal(ledger.counts.originalGaps,13);
assert.equal(ledger.counts.contextualBrazilianEvidenceAdded,ledger.records.filter(x=>x.brazilianSourceIds.length).length);
assert.equal(ledger.counts.remainingOriginalGapsWithoutBrazilianDirectMatch,ledger.records.filter(x=>!x.brazilianSourceIds.length).length);
const kw=sources.evidenceRecords.find(x=>x.id==='BR-KAWSKI-2017');assert.ok(kw);
assert.equal(kw.curingClassification,'C2_or_C3_not_C1');assert.ok(!kw.ingredients.includes('Semente de aipo'));
for(const id of ['BR-BORTOLOTTO-2018','BR-MATOS-2015'])assert.ok(sources.evidenceRecords.some(x=>x.id===id));
assert.ok(international.sources.length>=2);
assert.equal(international.sourceCount,international.sources.length);
const validatedInternational=international.sources.filter(s=>s.countryValidatedAgainstAffiliation===true);
for(const country of ['Poland','Turkey'])assert.ok(validatedInternational.some(s=>s.country===country));
assert.ok(validatedInternational.every(s=>typeof s.country==='string'&&s.country.length>0));
for(const row of international.sources){if(row.countryValidatedAgainstAffiliation===true)assert.ok(typeof row.country==='string'&&row.country.trim().length>0);else assert.equal(row.country,null);for(const k of ['scienceValidated','safetyValidation','legalApproval','operationalUse'])assert.equal(row[k],false);}
for(const data of [international,ledger]){for(const k of ['scienceValidated','safetyValidation','legalApproval','operationalUse'])assert.equal(data[k],false);assert.deepEqual(data.promotedAssociations,[]);assert.deepEqual(data.approvedDosages,[]);}
console.log('12A.03.02-D: 13 gap rows, origin classifications and curing gates approved');
