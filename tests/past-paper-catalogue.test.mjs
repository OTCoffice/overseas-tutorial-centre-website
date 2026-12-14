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

test('campus and field labels match, restricted papers stay in aggregate counts only', () => {
  assert(new Set(data.modules.map(m => m.institution_slug)).size >= 5);
  assert(new Set(data.modules.map(m => m.field_slug)).size >= 9);
  const urls = new Set();
  for (const row of data.coverage) {
    const sources = data.sources.filter(s => s.module_slug === row.module_slug &&
      s.academic_year_start === row.academic_year_start);
    assert.equal(sources.filter(s => ['final_paper','midterm_paper'].includes(s.document_type)).length, row.papers);
    assert(sources.length + row.restricted + row.leads <= row.records);
    for (const s of sources) {
      const key = s.module_slug + ':' + s.source_url;
      assert(!urls.has(key));
      urls.add(key);
    }
  }
  assert.equal(urls.size, data.sources.length);
  assert(data.sources.some(s=>s.module_slug==='cambridge-discmath' && s.academic_year_start===1992));
  for (const mutate of [
    d=>{d.sources[0].source_url='https://www.hsuhk.edu.hk.example.org/'},
    d=>{d.sources.find(s=>s.module_slug==='cambridge-discmath').source_url='https://www.hsu.edu.hk/'},
    d=>{d.modules[0].institution_slug='invalid'},
    d=>{d.modules.find(m=>m.slug==='hsuhk-fin3003').field_zh='錯誤分類'},
    d=>{d.coverage[0].restricted=d.coverage[0].records+1}
  ]) {
    const fixture=structuredClone(data);
    mutate(fixture);
    assert.throws(()=>validateCatalogue(fixture));
  }
});

test('independent checks on eight additional questions, including count and factor units', () => {
  let schedules = 0;
  for(let i=0;i<3**6;i++) if(new Set(i.toString(3).padStart(6,'0')).size===3) schedules++;
  let x=4, y=2;
  for(let i=0;i<4;i++) [x,y]=[2*x+y,x+2*y];
  const expected = {
    'hkust-econ2103-tax-incidence':[8*(300-3*((300+20+5*8)/8)),0,'HK$'],
    'hkust-math2411-mean-interval':[208-1.96*Math.sqrt(36**2/64),2,'HK$'],
    'polyu-lgt3301-safety-stock':[Math.ceil(1.645*Math.sqrt(4*15**2))*12,0,'HK$'],
    'polyu-eie2110-loaded-divider':[100*(1-(18/2)/(1/2+1/4+1/4)/12),2,'%'],
    'cambridge-discmath-onto-assignments':[schedules,0,'ways'],
    'cambridge-introprob-repeat-attempt':[100*(6+36)/(60+120),2,'%'],
    'durham-math1071-eigenbasis':[(x+y)/6,0,'x'],
    'durham-math1597-delays':[100*72/(72+8),0,'%']
  };
  for(const [id,[answer,decimals,unit]] of Object.entries(expected)){
    const p=data.questions.find(q=>q.id===id).practice;
    assert.deepEqual([p.value,p.decimals,p.unit],[Number(answer.toFixed(decimals)),decimals,unit],id);
  }
});
