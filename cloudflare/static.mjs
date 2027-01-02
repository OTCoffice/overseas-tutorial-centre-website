import {resolve} from 'node:path';
import {mkdir,readdir,cp,rm} from 'node:fs/promises';
import normalizeDirectories from '../lib/navigation/index.cjs';
import addConsultButtons from '../lib/consult-buttons.cjs';
// Stage the existing static site without publishing backend source or dependencies.
const excluded=new Set(['public','cloudflare','node_modules','api','lib','db','scripts','workflows','tests','docs','AGENTS.md','README.md','package.json','package-lock.json','vercel.json','generate-site.js','build_university_capability_statement.py']);
await rm('public',{recursive:true,force:true});await mkdir('public');
for(const entry of await readdir('.')){
 if(entry.startsWith('.')||excluded.has(entry))continue;
 await cp(entry,resolve('public',entry),{recursive:true,filter:source=>!source.split(/[\\/]/).some(part=>part==='node_modules'||part==='src'||part.startsWith('.'))});
}
normalizeDirectories(resolve('public'));
addConsultButtons(resolve('public'));
console.log('Cloudflare static site build complete.');
