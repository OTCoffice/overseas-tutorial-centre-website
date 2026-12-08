import {BaseBuilder} from '@workflow/builders';
import {resolve} from 'node:path';
import {mkdir} from 'node:fs/promises';
class InterviewWorkflowBuilder extends BaseBuilder{
 async build(){
  const inputFiles=await this.getInputFiles();
  await this.createCombinedBundle({inputFiles,stepsOutfile:resolve('lib/generated/__step_registrations.mjs'),flowOutfile:resolve('lib/generated/interview-flow.mjs'),format:'esm',bundleFinalOutput:true});
  await this.createClientLibrary();
 }
}
await mkdir('lib/generated',{recursive:true});
await new InterviewWorkflowBuilder({workingDir:process.cwd(),dirs:['workflows'],watch:false,clientBundlePath:resolve('lib/generated/interview-client.mjs'),sourcemap:false,discoverWorkflowsInNodeModules:false}).build();
