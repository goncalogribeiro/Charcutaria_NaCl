'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const ledger=JSON.parse(fs.readFileSync('data/research/spice-literature-crosswalk-12a03.json','utf8'));
const matrix=JSON.parse(fs.readFileSync('data/research/spice-coverage-matrix-12a03.json','utf8'));
const src=JSON.parse(fs.readFileSync('data/research/harmonization-sources-12a03.json','utf8'));
const intl=JSON.parse(fs.readFileSync('data/research/harmonization-international-12a03.json','utf8'));
const related=JSON.parse(fs.readFileSync('data/research/spice-form-crosswalk-12a03.json','utf8'));
assert.equal(ledger.stage,'12A.03.02-L');
assert.equal(ledger.rows.length,37);assert.equal(ledger.counts.catalogEntries,37);
assert.deepEqual(ledger.rows.map(x=>x.catalogName),matrix.entries.map(x=>x.name));
assert.equal(new Set(ledger.rows.map(x=>x.catalogName)).size,37);
const iIds=new Set(intl.sources.map(x=>x.id));
const bIds=new Set(src.evidenceRecords.map(x=>x.id));
const crossIds=new Set([...iIds,...bIds]);
for(const row of ledger.rows){
 const expectedBrazil=src.evidenceRecords.filter(x=>(x.ingredients||[]).includes(row.catalogName)).map(x=>x.id);
 const expectedIntl=intl.sources.flatMap(x=>x.ingredientIdentities.filter(y=>y.catalogName===row.catalogName).map(y=>x.id));
 const expectedRelated=[...new Set(related.records.filter(x=>x.spice===row.catalogName).flatMap(x=>x.sourceIds))];
 assert.deepEqual(row.brazilianExactNameSourceIds,expectedBrazil);
 assert.deepEqual(row.internationalRelated.map(x=>x.sourceId),expectedIntl);
 assert.deepEqual(row.additionalCrosswalkSourceIds,expectedRelated);
 for(const id of row.brazilianExactNameSourceIds)assert.ok(bIds.has(id));
 for(const x of row.internationalRelated){assert.ok(iIds.has(x.sourceId));assert.ok(x.formMatchingStatus);assert.ok(x.qualityLevel);}
 for(const id of row.additionalCrosswalkSourceIds)assert.ok(crossIds.has(id));
 assert.equal(row.catalogLinkCoverage.hasAnyMappedSource,expectedBrazil.length+expectedIntl.length+expectedRelated.length>0);
 assert.equal(row.directExperimentEvidenceApproved,false);assert.equal(row.identicalMatrixFormDoseAndProcessConfirmed,false);
 assert.equal(row.sensoryScore,null);assert.equal(row.operationalCompatibilityStatus,'not_evaluated');
 for(const k of ['scienceValidated','safetyValidation','legalApproval','operationalUse'])assert.equal(row[k],false);
}
assert.equal(ledger.counts.withAnyLiteratureLink,ledger.rows.filter(x=>x.catalogLinkCoverage.hasAnyMappedSource).length);
assert.equal(ledger.counts.withoutAnyLiteratureLink,ledger.unlinkedCatalogNames.length);
assert.equal(ledger.counts.withBrazilianExactName,ledger.rows.filter(x=>x.brazilianExactNameSourceIds.length>0).length);
assert.equal(ledger.counts.withInternationalCatalogName,ledger.rows.filter(x=>x.internationalRelated.length>0).length);
assert.equal(ledger.counts.internationalIngredientMentions,intl.sources.flatMap(x=>x.ingredientIdentities).length);
assert.equal(ledger.counts.studiesBrazil,src.evidenceRecords.length);assert.equal(ledger.counts.studiesInternational,intl.sources.length);
for(const obj of [ledger]){for(const k of ['scienceValidated','safetyValidation','legalApproval','operationalUse'])assert.equal(obj[k],false);assert.deepEqual(obj.promotedAssociations,[]);assert.deepEqual(obj.approvedDosages,[]);}
const garlic=ledger.rows.find(x=>x.catalogName==='Alho fresco');assert.ok(garlic.internationalRelated.some(x=>x.sourceId==='INT-GALICIAN-CHORIZO-2025'));
const calabresa=ledger.rows.find(x=>x.catalogName==='Pimenta-calabresa');assert.ok(calabresa.internationalRelated.find(x=>x.sourceId==='INT-GALICIAN-CHORIZO-2025').formMatchingStatus==='reported_mismatch');
console.log('12A.03.02-L: 37-entry literature crosswalk, exact/related linkage and zero operational gates validated');
