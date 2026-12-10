import {sleep} from 'workflow';
export async function enforceInterviewDeadline(sessionId,deadline){
 'use workflow';
 await sleep(new Date(deadline));
 await finishAtDeadline(sessionId);
}
async function finishAtDeadline(sessionId){
 'use step';
 const {expireCall}=await import('../lib/interview-expiry.mjs');
 console.info(JSON.stringify({event:'interview_deadline_step'}));
 await expireCall(sessionId);
}
