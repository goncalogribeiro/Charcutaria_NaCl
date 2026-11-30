'use strict';
const fs=require('node:fs');
const path=require('node:path');
const crypto=require('node:crypto');
const assert=require('node:assert/strict');
const {buildInventory}=require('./build-research-inventory.cjs');
const hash=bytes=>crypto.createHash('sha256').update(bytes).digest('hex');
const serialize=d=>JSON.stringify(d,null,2)+'\n';
function materialize(dir,out){
 assert.notEqual(path.resolve(dir),path.resolve(out),'output must not be the research source directory');
 assert.ok(!path.resolve(out).startsWith(path.resolve(dir)+path.sep),'output must be outside research source directory');
 const before=fs.readdirSync(dir).filter(n=>n.endsWith('.json')).sort().map(file=>({file,sha256:hash(fs.readFileSync(path.join(dir,file)))}));
 const inventory=buildInventory(dir);
 const after=fs.readdirSync(dir).filter(n=>n.endsWith('.json')).sort().map(file=>({file,sha256:hash(fs.readFileSync(path.join(dir,file)))}));
 assert.deepEqual(before,after,'source changed during build');
 assert.deepEqual(inventory.files.map(x=>x.file),before.map(x=>x.file));
 const body=serialize(inventory);
 const manifest={schemaVersion:1,status:'research_only',operationalUse:false,safetyValidation:false,inventorySha256:hash(body),sources:before,counts:inventory.counts};
 fs.mkdirSync(out,{recursive:true});
 for(const [name,content] of [['research-inventory.json',body],['manifest.json',serialize(manifest)]]){
  const target=path.join(out,name),temp=target+'.tmp';
  fs.writeFileSync(temp,content);fs.renameSync(temp,target);
 }
 return manifest;
}
module.exports={materialize};
if(require.main===module)console.log(JSON.stringify(materialize(process.argv[2]||'data/research',process.argv[3]||'generated/research'),null,2));
