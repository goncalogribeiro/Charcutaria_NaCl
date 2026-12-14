const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');const read=f=>fs.readFileSync(path.join(root,f));
const idx=JSON.parse(read('docs/INDICE-DOCUMENTAL-12A-REF.json'));assert.equal(idx.documents.length,70);assert.equal(new Set(idx.documents.map(x=>x.path)).size,70);
for(const x of idx.documents)assert.equal(crypto.createHash('sha256').update(read(x.path)).digest('hex'),x.sha256,x.path);
const rules=read('docs/PREMISSAS-VIGENTES-12A-REF.md').toString();for(let i=34;i<=60;i++)assert.ok(rules.includes(`| P${i} |`));assert.ok(rules.includes('W suspensa até REF-08'));assert.ok(read('README.md').toString().includes('PREMISSAS-VIGENTES-12A-REF.md'));console.log('Document governance: historical hashes and active premises verified');
