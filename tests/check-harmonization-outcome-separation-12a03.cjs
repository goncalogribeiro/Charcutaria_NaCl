'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const a=JSON.parse(fs.readFileSync('data/research/harmonization-evidence-rubric-12a03.json','utf8'));
const b=JSON.parse(fs.readFileSync('data/research/harmonization-sources-12a03.json','utf8'));
const i=JSON.parse(fs.readFileSync('data/research/harmonization-international-12a03.json','utf8'));
const g=JSON.parse(fs.readFileSync('data/research/harmonization-sensory-evidence-gates-12a03.json','utf8'));
assert.ok(['12A.03.03-B','12A.03.03-C'].includes(a.stage));assert.equal(a.records.length,b.evidenceRecords.length+i.sources.length);
const r=a.records.filter(x=>x.methodSeparation.status==='manual_source_record_review_with_explicit_outcome_split');
assert.equal(r.length,9);assert.equal(a.counts.recordedOutcomeSplits,9+a.records.filter(x=>x.methodSeparation.status==='primary_full_text_method_outcome_review').length);assert.equal(a.counts.pendingIndividualMethodReview,a.records.length-a.counts.recordedOutcomeSplits);
const find=id=>{const x=r.find(z=>z.sourceId===id);assert.ok(x,id);return x;};
assert.deepEqual(find('INT-SUSTAINABLE-SALAMI-2023').methodSeparation.methods.map(x=>x.kind),['trained_descriptive','consumer_hedonic']);
assert.equal(find('INT-SUSTAINABLE-SALAMI-2023').methodSeparation.methods[1].panelists,78);
assert.equal(find('INT-GALICIAN-CHORIZO-2025').methodSeparation.hedonicConsumerInference,false);
assert.equal(find('BR-MARANGONI-MOURA-2011').methodSeparation.descriptiveNotHedonic,true);
assert.equal(find('BR-RODRIGUES-2011').methodSeparation.hedonicConsumerInference,false);
assert.equal(find('BR-BONACINA-2020').methodSeparation.methods[0].kind,'cata');
assert.equal(find('INT-FENUGREEK-EMULSION-2022').methodSeparation.methods[0].kind,'physicochemical_instrumental');
for(const x of a.records){assert.equal(x.usableForCrossStudyQuantitativeScoring,false);assert.equal(x.hasVerifiedComparableDescriptor,false);assert.equal(x.sourceSpecificSensoryReviewComplete,false);assert.equal(x.promotedToHarmonyPairing,false);assert.equal(x.methodSeparation.synergyConfirmed,false);for(const k of ['safetyValidation','legalApproval','operationalUse'])assert.equal(x[k],false);}
for(const obj of [a,g]){for(const k of ['scienceValidated','safetyValidation','legalApproval','operationalUse'])assert.equal(obj[k],false);assert.deepEqual(obj.promotedAssociations,[]);assert.deepEqual(obj.approvedDosages,[]);}
assert.equal(g.reviewStatus.quantitativeHarmonyScoringApproved,false);assert.equal(g.reviewStatus.operationalApprovals,0);
console.log('12A.03.03-B: nine source-specific outcome classifications; all scoring and safety gates negative');
