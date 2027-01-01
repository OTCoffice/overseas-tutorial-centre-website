import {BaseBuilder} from '@workflow/builders';
import {resolve} from 'node:path';
import normalizeDirectories from '../lib/navigation/index.cjs';
import {mkdir, readdir, cp, rm, readFile, writeFile} from 'node:fs/promises';
class InterviewWorkflowBuilder extends BaseBuilder{
 async build(){
  const inputFiles=await this.getInputFiles();
  await this.createCombinedBundle({inputFiles,stepsOutfile:resolve('lib/generated/__step_registrations.mjs'),flowOutfile:resolve('lib/generated/interview-flow.mjs'),format:'esm',bundleFinalOutput:true});
  await this.createClientLibrary();
  const clientPath=resolve('lib/generated/interview-client.mjs');
  const clientCode=await readFile(clientPath,'utf8');
  await writeFile(clientPath,"import {createRequire as __clientCreateRequire} from 'node:module';\nconst require=__clientCreateRequire(import.meta.url);\n"+clientCode);
 }
}
await mkdir('lib/generated',{recursive:true});
await new InterviewWorkflowBuilder({workingDir:process.cwd(),dirs:['workflows'],watch:false,clientBundlePath:resolve('lib/generated/interview-client.mjs'),sourcemap:false,discoverWorkflowsInNodeModules:false}).build();

// Stage the existing static site without publishing backend source or dependencies.
const excluded=new Set(['public','cloudflare','node_modules','api','lib','db','scripts','workflows','tests','docs','AGENTS.md','README.md','package.json','package-lock.json','vercel.json','generate-site.js','build_university_capability_statement.py']);
await rm('public',{recursive:true,force:true});await mkdir('public');
for(const entry of await readdir('.')){
 if(entry.startsWith('.')||excluded.has(entry))continue;
 await cp(entry,resolve('public',entry),{recursive:true,filter:source=>!source.split(/[\\/]/).some(part=>part==='node_modules'||part==='src'||part.startsWith('.'))});
}
normalizeDirectories(resolve('public'));
console.log('Interview workflow and static site build complete.');
