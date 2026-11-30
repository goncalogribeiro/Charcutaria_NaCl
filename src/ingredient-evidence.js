'use strict';
// Historical evidence adapter. Membership is controlled by the registry; no new scientific approval.
const ingredientEvidence = (() => {
 const entries=ingredientCatalog.entries;
 const byName=new Map(entries.map(e=>[e.name,e]));
 function linked(rows,field){
  const byId=new Map(rows.map(r=>[r.id,r]));
  if(byId.size!==rows.length)throw Error('Duplicate evidence ID');
  const seen=new Set();
  for(const e of entries)for(const id of e[field]){
   const row=byId.get(id);
   if(!row||row.ingredient!==e.name||seen.has(id))throw Error('Invalid registry link '+id);
   seen.add(id);
  }
  if(seen.size!==rows.length)throw Error('Unlinked historical evidence');
  return {records:rows,forIngredient:name=>(byName.get(name)?.[field]||[]).map(id=>byId.get(id))};
 }
 let promise;
 function load(){
  if(!promise)promise=Promise.all(['audit','phytochemistry'].map(n=>fetch('./data/references/'+n+'.json').then(r=>{if(!r.ok)throw Error('HTTP '+r.status);return r.json();}))).then(([audit,phy])=>{
   const claims=linked(audit.claims,'documentaryClaimIds'), compounds=linked(phy.records,'phytochemistryIds');
   return {audit:{...audit,claims:claims.records},phytochemistry:{...phy,records:compounds.records},taxonomy:{records:entries.map(e=>e.taxonomy)},claimsFor:claims.forIngredient,compoundsFor:compounds.forIngredient};
  }).catch(e=>{promise=null;throw e;});
  return promise;
 }
 return Object.freeze({load,entry:name=>byName.get(name)||null});
})();
