'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const d=JSON.parse(fs.readFileSync('data/research/harmonization-international-12a03.json','utf8'));
const by=id=>{const s=d.sources.find(x=>x.id===id);assert.ok(s,'Missing '+id);return s;};
const mustard=by('INT-MUSTARD-DEODORIZED-2013'),fen=by('INT-FENUGREEK-EMULSION-2022');
assert.equal(mustard.doi,'10.1111/1750-3841.12252');
assert.equal(mustard.author,'Li, S.; Aliani, M.; Holley, R. A.');
assert.equal(mustard.country,'Canada');assert.equal(mustard.countryValidatedAgainstAffiliation,true);
assert.equal(fen.doi,'10.1007/s13197-021-05220-3');
assert.equal(fen.author,'Frangopoulos, T.');
assert.equal(fen.country,'Greece');assert.equal(fen.countryValidatedAgainstAffiliation,true);
assert.equal(fen.sensoryMethod,null);assert.equal(fen.evidenceType,'chemical_characterization_only');
for(const x of [mustard,fen]){
 assert.equal(x.evidenceProvenance.noFullTextClaim,true);
 assert.equal(x.safetyValidation,false);assert.equal(x.operationalUse,false);
 assert.equal(x.legalApproval,false);assert.equal(x.scienceValidated,false);
}
assert.equal(d.sourceCount,d.sources.length);
assert.deepEqual(d.metadataAudit.remainingUnverifiedOriginIds,d.sources.filter(x=>!x.countryValidatedAgainstAffiliation).map(x=>x.id));
assert.deepEqual(d.promotedAssociations,[]);assert.deepEqual(d.approvedDosages,[]);
console.log('12A.03.02-H: mustard/fenugreek metadata verified with conservative primary-source gates');
