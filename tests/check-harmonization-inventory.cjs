'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const readJs=(p,variable)=>{const s=fs.readFileSync(p,'utf8');const sandbox={};vm.runInNewContext(s+'\nthis.__value='+variable+';',sandbox);return sandbox.__value;};
const meats=readJs('data/catalog/meats.js','meatCatalog'),ingredients=readJs('data/catalog/ingredients.js','ingredientCatalog');
const audit=JSON.parse(fs.readFileSync('data/references/audit.json','utf8')),tax=JSON.parse(fs.readFileSync('data/references/taxonomy.json','utf8')),phy=JSON.parse(fs.readFileSync('data/references/phytochemistry.json','utf8'));
const inv=JSON.parse(fs.readFileSync('data/research/harmonization-inventory-12a03.json','utf8'));
const counts={groups:meats.groups.length,materials:meats.materials.length,products:meats.products.length,additionalMaterialCandidates:meats.additionalMaterialCandidates.length,additionalProductCandidates:meats.additionalProductCandidates.length,ingredientEntries:ingredients.entries.length,spices:ingredients.entries.filter(e=>e.category==='spice').length,complementary:ingredients.entries.filter(e=>e.category==='complementary').length,distinctLegacyProductIngredientNames:new Set(meats.products.flatMap(p=>p.legacyIngredientNames)).size,unmatchedLegacyProductIngredientNames:meats.products.flatMap(p=>p.legacyIngredientNames).filter(n=>!ingredients.entries.some(e=>e.name===n)).length,taxonomyRecords:tax.records.length,auditSources:audit.sources.length,auditClaims:audit.claims.length,phytochemistrySources:phy.sources.length,phytochemistryRecords:phy.records.length,plainLanguageDescriptors:phy.descriptors.length};
assert.deepEqual(inv.counts,counts);
const groups=Object.fromEntries(meats.groups.map(g=>[g.id,meats.products.filter(p=>p.groupId===g.id).length]));assert.deepEqual(inv.productsByGroup,groups);
const legacy=[...new Set(meats.products.flatMap(p=>p.legacyIngredientNames))];assert.deepEqual(new Set(inv.ingredientNamesInLegacyProducts),new Set(legacy));
assert.deepEqual(new Set(ingredients.entries.map(e=>e.name)).size,ingredients.entries.length);
for(const p of meats.products){assert.ok(meats.groups.some(g=>g.id===p.groupId));assert.ok(meats.materials.some(m=>m.id===p.legacyCutId));for(const name of p.legacyIngredientNames)assert.ok(ingredients.entries.some(e=>e.name===name));}
for(const name of ['Anis','Erva-doce','Zimbro'])assert.ok(ingredients.entries.some(e=>e.name===name));
assert.notEqual(ingredients.entries.find(e=>e.name==='Anis').taxonomy.review.acceptedScientificName,ingredients.entries.find(e=>e.name==='Erva-doce').taxonomy.review.acceptedScientificName);
for(const k of ['scienceValidated','safetyValidation','legalApproval','operationalUse','recipeApproved','prototypeIntegrated'])assert.equal(inv[k],false,k);
for(const k of ['promotedAssociations','approvedDosages','compatibilityScores','synergyClaims'])assert.deepEqual(inv[k],[],k);
assert.equal(inv.unknownPolicy,'null_not_zero');
for(const s of inv.sourceScreening){assert.ok(s.id&&s.url&&s.title&&s.locator);assert.equal(s.country,'Brazil');}
console.log('12A.03.01: inventário documental e gates não operacionais aprovados');
