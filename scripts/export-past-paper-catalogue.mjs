// Regenerate the static catalogue with a read-only database connection.
// node scripts/export-past-paper-catalogue.mjs [--check] or --validate for offline CI.
import {readFile, writeFile, rename} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';

const output = new URL('../assets/past-papers/catalogue.json', import.meta.url);
const query = new URL('../db/past-paper-snapshot.sql', import.meta.url);

export function validateCatalogue(data) {
  const shape = (object, fields) => assert.deepEqual(Object.keys(object).sort(), fields.split(' ').sort());
  // Public source hosts must belong to the university of the linked module.
  const domains = new Map([
    ['hsuhk',['hsu.edu.hk']], ['hkust',['hkust.edu.hk']], ['polyu',['polyu.edu.hk']],
    ['cambridge',['cam.ac.uk']], ['durham',['dur.ac.uk','durham.ac.uk']]
  ]);
  const url = (value, school) => {
    const link = new URL(value);
    assert(link.protocol === 'https:' && !link.username && !link.password && !link.port
      && domains.get(school)?.some(host=>link.hostname===host || link.hostname.endsWith('.'+host)));
  };
  const text = value => assert(typeof value === 'string' && value.trim().length && !/https?:\/\/|[<>]/i.test(value));
  shape(data,'modules sources questions coverage');
  for (const a of Object.values(data)) assert(Array.isArray(a));
  const subjects = new Map();
  const fields = new Map();
  const schools = new Map();
  for (const m of data.modules) {
    shape(m,'module_code name_en name_zh slug syllabus_url institution_slug institution_en institution_zh field_slug field_en field_zh');
    assert(!subjects.has(m.slug) && m.slug === m.institution_slug + '-' + m.module_code.toLowerCase() && /^[a-z0-9-]+$/.test(m.slug));
    text(m.name_en);
    if (m.name_zh != null) text(m.name_zh);
    for (const [key,map] of [['field',fields],['institution',schools]]) {
      const slug=m[key+'_slug'];
      assert(/^[a-z0-9-]+$/.test(slug));
      const names=[m[key+'_en'],m[key+'_zh']];
      names.forEach(text);
      if(map.has(slug)) assert.deepEqual(map.get(slug),names);
      map.set(slug,names);
    }
    subjects.set(m.slug, m.institution_slug);
    url(m.syllabus_url, m.institution_slug);
  }
  const ids = new Set();
  for (const q of data.questions) {
    shape(q,'slug id topic_en topic_zh difficulty question_en question_zh method_en method_zh steps answer_en answer_zh error_en error_zh check_en check_zh practice');
    assert(subjects.has(q.slug) && !ids.has(q.id) && /^[a-z0-9-]+$/.test(q.id));
    ids.add(q.id);
    assert(['foundation', 'applied'].includes(q.difficulty));
    for (const [key,value] of Object.entries(q)) if (/_en$|_zh$/.test(key)) text(value);
    assert(Array.isArray(q.steps) && q.steps.length > 0);
    for (const step of q.steps) {
      shape(step,'en zh');
      text(step.en);
      text(step.zh);
    }
    shape(q.practice,'label_en label_zh unit decimals value');
    text(q.practice.label_en);
    text(q.practice.label_zh);
    assert(['HK$', '%', 'x', 'ways'].includes(q.practice.unit) && [0,2].includes(q.practice.decimals));
    assert(Number.isFinite(q.practice.value));
  }
  for (const s of data.sources) {
    shape(s,'id module_slug academic_year_start term title document_type source_url exam_date');
    text(s.title);
    url(s.source_url, subjects.get(s.module_slug));
    assert(subjects.has(s.module_slug) && !ids.has(s.id));
    ids.add(s.id);
  }
  for (const row of data.coverage) {
    shape(row,'module_slug academic_year_start records leads papers restricted');
    assert(subjects.has(row.module_slug));
    for (const n of [row.records, row.leads, row.papers, row.restricted]) assert(Number.isInteger(n) && n >= 0);
    assert(row.leads + row.papers + row.restricted <= row.records);
  }
  return data;
}

async function main() {
  const mode = process.argv[2];
  if (mode === '--validate') {
    validateCatalogue(JSON.parse(await readFile(output,'utf8')));
    return;
  }
  assert(mode === undefined || mode === '--check');
  const dbUrl = process.env.OTC_EXAM_CATALOGUE_DATABASE_URL;
  if (!dbUrl) throw new Error('Set OTC_EXAM_CATALOGUE_DATABASE_URL for the catalogue reader.');
  const {neon} = await import('@neondatabase/serverless');
  const rows = await neon(dbUrl).query(await readFile(query, 'utf8'), []);
  const data = validateCatalogue(rows[0].catalogue);
  if (mode === '--check') {
    assert.deepEqual(JSON.parse(await readFile(output,'utf8')),data);
    return;
  }
  const tmp = new URL(output.href + '.' + process.pid + '.tmp');
  await writeFile(tmp, JSON.stringify(data,null,2) + '\n', {flag:'wx'});
  await rename(tmp,output);
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main();
