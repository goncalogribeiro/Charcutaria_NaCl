'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const d=JSON.parse(fs.readFileSync('data/research/harmonization-study-dependency-12a03.json','utf8'));
const src=JSON.parse(fs.readFileSync('data/research/harmonization-sources-12a03.json','utf8'));
const intl=JSON.parse(fs.readFileSync('data/research/harmonization-international-12a03.json','utf8'));
const c=src.evidenceRecords.find(x=>x.id===d.studyPair.primary),pair=src.evidenceRecords.find(x=>x.id===d.studyPair.companion);
assert.ok(c&&pair);assert.equal(pair.independentReplication,false);assert.equal(pair.linkedCompanionSourceId,c.id);
assert.equal(c.sourceConflict.resolved,true);assert.equal(c.sourceConflict.abstractStillIncorrect,true);
assert.equal(c.sourceConflict.status,'abstract_typographical_inconsistency_with_primary_methods_resolution');
assert.equal(d.studyPair.methodsMapping.T2,'óleo essencial coentro');
assert.equal(d.studyPair.methodsMapping.T3,'BHT');
assert.equal(d.studyPair.independentReplications,0);assert.equal(d.studyPair.sensorySynergyDemonstrated,false);
const g=intl.sources.find(x=>x.id===d.galicianStudy.sourceId);assert.ok(g);
assert.equal(g.doi,'10.1016/j.lwt.2025.117322');assert.equal(g.country,'Spain');
assert.equal(g.countryValidatedAgainstAffiliation,true);assert.equal(g.evidenceProvenance.publisherFullTextRead,false);
assert.equal(d.galicianStudy.fullTextReviewed,false);assert.equal(d.galicianStudy.metadataVerified,true);
assert.equal(intl.metadataAudit.remainingUnverifiedOriginIds.length,0);
for(const x of [d,intl]){for(const k of ['scienceValidated','safetyValidation','legalApproval','operationalUse'])assert.equal(x[k],false);assert.deepEqual(x.promotedAssociations,[]);assert.deepEqual(x.approvedDosages,[]);}
console.log('12A.03.02-I: T2/T3 resolved without inflating replications; university Galician bibliography checked');
