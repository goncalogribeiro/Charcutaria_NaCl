const fs=require('node:fs');const assert=require('node:assert/strict');const {execFileSync}=require('node:child_process');const html=fs.readFileSync('index.html','utf8');const sw=fs.readFileSync('sw.js','utf8');for(const p of ['src/catalog.js','src/app.js','src/db.js','src/persistence.js','src/navigation.js','src/pwa.js','src/evidence.js','src/styles.css']){assert.ok(fs.existsSync(p));assert.ok(html.includes('./'+p));assert.ok(sw.includes('./'+p));}for(const p of ['src/catalog.js','src/app.js','src/db.js','src/persistence.js','src/navigation.js','src/pwa.js','src/evidence.js','sw.js'])execFileSync(process.execPath,['--check',p],{stdio:'inherit'});const m=JSON.parse(fs.readFileSync('manifest.webmanifest'));assert.ok(fs.existsSync(m.start_url));for(const i of m.icons)assert.ok(fs.existsSync(i.src));assert.ok(Array.isArray(JSON.parse(fs.readFileSync('data/references/fontes.json'))));console.log('Verificações estáticas aprovadas');

const audit=JSON.parse(fs.readFileSync('data/references/audit.json'));const ids=new Set(audit.sources.map(s=>s.id));assert.equal(ids.size,audit.sources.length);assert.equal(new Set(audit.claims.map(c=>c.id)).size,audit.claims.length);for(const c of audit.claims){assert.ok(ids.has(c.sourceId));assert.ok(c.locator&&c.denominator);assert.ok(c.originalValue.length===2&&c.originalValue.every(v=>Number.isFinite(v)&&v>=0)&&c.originalValue[0]<=c.originalValue[1]);}assert.ok(sw.includes('./data/references/audit.json'));


/* Research data guard: structural checks, not scientific validation. */
const researchDir='data/research';
const researchIds=new Set();
const researchSupersession=new Map();
let researchFiles=0;
for(const name of fs.readdirSync(researchDir).filter(n=>n.endsWith('.json'))){
  const d=JSON.parse(fs.readFileSync(researchDir+'/'+name,'utf8'));
  researchFiles++;
  function guard(v){
    if(!v||typeof v!=='object')return;
    for(const [k,x] of Object.entries(v)){
      if(k==='safetyValidation'||k==='operationalUse')assert.notEqual(x,true,name+': '+k);
      guard(x);
    }
  }
  guard(d);
  if(!/-11[ab]\.json$/.test(name))continue;
  assert.equal(d.schemaVersion,1,name);
  assert.ok(['research_only','quarantined'].includes(d.status),name);
  const localIds=new Set();
  for(const rec of d.records||[]){
    assert.equal(rec.safetyValidation,false,name);
    if(name.endsWith('-11b.json')){assert.equal(rec.operationalUse,false,name);assert.ok(typeof rec.id==='string'&&rec.id.trim(),name+': missing id');}
    if(rec.id&&rec.supersedes){assert.equal(typeof rec.supersedes,'string',name);researchSupersession.set(rec.id,rec.supersedes);}
    if(rec.id){assert.ok(!localIds.has(rec.id),name+': duplicate '+rec.id);localIds.add(rec.id);assert.ok(!researchIds.has(rec.id),'duplicate 11A/11B id '+rec.id);researchIds.add(rec.id);}
    if(d.status==='quarantined')assert.equal(rec.operationalUse,false,name);
  }
  if(!d.records)assert.equal(d.safetyValidation,false,name);
}
assert.ok(researchFiles>0);
console.log('Research JSON guard passed: '+researchFiles+' files; '+researchIds.size+' identified 11A/11B records');

/* Resolve known supersession chains; report legacy missing targets without silently dropping records. */
const replaced=new Set();const missing=[];
for(const [id,target] of researchSupersession){
  const seen=new Set([id]);let next=target;
  while(next){assert.ok(!seen.has(next),'supersession cycle: '+id);seen.add(next);next=researchSupersession.get(next);}
  if(researchIds.has(target))replaced.add(target);else missing.push([id,target]);
}
console.log('Non-superseded IDs before quarantine: '+(researchIds.size-replaced.size)+'; missing targets: '+JSON.stringify(missing));

const {buildIndex}=require('../scripts/build-research-index.cjs');
const index=buildIndex(researchDir);
assert.equal(index.counts.identified,researchIds.size);
assert.equal(index.counts.superseded,replaced.size);
assert.deepEqual(index,buildIndex(researchDir));
assert.ok(index.entries.every(e=>!e.safetyValidation&&!e.operationalUse));
const os=require('node:os'), path=require('node:path');
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'research-index-'));
try {
 const write=(records,status='research_only')=>fs.writeFileSync(path.join(tmp,'fixture-11b.json'),JSON.stringify({status,records}));
 write([{id:'a'},{id:'b',supersedes:'a'}]);
 assert.equal(buildIndex(tmp).counts.canonicalCandidates,1);
 write([{id:'a'}],'quarantined');assert.equal(buildIndex(tmp).counts.canonicalCandidates,0);
 write([{id:'a',status:'quarantined'},{id:'b',verificationStatus:'source_conflict'},{id:'c',quarantined:true},{id:'d'}]);
 assert.equal(buildIndex(tmp).counts.canonicalCandidates,1);
 assert.equal(buildIndex(tmp).counts.quarantined,3);
 write([{id:'a'},{id:'b',supersedes:'a',status:'quarantined'}]);
 assert.equal(buildIndex(tmp).counts.canonicalCandidates,0);
 write([{id:'a'},{id:'a'}]);assert.throws(()=>buildIndex(tmp),/duplicate id/);
 write([{id:'a',supersedes:'b'}]);assert.throws(()=>buildIndex(tmp),/missing target/);
 write([{id:'a',supersedes:'b'},{id:'b',supersedes:'a'}]);assert.throws(()=>buildIndex(tmp),/cycle/);
 write([{id:'a'},{id:'b',supersedes:'a'},{id:'c',supersedes:'a'}]);assert.throws(()=>buildIndex(tmp),/ambiguous successors/);
}finally{fs.rmSync(tmp,{recursive:true,force:true});}
console.log('Research index tests passed: '+JSON.stringify(index.counts));

/* Verify persistent CLI output against the in-memory index. */
const outputDir=fs.mkdtempSync(path.join(os.tmpdir(),'research-index-output-'));
try {
 const output=path.join(outputDir,'research-index.json');
 execFileSync(process.execPath,['scripts/build-research-index.cjs',researchDir,output]);
 assert.deepEqual(JSON.parse(fs.readFileSync(output,'utf8')),index);
 assert.equal(fs.readFileSync(output,'utf8'),JSON.stringify(index,null,2)+'\n');
 assert.equal(index.counts.identified,index.counts.superseded+index.counts.excludedNonSuperseded+index.counts.canonicalCandidates);
 console.log('Persistent research index CLI verified');
} finally {fs.rmSync(outputDir,{recursive:true,force:true});}


/* Full documentary inventory: preserve legacy canonical status and all auxiliary arrays. */
const {buildInventory}=require('../scripts/build-research-inventory.cjs');
const inventory=buildInventory(researchDir);
assert.equal(inventory.counts.files,researchFiles);
assert.equal(new Set(inventory.entries.map(e=>e.key)).size,inventory.entries.length);
assert.equal(inventory.counts.legacyCanonicalCandidates,index.counts.canonicalCandidates);
assert.deepEqual(inventory,buildInventory(researchDir));
assert.ok(inventory.entries.every(e=>e.safetyValidation===false&&e.operationalUse===false));
for(const f of inventory.files){
 const raw=JSON.parse(fs.readFileSync(path.join(researchDir,f.file),'utf8'));
 for(const a of f.arrays){
  assert.equal(a.count,raw[a.field].length);
  assert.equal(inventory.entries.filter(e=>e.file===f.file&&e.field===a.field).length,a.count);
 }
}
for(const e of index.entries){
 const found=inventory.entries.find(z=>z.file===e.file&&z.field==='records'&&z.originalId===e.id);
 assert.ok(found,e.id);assert.equal(found.legacyCanonicalCandidate,e.canonicalCandidate);assert.equal(found.legacySupersededBy,e.supersededBy);
 if(e.quarantined)assert.equal(found.quarantined,true);
}
const fixture=fs.mkdtempSync(path.join(os.tmpdir(),'inventory-'));
try{
 const put=(name,d)=>fs.writeFileSync(path.join(fixture,name),JSON.stringify(d));
 put('old-10d.json',{status:'research_only',records:[{id:'same'},{id:'q',status:'quarantined'}],links:[{canonical:'same'}]});
 put('new-12a.json',{status:'research_only',records:[{id:'same'},{id:'same'}]});
 put('fixture-11b.json',{status:'research_only',records:[{id:'a'},{id:'b',supersedes:'a'}]});
 const v=buildInventory(fixture);
 assert.equal(v.counts.files,3);assert.equal(v.counts.recordLocations,6);assert.equal(v.counts.locations,7);
 assert.equal(v.collisions.find(c=>c.id==='same').locations.length,3);
 assert.equal(new Set(v.entries.map(e=>e.key)).size,7);
 assert.equal(v.entries.find(e=>e.originalId==='q').quarantined,true);
 assert.equal(v.entries.find(e=>e.originalId==='a').legacyCanonicalCandidate,false);
 assert.equal(v.entries.find(e=>e.originalId==='b').legacyCanonicalCandidate,true);
 assert.ok(v.entries.filter(e=>e.originalId==='same').every(e=>e.legacyCanonicalCandidate===null));
 const out=path.join(fixture,'output.tmp');
 execFileSync(process.execPath,['scripts/build-research-inventory.cjs',fixture,out]);
 assert.deepEqual(JSON.parse(fs.readFileSync(out,'utf8')),v);
}finally{fs.rmSync(fixture,{recursive:true,force:true});}
console.log('Unified documentary inventory tests passed: '+JSON.stringify(inventory.counts));

/* Historical deduplication is documentary only; never promote linked observations. */
assert.equal(inventory.counts.historicalDuplicates,72);
assert.equal(inventory.counts.historicalUnresolved,0);
assert.equal(inventory.counts.historicalDisputed,2);
assert.equal(inventory.relations.length,74);
for(const relation of inventory.relations){
 const e=inventory.entries.find(x=>x.key===relation.from);
 assert.ok(e);
 assert.equal(e.historicalRelation,relation.status);
 assert.equal(e.operationalUse,false);
 if(relation.kind==='duplicate'){
  assert.ok(inventory.entries.some(x=>x.key===relation.to));
  assert.equal(relation.numericMatch,true);
  assert.equal(relation.claimMatch,true);
  assert.equal(relation.groupMatch,true);
  assert.equal(relation.censorMatch,true);
 }else{
  assert.equal(e.quarantined,true);
  assert.ok(inventory.files.some(x=>x.file===relation.replacementFile));
 }
}
console.log('Historical documentary relations verified: '+inventory.relations.length);

/* Materialized inventory with reproducible checksums, outside source directory. */
const {materialize}=require('../scripts/materialize-research.cjs');
const crypto=require('node:crypto');
const materialized=fs.mkdtempSync(path.join(os.tmpdir(),'materialized-research-'));
try{
 const m=materialize(researchDir,materialized);
 const read=n=>fs.readFileSync(path.join(materialized,n),'utf8');
 const digest=v=>crypto.createHash('sha256').update(v).digest('hex');
 assert.deepEqual(JSON.parse(read('research-inventory.json')),inventory);
 assert.deepEqual(JSON.parse(read('manifest.json')),m);
 assert.equal(m.inventorySha256,digest(read('research-inventory.json')));
 assert.equal(m.sources.length,researchFiles);
 for(const s of m.sources)assert.equal(s.sha256,digest(fs.readFileSync(path.join(researchDir,s.file))));
 assert.deepEqual(materialize(researchDir,materialized),m);
 assert.throws(()=>materialize(researchDir,researchDir),/outside|output must/);
 assert.throws(()=>materialize(researchDir,path.join(researchDir,'generated')),/outside/);
 console.log('Materialized research manifest verified: '+m.inventorySha256);
}finally{fs.rmSync(materialized,{recursive:true,force:true});}

/* Explicit field-level selection: fail closed; no safety or operational approval. */
const {selectFields}=require('../scripts/select-research-fields.cjs');
const selectionTmp=fs.mkdtempSync(path.join(os.tmpdir(),'selection-'));
try{
 const file='example-12a.json';
 const raw={status:'research_only',records:[{id:'a',locator:'Table 1',ingredient:'Example',form:'seed',originalValue:[1,2],originalUnit:'g/kg',denominator:'mixture',product:'example'},{id:'q',locator:'Table 2',status:'quarantined'}]};
 const write=()=>fs.writeFileSync(path.join(selectionTmp,file),JSON.stringify(raw));
 write();
 const d={ingredient:'Example',form:'seed',field:'documentedDose',sourceFile:file,recordId:'a',sourceSha256:crypto.createHash('sha256').update(fs.readFileSync(path.join(selectionTmp,file))).digest('hex'),locator:'Table 1',reviewNote:'Synthetic test only',applicability:'example mixture',sourceReference:'Synthetic test',evidenceClass:'documented_practice',decision:'approved_for_field',safetyValidation:false,operationalUse:false,value:[1,2],unit:'g/kg',denominator:'mixture',product:'example'};
 assert.equal(selectFields(selectionTmp,[d]).entries.length,1);
 assert.equal(selectFields(selectionTmp,[]).entries.length,0);
 for(const change of [{value:[1,3]},{unit:'mg/kg'},{denominator:'meat'},{form:'oil'},{ingredient:'Other'},{product:'other'},{locator:'Table 9'},{sourceSha256:'bad'},{safetyValidation:true},{operationalUse:true},{recordId:'missing'},{recordId:'q'},{reviewNote:''},{decision:'pending'}])assert.throws(()=>selectFields(selectionTmp,[{...d,...change}]));
 assert.throws(()=>selectFields(selectionTmp,[d,d]),/duplicate selection/);
 raw.records[0].originalValue=[2,3];write();
 assert.throws(()=>selectFields(selectionTmp,[d]),/source changed/);
}finally{fs.rmSync(selectionTmp,{recursive:true,force:true});}
console.log('Field-level documentary selection gate verified');

