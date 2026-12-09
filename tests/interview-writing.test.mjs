import {test} from 'node:test';
import assert from 'node:assert/strict';
import {validateWritingImages,validateWritingDraft,writingHandler} from '../lib/interview-writing.mjs';
const id='12345678-1234-1234-1234-123456789abc';
const env={VERCEL_ENV:'preview',OTC_INTERVIEW_PILOT:'enabled',DATABASE_URL:'postgres://x:x@pilot.invalid/db',OTC_INTERVIEW_DATABASE_HOST:'pilot.invalid'};
const draft={readable:true,transcription:'我會先聆聽對方。',summary:'觀點清楚',strength:'提及聆聽',improvement:'補充例子',practice:'加一句具體做法',warnings:'核對原圖',corrections:[{quote:'聆聽對方',suggestion:'說明如何確認理解'}]};
test('writing images reject disguised executable content, oversize and too many pages',()=>{
 for(const images of [[],[{mime:'image/svg+xml',encoded:'PHN2Zz4='}],[{mime:'image/jpeg',encoded:Buffer.from('<html>'+ 'x'.repeat(90)).toString('base64')}],Array(4).fill({}),[{mime:'image/png',encoded:'x'.repeat(1000001)}]])assert.throws(()=>validateWritingImages(images));
});
test('draft rejects invented evidence and corrections of unreadable text',()=>{
 assert.equal(validateWritingDraft(draft),draft);
 assert.throws(()=>validateWritingDraft({...draft,corrections:[{quote:'不存在的經歷',suggestion:'修改'}]}));
 assert.throws(()=>validateWritingDraft({...draft,readable:false}));
});
function fixture({config={},verified=true,admin=false,owner='student'}={}){let calls=0;const q=async(s,...v)=>{calls++;if(s.join('?').includes('SELECT * FROM otc_interview_writing'))return owner==='student'||admin?[{id,user_id:owner,images:[{mime:'image/png',encoded:'private-photo'}],draft,task_id:'communication',published_note:'',analysis_state:'ready'}]:[];return [];};const h=writingHandler({env:{...env,...config},identity:async()=>({id:'student',emailVerified:verified}),assertSameOrigin:r=>{if(r.headers.origin==='evil')throw Object.assign(Error('origin'),{status:403})},sql:()=>q,teacher:async()=>admin?'admin':'client',fail:(r,e)=>r.status(e.status||500).json({error:e.message})});return {get calls(){return calls;},async run(body={},method='GET',origin='same'){const r={statusCode:200,setHeader(){},status(n){this.statusCode=n;return this;},json(x){this.body=x;return this;},end(){return this;}};await h({method,headers:{origin},query:{id},body},r);return r;}};}
test('preview, origin and verified identity gates reject before any database writes',async()=>{
 for(const [setup,origin,status] of [[{config:{VERCEL_ENV:'production'}},'same',503],[{verified:false},'same',403],[{},'evil',403]]){const f=fixture(setup);assert.equal((await f.run({},'POST',origin)).statusCode,status);assert.equal(f.calls,0);}
});
test('student detail never contains unapproved OCR, draft or private image bytes',async()=>{
 const r=await fixture().run();assert.equal(r.statusCode,200);assert.ok(!JSON.stringify(r.body).includes('聆聽對方'));assert.ok(!JSON.stringify(r.body).includes('private-photo'));assert.equal(r.body.session.draft,undefined);
 const teacher=await fixture({admin:true}).run();assert.deepEqual(teacher.body.session.draft,draft);
});
test('another student cannot read photos and student cannot publish an opinion',async()=>{
 assert.equal((await fixture({owner:'other'}).run()).statusCode,404);
 assert.equal((await fixture().run({action:'publish',note:'fake teacher',checked:true},'POST')).statusCode,403);
 assert.equal((await fixture({admin:true}).run({action:'publish',note:'unchecked',checked:false},'POST')).statusCode,400);
});
