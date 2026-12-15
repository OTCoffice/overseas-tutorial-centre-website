import test from 'node:test';
import assert from 'node:assert/strict';
import {readdirSync,readFileSync} from 'node:fs';
import helper from '../api/study-helper.js';
const operations=['plan','catalogue','equivalences','outcomes','eju'];
function response(){return {statusCode:200,headers:{},setHeader(k,v){this.headers[k.toLowerCase()]=v},status(n){this.statusCode=n;return this},json(x){this.body=x;return this},end(s){if(s)this.body=JSON.parse(s);return this}}}
test('Hobby function budget and stable public rewrites',()=>{
 const files=readdirSync(new URL('../api/',import.meta.url),{recursive:true,withFileTypes:true}).filter(x=>x.isFile()&&/\.(js|cjs|mjs|ts|tsx|py|go|rb)$/.test(x.name));
 assert.ok(files.length<=12,'Serverless Functions budget exceeded: '+files.length);
 const config=JSON.parse(readFileSync(new URL('../vercel.json',import.meta.url),'utf8'));
 for(const op of operations)for(const suffix of ['','/']){
  const route=config.rewrites.find(x=>x.source==='/api/education-'+op+suffix);
  assert.equal(route?.destination,'/api/study-helper'+suffix+'?otcEducation='+op);
 }
});
test('education dispatch retains method gates',async()=>{
 for(const op of operations){const res=response();await helper({method:['plan','eju'].includes(op)?'GET':'POST',query:{otcEducation:op}},res);assert.equal(res.statusCode,405);assert.equal(res.body.error,['plan','eju'].includes(op)?'POST required':'GET required');}
});
test('reject unknown, duplicate and mixed operations',async()=>{
 for(const query of [{otcEducation:'unknown'},{otcEducation:['plan','outcomes']},{otcEducation:'plan',training:'1'},{otcEducation:'catalogue',diagnostic:'1'}]){
  const res=response();await helper({method:'GET',query},res);assert.equal(res.statusCode,query.training||query.diagnostic?400:404);assert.equal(res.headers['cache-control'],'no-store');
 }
});
test('existing helper keeps normal method handling',async()=>{
 const res=response();await helper({method:'GET',query:{}},res);assert.equal(res.statusCode,405);assert.equal(res.body.error,'Method not allowed');
});
test('education routes fail closed without database credential',async()=>{
 const key='OTC_EDUCATION_DATABASE_URL',prev=process.env[key];delete process.env[key];
 try{for(const op of operations){const res=response();await helper({method:['plan','eju'].includes(op)?'POST':'GET',query:{otcEducation:op,country:'GB'},body:{}},res);assert.equal(res.statusCode,503);}}
 finally{if(prev!==undefined)process.env[key]=prev;else delete process.env[key];}
});
