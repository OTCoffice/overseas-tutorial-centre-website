// node --test tests/masters-navigation.test.cjs
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const facts = require('../content/hero-facts.json');
const { labels } = require('../content/masters-directory.cjs');
const pages = [
  'korea-masters-service','japan-graduate-service','us-masters-application','uk-university-application',
  'taiwan-masters','hong-kong-research-degree-application','ireland-masters','hong-kong-taught-masters',
  'masters-country-planning','affordable-small-country-masters','middle-east-masters','affordable-france-public-masters',
  'korea-arts-management','taiwan-communication-masters','italy-media-masters','hong-kong-maritime-logistics-masters',
  'japan-it','us-masters-school-selection'
];
function inventory(html) {
  return [...html.matchAll(/<article class="cd-card[^"]*"[^>]*data-tab="([^"]+)" data-sec="([^"]+)"[^>]*>/g)]
    .map(([tag,tab,group]) => ({tab,group,id:tag.match(/ id="([^"]+)"/)?.[1]}));
}
for (const name of pages) test(name, () => {
  const p = require('../content/'+name+'.json');
  const file = path.join(__dirname, '..', p.path, 'index.html');
  const html = fs.readFileSync(file, 'utf8');
  const source = name === 'italy-media-masters'
    ? require('../content/masters-directory.cjs').renderMastersDirectory(require('../content/masters-specialties.cjs')(name,p.directory))
    : require('../content/'+name+'.cjs')();
  const cards = inventory(html);
  assert.deepEqual(cards,inventory(source),'regenerate the directory');
  assert.equal(html.match(/id="directory"/g)?.length,1);
  assert.equal(html.match(/class="page-utility-bar"/g)?.length,1);
  const buttons = [...html.matchAll(/<button [^>]*class="cd-tab[^"]*"[^>]*>([^<]+)<\/button>/g)].map(m=>m[1]);
  assert.deepEqual(buttons,['全部',...labels]);
  const hero = [...html.matchAll(/<a [^>]*data-cd-tab="([^"]+)"/g)].map(m=>m[1]);
  assert.deepEqual(hero,labels);
  const settings=facts[p.path] || facts[p.path.slice(0,-1)];
  for (const [i,tab] of labels.entries()) {
    const rows=cards.filter(c=>c.tab===tab);
    assert.ok(rows.length,tab);
    assert.equal(settings[i].tab,tab);
    assert.equal(settings[i].count,rows.length+' 項');
  }
  if (name==='korea-masters-service') {
    const marketing=cards.filter(c=>c.group==='sky');
    assert.equal(marketing.length,3);
    assert.ok(marketing.every(c=>c.tab==='學科規劃'));
    assert.ok(marketing.some(c=>c.id==='sky-marketing'));
    assert.ok(['行銷','傳媒','商管','設計','教育','理工','美容'].every(t=>html.includes('>'+t+'碩士</button>')));
    assert.ok(cards.filter(c=>['seoul','national'].includes(c.group)).every(c=>c.tab==='院校比較'));
  }
});
