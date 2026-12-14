'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const x=JSON.parse(fs.readFileSync('data/research/spice-generic-form-resolution-12a03.json','utf8'));
const l=JSON.parse(fs.readFileSync('data/research/spice-literature-crosswalk-12a03.json','utf8'));
const i=JSON.parse(fs.readFileSync('data/research/harmonization-international-12a03.json','utf8'));
assert.equal(x.stage,'12A.03.02-O');assert.equal(x.entries.length,4);
assert.deepEqual(x.entries.map(v=>v.catalogName),l.unlinkedCatalogNames);
assert.equal(x.counts.catalogEntries,37);assert.equal(x.counts.approvedEvidenceTransfers,0);
for(const e of x.entries){const row=l.rows.find(r=>r.catalogName===e.catalogName);assert.ok(row);assert.equal(row.taxonomicResolutionStatus,e.state);assert.deepEqual(row.relatedCandidateSourceIds,e.candidateInternationalSourceIds);assert.equal(row.relatedCandidateIsExperimentalEvidence,false);assert.equal(row.catalogLinkCoverage.hasAnyMappedSource,false);assert.equal(e.evidenceTransfer,false);for(const id of e.candidateInternationalSourceIds)assert.ok(i.sources.some(s=>s.id===id));}
assert.equal(x.entries.find(v=>v.catalogName==='Macis').part,'arilo');
assert.equal(x.entries.find(v=>v.catalogName==='Pimenta não especificada').taxon,null);
assert.ok(l.unlinkedCatalogNames.includes('Páprica não especificada'));
assert.equal(l.rows.length,37);assert.equal(l.counts.withAnyLiteratureLink,33);assert.equal(l.counts.withoutAnyLiteratureLink,4);
for(const obj of [l,x]){for(const k of ['scienceValidated','safetyValidation','legalApproval','operationalUse'])assert.equal(obj[k],false);assert.deepEqual(obj.promotedAssociations,[]);assert.deepEqual(obj.approvedDosages,[]);}
console.log('12A.03.02-O: four generic/plant-part ambiguities mapped without direct evidence transfer');
