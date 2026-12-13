import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
import test from 'node:test';
import {validateCatalogue} from '../scripts/export-past-paper-catalogue.mjs';
const data = JSON.parse(await readFile(new URL('../assets/past-papers/catalogue.json',import.meta.url),'utf8'));

test('catalogue has bilingual questions, safe source links and consistent subject keys',()=>{
  validateCatalogue(data);
  assert(data.questions.length >= 7);
  assert(data.modules.every(m=>data.sources.some(s=>s.module_slug===m.slug && s.document_type==='module_outline')));
  for (const m of data.modules) {
    const publicPapers=data.sources.filter(s=>s.module_slug===m.slug && ['final_paper','midterm_paper'].includes(s.document_type));
    assert.equal(data.coverage.filter(c=>c.module_slug===m.slug).reduce((n,c)=>n+c.papers,0),publicPapers.length);
  }
});

test('private material, credentialled links, missing translations and duplicate ids fail export',()=>{
  for (const mutate of [
    d=>{d.sources[0].source_url='https://hsu.edu.hk.invalid/timetable'},
    d=>{d.sources[0].source_url='https://invalid@www.hsu.edu.hk/secret'},
    d=>{d.questions[0].review_reference='internal'},
    d=>{d.questions[0].check_zh='  '},
    d=>{d.questions[0].steps[0].zh=''},
    d=>{d.questions.push(d.questions[0])},
    d=>{d.questions[0].practice.value=null},
    d=>{d.coverage[0].notes='internal'}
  ]) {
    const fixture=structuredClone(data);
    mutate(fixture);
    assert.throws(()=>validateCatalogue(fixture));
  }
});

test('the seven numeric answers follow independent calculations and units',()=>{
  const cases={
    'fin2001-annuity-due':[18000*(1-1.06**(-4))*1.06/0.06,2,'HK$'],
    'fin2001-dividend-growth':[(2.1*1.04/38.5+.04)*100,2,'%'],
    'fin2001-financing-forecast':[(1462500-337500)*.2-2700000*.05,0,'HK$'],
    'fin3003-portfolio-risk':[Math.sqrt(12**2+4**2-2*.25*12*4),2,'%'],
    'fin3004-capital-structure':[4000000*.06*300000/(300000-200000),0,'HK$'],
    'fin3009-earnings-news-lead':[((9-4)/6-1)*100,2,'%'],
    'acy2001-accruals':[18000/3-2200,0,'HK$']
  };
  for(const [id,[expected,precision,unit]] of Object.entries(cases)){
    const key=data.questions.find(q=>q.id===id).practice;
    assert.equal(key.value,Number(expected.toFixed(precision)),id);
    assert.equal(key.unit,unit);
    assert.equal(key.decimals,precision);
  }
});
