'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs');
const rubric=JSON.parse(fs.readFileSync('data/research/harmonization-evidence-rubric-12a03.json','utf8'));
const audit=JSON.parse(fs.readFileSync('data/research/harmonization-primary-methods-12a03.json','utf8'));
const gates=JSON.parse(fs.readFileSync('data/research/harmonization-sensory-evidence-gates-12a03.json','utf8'));
assert.equal(rubric.stage,'12A.03.03-C');assert.equal(audit.studies.length,3);
assert.equal(rubric.records.length,38);assert.equal(rubric.counts.recordedOutcomeSplits,12);
assert.equal(rubric.counts.pendingIndividualMethodReview,26);
for(const st of audit.studies){const row=rubric.records.find(x=>x.sourceId===st.sourceId);assert.ok(row);assert.equal(row.methodSeparation.status,'primary_full_text_method_outcome_review');assert.equal(row.methodSeparation.experimentalDesign.panelists,st.method.panelists);assert.equal(row.methodSeparation.sourceUrl,st.sourceUrl);assert.equal(row.methodSeparation.synergyConfirmed,false);assert.equal(row.methodSeparation.foodSafetyClaimValidated,false);assert.equal(row.usableForCrossStudyQuantitativeScoring,false);assert.equal(row.hasVerifiedComparableDescriptor,false);assert.equal(row.sourceSpecificSensoryReviewComplete,false);assert.equal(row.promotedToHarmonyPairing,false);}
const bus=rubric.records.find(x=>x.sourceId==='BR-BUSATTA-2007').methodSeparation;
assert.equal(bus.methods[0].kind,'difference_from_control');assert.equal(bus.experimentalDesign.scalePoints,9);assert.equal(bus.hedonicConsumerInference,false);
const k=rubric.records.find(x=>x.sourceId==='BR-KAWSKI-2017').methodSeparation;
assert.equal(k.methods[0].kind,'ranking_preference_and_multiple_comparison');assert.equal(k.experimentalDesign.replicatedBatchesPerTreatment,4);assert.ok(k.curingWarning.includes('nitrato/nitrito'));
const m=rubric.records.find(x=>x.sourceId==='BR-MATOS-2015').methodSeparation;
assert.equal(m.methods[0].kind,'untrained_panel_hedonic_acceptance');assert.equal(m.experimentalDesign.panelists,60);assert.equal(m.hedonicConsumerInference,true);
assert.equal(audit.counts.pending,26);assert.equal(gates.reviewStatus.pendingOutcomeProfiles,26);
for(const k of ['scienceValidated','safetyValidation','legalApproval','operationalUse']){assert.equal(rubric[k],false);assert.equal(audit[k],false);assert.equal(gates[k],false);}
for(const x of [rubric,audit,gates]){assert.deepEqual(x.promotedAssociations,[]);assert.deepEqual(x.approvedDosages,[]);}
console.log('12A.03.03-C: Busatta difference-control, Kawski rank, Matos hedonic; negative safety gates');
