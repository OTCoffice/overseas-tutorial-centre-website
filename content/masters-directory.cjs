// Shared navigation for master's application guides. A subject or a set of
// universities is a group within a category, never a new primary tab.
const { renderCardDirectory, renderCard } = require('./card-directory.cjs');
const labels = ['申請概覽','學科規劃','院校比較','入學要求','材料時程','費用資助','簽證行前','申請服務'];
const tabs = labels.map(label => ({ id: label, label }));
const esc = s => String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const version = '20261220a';
function renderMastersDirectory(d) {
  const index = new Map(d.groups.map(g => [g.id, {...g, items: []}]));
  if (index.size !== d.groups.length) throw Error(d.title + ' 重複分組');
  for (const c of d.cards) {
    const g = index.get(c.group);
    if (!g || !labels.includes(c.tab) || (g.tab && g.tab !== c.tab)) throw Error(d.title + ' 未正確分類 ' + (c.title || c.id));
    g.tab = c.tab;
    g.items.push(c);
  }
  const groups = [], controls = [];
  for (const tab of labels) {
    const sections = [...index.values()].filter(g => g.tab === tab);
    if (!sections.length) throw Error(d.title + ' 缺少 ' + tab);
    groups.push(...sections);
    if (sections.length === 1) continue;
    const all = tab === '學科規劃' ? '全部學科' : tab === '院校比較' ? '全部院校' : '全部項目';
    controls.push(`<div class="ms-options" data-category="${tab}" role="group" aria-label="${tab}細項" hidden><button type="button" data-group="" aria-pressed="true">${all}</button>` +
      sections.map(g => `<button type="button" data-group="${esc(g.id)}" aria-pressed="false">${esc(g.label)}</button>`).join('') + '</div>');
  }
  const afterBar = `<div id="masters-filter">${controls.join('')}</div>\n`;
  const script = `<script src="/assets/masters-directory.js?v=${version}" defer></script><script src="/assets/cd-detail.js?v=20261226c" defer></script>`;
  function render(c) {
    if (!c.html) return renderCard(c);
    return c.html.replace(/<article class="cd-card([^"]*)"/, (_, more) => `<article class="cd-card${more}" data-tab="${esc(c.tab)}" data-sec="${esc(c.group)}"`);
  }
  const directory = renderCardDirectory({...d,tabs,groups,groupTitle:'全部項目'}, { afterBar, script, render });
  return `<link rel="stylesheet" href="/assets/masters-directory.css?v=${version}">\n` +
    directory.replace('<div class="cd-bar">','<div class="cd-bar" role="group" aria-label="申請分類">')
      .replace('<div class="cd-grouphead">全部項目','<div class="cd-grouphead" role="status"><strong>全部項目</strong>');
}
module.exports = { renderMastersDirectory, labels };
