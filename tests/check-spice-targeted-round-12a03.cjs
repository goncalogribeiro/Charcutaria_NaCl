'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const br=JSON.parse(fs.readFileSync('data/research/harmonization-sources-12a03.json','utf8'));
const it=JSON.parse(fs.readFileSync('data/research/harmonization-international-12a03.json','utf8'));
const m=JSON.parse(fs.readFileSync('data/research/spice-literature-crosswalk-12a03.json','utf8'));
const report=JSON.parse(fs.readFileSync('data/research/spice-targeted-round-12a03.json','utf8'));
assert.equal(m.rows.length,37);assert.equal(m.counts.catalogEntries,37);
assert.equal(m.counts.studiesBrazil,br.evidenceRecords.length);
assert.equal(m.counts.studiesInternational,it.sources.length);
assert.equal(it.sourceCount,it.sources.length);
assert.equal(report.entries.length,4);
const sil=br.evidenceRecords.find(x=>x.id==='BR-SILVEIRA-2012-EO');
assert.ok(sil);assert.deepEqual(sil.ingredients,['Louro','Canela']);assert.equal(sil.directCatalogProductEvidence,false);assert.equal(sil.sensoryMethod,null);
const gc=it.sources.find(x=>x.id==='INT-GERMAN-COOKED-SPICES-2020');
assert.ok(gc);assert.equal(gc.verificationStatus,'pubmed_bibliography_and_abstract_not_full_text');
assert.equal(it.sources.find(x=>x.id==='INT-TURKISH-BAY-SUCUK-2024').verificationStatus,'pmc_full_text_read');
assert.equal(it.sources.find(x=>x.id==='INT-NUTMEG-COOKED-2015').country,null);
assert.deepEqual(m.unlinkedCatalogNames,m.rows.filter(x=>!x.catalogLinkCoverage.hasAnyMappedSource).map(x=>x.catalogName));
for(const x of m.rows){assert.equal(x.directExperimentEvidenceApproved,false);assert.equal(x.identicalMatrixFormDoseAndProcessConfirmed,false);assert.equal(x.sensoryScore,null);for(const k of ['scienceValidated','safetyValidation','legalApproval','operationalUse'])assert.equal(x[k],false);}
for(const obj of [report,m,it]){for(const k of ['scienceValidated','safetyValidation','legalApproval','operationalUse'])assert.equal(obj[k],false);assert.deepEqual(obj.promotedAssociations,[]);assert.deepEqual(obj.approvedDosages,[]);}
console.log('12A.03.02-M: four source records, 37-row crosswalk, no form equivalence or operational approval');
