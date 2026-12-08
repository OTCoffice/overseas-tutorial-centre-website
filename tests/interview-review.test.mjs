import {test} from 'node:test';
import assert from 'node:assert/strict';
import {reviewHandler,validateAnalysis,validateTurns,pilotGate} from '../lib/interview-review.mjs';
const id='12345678-1234-1234-1234-123456789abc';
const env={VERCEL_ENV:'preview',OTC_INTERVIEW_PILOT:'enabled',OTC_INTERVIEW_DATABASE_HOST:'pilot.invalid',DATABASE_URL:'postgres://test:test@pilot.invalid/db',OTC_INTERVIEW_OPENAI_KEY:'synthetic-key'};
const turns=[{id:'student:a',role:'student',at:100,text:'I attended a workshop about speech production.'}];
function fixture({owner='student',admin=false,requested=false,ended=true,analysisState='none',queryHook,upstream,user='student',config={}}={}){
 const calls=[];let claim=true;
 const q=async(strings,...values)=>{const text=strings.join('?');calls.push({text,values});if(queryHook){const v=await queryHook(text,values);if(v!==undefined)return v;}
  if(text.includes('SELECT * FROM otc_interview_reviews'))return (owner===user||admin&&requested)?[{id,user_id:owner,turns,ended,review_requested:requested,analysis_state:analysisState,focus:'',parent_id:null}]:[];
  if(text.includes("SET analysis_state='pending'")){if(!claim||analysisState!=='none')return [];claim=false;return [{id}];}
  if(text.includes('SELECT seq'))return [];
  return [];
 };
 const handler=reviewHandler({env:{...env,...config},identity:async()=>{if(!user)throw Object.assign(Error('login'),{status:401});return {id:user}},role:async()=>admin?'admin':'client',sql:()=>q,assertSameOrigin:req=>{if(req.method!=='GET'&&req.headers.origin!=='https://pilot.invalid')throw Object.assign(Error('origin'),{status:403})},fail:(r,e)=>r.status(e.status||500).json({error:e.status?e.message:'unavailable'}),upstreamFetch:async(...a)=>{calls.push({upstream:true});return upstream(...a)}});
 return {calls,run:async(body={},method='POST',query={},origin='https://pilot.invalid')=>{const r={statusCode:200,setHeader(){},status(n){this.statusCode=n;return this},json(x){this.body=x;return this},end(){return this}};await handler({method,query,body:{id,...body},headers:{origin}},r);return r;}};
}
test('review endpoint fails closed in production and on wrong DB before any query',async()=>{
 for(const config of [{VERCEL_ENV:'production'},{OTC_INTERVIEW_DATABASE_HOST:'other.invalid'}]){const f=fixture({config});assert.equal((await f.run()).statusCode,503);assert.equal(f.calls.length,0)}
 assert.throws(()=>pilotGate({}),/未啟用/);
});
test('anonymous and cross-origin writes cannot reach storage',async()=>{
 for(const setup of [{user:null},{}]){const f=fixture(setup);assert.equal((await f.run({},'POST',{},setup.user===null?'https://pilot.invalid':'https://evil.invalid')).statusCode,setup.user===null?401:403);assert.equal(f.calls.length,0)}
});
test('another student and unsubmitted teacher cannot read recordings or notes',async()=>{
 for(const setup of [{owner:'other'},{owner:'other',admin:true,requested:false}]){const f=fixture(setup);assert.equal((await f.run({},'GET',{id,chunk:'0'})).statusCode,404);assert.ok(!f.calls.some(c=>c.text?.includes("encode(content")))}
});
test('teacher can only edit submitted notes and cannot delete student records',async()=>{
 const f=fixture({owner:'other',admin:true,requested:true});assert.equal((await f.run({action:'teacher',note:'請補充參觀後的反思。'})).statusCode,200);assert.equal((await f.run({},'DELETE',{id})).statusCode,403);
 const student=fixture({requested:true});assert.equal((await student.run({action:'teacher',note:'fake teacher'})).statusCode,403);
});
test('saved transcripts validate lengths, roles, timestamps and reject frozen edits',async()=>{
 assert.equal(validateTurns(turns).length,1);
 for(const t of [[{...turns[0],role:'admin'}],[{...turns[0],at:NaN}],[{...turns[0],text:'x'.repeat(6001)}]])assert.throws(()=>validateTurns(t));
 for(const setup of [{requested:true},{analysisState:'ready'}]){const f=fixture(setup);assert.equal((await f.run({action:'save',turns})).statusCode,409)}
});
test('audio rejects wrong MIME, oversized chunks and late uploads before storing bytes',async()=>{
 for(const body of [{mime:'text/html',encoded:'eA==',seq:0},{mime:'audio/webm',encoded:'eA==',seq:-1},{mime:'audio/webm',encoded:'x'.repeat(700001),seq:0}]){
  const f=fixture({ended:false});assert.equal((await f.run({action:'audio',...body})).statusCode,400);assert.ok(!f.calls.some(c=>c.text?.includes('WITH locked')));
 }
 const ended=fixture();assert.equal((await ended.run({action:'audio',mime:'audio/webm',encoded:'eA==',seq:0})).statusCode,409);
});
test('audio duplicate is idempotent and SQL serializes byte quota and ownership',async()=>{
 const f=fixture({ended:false,queryHook:(text)=>text.includes('SELECT seq')?[{seq:0}]:undefined});assert.equal((await f.run({action:'audio',mime:'audio/webm',encoded:'eA==',seq:0})).statusCode,200);
 const sql=f.calls.find(c=>c.text?.includes('WITH locked')).text;assert.match(sql,/FOR UPDATE/);assert.match(sql,/user_id=/);assert.match(sql,/ON CONFLICT DO NOTHING/);assert.match(sql,/16000000/);
});
test('missing audio chunks cannot be marked complete',async()=>{
 const f=fixture({queryHook:text=>text.includes('SELECT seq')?[{seq:0},{seq:2}]:undefined});const r=await f.run({action:'complete',chunks:3});assert.equal(r.body.complete,false);
});
test('AI refuses fabricated evidence and validates answers actually given',()=>{
 const item={answerId:'student:a',question:'Why?',evidence:'workshop',strength:'Relevant exposure',improvement:'Explain learning',practice:'Reflect',example:'I attended a workshop.'};
 assert.equal(validateAnalysis({summary:'Practice reflection',questions:[item]},turns).questions.length,1);
 for(const patch of [{answerId:'missing'},{evidence:'I treated patients'},{evidence:''}])assert.throws(()=>validateAnalysis({summary:'',questions:[{...item,...patch}]},turns));
});
test('concurrent AI requests call provider at most once and persist completed analysis',async()=>{
 const analysis={summary:'請補充反思。',questions:[{answerId:'student:a',question:'Why?',evidence:'workshop',strength:'提及參觀',improvement:'補充反思',practice:'練習一分鐘回答',example:'I attended a workshop about speech production.'}]};
 const f=fixture({upstream:async(url,opts)=>{assert.equal(url,'https://api.openai.com/v1/responses');const body=JSON.parse(opts.body);assert.equal(body.store,false);assert.equal(body.text.format.strict,true);return Response.json({status:'completed',output:[{content:[{type:'output_text',text:JSON.stringify(analysis)}]}]})}});
 const results=await Promise.all([f.run({action:'analyse'}),f.run({action:'analyse'})]);assert.deepEqual(results.map(x=>x.statusCode).sort(),[200,409]);assert.equal(f.calls.filter(c=>c.upstream).length,1);
});
test('provider errors and incomplete analysis fail without exposing payload or automatic retry',async()=>{
 for(const response of [new Response('private-provider-detail',{status:401}),Response.json({status:'incomplete'})]){
  const f=fixture({upstream:async()=>response});const r=await f.run({action:'analyse'});assert.equal(r.statusCode,502);assert.ok(!JSON.stringify(r.body).includes('private-provider-detail'));assert.ok(f.calls.some(c=>c.text?.includes("analysis_state='failed'")));
 }
});

test('teacher role requires a verified identity and explicit isolated allowlist entry',async()=>{
 const {reviewTeacher}=await import('../lib/interview-review.mjs');let queries=0;
 const q=async(strings,...values)=>{queries++;assert.equal(values[0],'teacher@example.invalid');return [{email:values[0]}]};
 assert.equal(await reviewTeacher({email:'teacher@example.invalid',emailVerified:false},q),'client');assert.equal(queries,0);
 assert.equal(await reviewTeacher({email:'TEACHER@example.invalid',emailVerified:true},q),'admin');
 assert.equal(await reviewTeacher({email:'teacher@example.invalid',emailVerified:true},async()=>[]),'client');
});
