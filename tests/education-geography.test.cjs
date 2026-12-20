'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const g=require('../assets/education-geography.js');
test('five peer continents, all ISO destinations except Antarctica',()=>{
 assert.equal(g.index.length,248);
 assert.equal(new Set(g.index.map(x=>x.code)).size,248);
 assert.deepEqual([...new Set(g.index.map(x=>x.continent))],['亞洲','歐洲','非洲','大洋洲','美洲']);
 assert.equal(g.excluded[0].code,'AQ');
});
test('India, Taiwan and Mexico correctly mapped, aliases searchable',()=>{
 assert.equal(g.find('印度').find(x=>x.code==='IN').region,'南亞');
 assert.equal(g.find('India').find(x=>x.code==='IN').institutions,26);
 assert.ok(g.find('臺灣').some(x=>x.code==='TW'));
 assert.equal(g.index.find(x=>x.code==='MX').region,'北美洲／中美洲');
 assert.equal(g.index.find(x=>x.code==='JP').region,'東亞');
});
test('dated catalogue coverage is non-negative and reconciles with snapshot',()=>{
 assert.ok(g.index.every(x=>x.institutions>=0&&x.catalogue>=0));
 assert.equal(g.index.reduce((s,x)=>s+x.institutions,0),1059);
 assert.equal(g.index.reduce((s,x)=>s+x.catalogue,0),11735);
});
