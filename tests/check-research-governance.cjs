'use strict';
const {execFileSync}=require('node:child_process');
const path=require('node:path');
execFileSync(process.execPath,[path.join(__dirname,'../research-governance/build.cjs'),'--check'],{stdio:'inherit'});
