'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const intl=JSON.parse(fs.readFileSync('data/research/harmonization-international-12a03.json','utf8'));
const cross=JSON.parse(fs.readFileSync('data/research/spice-literature-crosswalk-12a03.json','utf8'));
const aud=JSON.parse(fs.readFileSync('data/research/spice-anise-caraway-tarragon-12a03.json','utf8'));
const spec=[['INT-IRAN-ANISE-CHICKEN-2021','Anis','Iran'],['INT-SERBIA-CARAWAY-2022','Alcaravia','Serbia'],['INT-TURKEY-TARRAGON-2019','Estragão','Turkey']];
for(const [id,name,country] of spec){
const x=intl.sources.find(s=>s.id===id);assert.ok(x,id);assert.equal(x.country,country);assert.equal(x.countryValidatedAgainstAffiliation,true);
assert.ok(x.evidenceProvenance.noFullTextClaim);assert.ok(x.ingredientIdentities.some(z=>z.catalogName===name&&z.matchingCommercialForm===false));assert.ok(cross.rows.find(z=>z.catalogName===name).internationalRelated.some(z=>z.sourceId===id));
for(const k of ['scienceValidated','safetyValidation','legalApproval','operationalUse'])assert.equal(x[k],false);
}
assert.equal(intl.sourceCount,intl.sources.length);assert.equal(intl.sourceCount,cross.counts.studiesInternational);
assert.equal(aud.counts.newInternationalStudies,3);
assert.equal(aud.taxonomyControls.find(x=>x.catalogName==='Macis').plantPart,'arilo');
assert.equal(cross.counts.withAnyLiteratureLink,cross.rows.filter(x=>x.catalogLinkCoverage.hasAnyMappedSource).length);
assert.deepEqual(cross.unlinkedCatalogNames,cross.rows.filter(x=>!x.catalogLinkCoverage.hasAnyMappedSource).map(x=>x.catalogName));
for(const x of [cross,aud,intl]){for(const k of ['scienceValidated','safetyValidation','legalApproval','operationalUse'])assert.equal(x[k],false);assert.deepEqual(x.promotedAssociations,[]);assert.deepEqual(x.approvedDosages,[]);}
console.log('12A.03.02-N: anise/caraway/tarragon traceable, mace part preserved, no operational/safety promotion');
