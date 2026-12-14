'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs');
const g=JSON.parse(fs.readFileSync('data/research/harmonization-sensory-evidence-gates-12a03.json','utf8'));
const i=JSON.parse(fs.readFileSync('data/research/harmonization-international-12a03.json','utf8'));
const b=JSON.parse(fs.readFileSync('data/research/harmonization-sources-12a03.json','utf8'));
const cat=JSON.parse(fs.readFileSync('data/catalog/ingredients.js','utf8').split('const ingredientCatalog = ')[1].replace(/;\s*$/,''));
const ids=new Set(cat.entries.filter(x=>x.category==='spice').map(x=>x.name));
assert.equal(g.concepts.length,5);
for(const item of g.concepts){assert.ok(item.definition);assert.ok(item.minimumEvidence.length);assert.equal(item.approvedForOperationalUse,false);}
for(const id of g.sourceIds)assert.ok(b.evidenceRecords.some(x=>x.id===id)||i.sources.some(x=>x.id===id));
for(const id of ['INT-SUSTAINABLE-SALAMI-2023','INT-KOREAN-SEASONINGS-2016','INT-GALICIAN-CHORIZO-2025'])assert.ok(i.sources.some(x=>x.id===id));
assert.equal(i.sourceCount,i.sources.length);
assert.ok(i.sources.length>=9);
assert.equal(i.sources.find(x=>x.id==='INT-GALICIAN-CHORIZO-2025').country,'Spain');
assert.equal(i.sources.find(x=>x.id==='INT-GALICIAN-CHORIZO-2025').verificationStatus,'uploaded_primary_pdf_all_11_pages_read');
assert.equal(i.sources.find(x=>x.id==='INT-GALICIAN-CHORIZO-2025').evidenceProvenance.publisherFullTextRead,true);
for(const s of i.sources)for(const part of s.ingredientIdentities)assert.ok(ids.has(part.catalogName),'unknown spice '+part.catalogName);
const al=b.evidenceRecords.find(x=>x.id==='BR-ALMEIDA-2024-VOLATILES');assert.ok(al);assert.deepEqual(al.ingredients,[]);assert.equal(al.directCatalogProductEvidence,false);
for(const x of [g,i]){for(const k of ['scienceValidated','safetyValidation','legalApproval','operationalUse'])assert.equal(x[k],false);assert.deepEqual(x.promotedAssociations,[]);assert.deepEqual(x.approvedDosages,[]);}
console.log('12A.03.02-F: sensory evidence vs interaction vs safety separated; country and null guarded');
