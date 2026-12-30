import { readdirSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
const files = readdirSync('assets').filter(f=>f.endsWith('.js')).map(f=>'assets/'+f).concat(['custom.js','server.mjs']);
for(const file of files){const r=spawnSync(process.execPath,['--check',file],{encoding:'utf8'});if(r.status){console.error(file,r.stderr);process.exit(1);}}
console.log(`Syntax verified: ${files.length} JavaScript files`);
