'use strict';
// Synchronize static outputs without rebuilding site content.
// Usage: node scripts/sync-footer-creds.cjs [path-fragment] [--check]
const path = require('node:path');
const {syncTree} = require('../lib/navigation/credentials.cjs');
const args=process.argv.slice(2);
const fragments=args.filter(arg=>arg!=='--check');
if(fragments.length>1 || fragments.some(arg=>arg.startsWith('--'))){
  console.error('Usage: node scripts/sync-footer-creds.cjs [path-fragment] [--check]');
  process.exit(2);
}
const root=path.resolve(__dirname,'..');
const check=args.includes('--check');
const result=syncTree(root,{fragment:(fragments[0]||'').replace(/^\/+|\/+$/g,''),check});
console.log(`Footer credentials: ${result.inspected} HTML inspected, ${result.standard} standard footers; ${result.changed.length} ${check?'need sync':'updated'}.`);
if(check&&result.changed.length){
  console.log(result.changed.join('\n'));
  process.exitCode=1;
}
