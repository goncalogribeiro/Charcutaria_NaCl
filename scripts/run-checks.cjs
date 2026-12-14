const fs = require('node:fs');
const path = require('node:path');
const {spawnSync} = require('node:child_process');
const root = path.resolve(__dirname, '..');
const names = fs.readdirSync(path.join(root,'tests'),{withFileTypes:true})
  .filter(e=>e.isFile() && /^check.*\.cjs$/.test(e.name)).map(e=>e.name).sort();
if (!names.length || !names.includes('check-static.cjs')) throw Error('Missing checks');
const results=[];
for (const name of names) {
  console.log('\n=== '+name+' ===');
  const r=spawnSync(process.execPath,[path.join(root,'tests',name)],{
    cwd:root, stdio:'inherit', timeout:120000,
    env:{...process.env,CHARCUTARIA_STATIC_NO_CHILDREN:'1'}
  });
  results.push({name,status:r.status,signal:r.signal,error:r.error?.message??null});
}
const failures=results.filter(r=>r.status!==0 || r.error || r.signal);
console.log('CHECK_RESULTS '+JSON.stringify(results));
console.log(`${results.length-failures.length}/${results.length} passed`);
process.exitCode=failures.length?1:0;