/* Single registry: exact historical references and preliminary status. */
const vm=require('node:vm');
const registryPath='data/catalog/ingredients.js';
const registry=vm.runInNewContext(fs.readFileSync(registryPath,'utf8')+'\nJSON.stringify(ingredientCatalog)');
const registryData=JSON.parse(registry), ingredientEntries=registryData.entries;
assert.equal(ingredientEntries.length,43);
assert.equal(new Set(ingredientEntries.map(e=>e.name)).size,43);
assert.equal(ingredientEntries.filter(e=>e.category==='spice').length,37);
assert.equal(ingredientEntries.filter(e=>e.preliminaryCulinary).length,28);
assert.equal(ingredientEntries.filter(e=>e.preliminaryChemistry).length,20);
assert.ok(ingredientEntries.every(e=>Number.isFinite(e.legacyDefaultGPerKg)&&e.legacyDefaultGPerKg>=0&&e.safetyValidation===false&&e.operationalUse===false));
const registryAudit=JSON.parse(fs.readFileSync('data/references/audit.json'));
const registryPhy=JSON.parse(fs.readFileSync('data/references/phytochemistry.json'));
const registryTax=JSON.parse(fs.readFileSync('data/references/taxonomy.json'));
for(const e of ingredientEntries){
 assert.deepEqual(e.documentaryClaimIds,registryAudit.claims.filter(x=>x.ingredient===e.name).map(x=>x.id));
 assert.deepEqual(e.phytochemistryIds,registryPhy.records.filter(x=>x.ingredient===e.name).map(x=>x.id));
 assert.deepEqual(e.taxonomy,{...registryTax.records.find(x=>x.name===e.name),source:'data/references/taxonomy.json'});
}
assert.ok(html.indexOf('./'+registryPath)<html.indexOf('./src/catalog.js')&&html.includes('./'+registryPath));
assert.ok(sw.includes('./'+registryPath));
assert.ok(!/const spices=\{/.test(fs.readFileSync('src/catalog.js','utf8')));
assert.ok(!/const culinaryProfiles = \[/.test(fs.readFileSync('src/app.js','utf8')));
console.log('Ingredient registry verified: 43 entries, 37 spices, 92 documentary links, 58 phytochemistry links');

/* Shared evidence access is the sole runtime link resolver. */
const adapterPath='src/ingredient-evidence.js';
execFileSync(process.execPath,['--check',adapterPath],{stdio:'inherit'});
assert.ok(html.includes('./'+adapterPath)&&html.indexOf('./'+registryPath)<html.indexOf('./'+adapterPath)&&html.indexOf('./'+adapterPath)<html.indexOf('./src/app.js'));
assert.ok(sw.includes('./'+adapterPath));
for(const file of ['src/app.js','src/evidence.js'])assert.ok(!/fetch\(['"]\.\/data\/references\/(audit|phytochemistry|taxonomy)/.test(fs.readFileSync(file,'utf8')));
console.log('Shared ingredient evidence adapter wiring verified');

assert.equal(registryAudit.claims.length,92);assert.equal(ingredientEntries.filter(e=>e.category==='spice'&&e.documentaryClaimIds.length).length,37);for(const c of registryAudit.claims.filter(x=>x.sourceId==='AFDO-2023')){assert.equal(c.originalUnit,'% m/m');assert.deepEqual(c.normalizedValue,c.originalValue.map(v=>v*10));assert.equal(c.curingAgents,'nitrito presente');}assert.equal(ingredientEntries.find(e=>e.name==='Pimenta-calabresa').documentaryClaimIds.length,1);

assert.equal(ingredientEntries.filter(e=>e.category==='complementary'&&e.documentaryClaimIds.length).length,6);for(const c of registryAudit.claims.filter(c=>c.originalUnit==='mL/kg')){assert.equal(c.normalizedValue,null);assert.equal(c.comparisonPolicy,'display_only');}

const {auditCatalogDoses}=require('../scripts/audit-catalog-doses.cjs');
assert.deepEqual(auditCatalogDoses(registryAudit),{claims:92,counts:{mixture_context_only:45,display_only:46,mass_basis_display_only:1}});
for(const patch of [{originalValue:[-1,2]},{normalizedValue:[99,99]},{comparisonPolicy:'unknown'},{denominator:'carne'}]){const copy=JSON.parse(JSON.stringify(registryAudit));Object.assign(copy.claims[0],patch);assert.throws(()=>auditCatalogDoses(copy));}
console.log('Historical catalog dosage structural audit verified: 92 records');

/* Historical selection uses exact documentary data; no scientific promotion. */
const {selectHistoricalDoses}=require('../scripts/select-research-fields.cjs');
const historicalFile='data/references/audit.json';
const historicalHash=crypto.createHash('sha256').update(fs.readFileSync(historicalFile)).digest('hex');
const historicalDecisions=registryAudit.claims.map(c=>({...c,recordId:c.id,decision:'approved_for_documentary_display',sourceSha256:historicalHash,reviewNote:'Existing documentary display; structural verification only, source limitations retained.',safetyValidation:false,operationalUse:false}));
const historicalSelected=selectHistoricalDoses(historicalFile,historicalDecisions);
assert.equal(historicalSelected.length,92);
assert.ok(historicalSelected.every(x=>!x.safetyValidation&&!x.operationalUse));
for(const patch of [{commercialForm:'powder'},{originalValue:[9,9]},{sourceId:'wrong'},{sourceSha256:'wrong'},{comparisonPolicy:'display_only'},{decision:'pending'},{safetyValidation:true},{operationalUse:true},{reviewNote:''}])assert.throws(()=>selectHistoricalDoses(historicalFile,[{...historicalDecisions[0],...patch}]));
assert.throws(()=>selectHistoricalDoses(historicalFile,[historicalDecisions[0],historicalDecisions[0]]));
console.log('Historical field selection gate verified: 92 existing documentary records');

const sensoryEntries=ingredientEntries.filter(e=>e.sensoryDocumentary);
assert.equal(sensoryEntries.length,36);for(const e of sensoryEntries){const s=e.sensoryDocumentary;assert.ok(s.form&&s.source.url&&s.source.locator&&s.limitations);assert.equal(s.safetyValidation,false);assert.equal(s.operationalUse,false);assert.ok(['aroma','taste','chemesthesis'].every(k=>s[k]===null||typeof s[k]==='string'));}
assert.equal(registryPhy.descriptors.filter(d=>d.sourceId).length,16);
console.log('Documentary sensory descriptions verified: 36 ingredients, 16 sourced compound descriptors');

assert.ok(registryPhy.descriptors.every(d=>registryPhy.sources.some(s=>s.id===d.sourceId)));assert.equal(ingredientEntries.find(e=>e.name==='Alho fresco').sensoryDocumentary.source.id,'ABE2020');assert.equal(ingredientEntries.find(e=>e.name==='Pimenta não especificada').sensoryDocumentary,undefined);

assert.equal(ingredientEntries.find(e=>e.name==='Pimenta não especificada').sensoryReview.status,'identity_required');assert.equal(ingredientEntries.find(e=>e.name==='Mostarda').sensoryDocumentary.chemesthesis,null);assert.equal(sensoryEntries.filter(e=>e.sensoryDocumentary.status==='identity_or_processing_context_only').length,5);

assert.equal(ingredientEntries.filter(e=>e.category==='spice'&&e.sensoryReview).length,37);assert.equal(sensoryEntries.filter(e=>['aroma','taste','chemesthesis'].some(k=>e.sensoryDocumentary[k]!==null)).length,31);assert.equal(ingredientEntries.find(e=>e.name==='Casca de laranja').sensoryDocumentary.aroma,null);

assert.equal(registryData.aromaFamilies.length,14);assert.equal(new Set(registryData.aromaFamilies).size,14);const aromaEntries=ingredientEntries.filter(e=>e.aromaProfile);assert.equal(aromaEntries.length,37);assert.equal(aromaEntries.filter(e=>e.aromaProfile.families.length).length,27);for(const e of aromaEntries){const p=e.aromaProfile;assert.equal(p.safetyValidation,false);assert.equal(p.operationalUse,false);assert.equal(new Set(p.families.map(f=>f.family)).size,p.families.length);for(const f of [...p.families,...p.conditionalFamilies]){assert.ok(registryData.aromaFamilies.includes(f.family));assert.ok(f.qualification);if(f.basis==='documentary_mapping'){assert.equal(f.sourceId,e.sensoryDocumentary.source.id);assert.equal(f.locator,e.sensoryDocumentary.source.locator);}else assert.equal(f.sourceId,null);}}
assert.deepEqual(ingredientEntries.find(e=>e.name==='Pimenta não especificada').aromaProfile.families,[]);assert.deepEqual(ingredientEntries.find(e=>e.name==='Mostarda').aromaProfile.families,[]);assert.ok(ingredientEntries.find(e=>e.name==='Feno-grego').aromaProfile.families.some(f=>f.family==='Caramelizado'));assert.ok(!ingredientEntries.find(e=>e.name==='Cardamomo').aromaProfile.families.some(f=>f.family==='Cítrico'));assert.ok(ingredientEntries.find(e=>e.name==='Alcaravia').aromaProfile.families.some(f=>f.family==='Herbal'));console.log('Aroma profile coverage: 37 reviewed, 27 classified');

assert.equal(ingredientEntries.filter(e=>e.taxonomy.review).length,43);for(const e of ingredientEntries){const r=e.taxonomy.review;assert.ok(r.commercialForm&&r.normative.source);assert.equal(r.normative.legalApproval,false);assert.equal(r.lotIdentityConfirmed,false);assert.equal(r.safetyValidation,false);assert.equal(r.operationalUse,false);}const fennelEntry=ingredientEntries.find(e=>e.name==='Erva-doce');assert.equal(fennelEntry.displayName,'Funcho (erva-doce)');assert.equal(fennelEntry.taxonomy.review.acceptedScientificName,'Foeniculum vulgare Mill.');assert.equal(fennelEntry.taxonomy.review.normative.status,'part_mismatch');assert.equal(ingredientEntries.find(e=>e.name==='Anis').taxonomy.review.acceptedScientificName,'Pimpinella anisum L.');assert.equal(ingredientEntries.find(e=>e.name==='Alecrim').taxonomy.review.synonyms[0],'Rosmarinus officinalis L.');

assert.ok(!ingredientEntries.find(e=>e.name==='Sálvia').aromaProfile.families.some(f=>f.family==='Canforado'));assert.ok(ingredientEntries.find(e=>e.name==='Sálvia').sensoryDocumentary.aroma.includes('livre'));assert.equal(ingredientEntries.filter(e=>e.sensoryDocumentary?.sourceReview?.status==='locator_reopened').length,27);

const reviewedSensory=ingredientEntries.filter(e=>e.sensoryDocumentary);assert.equal(reviewedSensory.length,36);assert.ok(reviewedSensory.every(e=>['locator_reopened','bibliography_and_abstract_checked','relevant_passages_checked'].includes(e.sensoryDocumentary.sourceReview?.status)));const garlicReview=ingredientEntries.find(e=>e.name==='Alho seco').sensoryDocumentary.sourceReview;assert.equal(garlicReview.sampleComposition.pureGarlicSamples,6);assert.equal(garlicReview.sampleComposition.totalSamples,8);assert.equal(garlicReview.sampleComposition.GP7GarlicMassPercent,33.4);assert.equal(ingredientEntries.find(e=>e.name==='Zimbro').sensoryDocumentary.source.doi,'10.1016/j.bse.2016.07.026');console.log('Sensory reference review scope recorded for 36 fichas; not full scientific validation');

assert.equal(registryAudit.claims.filter(c=>c.sourceReview?.status==='numeric_value_and_context_checked').length,92);assert.ok(registryAudit.claims.filter(c=>c.ingredient==='Pimenta não especificada').every(c=>c.comparisonPolicy==='display_only'));assert.equal(registryAudit.claims.find(c=>c.id==='HH2007-T3-coriander').commercialForm,'fruto comercializado como semente');assert.equal(registryAudit.claims.find(c=>c.id==='FAO-SSSP-FRESH2-garlic').denominator,'carne e gordura');

assert.equal(registryAudit.sources.find(s=>s.id==='ERIC-BILTONG').year,2026);assert.ok(registryAudit.claims.every(c=>c.sourceReview?.status==='numeric_value_and_context_checked'&&c.sourceReview.safetyValidation===false&&c.sourceReview.operationalUse===false));assert.ok(registryAudit.claims.find(c=>c.id==='EU-2016-JUN-36').conditions.includes('10 kg de gordura'));assert.ok(registryAudit.claims.filter(c=>c.sourceId==='AFDO-2023').every(c=>c.conditions.includes('massa crua')));

// The active application has no legacy hard-coded dose ranges. The archived v1.0 is intentionally unchanged.
for(const file of ['src/catalog.js','src/app.js'])assert.ok(!/\branges\b/.test(fs.readFileSync(file,'utf8')),'legacy dose range dependency: '+file);
assert.ok(fs.readFileSync('src/evidence.js','utf8').includes("c.comparisonPolicy==='mixture_context_only'"));

assert.equal(ingredientEntries.filter(e=>e.taxonomy.review.taxonomicReference?.checkedDate==='2026-11-30').length,27);assert.equal(ingredientEntries.find(e=>e.name==='Cravo').taxonomy.review.acceptedScientificName,'Syzygium aromaticum (L.) Merr. & L.M.Perry');assert.equal(ingredientEntries.find(e=>e.name==='Cardamomo').taxonomy.review.acceptedScientificName,'Elettaria cardamomum (L.) Maton');assert.notEqual(ingredientEntries.find(e=>e.name==='Macis').taxonomy.part,ingredientEntries.find(e=>e.name==='Noz-moscada').taxonomy.part);

for(const name of ['Pimenta-do-reino preta ou branca','Pimenta-do-reino','Pimenta-branca'])assert.equal(ingredientEntries.find(e=>e.name===name).taxonomy.review.acceptedScientificName,'Piper nigrum L.');for(const name of ['Alho','Alho fresco','Alho seco'])assert.equal(ingredientEntries.find(e=>e.name===name).taxonomy.review.acceptedScientificName,'Allium sativum L.');

assert.equal(ingredientEntries.filter(e=>e.taxonomy.review.identityResolution?.status==='supplier_confirmation_required').length,10);for(const e of ingredientEntries.filter(e=>e.taxonomy.review.identityResolution)){assert.equal(e.taxonomy.review.acceptedScientificName,null);assert.equal(e.taxonomy.review.identityResolution.candidateListExhaustive,false);assert.equal(e.taxonomy.review.lotIdentityConfirmed,false);}assert.deepEqual(ingredientEntries.find(e=>e.name==='Pimenta não especificada').taxonomy.review.identityResolution.candidates,[]);

assert.ok(fs.readFileSync('src/app.js','utf8').includes('identity.dataset.ingredientIdentity=name'));assert.ok(fs.readFileSync('src/evidence.js','utf8').includes('x.review?.identityResolution?.candidates'));

// Meat registry migration: exact legacy behavior and stable references.
const meatPath='data/catalog/meats.js';
const meat=JSON.parse(vm.runInNewContext(fs.readFileSync(meatPath,'utf8')+'\nJSON.stringify(meatCatalog)'));
const legacyMeat=JSON.parse(fs.readFileSync('data/inventory/meat-legacy-12b.json','utf8'));
assert.equal(meat.groups.length,4);assert.equal(meat.materials.length,16);assert.equal(meat.products.length,29);
assert.equal(new Set(meat.products.map(p=>p.id)).size,29);
const legacyR={};for(const g of legacyMeat.groups){legacyR[g.legacyName]={};for(const p of legacyMeat.products.filter(p=>p.groupId===g.id)){const c=legacyMeat.cuts.find(c=>c.id===p.legacyCutId);legacyR[g.legacyName][p.legacyName]=[c.legacyName,p.legacyIngredientNames.join('|'),p.legacyTechniqueIndices,...(p.legacyReferenceKey===null?[]:[p.legacyReferenceKey])];}}
const actualR=JSON.parse(vm.runInNewContext(fs.readFileSync(registryPath,'utf8')+'\n'+fs.readFileSync(meatPath,'utf8')+'\n'+fs.readFileSync('src/catalog.js','utf8')+'\nJSON.stringify(R)'));
assert.deepEqual(actualR,legacyR);assert.ok(!/const R=\{/.test(fs.readFileSync('src/catalog.js','utf8')));assert.ok(html.indexOf('./'+meatPath)<html.indexOf('./src/catalog.js')&&html.includes('./'+meatPath));assert.ok(sw.includes('./'+meatPath));
for(const p of meat.products){assert.equal(p.documentary.safetyValidation,false);assert.equal(p.documentary.legalApproval,false);assert.equal(p.documentary.operationalUse,false);assert.ok(meat.materials.some(c=>c.id===p.legacyCutId&&c.groupId===p.groupId));for(const id of p.alternativeMaterialCandidates)assert.ok(meat.additionalMaterialCandidates.some(c=>c.id===id));}
console.log('Meat registry: exact legacy projection verified');
const identityInventory=JSON.parse(fs.readFileSync('data/inventory/meat-product-identity-12b.json','utf8'));
const selectionInventory=JSON.parse(fs.readFileSync('data/inventory/meat-field-selection-12b.json','utf8'));
assert.equal(identityInventory.records.length,meat.products.length);
assert.equal(selectionInventory.records.length,meat.products.length);
for(const p of meat.products){
 const d=p.documentary;
 const identity=identityInventory.records.find(x=>x.id===p.id);
 const selection=selectionInventory.records.find(x=>x.id===p.id);
 assert.ok(identity&&selection,'missing documentary inventory record: '+p.id);
 assert.equal(identity.reviewStatus,d.reviewStatus,p.id+' identity reviewStatus');
 assert.equal(identity.locator,d.locator,p.id+' identity locator');
 assert.equal(identity.documentaryNote,d.note,p.id+' identity note');
 assert.equal(identity.naclIdentityAssessment,d.ingredientCompatibility,p.id+' identity compatibility');
 assert.deepEqual(identity.sourceIds,d.sources.map(s=>s.id),p.id+' sourceIDs');
 assert.equal(selection.identityReference.reviewStatus,d.reviewStatus,p.id+' selection reviewStatus');
 assert.equal(selection.displayPolicy,d.displayPolicy,p.id+' selection displayPolicy');
 assert.equal(selection.ingredientCompatibility,d.ingredientCompatibility,p.id+' selection compatibility');
 assert.equal(identity.safetyValidation,false,p.id+' identity safety');
 assert.equal(selection.safetyValidation,false,p.id+' selection safety');
 assert.equal(selection.legalApproval,false,p.id+' selection legal');
 for(const source of d.sources){const registered=identityInventory.sources.find(x=>x.id===source.id);assert.ok(registered&&registered.url===source.url,p.id+' registered source '+source.id);}
}
assert.deepEqual(meat.additionalProductCandidates,selectionInventory.additionalProductCandidates,'candidate documentary inventory parity');
assert.equal(new Set(meat.additionalProductCandidates.map(x=>x.name.toLocaleLowerCase('pt-BR'))).size,meat.additionalProductCandidates.length,'candidate duplicate identity');
for(const candidate of meat.additionalProductCandidates){
 assert.ok(candidate.name&&candidate.sourceId&&candidate.locator&&candidate.status,'candidate missing documentary fields');
 assert.ok(meat.groups.some(g=>g.id===candidate.groupId),'candidate missing valid meat group');
 assert.equal(candidate.safetyValidation,false,'candidate has unsafe validation');
 assert.equal(candidate.operationalUse,false,'candidate became operational');
}

const priorityInventory=JSON.parse(fs.readFileSync('data/inventory/meat-candidate-priority-12b.json','utf8'));
assert.equal(priorityInventory.stage,'12A.02B.11-E');
assert.deepEqual(priorityInventory.weights,{consumption:25,regionalRepresentativeness:20,sourceQuality:20,technologicalDistinctness:15,brazilMaterialAvailability:10,researchRelevance:10});
assert.equal(priorityInventory.entries.length,meat.additionalProductCandidates.length);
const prioritySeen=new Set();
for(const c of meat.additionalProductCandidates){
 const p=priorityInventory.entries.find(x=>x.name===c.name&&x.groupId===c.groupId&&x.sourceId===c.sourceId);
 assert.ok(p,'priority record mismatch '+c.name);
 assert.ok(!prioritySeen.has(p.candidateId),'duplicate priority id');prioritySeen.add(p.candidateId);
 assert.equal(p.weightedScore,null,'unverified popularity cannot produce score');
 assert.ok(Object.values(p.criterionScores).every(x=>x===null),'unverified criterion score');
 assert.equal(p.scienceValidated,false);assert.equal(p.legallyApproved,false);assert.equal(p.operationalUse,false);
}
assert.equal(priorityInventory.entries.filter(x=>x.priority==='focus_primary').length,4);
const focusReviews=priorityInventory.entries.filter(x=>x.priority==='focus_primary');
assert.equal(focusReviews.filter(x=>x.primaryIdentityReview&&x.primaryIdentityReview.status==='documentary_confirmed_scope_limited').length,4);
for(const e of focusReviews){
 const review=e.primaryIdentityReview;
 assert.equal(review.curingClass,'C0',e.name+' safety strategy not validated');
 assert.equal(review.validatedProcess,false);
 assert.equal(review.safetyValidation,false);
 assert.equal(review.legalApprovalBrazil,false);
 assert.ok(Array.isArray(review.verifiedSources)&&review.verifiedSources.length>=1);
 for(const s of review.verifiedSources){assert.ok(s.url.startsWith('https://')&&s.locator&&s.kind&&s.scope,e.name+' deficient source scope');}
}
assert.equal(priorityInventory.entries.filter(x=>x.priority!=='focus_primary'&&x.primaryIdentityReview).length,0,'unreviewed candidates cannot be marked reviewed');
const secondaryReviews=priorityInventory.entries.filter(x=>x.priority!=='focus_primary');
assert.equal(secondaryReviews.length,9);
assert.equal(secondaryReviews.filter(x=>x.secondaryIdentityReview).length,9,'secondary candidate missing documentary review');
for(const entry of secondaryReviews){
 const q=entry.secondaryIdentityReview;
 assert.equal(q.curingClass,'C0');assert.equal(q.validatedProcess,false);
 assert.equal(q.safetyValidation,false);assert.equal(q.legalApprovalBrazil,false);assert.equal(q.operationalUse,false);
 assert.ok(Array.isArray(q.sources)&&q.sources.length>0,'missing source '+entry.name);
 for(const s of q.sources){assert.ok(s.url.startsWith('https://')&&s.locator&&s.scope,entry.name+' source scope');}
}
assert.equal(priorityInventory.entries.filter(x=>x.primaryIdentityReview||x.secondaryIdentityReview).length,13);
const lamb=secondaryReviews.find(x=>x.name==='Manta ovina salgada');
assert.equal(lamb.secondaryIdentityReview.verdict,'identity_documented_perishability_alert');
const drnis=secondaryReviews.find(x=>x.name==='Drniški pršut IGP');
assert.equal(drnis.secondaryIdentityReview.verdict,'registered_pgi_2015_correction');
assert.equal(new Set(priorityInventory.entries.filter(x=>x.priority==='focus_primary').map(x=>x.groupId)).size,4);
console.log('Meat documentary candidate priorities: 13 traced, scores unset, 4 groups represented');
console.log('Meat documentary SSOT consistency: 29 records reconciled');


assert.ok(html.includes('id="meatDocumentationBody"'));assert.ok(fs.readFileSync('src/app.js','utf8').includes('function meatDocumentation()'));assert.ok(fs.readFileSync('src/app.js','utf8').includes('IDENTIDADE DOCUMENTAL — NÃO VALIDADA'));


// Planning safety contract: a revised schedule must put conservation and process barriers before recipes.
const conservationPlan=fs.readFileSync('docs/MARCO-12A-CONSERVACAO-BARREIRAS-2026-12-01.md','utf8');
const scopePlan=fs.readFileSync('docs/MARCO-ESCOPO-CURA-2026-12-01.md','utf8');
const readmePlan=fs.readFileSync('README.md','utf8');
assert.ok(conservationPlan.includes('P51')&&conservationPlan.includes('P60'),'conservation premises incomplete');
assert.ok(conservationPlan.includes('perda de massa')&&conservationPlan.includes('atividade de água'),'water activity distinctions missing');
for(const phrase of ['12A.02E','12A.02C','12A.02D','12A.06','12A.05','12A.07','12A.03','12A.04','12A.08']){
 assert.ok(conservationPlan.includes(phrase),'planning task missing '+phrase);
}
const schedule=conservationPlan.slice(conservationPlan.indexOf('## Roteiro revisado'),conservationPlan.indexOf('## Matriz básica'));
const stage=(id)=>schedule.split(/\r?\n/).find(x=>x.startsWith('|')&&x.includes(id));
const stages=['12A.02E','12A.02C','12A.02D','12A.06','12A.05','12A.07','12A.03','12A.04','12A.08'];
const indexes=stages.map(id=>{const s=stage(id);assert.ok(s,'missing schedule row '+id);return schedule.indexOf(s);});
assert.ok(indexes.every((v,i)=>i===0||v>indexes[i-1]),'schedule must put conservation/processes before formulations');
assert.ok(scopePlan.includes('MARCO-12A-CONSERVACAO-BARREIRAS-2026-12-01.md'));
assert.ok(readmePlan.includes('MARCO-12A-CONSERVACAO-BARREIRAS-2026-12-01.md'));
console.log('Conservation governance: P51-P60 and revised schedule verified');

// Functional acceptance is distinct from scientific/sanitary release.
const meatAcceptance=fs.readFileSync('docs/ACEITE-12A-02B-12.md','utf8');
const conservationKickoff=fs.readFileSync('docs/MARCO-12A-02E.md','utf8');
assert.ok(meatAcceptance.includes('APROVADO COM RESSALVAS PARA FINALIDADE ESTRITAMENTE FUNCIONAL/CADASTRAL'));
assert.ok(meatAcceptance.includes('NÃO APROVADO')&&meatAcceptance.includes('514')&&meatAcceptance.includes('515'));
for(const phrase of ['29 produtos','16 matérias-primas','13 candidatos','12A.02E'])assert.ok(meatAcceptance.includes(phrase),'missing functional-gate guard '+phrase);
for(const phrase of ['02E.01','02E.02','02E.03','02E.04','02E.05','02E.06','02E.07','aw','Clostridium botulinum','perdaMassaPct'])assert.ok(conservationKickoff.includes(phrase),'conservation task missing '+phrase);
assert.ok(conservationKickoff.includes('sem protocolo ou fórmula aprovada'));
console.log('Functional meat acceptance and conservation research opening verified');


// Conservation metrology inventory: documentation cannot imply process safety.
const metrics=JSON.parse(fs.readFileSync('data/research/conservation-metrology-12a02e.json','utf8'));
assert.equal(metrics.stage,'12A.02E.01');
assert.equal(metrics.safetyValidation,false);assert.equal(metrics.legalApproval,false);assert.equal(metrics.operationalUse,false);
assert.equal(metrics.definitions.length,9);
assert.equal(new Set(metrics.definitions.map(q=>q.key)).size,9);
assert.ok(metrics.definitions.some(q=>q.key==='water_activity'&&q.prohibited.includes('infer_from_mass_loss')));
assert.ok(metrics.definitions.some(q=>q.key==='relative_humidity'&&q.prohibited.includes('equate_chamber_ur_with_product_aw')));
assert.ok(metrics.definitions.some(q=>q.key==='water_phase_salt'&&q.prohibited.includes('derive_from_added_salt_only')));
assert.ok(metrics.definitions.some(q=>q.key==='mass_loss'&&q.prohibited.includes('declare_shelf_stable_from_weight_loss')));
const metricIds=new Set(metrics.sourceRegistry.map(s=>s.id));
assert.equal(metricIds.size,metrics.sourceRegistry.length);
for(const q of metrics.definitions){assert.ok(q.pt&&q.symbol&&q.unit&&q.measurement&&q.use);for(const id of q.sourceIds)assert.ok(metricIds.has(id),'missing source '+id);}
for(const s of metrics.sourceRegistry){assert.ok(s.url.startsWith('https://')&&s.claim&&s.limit&&s.locator);}
assert.ok(metrics.sourceRegistry.some(s=>s.id==='ISO_18787_2017'&&s.type==='official_standard_abstract'&&s.limit.includes('texto integral')));
const metrologyAudit=fs.readFileSync('docs/AUDITORIA-12A-02E-01.md','utf8');
assert.ok(metrologyAudit.includes('02E.01')&&metrologyAudit.includes('atividade de água'));
assert.ok(fs.readFileSync('docs/MARCO-12A-02E.md','utf8').includes('AUDITORIA-12A-02E-01.md'));
console.log('Conservation metrology: 9 variables, source traceability and negative safety gates verified');


// Solute/matrix audit must never produce automatic safety or curing doses.
const soluteResearch=JSON.parse(fs.readFileSync('data/research/conservation-solutes-12a02e.json','utf8'));
assert.equal(soluteResearch.stage,'12A.02E.02');
assert.equal(soluteResearch.safetyValidation,false);
assert.equal(soluteResearch.legalApproval,false);
assert.equal(soluteResearch.operationalUse,false);
for(const k of ['awPredicted','shelfLifePredicted','validatedDosage','referenceLimits'])assert.equal(soluteResearch[k],null);
assert.equal(soluteResearch.relations.length,7);
assert.equal(new Set(soluteResearch.relations.map(x=>x.id)).size,7);
assert.equal(new Set(soluteResearch.sources.map(x=>x.id)).size,soluteResearch.sources.length);
const soluteSourceIds=new Set(soluteResearch.sources.map(x=>x.id));
for(const relation of soluteResearch.relations){
 assert.equal(relation.processValidation,false);
 assert.ok(relation.claim&&relation.evidence&&relation.transferability&&relation.sourceIds.length>0);
 for(const id of relation.sourceIds)assert.ok(soluteSourceIds.has(id),'orphaned source '+id);
}
for(const s of soluteResearch.sources)assert.ok(s.url.startsWith('https://')&&s.locator&&s.limits&&s.reviewStatus);
assert.ok(soluteResearch.nonEquivalences.includes('mass_loss_does_not_equal_water_activity'));
assert.ok(soluteResearch.nonEquivalences.includes('KCl_sorption_similarity_is_not_microbiological_equivalence'));
assert.ok(fs.readFileSync('docs/MARCO-12A-02E.md','utf8').includes('AUDITORIA-12A-02E-02.md'));
assert.ok(fs.readFileSync('docs/AUDITORIA-12A-02E-02.md','utf8').includes('NÃO demonstra'));
console.log('Conservation solute/matrix sources and safety non-equivalences verified');


// Documented hazard screen is not a validated HACCP plan or safety assurance.
const hazardResearch=JSON.parse(fs.readFileSync('data/research/conservation-hazards-12a02e.json','utf8'));
assert.equal(hazardResearch.stage,'12A.02E.03');
assert.equal(hazardResearch.safetyValidation,false);
assert.equal(hazardResearch.legalApproval,false);
assert.equal(hazardResearch.operationalUse,false);
assert.equal(hazardResearch.validatedCriticalLimits,null);
assert.equal(hazardResearch.shelfLifeDays,null);
assert.equal(hazardResearch.curingDose,null);
assert.equal(hazardResearch.hazards.length,7);
assert.equal(hazardResearch.steps.length,7);
assert.equal(new Set(hazardResearch.hazards.map(x=>x.id)).size,7);
assert.equal(new Set(hazardResearch.steps.map(x=>x.id)).size,7);
const hazardSources=new Set(hazardResearch.sources.map(x=>x.id));
const hazardKeys=new Set(hazardResearch.hazards.map(x=>x.id));
assert.ok(hazardResearch.sources.some(s=>s.id==='FSIS_2023'&&s.reviewStatus.includes('visually_reviewed')));
for(const source of hazardResearch.sources)assert.ok(source.url.startsWith('https://')&&source.locator&&source.limitation&&source.reviewStatus);
for(const hazard of hazardResearch.hazards){
 assert.equal(hazard.validation,false);
 assert.ok(hazard.scientificName&&hazard.phenomena.length&&hazard.possibleBarriers.length);
 for(const id of hazard.sourceIds)assert.ok(hazardSources.has(id),'hazard source missing '+id);
}
for(const step of hazardResearch.steps){
 assert.ok(step.step&&step.controls.length&&step.limit);
 for(const id of step.hazardIds)assert.ok(hazardKeys.has(id),'step orphaned hazard '+id);
}
for(const d of ['growth_vs_survival','toxin_formation_vs_cell_viability','lethality_vs_shelf_stability','aw_final_vs_whole_process_history'])assert.ok(hazardResearch.distinctions.includes(d));
assert.ok(fs.readFileSync('docs/AUDITORIA-12A-02E-03.md','utf8').includes('Não foram prescritos limiares numéricos nem dosagens de cura.'));
assert.ok(fs.readFileSync('docs/MARCO-12A-02E.md','utf8').includes('AUDITORIA-12A-02E-03.md'));
console.log('Conservation hazard screening: 7 hazards, 7 process stages and negative safety gates');


// Drying kinetics research is documentary: whole-piece mass cannot certify core water activity.
const drying=JSON.parse(fs.readFileSync('data/research/conservation-drying-12a02e.json','utf8'));
assert.equal(drying.stage,'12A.02E.04');
for(const k of ['safetyValidation','legalApproval','operationalUse'])assert.equal(drying[k],false);
for(const k of ['validatedDryingEndpoint','validatedTimeTemperature','modeledWaterActivity','validatedShelfLife'])assert.equal(drying[k],null);
assert.equal(drying.relations.length,8);
assert.equal(drying.monitoring.length,8);
const dryingSources=new Set(drying.sources.map(x=>x.id));
assert.equal(dryingSources.size,drying.sources.length);
for(const s of drying.sources)assert.ok(s.url.startsWith('https://')&&s.locator&&s.reviewStatus&&s.limitation);
for(const q of drying.relations){assert.ok(q.id&&q.statement&&q.extrapolation);for(const s of q.sourceIds)assert.ok(dryingSources.has(s),'orphan source '+s);}
for(const m of drying.monitoring)assert.equal(m.safetyProxy,false,'unsafe inferred measurement '+m.key);
for(const k of ['internal_moisture_gradient','case_hardening','external_resistance','geometry','shrinkage','fick_assumptions'])assert.ok(drying.relations.some(q=>q.mechanism===k));
assert.ok(fs.readFileSync('docs/MARCO-12A-02E.md','utf8').includes('AUDITORIA-12A-02E-04.md'));
assert.ok(fs.readFileSync('docs/AUDITORIA-12A-02E-04.md','utf8').includes('não estudo experimental'));
console.log('Drying dynamics: 8 scoped relations, 8 measurements and no safety inference');


// Handoff checkpoint: durable documentation and next-stage prompt, no product release.
const handoff=fs.readFileSync('docs/MARCO-TRANSICAO-12A-02E-2026-12-01.md','utf8');
const handoffPrompt=fs.readFileSync('docs/PROMPT-RETOMADA-12A-02E-2026-12-01.md','utf8');
for(const term of ['12A.02E.01','12A.02E.02','12A.02E.03','12A.02E.04','12A.02E.05','P51','P60','37/37','DRAFT','UNMERGED'])assert.ok(handoff.includes(term),'handoff term missing '+term);
for(const term of ['12A.02E.05','expected_sha','operationalUse=false','safetyValidation=false','legalApproval=false','main'])assert.ok(handoffPrompt.includes(term),'handoff prompt missing '+term);
assert.ok(handoff.includes('sem parâmetro de processo')||handoff.includes('sem validação'));
assert.ok(fs.readFileSync('README.md','utf8').includes('MARCO-TRANSICAO-12A-02E-2026-12-01.md'));
console.log('Scientific handoff checkpoint and continuation prompt verified');


// 12A.02E.05: no documentary hurdle may masquerade as validated food safety.
const hurdleResearch=JSON.parse(fs.readFileSync('data/research/conservation-hurdles-12a02e.json','utf8'));
assert.equal(hurdleResearch.stage,'12A.02E.05');
for(const key of ['safetyValidation','legalApproval','operationalUse'])assert.equal(hurdleResearch[key],false,'hurdle safety gate: '+key);
for(const key of ['validatedCriticalLimits','validatedDose','validatedShelfLifeDays','validatedAwLimit','validatedPhLimit','validatedRelativeHumidity','validatedTimeTemperature'])assert.equal(hurdleResearch[key],null,'unvalidated hurdle parameter: '+key);
assert.ok(hurdleResearch.sources.length>=5&&hurdleResearch.barriers.length>=10&&hurdleResearch.scenarios.length>=8);
const hurdleSources=new Set(hurdleResearch.sources.map(s=>s.id));
assert.equal(hurdleSources.size,hurdleResearch.sources.length);
for(const source of hurdleResearch.sources){assert.ok(source.url.startsWith('https://')&&source.locator&&source.accessLevel&&source.limitation,'untraceable hurdle source');}
const hurdleIds=new Set(hurdleResearch.barriers.map(b=>b.id));
assert.equal(hurdleIds.size,hurdleResearch.barriers.length);
const caseIds=new Set();
for(const scenario of hurdleResearch.scenarios){
 assert.ok(!caseIds.has(scenario.id),'duplicate hurdle case');caseIds.add(scenario.id);
 assert.ok(scenario.matrix&&scenario.structure&&scenario.consumerUse&&scenario.stage&&scenario.hazard&&scenario.mechanism&&scenario.extrapolation);
 assert.ok(scenario.species.length&&scenario.barriers.length&&scenario.sourceIds.length);
 for(const id of scenario.sourceIds)assert.ok(hurdleSources.has(id),'orphaned hurdle citation '+id);
 for(const id of scenario.barriers)assert.ok(hurdleIds.has(id),'unknown hurdle '+id);
}
for(const required of ['whole_muscle','comminuted','requires_desalting_and_cooking'])assert.ok(hurdleResearch.scenarios.some(s=>s.structure===required||s.consumerUse===required));
for(const distinction of ['growth_vs_survival','toxinogenesis_vs_lethality','final_aw_vs_full_process_history','RTE_vs_requires_cooking'])assert.ok(hurdleResearch.distinctions.includes(distinction));
assert.ok(hurdleResearch.scenarios.some(s=>s.hazard.includes('Clostridium botulinum')&&s.stage==='embalagem_armazenamento'));
assert.ok(fs.readFileSync('docs/AUDITORIA-12A-02E-05.md','utf8').includes('não processo validado'));
assert.ok(fs.readFileSync('docs/MARCO-12A-02E.md','utf8').includes('AUDITORIA-12A-02E-05.md'));
console.log('Hurdle science documentary matrix: source links, barriers, hazards, stages and non-release gates verified');


// 12A.02E.06: observation equipment is not scientific validation or a derived aw reading.
const instrumentResearch=JSON.parse(fs.readFileSync('data/research/conservation-instrumentation-12a02e.json','utf8'));
assert.equal(instrumentResearch.stage,'12A.02E.06');
for(const key of ['safetyValidation','legalApproval','operationalUse'])assert.equal(instrumentResearch[key],false,'instrument nonrelease '+key);
for(const key of ['validatedCriticalLimits','validatedShelfLifeDays','validatedTimeTemperature','validatedAw','validatedPh','estimatedAwFromWeightLoss','approvedEquipmentList','calibrationIntervalDays','requiredSamplingFrequency'])assert.equal(instrumentResearch[key],null,'unverified instrument parameter '+key);
assert.equal(instrumentResearch.sources.length,6);assert.equal(instrumentResearch.instruments.length,9);assert.equal(instrumentResearch.decisionRules.length,6);
const instrumentSourceIds=new Set(instrumentResearch.sources.map(s=>s.id));
assert.equal(instrumentSourceIds.size,instrumentResearch.sources.length);
for(const s of instrumentResearch.sources)assert.ok(s.url.startsWith('https://')&&s.locator&&s.accessLevel&&s.limitation);
const instrumentIds=new Set(instrumentResearch.instruments.map(q=>q.id));
assert.equal(instrumentIds.size,instrumentResearch.instruments.length);
for(const q of instrumentResearch.instruments){assert.ok(q.variable&&q.unit&&q.tier&&q.instrument&&q.uncertainty&&q.record.length&&q.noInference.length&&q.sourceIds.length);for(const id of q.sourceIds)assert.ok(instrumentSourceIds.has(id),'instrument orphan source '+id);}
for(const rule of instrumentResearch.decisionRules){assert.ok(rule.id&&rule.condition&&rule.limitation&&rule.requiredKeys.length);for(const id of rule.requiredKeys)assert.ok(instrumentIds.has(id),'unknown instrument '+id);}
assert.ok(instrumentResearch.decisionRules.some(q=>q.condition==='alegacao_baseada_em_aw'&&q.decision==='block_claim_if_missing'));
for(const guard of ['mass_loss_is_not_water_activity','air_RH_is_not_product_aw','single_endpoint_is_not_process_history','negative_test_is_not_proof_of_absence'])assert.ok(instrumentResearch.semanticGuards.includes(guard));
assert.ok(instrumentResearch.sources.some(s=>s.id==='ISO_18787_2017'&&s.accessLevel==='official_abstract_only'));
assert.ok(fs.readFileSync('docs/AUDITORIA-12A-02E-06.md','utf8').includes('não é protocolo de produção'));
assert.ok(fs.readFileSync('docs/MARCO-12A-02E.md','utf8').includes('AUDITORIA-12A-02E-06.md'));
console.log('Instrumentation: 9 methods, 6 claim-blocking rules, evidence links and negative safety gates verified');


// 12A.02E.07: legal index or proposal cannot certify an individual recipe or curing agent.
const legalResearch=JSON.parse(fs.readFileSync('data/research/conservation-brazilian-regulation-12a02e.json','utf8'));
assert.equal(legalResearch.stage,'12A.02E.07');
for(const key of ['safetyValidation','legalApproval','operationalUse','scienceValidated','normVersionConfirmedForProduct'])assert.equal(legalResearch[key],false,'legal nonrelease '+key);
for(const key of ['validatedLegalDosage','validatedMandatoryCuringAgent','validatedShelfLifeDays','approvedProcess','approvedProductIdentity','criticalMicrobiologicalLimits','additiveAnnexVersion'])assert.equal(legalResearch[key],null,'unreviewed legal parameter '+key);
assert.ok(legalResearch.sources.length>=10&&legalResearch.gates.length>=7&&legalResearch.cases.length>=5);
const legalSourceIds=new Set(legalResearch.sources.map(s=>s.id));assert.equal(legalSourceIds.size,legalResearch.sources.length);
for(const s of legalResearch.sources)assert.ok(s.url.startsWith('https://')&&s.locator&&s.access&&s.caveat&&s.kind,'legal source provenance');
const legalGateIds=new Set();for(const g of legalResearch.gates){assert.ok(g.id&&!legalGateIds.has(g.id));legalGateIds.add(g.id);assert.ok(g.question&&g.domain&&g.required.length&&g.verdict&&g.sourceIds.length);for(const id of g.sourceIds)assert.ok(legalSourceIds.has(id),'legal gate orphan source '+id);}
for(const c of legalResearch.cases){assert.ok(c.identity&&c.species.length&&c.structure&&c.consumerUse&&c.status&&c.limitation&&c.sourceIds.length);for(const id of c.sourceIds)assert.ok(legalSourceIds.has(id),'legal case orphan source '+id);}
assert.ok(legalResearch.sources.some(s=>s.id==='MAPA_2026_PROPOSALS'&&s.kind==='regulatory_proposal_not_binding_text'));
assert.ok(legalResearch.gates.some(g=>g.domain==='curing_agents'&&g.verdict==='unknown_until_article_level_review'));
assert.ok(fs.readFileSync('docs/AUDITORIA-12A-02E-07.md','utf8').includes('Não foi estabelecido que todo produto registrado no MAPA necessite de nitrito/nitrato'));
assert.ok(fs.readFileSync('docs/MARCO-12A-02E.md','utf8').includes('AUDITORIA-12A-02E-07.md'));
console.log('Brazilian regulation research: 12 sources, 7 conditional gates, 5 product families, no legal release');


// Conventional curing salts 12A.02C.01: evidence only, no implied safe dose or process.
const curing=JSON.parse(fs.readFileSync('data/research/curing-salts-conventional-12a02c.json','utf8'));
assert.equal(curing.stage,'12A.02C.01');assert.equal(curing.curingClass,'C0');
for(const k of ['safetyValidation','scienceValidated','legalApproval','operationalUse'])assert.equal(curing[k],false);
for(const k of ['validatedDosage','validatedShelfLife','validatedCriticalLimits','validatedNitriteResidual','validatedNitrosamineExposure','validatedSaltsSubstitution','legalCategoryApproval','universalNitriteRequirement'])assert.equal(curing[k],null);
assert.equal(curing.compounds.length,4);assert.equal(curing.mechanisms.length,6);assert.equal(curing.cases.length,5);
const curingSources=new Set(curing.sources.map(x=>x.id));assert.equal(curingSources.size,curing.sources.length);
for(const s of curing.sources)assert.ok(s.url.startsWith('https://')&&s.locator&&s.reviewStatus&&s.limits);
for(const q of curing.compounds){assert.ok(q.chemical&&q.INS&&q.role&&q.provenance.length);for(const id of q.provenance)assert.ok(curingSources.has(id),'orphan compound source '+id);}
for(const q of curing.mechanisms){assert.ok(q.claim&&q.caution&&q.outcome&&q.sources.length);for(const id of q.sources)assert.ok(curingSources.has(id),'orphan mechanism source '+id);}
for(const q of curing.cases)assert.equal(q.status,'C0_no_validated_process');
for(const key of ['ANVISA_IN432','ANVISA_IN466','ANVISA_IN476'])assert.ok(curingSources.has(key),'unrecorded 2026 act '+key);
assert.ok(fs.readFileSync('docs/MARCO-12A-02C.md','utf8').includes('12A.02C.02'));
assert.ok(fs.readFileSync('docs/AUDITORIA-12A-02C-01.md','utf8').includes('Não é receita'));
console.log('Conventional curing chemistry: 4 INS, 6 mechanisms, 5 C0 contexts, negative gates verified');


// 12A.02C.02: regulatory evidence must not imply universal curing requirement or recipe release.
const rtiq=JSON.parse(fs.readFileSync('data/research/curing-rtiq-additives-12a02c.json','utf8'));
assert.equal(rtiq.stage,'12A.02C.02');
assert.equal(rtiq.legalVersionFullyReconciled,false);
for(const k of ['safetyValidation','scienceValidated','legalApproval','operationalUse'])assert.equal(rtiq[k],false);
for(const k of ['validatedLegalDose','validatedSafetyEndpoint','approvedProductIdentity','verifiedIngredientDose','verifiedNitriteAddedToResidualConversion','approvedCuringStrategy','catalogMappedProducts'])assert.equal(rtiq[k],null);
assert.equal(rtiq.sources.length,11);assert.equal(rtiq.rtiqFindings.length,9);assert.equal(rtiq.additiveCategories.length,4);assert.equal(rtiq.amendmentFindings.length,3);
const rtiqSources=new Set(rtiq.sources.map(s=>s.id));assert.equal(rtiqSources.size,rtiq.sources.length);
for(const s of rtiq.sources)assert.ok(s.url.startsWith('https://')&&s.locator&&s.reviewStatus&&s.limitation);
const rtiqIds=new Set();for(const f of rtiq.rtiqFindings){assert.ok(f.id&&!rtiqIds.has(f.id));rtiqIds.add(f.id);assert.ok(rtiqSources.has(f.document)&&f.locator&&f.curingAgentStatus&&f.evidence&&f.caveat);for(const k of ['safetyValidation','legalApproval','operationalUse'])assert.equal(f[k],false);}
const statuses=new Map(rtiq.rtiqFindings.map(f=>[f.identity,f.curingAgentStatus]));
assert.equal(statuses.get('charque'),'not_listed_as_mandatory');
assert.equal(statuses.get('carne salgada curada dessecada / jerked beef se bovina'),'explicitly_mandatory_for_this_identity');
assert.equal(statuses.get('copa'),'explicitly_mandatory_for_this_identity');
assert.equal(statuses.get('salame'),'explicitly_mandatory_for_this_identity');
assert.equal(statuses.get('presunto tipo Parma'),'explicitly_optional_in_this_RTIQ');
assert.equal(statuses.get('presunto cru'),'not_listed_as_mandatory');
for(const a of rtiq.additiveCategories){assert.ok(rtiqSources.has(a.sourceId)&&a.categoryCode&&a.locator&&a.regulatoryObservation);assert.equal(a.approvalForCatalogProduct,false);assert.equal(a.maxUseLevel,null);assert.equal(a.residualLimit,null);}
for(const a of rtiq.amendmentFindings)assert.ok(rtiqSources.has(a.sourceId)&&a.claimLimit);
assert.equal(rtiq.amendmentFindings.find(a=>a.id==='AM-476').affectsMeat,true);
assert.equal(rtiq.amendmentFindings.find(a=>a.id==='AM-466').affectsMeat,null);
for(const g of ['charque_is_not_jerked_beef','rtiq_ingredient_mandate_is_not_allowed_dosage','category_08_2_1_2_is_not_08_2_2_1'])assert.ok(rtiq.assertionGuards.includes(g));
assert.ok(fs.readFileSync('docs/AUDITORIA-12A-02C-02.md','utf8').includes('prova da história sanitária do lote'));
assert.ok(fs.readFileSync('docs/MARCO-12A-02C.md','utf8').includes('AUDITORIA-12A-02C-02.md'));
console.log('Curing legal audit: 9 identity decisions, 4 additive classes, 2026 amendment corrections and negative gates verified');


// 12A.02C.03: conditional curing strategy classes never authorize production or a dose.
const curingRisk=JSON.parse(fs.readFileSync('data/research/curing-risk-decision-12a02c.json','utf8'));
assert.equal(curingRisk.stage,'12A.02C.03');
for(const key of ['safetyValidation','scienceValidated','legalApproval','operationalUse'])assert.equal(curingRisk[key],false);
for(const key of ['approvedRecipe','validatedDose','validatedShelfLife','validatedCriticalLimits','validatedAw','validatedPh','legalProductMapping','approvedCuringStrategy','productSpecificHazardValidation'])assert.equal(curingRisk[key],null);
assert.equal(curingRisk.strategies.length,5);assert.equal(curingRisk.hazards.length,7);assert.equal(curingRisk.variants.length,8);assert.equal(curingRisk.globalGates.length,7);assert.equal(curingRisk.sources.length,9);
const curingRiskSources=new Set(curingRisk.sources.map(x=>x.id));assert.equal(curingRiskSources.size,curingRisk.sources.length);
for(const src of curingRisk.sources)assert.ok(src.url.startsWith('https://')&&src.locator&&src.access&&src.limit);
const strategyIds=new Set(curingRisk.strategies.map(x=>x.id));assert.equal(strategyIds.size,5);
for(const id of ['C0','C1','C2','C3','C4'])assert.ok(strategyIds.has(id));
for(const strategy of curingRisk.strategies){assert.equal(strategy.isFormulation,false);assert.equal(strategy.safetyValidation,false);assert.equal(strategy.legalApproval,false);assert.equal(strategy.operationalUse,false);assert.ok(['unvalidated','candidate_not_validated'].includes(strategy.evidenceStatus),'strategy must remain unvalidated: '+strategy.id);}
const hazardIds=new Set(curingRisk.hazards.map(x=>x.id));assert.equal(hazardIds.size,curingRisk.hazards.length);
for(const hazard of curingRisk.hazards){assert.ok(hazard.name&&hazard.events.length&&hazard.blockingQuestion&&hazard.limitation);for(const id of hazard.sources)assert.ok(curingRiskSources.has(id),'orphan hazard source '+id);}
for(const v of curingRisk.variants){assert.ok(v.identity&&v.species&&v.structure&&v.consumerUse&&v.curingLegalPosition&&v.specificGates.length);for(const h of v.hazardIds)assert.ok(hazardIds.has(h),'unknown hazard '+h);for(const s of v.candidateStrategies)assert.ok(strategyIds.has(s),'unknown strategy '+s);for(const id of v.sources)assert.ok(curingRiskSources.has(id),'orphan variant source '+id);}
assert.ok(curingRisk.misinterpretationGuards.includes('C0_not_nitrite_free_authorization'));
assert.ok(curingRisk.misinterpretationGuards.includes('C1_candidate_not_safe_NaCl_only'));
assert.ok(curingRisk.variants.find(x=>x.id==='V-JERKED').candidateStrategies.every(x=>x!=='C1'));
assert.ok(fs.readFileSync('docs/AUDITORIA-12A-02C-03.md','utf8').includes('nenhuma estratégia de cura validada'));
assert.ok(fs.readFileSync('docs/MARCO-12A-02C.md','utf8').includes('AUDITORIA-12A-02C-03.md'));
console.log('Conditional curing decision matrix: C0–C4, 7 hazards, 8 variants and no operational release');


// Prevent regression to incompatible C0–C4 meanings from initial 12A.02C.03 revision.
assert.equal(curingRisk.strategies.find(x=>x.id==='C2').containsIntentionallyAddedNitriteOrNitrate,true);
assert.ok(curingRisk.strategies.find(x=>x.id==='C2').description.includes('convencional'));
assert.ok(curingRisk.strategies.find(x=>x.id==='C3').description.includes('vegetal'));
assert.ok(curingRisk.strategies.find(x=>x.id==='C4').description.includes('outras barreiras'));
assert.equal(curingRisk.strategies.find(x=>x.id==='C4').containsIntentionallyAddedNitriteOrNitrate,null);
assert.ok(curingRisk.taxonomySource.includes('MARCO-ESCOPO-CURA'));
for(const v of curingRisk.variants){for(const s of v.separatelyInvestigatedAlternatives||[])assert.ok(strategyIds.has(s),'unknown alternative strategy '+s);}
for(const id of ['V-JERKED','V-COPA','V-SALAME'])assert.deepEqual(curingRisk.variants.find(x=>x.id===id).candidateStrategies,['C2']);
assert.ok(fs.readFileSync('docs/AUDITORIA-12A-02C-03.md','utf8').includes('Correção de governança'));
console.log('12A.02C taxonomy reconciled with original P34–P50: C2 conventional, C3 vegetable, C4 other barriers');

// 12A.02D.01: botanical screening must not become untested cure recipes.
const plantStudy=JSON.parse(fs.readFileSync('data/research/vegetable-nitrate-curing-12a02d.json','utf8'));
assert.equal(plantStudy.stage,'12A.02D.01');
for(const key of ['safetyValidation','scienceValidated','legalApproval','operationalUse'])assert.equal(plantStudy[key],false);
for(const key of ['productApplication','sampleAnalyses','validatedProcess','validatedVegetableDose','validatedResidualNitrite','validatedShelfLife','validatedNitrateConversion','legalClassificationOfExtract'])assert.equal(plantStudy[key],null,'unproven vegetal use '+key);
assert.equal(plantStudy.plantCandidates.length,31);assert.equal(plantStudy.screeningVariables.length,7);assert.equal(plantStudy.sources.length,11);
const plantSources=new Set(plantStudy.sources.map(x=>x.id));assert.equal(plantSources.size,plantStudy.sources.length);
for(const src of plantStudy.sources)assert.ok(src.url.startsWith('https://')&&src.locator&&src.access&&src.limitation);
const plantIds=new Set();for(const p of plantStudy.plantCandidates){assert.ok(p.id&&!plantIds.has(p.id));plantIds.add(p.id);assert.ok(p.commonName&&p.botanicalTaxon&&p.plantParts&&p.evidenceTier&&p.sourceIds.length);for(const s of p.sourceIds)assert.ok(plantSources.has(s),'orphan plant source '+s);for(const k of ['nitrateContentMgKg','nitriteContentMgKg','nitrateConversionFraction','validatedDose','observedBatch'])assert.equal(p[k],null,'invented plant measurement '+p.id);assert.equal(p.candidateOnly,true);assert.equal(p.legalApproved,false);assert.equal(p.microbiologicalValidation,false);}
for(const v of plantStudy.screeningVariables){assert.ok(v.id&&v.factors.length&&v.question&&v.sourceIds.length);for(const id of v.sourceIds)assert.ok(plantSources.has(id),'orphan research source '+id);}
for(const key of ['intentional_vegetable_nitrate_is_indirect_curing','nitrate_is_nitrate_regardless_origin','conversion_in_broth_not_meat_validation','plant_ingredient_not_automatically_legal_additive'])assert.ok(plantStudy.evidenceGuards.includes(key));
assert.ok(plantIds.has('rocket')&&plantIds.has('wild_rocket')&&plantIds.has('garden_cress')&&plantIds.has('watercress'));
assert.ok(fs.readFileSync('docs/AUDITORIA-12A-02D-01.md','utf8').includes('Não transferir qualquer teor numérico'));
assert.ok(fs.readFileSync('docs/MARCO-12A-02D.md','utf8').includes('12A.02D.02'));
console.log('Vegetal nitrate first pass: 31 taxonomic candidates, 7 variable groups, 11 sources, no dosing or approval');


// 12A.02D.02: published quantities must have an analyte, original matrix and no operational route.
const plantEvidence=JSON.parse(fs.readFileSync('data/research/vegetable-nitrate-evidence-12a02d.json','utf8'));
assert.equal(plantEvidence.stage,'12A.02D.02');assert.equal(plantEvidence.noAutoPromotion,true);
for(const k of ['scienceValidated','safetyValidation','legalApproval','operationalUse'])assert.equal(plantEvidence[k],false);
for(const k of ['approvedIngredient','validatedDose','validatedNitriteResidual','validatedShelfLife','validatedNitrateConversion','validatedMicrobiologicalControl','approvedFormulation','legallyApprovedIndirectCure'])assert.equal(plantEvidence[k],null);
assert.equal(plantEvidence.sources.length,12);assert.equal(plantEvidence.studies.length,7);assert.equal(plantEvidence.comparability.length,8);
const plantEvidenceSources=new Set(plantEvidence.sources.map(s=>s.id));assert.equal(plantEvidenceSources.size,plantEvidence.sources.length);
for(const s of plantEvidence.sources)assert.ok(s.url.startsWith('https://')&&s.locator&&s.access&&s.caution);
const studyIds=new Set();for(const s of plantEvidence.studies){assert.ok(!studyIds.has(s.id));studyIds.add(s.id);assert.ok(plantEvidenceSources.has(s.sourceId)&&s.matrix&&s.form&&s.measuredAnalytes.length&&s.observationBasis&&s.outcomes);assert.equal(s.productSafetyDemonstrated,false);assert.equal(s.transferableToCharcuterieRecipe,false);for(const obs of s.quantitativeObservations){assert.ok(obs.analyte&&obs.matrix&&obs.unit);assert.ok((typeof obs.value==='number')||(typeof obs.lower==='number'&&typeof obs.upper==='number'),'unstructured experimental datum');}}
const raw=plantEvidence.studies.find(s=>s.id==='E01');assert.equal(raw.quantitativeObservations.length,4);assert.ok(raw.observationBasis.includes('EXTRATOS')||raw.observationBasis.includes('extratos'));
const pow=plantEvidence.studies.find(s=>s.id==='E02');assert.equal(pow.quantitativeObservations.length,2);assert.ok(pow.measuredAnalytes.some(s=>s.includes('sódio')));
for(const rule of plantEvidence.comparability)assert.ok(rule.dimension&&rule.risk&&rule.required);
assert.ok(fs.readFileSync('docs/AUDITORIA-12A-02D-02.md','utf8').includes('Não calcular formulações'));
assert.ok(fs.readFileSync('docs/MARCO-12A-02D.md','utf8').includes('AUDITORIA-12A-02D-02.md'));
console.log('Vegetal experimental audit: 12 traced sources, 7 context studies, 8 comparability gates, no release');


// 12A.02D.03: preliminary Anvisa vegetal extract guidance is not legally binding.
const indirectRisk=JSON.parse(fs.readFileSync('data/research/vegetable-curing-regulatory-risk-12a02d.json','utf8'));
assert.equal(indirectRisk.stage,'12A.02D.03');assert.equal(indirectRisk.curingStrategy,'C3');
for(const k of ['scienceValidated','safetyValidation','legalApproval','operationalUse','legalGuideFinalPublicationVerified','officialGuideDraftIsBinding','productSpecificVegetalAuthorizationVerified','claimsOfAbsoluteProhibitionSupported'])assert.equal(indirectRisk[k],false,'inadvertent legal or safety claim '+k);
for(const k of ['approvedVegetalIngredient','approvedCuringDose','confirmedNitriteEquivalence','validatedBotulinumInhibition','validatedNnitrosamineExposure','validatedShelfLife','confirmedRTIQSubstitution','fullRegulatoryConsolidation','validationLaboratoryPlan'])assert.equal(indirectRisk[k],null,'invented decision '+k);
assert.equal(indirectRisk.sources.length,14);assert.equal(indirectRisk.legalClaims.length,7);assert.equal(indirectRisk.hazards.length,7);assert.equal(indirectRisk.scenarios.length,7);assert.equal(indirectRisk.approvalGates.length,8);
const indirectSources=new Set(indirectRisk.sources.map(x=>x.id));assert.equal(indirectSources.size,indirectRisk.sources.length);
for(const s of indirectRisk.sources)assert.ok(s.url.startsWith('https://')&&s.locator&&s.access&&s.caveat);
for(const group of ['legalClaims','hazards','scenarios'])for(const q of indirectRisk[group]){assert.ok(q.id&&q.sourceIds.length,'untraced claim');for(const id of q.sourceIds)assert.ok(indirectSources.has(id),'orphan source '+id);}
for(const gate of indirectRisk.approvalGates){assert.ok(gate.id&&gate.requirement&&gate.sources.length);for(const id of gate.sources)assert.ok(indirectSources.has(id),'orphan gate source '+id);}
assert.equal(indirectRisk.sources.find(x=>x.id==='ANVISA_GUIDE_DRAFT_2025').kind,'nonbinding_draft_guidance');
assert.ok(indirectRisk.legalClaims.find(x=>x.id==='L06').state.includes('not_rule'));
assert.ok(indirectRisk.scenarios.find(x=>x.id==='V05').disposition.includes('blocked'));
assert.ok(fs.readFileSync('docs/AUDITORIA-12A-02D-03.md','utf8').includes('não vinculante'));
assert.ok(fs.readFileSync('docs/MARCO-12A-02D.md','utf8').includes('AUDITORIA-12A-02D-03.md'));
console.log('Vegetal indirect curing legal synthesis: 14 sources, 7 claims, 7 hazards, 8 gates, no regulatory approval');


// 12A.06.01 process flows: non-operational, validated neither thermally nor by aw.
const procFlow=JSON.parse(fs.readFileSync('data/research/meat-process-flows-12a06.json','utf8'));
assert.equal(procFlow.stage,'12A.06.01');
for(const k of ['scienceValidated','safetyValidation','legalApproval','operationalUse'])assert.equal(procFlow[k],false);
for(const k of ['validatedTemperature','validatedTime','validatedAw','validatedPh','validatedSaltWaterPhase','validatedMassLoss','validatedShelfLife','approvedHazardControl','approvedProcessFlow','processSpecificLegalClearance'])assert.equal(procFlow[k],null);
assert.equal(procFlow.sources.length,10);assert.equal(procFlow.operations.length,16);assert.equal(procFlow.flowFamilies.length,8);assert.equal(procFlow.gates.length,10);
const processSources=new Set(procFlow.sources.map(s=>s.id));assert.equal(processSources.size,procFlow.sources.length);
for(const s of procFlow.sources)assert.ok(s.url.startsWith('https://')&&s.locator&&s.access&&s.caution);
const opIds=new Set(procFlow.operations.map(o=>o.id));assert.equal(opIds.size,procFlow.operations.length);
for(const o of procFlow.operations){assert.ok(o.name&&o.category&&o.mechanisms.length&&o.hazards.length&&o.records.length&&o.requiresValidation.length&&o.sources.length);for(const id of o.sources)assert.ok(processSources.has(id),'orphan operation source '+id);}
for(const f of procFlow.flowFamilies){assert.ok(f.family&&f.examples.length&&f.sequence.length&&f.essentialHazards.length&&f.consumptionStatus&&f.limitations.length);for(const op of f.sequence)assert.ok(opIds.has(op),'unknown flow operation '+op);for(const b of f.branches){assert.ok(b.condition&&b.status&&b.placement);assert.ok(opIds.has(b.insert),'unknown branch operation '+b.insert);}}
for(const g of procFlow.gates)assert.ok(g.id&&g.question&&g.evidence&&g.unknownEffect==='hold');
for(const required of ['mass_loss_not_water_activity','cooking_lethality_not_cooling_stabilization','RTE_requires_product_specific_validation','smoking_is_not_automatic_lethality','foreign_guideline_not_Brazilian_rule'])assert.ok(procFlow.crossCuttingGuards.includes(required));
assert.ok(fs.readFileSync('docs/AUDITORIA-12A-06-01.md','utf8').includes('Não existe tempo, temperatura'));
assert.ok(fs.readFileSync('docs/MARCO-12A-06.md','utf8').includes('12A.06.02'));
console.log('12A.06 technology process matrix: 16 operations, 8 flow families, 10 gates, no safety approval');


// 12A.06.02: monitoring data must not grant safe processing or shelf-life.
const procTech=JSON.parse(fs.readFileSync('data/research/meat-process-technology-12a06.json','utf8'));
assert.equal(procTech.stage,'12A.06.02');
for(const k of ['safetyValidation','scienceValidated','legalApproval','operationalUse'])assert.equal(procTech[k],false);
for(const k of ['validatedRecipe','validatedCriticalLimits','validatedAw','validatedPh','validatedWaterPhaseSalt','validatedThermalHistory','validatedShelfLife','approvedHACCP','approvedCoolingProcedure','approvedProcess'])assert.equal(procTech[k],null);
assert.equal(procTech.sources.length,9);assert.equal(procTech.modules.length,8);assert.equal(procTech.instruments.length,9);assert.equal(procTech.comparability.length,8);
const techSources=new Set(procTech.sources.map(s=>s.id));assert.equal(techSources.size,9);
for(const s of procTech.sources)assert.ok(s.url.startsWith('https://')&&s.locator&&s.limitation);
const techOperations=new Set(procFlow.operations.map(x=>x.id));
for(const m of procTech.modules){assert.ok(m.id&&m.mechanisms.length&&m.observables.length&&m.instruments.length&&m.criticalEvidence.length&&m.nonEquivalences.length);for(const id of m.operationIds)assert.ok(techOperations.has(id),'orphan operation '+id);for(const id of m.sourceIds)assert.ok(techSources.has(id),'orphan technical source '+id);}
for(const i of procTech.instruments)assert.ok(i.measures.length&&i.doesNotProve.length&&i.qualification);
for(const c of procTech.comparability)assert.ok(c.issue&&c.requiredEvidence&&c.blockingIfUnknown===true);
assert.ok(procTech.guards.includes('mass_loss_is_not_aw'));
assert.ok(procTech.guards.includes('cooking_not_cooling_stabilization'));
assert.ok(fs.readFileSync('docs/AUDITORIA-12A-06-02.md','utf8').includes('sem receitas'));
assert.ok(fs.readFileSync('docs/MARCO-12A-06.md','utf8').includes('AUDITORIA-12A-06-02.md'));
console.log('12A.06.02: 8 modules, 9 instruments, 8 non-equivalence gates and all negative approvals');


// 12A.06.03 traceability is checked against the actual static catalog without mutating it.
const procTrace=JSON.parse(fs.readFileSync('data/research/meat-process-traceability-12a06.json','utf8'));
assert.equal(procTrace.stage,'12A.06.03');
for(const k of ['scienceValidated','safetyValidation','legalApproval','operationalUse'])assert.equal(procTrace[k],false);
for(const k of ['approvedRecipe','approvedProcess','validatedAw','validatedPh','validatedTimeTemperature','validatedShelfLife','validatedCuringStrategy','validatedHazardControl','approvedProductPromotion'])assert.equal(procTrace[k],null);
assert.equal(procTrace.links.length,42);assert.equal(procTrace.priorities.length,8);assert.equal(procTrace.sources.length,7);
assert.equal(procTrace.catalogSignature.historicalProducts,29);assert.equal(procTrace.catalogSignature.additionalProductCandidates,13);
const catalogNow=(()=>{const t=fs.readFileSync('data/catalog/meats.js','utf8');return JSON.parse(t.slice(t.indexOf('{'),t.lastIndexOf(';')));})();
assert.equal(catalogNow.products.length,29);assert.equal(catalogNow.additionalProductCandidates.length,13);assert.equal(catalogNow.materials.length,16);
const traceIds=new Set();const traceFamilies=new Set(procFlow.flowFamilies.map(x=>x.id));
for(const link of procTrace.links){assert.ok(!traceIds.has(link.id));traceIds.add(link.id);assert.ok(link.groupId&&link.sourceName&&link.familyHypotheses.length&&link.validationGaps.length&&link.targetHazards.length);assert.equal(link.safetyValidated,false);assert.equal(link.legalApproved,false);assert.equal(link.operationalUse,false);for(const k of ['approvedProcess','validatedParameters','validatedShelfLife','consumptionClass','specificLegalIdentity'])assert.equal(link[k],null);for(const family of link.familyHypotheses)assert.ok(traceFamilies.has(family),'unknown flow family '+family);const actual=(link.sourceCollection==='products'?catalogNow.products:catalogNow.additionalProductCandidates)[link.sourceIndex];assert.ok(actual,'out of bounds catalog index');assert.equal(actual.groupId,link.groupId);assert.equal(actual.legacyName||actual.name,link.sourceName);if(link.sourceCollection==='products')assert.equal(actual.id,link.sourceId);else assert.equal(actual.sourceId,link.sourceEvidenceId);}
assert.equal(procTrace.links.filter(x=>x.sourceCollection==='products').length,29);
assert.equal(procTrace.links.filter(x=>x.sourceCollection==='additionalProductCandidates').length,13);
for(const s of procTrace.sources)assert.ok(s.url.startsWith('https://')&&s.locator&&s.caution);
for(const p of procTrace.priorities)assert.ok(p.id&&p.priority&&p.scope&&p.blockingQuestion&&p.requiredEvidence);
for(const g of ['family_links_are_hypotheses_not_methods','all_candidates_remain_not_selected','RTE_not_assumed','no_automatic_nitrite_omission'])assert.ok(procTrace.guardrails.includes(g));
assert.ok(fs.readFileSync('docs/AUDITORIA-12A-06-03.md','utf8').includes('42 vínculos'));
assert.ok(fs.readFileSync('docs/MARCO-12A-06.md','utf8').includes('AUDITORIA-12A-06-03.md'));
console.log('12A.06.03 traceability: 29 original products, 13 non-selected candidates, 8 process families, no safety promotion');


// 12A.05.01: smoke wood candidates are scientific inventory only, never endorsed fuel.
const woods05=JSON.parse(fs.readFileSync('data/research/smoking-woods-pah-12a05.json','utf8'));
assert.equal(woods05.stage,'12A.05.01');
for(const k of ['scienceValidated','safetyValidation','legalApproval','operationalUse'])assert.equal(woods05[k],false);
for(const k of ['approvedWood','validatedPah4','validatedBap','validatedTemperature','validatedSmokeTime','validatedLethality','validatedShelfLife','approvedSmokeProcedure','regulatoryComplianceConcluded'])assert.equal(woods05[k],null);
assert.equal(woods05.woodCandidates.length,24);assert.equal(woods05.dimensions.length,8);assert.equal(woods05.sources.length,11);assert.equal(woods05.priorProjectArtifacts.length,6);
const woodSources=new Set(woods05.sources.map(x=>x.id));assert.equal(woodSources.size,11);
for(const s of woods05.sources)assert.ok(s.url.startsWith('https://')&&s.locator&&s.limit);
const woodIds=new Set();for(const w of woods05.woodCandidates){assert.ok(!woodIds.has(w.id));woodIds.add(w.id);assert.ok(w.commonName&&w.botanicalIdentity&&w.evidenceClass&&w.limitation);assert.equal(w.candidateOnly,true);assert.equal(w.safetyValidation,false);assert.equal(w.legalApproval,false);assert.equal(w.operationalUse,false);assert.equal(w.approvedWood,null);assert.equal(w.measuredPah4InProject,null);assert.equal(w.validatedSmokeGeneration,null);for(const src of w.sourceIds)assert.ok(woodSources.has(src),'orphan smoking source '+src);}
assert.ok(woods05.evidenceGuards.includes('direct_smoke_not_liquid_smoke_regulation'));
assert.ok(woods05.evidenceGuards.includes('no_wood_promoted_before_all_screened'));
assert.ok(fs.readFileSync('docs/AUDITORIA-12A-05-01.md','utf8').includes('Sem recomendação'));
assert.ok(fs.readFileSync('docs/MARCO-12A-05.md','utf8').includes('12A.05.02'));
console.log('12A.05.01: 22 wood candidates, 11 sources, 8 risk dimensions, no fuel approved');

// 12A.05.02A experimental comparisons only
const smokeComp=JSON.parse(fs.readFileSync('data/research/smoking-experimental-comparison-12a05.json','utf8'));
assert.equal(smokeComp.experiment.rows.length,7);
for(const k of ['scienceValidated','safetyValidation','legalApproval','operationalUse'])assert.equal(smokeComp[k],false);
for(const k of ['approvedWood','approvedProcess','validatedPah4'])assert.equal(smokeComp[k],null);
for(const x of smokeComp.experiment.rows){assert.ok(woods05.woodCandidates.some(w=>w.id===x.woodId));assert.equal(x.operationalUse,false);assert.equal(x.n,3);assert.ok(x.pah4Mean>=x.bapMean&&x.pah4SD>=0);}


// 12A.05.02B: bibliographic correction and limited evidence must not imply fuel approval.
const smokeB=JSON.parse(fs.readFileSync('data/research/smoking-studies-evidence-12a05.json','utf8'));
assert.equal(smokeB.stage,'12A.05.02B');
assert.equal(smokeB.sources.length,9);assert.equal(smokeB.studySummaries.length,7);
assert.equal(smokeB.odourDescriptors.length,5);assert.equal(smokeB.woodEvidenceCoverage.length,22);
for(const k of ['scienceValidated','safetyValidation','legalApproval','operationalUse'])assert.equal(smokeB[k],false);
for(const k of ['approvedWood','approvedProcess','validatedPah4','validatedSensoryIntensity','validatedSmokeTime','validatedSmokeTemperature','validatedShelfLife'])assert.equal(smokeB[k],null);
const sourceB=new Set(smokeB.sources.map(x=>x.id));assert.equal(sourceB.size,9);
for(const s of smokeB.sources)assert.ok(s.url.startsWith('https://')&&s.access&&s.limit);
for(const x of smokeB.studySummaries){assert.ok(sourceB.has(x.sourceId)&&x.matrix&&x.variables.length&&x.outcomes.length&&x.notComparableTo.length);assert.equal(x.safetyValidation,false);}
for(const x of smokeB.odourDescriptors){assert.ok(x.compound&&x.plainDescriptors.length&&x.certainty);assert.equal(x.measuredInProject,null);for(const ref of x.sourceIds)assert.ok(sourceB.has(ref));}
const allWoodIds=new Set(woods05.woodCandidates.map(x=>x.id));assert.equal(allWoodIds.size,24);
for(const x of smokeB.woodEvidenceCoverage){assert.ok(allWoodIds.has(x.woodId));assert.equal(x.validatedUse,false);assert.equal(x.knownPAH4ForOtherProducts,null);assert.equal(x.sensoryIntensity,null);}
assert.equal(new Set(smokeB.woodEvidenceCoverage.map(x=>x.woodId)).size,22);
assert.ok(smokeB.unretrievedSupplementaryTables.includes('S6'));
assert.equal(woods05.sources.find(x=>x.id==='PAH_WOOD_2013').authors,'Hitzel, Pöhlmann, Schwägele, Speer & Jira (2013)');
assert.ok(fs.readFileSync('docs/AUDITORIA-12A-05-02B.md','utf8').includes('35–55%'));
assert.ok(fs.readFileSync('docs/MARCO-12A-05.md','utf8').includes('12A.05.02C'));
console.log('12A.05.02B: corrected author, 7 distinct studies, 22 audited woods, 5 sensory descriptors, no approvals');


// 12A.05.02C: audited Brazilian theses and independent-study guards.
const smokeBR=JSON.parse(fs.readFileSync('data/research/smoking-brazil-evidence-12a05.json','utf8'));
assert.equal(smokeBR.stage,'12A.05.02C');assert.equal(smokeBR.sources.length,20);
assert.equal(smokeBR.thesisTable4.rows.length,5);assert.equal(smokeBR.conferenceTable1.rows.length,3);
assert.equal(woods05.woodCandidates.length,24);
for(const id of ['W23','W24'])assert.ok(woods05.woodCandidates.some(x=>x.id===id&&x.approvedWood===null));
assert.equal(smokeBR.thesisTable4.rows[2].woodId,'W24');
assert.equal(smokeBR.thesisTable4.rows[2].pah4Reported,1.10);
for(const x of smokeBR.thesisTable4.rows){assert.equal(x.observationalOnly,true);assert.equal(x.safetyValidation,false);for(const k of ['bap','baa','chr','bbf'])if(x[k]===null)assert.ok(typeof x[k+'Qualifier']==='string');}
for(const k of ['scienceValidated','safetyValidation','legalApproval','operationalUse'])assert.equal(smokeBR[k],false);
for(const k of ['approvedWood','approvedProcess','validatedShelfLife','validatedBaP','validatedPah4','validatedLethality'])assert.equal(smokeBR[k],null);
assert.equal(smokeComp.experiment.verificationStatus,'quarantined_unconfirmed_against_supplied_original_supporting_information');
for(const x of smokeComp.experiment.rows)assert.equal(x.verificationStatus,'original_S1_table_not_located_in_supplied_main_article');
const brSources=new Set(smokeBR.sources.map(x=>x.id));assert.equal(brSources.size,20);
for(const s of smokeBR.sources)assert.ok(s.url.startsWith('https://')&&s.type&&s.access&&s.evidenceGroup&&s.limits);
assert.ok(smokeBR.negativeGuards.includes('not_exhaustive_all_Brazilian_science'));
assert.ok(fs.readFileSync('docs/AUDITORIA-12A-05-02C.md','utf8').includes('Tabela 4'));
assert.ok(fs.readFileSync('docs/MARCO-12A-05.md','utf8').includes('12A.05.02C'));
console.log('12A.05.02C Brazilian evidence: 20 sources, 5 thesis treatments, 24 wood candidates, S1 quarantined');

// 12A.05.02D: Brazilian peer-reviewed, thesis and conference source provenance.
assert.equal(smokeBR.additionalBrazilianFindings.length,4);
for(const k of ['BR_NOLL_UNICAMP_1993','BR_MORSCH_UNISC_2014','BR_SILVA_IAL_2024','BR_SILVA_SALAMI_2022','BR_ANTONIO_USP_2020'])assert.ok(brSources.has(k));
assert.equal(smokeBR.additionalBrazilianFindings.find(x=>x.id==='IAL2024').n,49);
assert.equal(smokeBR.additionalBrazilianFindings.find(x=>x.id==='SILVA2022').n,22);
assert.equal(smokeBR.nonBrazilianStudyPublishedInBrazil.BrazilianPrimaryEvidence,false);
assert.ok(smokeBR.deduplicationRules.some(x=>x.includes('overlapping')));
assert.ok(fs.readFileSync('docs/AUDITORIA-12A-05-02D.md','utf8').includes('Não somar 22+205+49'));
console.log('12A.05.02D: 20 Brazilian references, four observational summaries, no sample double-counting');


{
// 12A.05.03: strict difference between direct-smoke wood and flavouring additive limits.
const reg05=JSON.parse(fs.readFileSync('data/research/smoking-regulatory-brazil-12a05.json','utf8'));
assert.equal(reg05.stage,'12A.05.03');assert.equal(reg05.sources.length,9);assert.equal(reg05.decisions.length,7);
const legalSourceIds=new Set(reg05.sources.map(x=>x.id));assert.equal(legalSourceIds.size,9);
for(const s of reg05.sources)assert.ok(s.url.startsWith('https://')&&s.locator&&s.access&&s.status&&s.limits);
for(const x of reg05.decisions){assert.ok(x.question&&x.answer&&x.applicableSourceIds.length&&x.outcome);for(const id of x.applicableSourceIds)assert.ok(legalSourceIds.has(id));}
assert.equal(reg05.observations.riispoaArticle,289);
assert.equal(reg05.observations.flavouringBapTransferMax,0.03);
assert.equal(reg05.observations.meatSmokeBaPLimitInAnnexIII,null);
assert.equal(reg05.observations.meatSmokePAH4LimitInAnnexIII,null);
assert.equal(reg05.observations.amendment463Annex,'II — mycotoxins');
assert.equal(reg05.observations.foreignLimitsAppliedToBrazil,false);
for(const k of ['scienceValidated','safetyValidation','legalApproval','operationalUse'])assert.equal(reg05[k],false);
for(const k of ['validatedPAH4','validatedBaP','approvedWood','approvedSmokeProcess','legalProductSpecificCompliance','approvedShelfLife'])assert.equal(reg05[k],null);
assert.ok(reg05.guardrails.includes('RDC725_flavouring_rule_not_direct_smoking_rule'));
assert.ok(fs.readFileSync('docs/AUDITORIA-12A-05-03.md','utf8').includes('IN 463/2026'));
assert.ok(fs.readFileSync('docs/MARCO-12A-05.md','utf8').includes('12A.07.01'));
console.log('12A.05.03: 9 legal sources, 7 gates, direct smoke versus flavouring distinguished');

}


// 12A.07.01 documentary physics and native Brazilian evidence only; no operational target.
{
const dry07=JSON.parse(fs.readFileSync('data/research/maturation-drying-12a07.json','utf8'));
assert.equal(dry07.stage,'12A.07.01');assert.equal(dry07.sources.length,7);
assert.equal(dry07.variables.length,11);assert.equal(dry07.mechanisms.length,5);assert.equal(dry07.gates.length,7);
assert.equal(dry07.brazilEvidence.productionSites,13);
assert.equal(dry07.brazilEvidence.tableRowsTranscribed,13);
assert.equal(dry07.brazilEvidence.tableRows.length,13);
assert.equal(dry07.brazilEvidence.hasTimeSeries,false);
assert.equal(dry07.brazilEvidence.canDeriveAwFromWeightLoss,false);
const sourceIds07=new Set(dry07.sources.map(x=>x.id));assert.equal(sourceIds07.size,7);
for(const x of dry07.sources)assert.ok(x.url.startsWith('https://')&&x.locator&&x.limitations);
for(const m of dry07.mechanisms){assert.ok(m.drivers.length&&m.effect&&m.failure);for(const id of m.sources)assert.ok(sourceIds07.has(id));}
for(const x of dry07.brazilEvidence.tableRows){assert.ok(x.aw>0&&x.aw<=1&&x.sourceId==='BR_SC_SALAMI_2021');assert.equal(x.operationalUse,false);assert.equal(x.isCrossSection,true);}
assert.equal(new Set(dry07.brazilEvidence.tableRows.map(x=>x.sampleId)).size,13);
for(const x of dry07.brasilSaltStudy.reportedEndAwByCondition)assert.ok(x.aw>0&&x.aw<=1);
for(const k of ['scienceValidated','safetyValidation','legalApproval','operationalUse'])assert.equal(dry07[k],false);
for(const k of ['approvedProcess','approvedAw','approvedHumidity','approvedTemperature','approvedTime','approvedWeightLoss','approvedShelfLife','validatedModel'])assert.equal(dry07[k],null);
assert.ok(dry07.guardrails.includes('P53_no_aw_prediction_from_massloss'));
assert.ok(fs.readFileSync('docs/AUDITORIA-12A-07-01.md','utf8').includes('Não é série longitudinal'));
assert.ok(fs.readFileSync('docs/MARCO-12A-07.md','utf8').includes('12A.07.02'));
console.log('12A.07.01: 7 sources, 11 variables, 5 mechanisms, 7 gates, 13 cross-sectional samples, no approvals');
}


// 12A.07.02 family-specific scientific documentary gate; guard against global constants collision.
{
const x=JSON.parse(fs.readFileSync('data/research/maturation-family-gates-12a07.json','utf8'));
assert.equal(x.stage,'12A.07.02');assert.equal(x.sources.length,8);assert.equal(x.families.length,8);assert.equal(x.instruments.length,9);
const sources=new Set(x.sources.map(z=>z.id));assert.equal(sources.size,8);
for(const s of x.sources)assert.ok(s.url.startsWith('https://')&&s.methodCaveat&&s.sourceLocation);
for(const f of x.families){assert.equal(f.validationStatus,false);assert.ok(f.conditionalMeasurements.length&&f.accessibleObservations.length&&f.misleadingProxy);for(const id of f.evidenceIds)assert.ok(sources.has(id));}
assert.equal(new Set(x.families.map(f=>f.id)).size,8);
for(const instrument of x.instruments)assert.ok(instrument.requiredFields.length&&instrument.noInference.length);
assert.equal(x.table1Reconciliation.completedCount,13);assert.equal(x.table1Reconciliation.row.aw,0.92);
assert.equal(x.exposureModel.allowsAwPrediction,false);
assert.equal(x.exposureModel.allowsSafeToEatBadge,false);
assert.equal(x.exposureModel.allowsAutomaticDryingCompletion,false);
assert.equal(x.exposureModel.requiresMeasuredDataForSafetyClaims,true);
for(const k of ['scienceValidated','safetyValidation','legalApproval','operationalUse'])assert.equal(x[k],false);
for(const k of ['approvedProcess','approvedWeightLoss','approvedAw','approvedPh','approvedShelfLife','validatedLethality'])assert.equal(x[k],null);
const prior=JSON.parse(fs.readFileSync('data/research/maturation-drying-12a07.json','utf8'));
assert.equal(prior.brazilEvidence.tableRows.length,13);assert.equal(prior.brazilEvidence.tableRowsTranscribed,13);
assert.equal(prior.brazilEvidence.tableRows.find(z=>z.sampleId==='L13').wpsPct,10.1);
assert.equal(prior.brazilEvidence.hasTimeSeries,false);
assert.ok(fs.readFileSync('docs/AUDITORIA-12A-07-02.md','utf8').includes('L13'));
console.log('12A.07.02: 8 families, 9 instruments, 8 sources, 13 Brazilian sites, no process approvals');
}


// 12A.07.03 documentary monitoring schema; never infer food safety from proxies.
{
const spec07=JSON.parse(fs.readFileSync('data/research/maturation-monitoring-spec-12a07.json','utf8'));
const families=JSON.parse(fs.readFileSync('data/research/maturation-family-gates-12a07.json','utf8'));
assert.equal(spec07.stage,'12A.07.03');assert.equal(spec07.type,'batch_tracking_schema_design');
assert.equal(spec07.documents.length,3);assert.deepEqual(spec07.documents.map(d=>d.kind),['batch','event','measurement']);
assert.equal(spec07.supportsFamilies.length,8);for(const id of spec07.supportsFamilies)assert.ok(families.families.some(f=>f.id===id));
assert.equal(spec07.premises.length,10);
const kinds=new Set(spec07.documents.map(d=>d.kind));assert.equal(kinds.size,3);
for(const d of spec07.documents){const names=new Set(d.fields.map(f=>f.name));assert.equal(names.size,d.fields.length);for(const f of d.fields)assert.ok(f.type&&f.notes);}
assert.equal(spec07.calculations.length,2);for(const calc of spec07.calculations){assert.equal(calc.mayClaimSafety,false);assert.equal(calc.mayEstimateAw,false);assert.equal(calc.mayRecommendReady,false);}
assert.equal(spec07.missingMeasurements.length,5);
assert.equal(spec07.forbiddenComputedFields.length,9);
assert.ok(spec07.forbiddenComputedFields.includes('safeToEat'));
assert.ok(spec07.forbiddenComputedFields.includes('predictedAw'));
assert.ok(spec07.forbiddenComputedFields.includes('validatedShelfLife'));
for(const m of spec07.missingMeasurements){assert.ok(m.display&&m.neverPopulateFrom.length);assert.equal(m.unknownReason,'not_measured');}
for(const key of ['scienceValidated','safetyValidation','legalApproval','operationalUse','recipeApproved'])assert.equal(spec07.statuses[key],false);
for(const key of ['approvedDryingTime','approvedTemperature','approvedRH','approvedAw','approvedPh','approvedWeightLoss','approvedShelfLife'])assert.equal(spec07.statuses[key],null);
assert.equal(spec07.safetyPolicy.defaultState,'not_verified');
for(const key of ['autoRelease','allowBatchStatusReady','canInferSafetyFromMassLoss','canInferSafetyFromAwAlone','canPredictExpiry'])assert.equal(spec07.safetyPolicy[key],false);
assert.ok(fs.readFileSync('docs/AUDITORIA-12A-07-03.md','utf8').includes('perda_massa_%'));
assert.ok(fs.readFileSync('docs/MARCO-12A-07.md','utf8').includes('12A.07.03'));
console.log('12A.07.03: nonoperational monitoring contract, 3 entities, 5 missing measures, 9 forbidden fields');
}


// 12A.07.04 isolated prototype; main app and PWA remain unmodified.
{
const proto=JSON.parse(fs.readFileSync('data/research/maturation-prototype-12a07.json','utf8'));
assert.equal(proto.stage,'12A.07.04');assert.equal(proto.mainAppModified,false);assert.equal(proto.pwaAssetsModified,false);
assert.equal(proto.persistentStorage,false);assert.equal(proto.batchStorageIntegration,false);
for(const key of ['scienceValidated','safetyValidation','legalApproval','operationalUse','recipeApproved'])assert.equal(proto[key],false);
for(const key of ['approvedAw','approvedWeightLoss','approvedProcess','approvedShelfLife'])assert.equal(proto[key],null);
assert.deepEqual(proto.forbiddenComputedFields,JSON.parse(fs.readFileSync('data/research/maturation-monitoring-spec-12a07.json')).forbiddenComputedFields);
assert.equal(proto.requiredMeasurementGaps.length,4);
const markup=fs.readFileSync('prototypes/maturation-12a07.html','utf8');
assert.ok(markup.includes('Protótipo de pesquisa — não operacional'));
assert.ok(markup.includes('../src/maturation-prototype-12a07.js'));
assert.ok(!markup.includes('localStorage')&&!markup.includes('indexedDB')&&!markup.includes('safeToEat'));
execFileSync(process.execPath,['--check','src/maturation-prototype-12a07.js'],{stdio:'inherit'});
if (process.env.CHARCUTARIA_STATIC_NO_CHILDREN !== "1") execFileSync(process.execPath,['tests/check-maturation-prototype.cjs'],{stdio:'inherit'});
assert.ok(fs.readFileSync('docs/AUDITORIA-12A-07-04.md','utf8').includes('não operacional'));
console.log('12A.07.04 isolated prototype guardrails passed');
}


// 12A.07.05 review: tests of provenance/chronology and isolated frontend guarantees.
{
const meta=JSON.parse(fs.readFileSync('data/research/maturation-prototype-audit-12a07.json','utf8'));
assert.equal(meta.stage,'12A.07.05');assert.equal(meta.findings.length,6);
for(const f of meta.findings)assert.equal(f.fixed,true);
for(const key of ['noMainAppModification','noPwaModification','noPersistence'])assert.equal(meta[key],true);
for(const key of ['autoRelease','scienceValidated','safetyValidation','legalApproval','operationalUse','recipeApproved'])assert.equal(meta[key],false);
assert.equal(meta.approvedAw,null);assert.equal(meta.approvedShelfLife,null);
const page=fs.readFileSync('prototypes/maturation-12a07.html','utf8');
for(const id of ['measuredAt','instrument','initial','current','batch','family'])assert.ok(page.includes('for="'+id+'"')&&page.includes('id="'+id+'"'));
assert.ok(page.includes('role="note"')&&page.includes('aria-live="polite"'));
assert.ok(!page.includes('localStorage')&&!page.includes('indexedDB')&&!page.includes('role="alert"'));
execFileSync(process.execPath,['--check','src/maturation-prototype-12a07.js'],{stdio:'inherit'});
if (process.env.CHARCUTARIA_STATIC_NO_CHILDREN !== "1") execFileSync(process.execPath,['tests/check-maturation-prototype.cjs'],{stdio:'inherit'});
assert.ok(fs.readFileSync('docs/AUDITORIA-12A-07-05.md','utf8').includes('cronológica'));
console.log('12A.07.05: six defects addressed, provenance and chronology tests, no operational integration');
}


// 12A.07.06: individual piece traceability in isolated prototype.
{
const x=JSON.parse(fs.readFileSync('data/research/maturation-piece-traceability-12a07.json','utf8'));
assert.equal(x.stage,'12A.07.06');assert.equal(x.requirements.length,5);
for(const k of ['prototypeOnly'])assert.equal(x[k],true);
for(const k of ['mainAppModified','pwaModified','persistenceEnabled','scienceValidated','safetyValidation','legalApproval','operationalUse','autoRelease'])assert.equal(x[k],false);
for(const k of ['approvedWeightLoss','approvedAw','approvedShelfLife'])assert.equal(x[k],null);
const page=fs.readFileSync('prototypes/maturation-12a07.html','utf8');
for(const id of ['pieceId','initialMeasuredAt','initialInstrument'])assert.ok(page.includes('for="'+id+'"')&&page.includes('id="'+id+'"'));
assert.ok(!page.includes('indexedDB')&&!page.includes('localStorage'));
execFileSync(process.execPath,['--check','src/maturation-prototype-12a07.js'],{stdio:'inherit'});
if (process.env.CHARCUTARIA_STATIC_NO_CHILDREN !== "1") execFileSync(process.execPath,['tests/check-maturation-prototype.cjs'],{stdio:'inherit'});
console.log('12A.07.06: piece identity, chronological provenance and negative safety gates verified');
}


// 12A.07.07: duplicate gravimetric events must be reconciled, not auto-selected.
{
const v=JSON.parse(fs.readFileSync('data/research/maturation-duplicate-audit-12a07.json','utf8'));
assert.equal(v.stage,'12A.07.07');assert.equal(v.checks.length,5);
for(const k of ['prototypeOnly'])assert.equal(v[k],true);
for(const k of ['mainAppModified','pwaModified','persistenceEnabled','scienceValidated','safetyValidation','legalApproval','operationalUse','autoRelease'])assert.equal(v[k],false);
for(const k of ['approvedWeightLoss','approvedAw','approvedShelfLife'])assert.equal(v[k],null);
assert.ok(fs.readFileSync('src/maturation-prototype-12a07.js','utf8').includes('massDates.has(instant)'));
if (process.env.CHARCUTARIA_STATIC_NO_CHILDREN !== "1") execFileSync(process.execPath,['tests/check-maturation-prototype.cjs'],{stdio:'inherit'});
assert.ok(fs.readFileSync('docs/AUDITORIA-12A-07-07.md','utf8').includes('fuso'));
console.log('12A.07.07: duplicate absolute timestamps rejected and safety gates retained');
}


// 12A.07.08: real calendar dates and sample position; no operational approval.
{
const z=JSON.parse(fs.readFileSync('data/research/maturation-sample-timestamp-audit-12a07.json','utf8'));
assert.equal(z.stage,'12A.07.08');assert.equal(z.rules.length,6);
assert.equal(z.prototypeOnly,true);
for(const k of ['mainAppModified','pwaModified','persistenceEnabled','scienceValidated','safetyValidation','legalApproval','operationalUse','autoRelease'])assert.equal(z[k],false);
for(const k of ['approvedAw','approvedWeightLoss','approvedShelfLife'])assert.equal(z[k],null);
assert.ok(fs.readFileSync('src/maturation-prototype-12a07.js','utf8').includes('monthLength'));
if (process.env.CHARCUTARIA_STATIC_NO_CHILDREN !== "1") execFileSync(process.execPath,['tests/check-maturation-prototype.cjs'],{stdio:'inherit'});
assert.ok(fs.readFileSync('docs/AUDITORIA-12A-07-08.md','utf8').includes('posição de amostragem'));
console.log('12A.07.08: impossible date and unlocated analytic sampling gates verified');
}

// 12A.03.01–02: run documentary crosswalk and Brazilian-literature screening guards in CI.
if (process.env.CHARCUTARIA_STATIC_NO_CHILDREN !== "1") for (const p of ['tests/check-harmonization-inventory.cjs','tests/check-harmonization-sources.cjs']) execFileSync(process.execPath,[p],{stdio:'inherit'});

// 12A.03.02-C: independently verify complete 37-spice documentary matrix.
if (process.env.CHARCUTARIA_STATIC_NO_CHILDREN !== "1") require('node:child_process').execFileSync(process.execPath,['tests/check-spice-coverage-12a03.cjs'],{stdio:'inherit'});

// 12A.03.02-D: source origin and 13-gap reconciliation invariants.
if (process.env.CHARCUTARIA_STATIC_NO_CHILDREN !== "1") execFileSync(process.execPath,['tests/check-spice-gap-reconciliation-12a03.cjs'],{stdio:'inherit'});

// 12A.03.02-E: verify form/taxon crosswalk and indirect-plant-nitrite protection.
if (process.env.CHARCUTARIA_STATIC_NO_CHILDREN !== "1") execFileSync(process.execPath,['tests/check-spice-form-crosswalk-12a03.cjs'],{stdio:'inherit'});

// 12A.03.02-F: distinguish sensory profile, hedonic preference, interactions, volatiles and safety.
if (process.env.CHARCUTARIA_STATIC_NO_CHILDREN !== "1") execFileSync(process.execPath,['tests/check-harmonization-sensory-gates-12a03.cjs'],{stdio:'inherit'});

// 12A.03.02-G: bibliographic verification with country, document type and curing guards.
if (process.env.CHARCUTARIA_STATIC_NO_CHILDREN !== "1") execFileSync(process.execPath,['tests/check-harmonization-bibliography-12a03.cjs'],{stdio:'inherit'});

// 12A.03.02-H: bibliography and nonoperational guards for mustard and fenugreek.
if (process.env.CHARCUTARIA_STATIC_NO_CHILDREN !== "1") execFileSync(process.execPath,['tests/check-harmonization-mustard-fenugreek-12a03.cjs'],{stdio:'inherit'});

// 12A.03.02-I: paired studies, abstract correction, and institutional bibliographic provenance.
if (process.env.CHARCUTARIA_STATIC_NO_CHILDREN !== "1") execFileSync(process.execPath,['tests/check-harmonization-study-dependency-12a03.cjs'],{stdio:'inherit'});

// 12A.03.02-J: verified original Galician chorizo PDF, treatment/replication and safety gates.
if (process.env.CHARCUTARIA_STATIC_NO_CHILDREN !== "1") execFileSync(process.execPath,['tests/check-galician-primary-pdf-12a03.cjs'],{stdio:'inherit'});

// 12A.03.02-K: factorial rank and causal contrast limitations for future 12A.03.03.
if (process.env.CHARCUTARIA_STATIC_NO_CHILDREN !== "1") execFileSync(process.execPath,['tests/check-galician-factorial-estimability-12a03.cjs'],{stdio:'inherit'});

// 12A.03.02-L: full-catalog 37-row international/Brazilian source linkage integrity.
if (process.env.CHARCUTARIA_STATIC_NO_CHILDREN !== "1") execFileSync(process.execPath,['tests/check-spice-literature-crosswalk-12a03.cjs'],{stdio:'inherit'});

// 12A.03.02-M: targeted Brazilian and international research without operational promotion.
if (process.env.CHARCUTARIA_STATIC_NO_CHILDREN !== "1") execFileSync(process.execPath,['tests/check-spice-targeted-round-12a03.cjs'],{stdio:'inherit'});

// 12A.03.02-N: anise, caraway and tarragon research without form equivalence or operational promotion.
if (process.env.CHARCUTARIA_STATIC_NO_CHILDREN !== "1") execFileSync(process.execPath,['tests/check-spice-anise-caraway-tarragon-12a03.cjs'],{stdio:'inherit'});

// 12A.03.02-O: unresolved botanical form vs direct literary evidence distinctions.
if (process.env.CHARCUTARIA_STATIC_NO_CHILDREN !== "1") execFileSync(process.execPath,['tests/check-spice-generic-form-resolution-12a03.cjs'],{stdio:'inherit'});

// 12A.03.03-A: source-wise review taxonomy (not quantitative harmonization approval).
if (process.env.CHARCUTARIA_STATIC_NO_CHILDREN !== "1") execFileSync(process.execPath,['tests/check-harmonization-evidence-rubric-12a03.cjs'],{stdio:'inherit'});

// 12A.03.03-B: separate trained profile, consumer hedonic, CATA and physicochemical endpoints.
if (process.env.CHARCUTARIA_STATIC_NO_CHILDREN !== "1") execFileSync(process.execPath,['tests/check-harmonization-outcome-separation-12a03.cjs'],{stdio:'inherit'});

// 12A.03.03-C: three original Brazilian methods verified without recipe/safety promotion.
if (process.env.CHARCUTARIA_STATIC_NO_CHILDREN !== "1") execFileSync(process.execPath,['tests/check-harmonization-primary-methods-12a03.cjs'],{stdio:'inherit'});
