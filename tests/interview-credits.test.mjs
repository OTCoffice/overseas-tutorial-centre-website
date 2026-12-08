import {test} from 'node:test';
import assert from 'node:assert/strict';
import {creditHandler,validateCreditRequest} from '../lib/interview-credits.mjs';
const env={VERCEL_ENV:'preview',OTC_INTERVIEW_PILOT:'enabled',DATABASE_URL:'postgres://x:x@pilot.invalid/db',OTC_INTERVIEW_DATABASE_HOST:'pilot.invalid'};
const body={email:'student@example.invalid',action:'add',amount:3,days:14,note:'test',requestId:'12345678-1234-4123-8123-123456789abc'};
function fixture({admin=true,verified=true,found=true,hook,config={}}={}){const calls=[];const q=async(s,...v)=>{const text=s.join('?');calls.push({text,v});const overridden=hook?.(text,v);if(overridden!==undefined)return overridden;if(text.includes('FROM neon_auth'))return found?[{id:'student',name:'Synthetic',email:body.email,verified}]:[];if(text.includes('WITH changed'))return [{remaining_after:3}];if(text.includes('SELECT remaining_sessions'))return [{remaining_sessions:3,active:true,expires_at:'2026-12-15T00:00:00Z',revoked_at:null}];return []};const handler=creditHandler({env:{...env,...config},sql:()=>q,teacher:async()=>admin?'admin':'client',identity:async()=>({id:'teacher'}),assertSameOrigin:req=>{if(req.method==='POST'&&req.headers.origin!=='https://pilot.invalid')throw Object.assign(Error('origin'),{status:403})},fail:(r,e)=>r.status(e.status||500).json({error:e.status?e.message:'unavailable'})});return {calls,run:async(b=body,method='POST',origin='https://pilot.invalid')=>{const r={statusCode:200,setHeader(){},status(n){this.statusCode=n;return this},json(v){this.body=v;return this},end(){}};await handler({method,body:b,query:{email:body.email},headers:{origin}},r);return r}}}
test('credit management refuses production, wrong origin and student identities',async()=>{
 const prod=fixture({config:{VERCEL_ENV:'production'}});assert.equal((await prod.run()).statusCode,503);assert.equal(prod.calls.length,0);
 const cross=fixture();assert.equal((await cross.run(body,'POST','https://evil.invalid')).statusCode,403);assert.equal(cross.calls.length,0);
 const client=fixture({admin:false});assert.equal((await client.run()).statusCode,403);assert.ok(!client.calls.some(c=>c.text.includes('neon_auth')||c.text.includes('WITH changed')));
});
test('credit input rejects invalid limits and normalizes registered email',()=>{
 assert.equal(validateCreditRequest({...body,email:' STUDENT@example.invalid '}).email,body.email);
 for(const patch of [{amount:0},{amount:101},{amount:1.5},{days:0},{days:91},{requestId:'invalid'},{note:'x'.repeat(501)},{action:'admin'}])assert.throws(()=>validateCreditRequest({...body,...patch}));
});
test('unknown and unverified accounts never receive credit changes',async()=>{
 for(const [setup,status]of [[{found:false},404],[{verified:false},409]]){const f=fixture(setup);assert.equal((await f.run()).statusCode,status);assert.ok(!f.calls.some(c=>c.text.includes('WITH changed')))}
});
test('lookup returns only selected verified student balance and audit history',async()=>{
 const f=fixture();const r=await f.run({},'GET');assert.equal(r.statusCode,200);assert.equal(r.body.grant.remaining,3);assert.equal(r.body.student.id,undefined);assert.equal(r.body.saved,false);assert.ok(!f.calls.some(c=>c.text.includes('WITH changed')));
});
test('grant upsert adds atomically, caps balance and records audit in the same statement',async()=>{
 const f=fixture();assert.equal((await f.run()).statusCode,200);const sql=f.calls.find(c=>c.text.includes('WITH changed')).text;assert.match(sql,/ON CONFLICT\(user_id\) DO UPDATE/);assert.match(sql,/remaining_sessions\+EXCLUDED.remaining_sessions/);assert.match(sql,/<=100/);assert.match(sql,/INSERT INTO otc_interview_credit_audit/);
 const capped=fixture({hook:text=>text.includes('WITH changed')?[]:undefined});assert.equal((await capped.run()).statusCode,409);
});
test('repeated request key is idempotent only for matching actor, student and payload',async()=>{
 const f=fixture({hook:text=>{if(text.includes('WITH changed'))throw Object.assign(Error('duplicate'),{code:'23505'});if(text.includes('SELECT remaining_after'))return [{remaining_after:3}]}});assert.equal((await f.run()).statusCode,200);const lookup=f.calls.find(c=>c.text.includes('SELECT remaining_after'));assert.match(lookup.text,/teacher_id=/);assert.match(lookup.text,/student_id=/);assert.match(lookup.text,/valid_days=/);
 const mismatch=fixture({hook:text=>{if(text.includes('WITH changed'))throw Object.assign(Error('duplicate'),{code:'23505'});if(text.includes('SELECT remaining_after'))return []}});assert.equal((await mismatch.run()).statusCode,409);
});
