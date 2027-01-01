import {AsyncLocalStorage} from 'node:async_hooks';
export const context=new AsyncLocalStorage();
export const sendRegistrationMail='registration';
export const enforceInterviewDeadline='deadline';
export async function start(kind,args){
 const env=context.getStore();
 const binding=kind==='registration'?env?.REGISTRATION_WORKFLOW:kind==='deadline'?env?.DEADLINE_WORKFLOW:null;
 if(!binding)throw Object.assign(Error('Workflow binding unavailable'),{status:503});
 const instance=await binding.create({params:{args}});
 return {runId:instance.id};
}
