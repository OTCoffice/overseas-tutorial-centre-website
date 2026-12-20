// 香港及愛爾蘭的課程保留院校資料、官方來源和詳情範本，導覽與其他國別頁共用。
const { pageShell } = require('../site');
const { renderMastersDirectory } = require('./masters-directory.cjs');
const { css, graybar } = require('./card-page-styles.cjs');

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const link = (url, text) => `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(text)}</a>`;
const rows = xs => xs.map(([k,v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('');

const styles = `<style>
.hk-tpg-page .cd-card{min-width:0;overflow-wrap:anywhere}
.hk-tpg-page .cd-card[data-subject]{padding:10px;gap:3px;background:white;border-color:#d8dee4}
.hk-tpg-page .cd-card h3{font-size:15px;line-height:21px;color:#192f4a;margin:0}
.hk-tpg-page .hk-en{font:12px/16px Arial,sans-serif;color:#616f82}
.hk-tpg-page .cd-badge{color:#76352d;background:#f7eee8;font-size:11px}
.hk-tpg-page .cd-region{font-size:11px}
.hk-tpg-page .hk-focus{margin:2px 0;padding:4px 7px;background:#faf7ee;border-left:2px solid #ad9043;font:12px/18px Arial,sans-serif;min-height:44px;color:#32465b}
.hk-tpg-page article .em-facts{min-height:69px}
.hk-tpg-page .em-facts{margin:0 0 3px;font:12px/18px Arial,sans-serif}
.hk-tpg-page .em-facts>div{display:flex;gap:7px;padding:2px 0;border-bottom:1px solid #edf0f3}
.hk-tpg-page .em-facts dt{flex:0 0 24px;color:#656e7d}
.hk-tpg-page .em-facts dd{margin:0;color:#263a50;overflow-wrap:anywhere}
.hk-tpg-page .cd-source{font-size:12px;color:#647080}
.hk-tpg-page .cdx-b h4{font-size:14px;margin:12px 0 4px}
.hk-tpg-page .cdx-links,.hk-tpg-page .cdx-c{display:none}
.hk-tpg-page [hidden]{display:none!important}
</style>`;

function renderProgrammePage(a, { hero, searchPlaceholder, footer, card, sections }) {
  const programmes = new Map(a.programmes.map(p => [p.id, p]));
  const guides = new Map(a.guide.map(g => [g.id, g]));
  const groups = [], cards = [];
  for (const [tab, id, label, desc, entries, anchor] of sections) {
    groups.push({ id, label, desc, anchor });
    for (const entry of entries) {
      const key = typeof entry === 'string' ? entry : entry.id;
      let item;
      if (programmes.has(key)) {
        item = { id: key, html: card(programmes.get(key)) };
        programmes.delete(key);
      } else if (guides.has(key)) {
        item = guides.get(key);
        guides.delete(key);
      } else if (typeof entry === 'object') {
        item = entry;
      } else {
        throw Error(`${a.path} 未知或重複項目 ${key}`);
      }
      cards.push({ region: label, ...item, tab, group: id });
    }
  }
  const missing = [...programmes.keys(), ...guides.keys()];
  if (missing.length) throw Error(`${a.path} 未分類項目 ${missing.join(', ')}`);
  const directory = renderMastersDirectory({ title: a.name, searchPlaceholder, groups, cards, footer });
  return pageShell({
    title: a.titleZh, current: 'services', bodyClass: 'hk-tpg-page', lang: 'zh-Hant', locale: 'zh',
    path: a.path, description: a.summaryZh, image: a.shareImageZh + '?' + a.socialImageVersion,
    imageWidth: a.socialImageWidth, imageHeight: a.socialImageHeight, imageAlt: a.name,
    body: hero + directory + styles,
  }).replace('</head>', '<link rel="stylesheet" href="/assets/recent-hero.css?v=20261213a">' + css + graybar + '</head>');
}

// 院校分組直接使用原始課程清單，保留原有 #section-* 連結。
function school(a, subject, name, desc) {
  const ids = a.programmes.filter(p => p.subject === subject).map(p => p.id);
  return ['院校比較', subject, name, desc, ids, 'section-' + subject];
}

function topic(id, title, text, target, label) {
  return { id, title, desc: `<p>${text}</p>`, primary: target ? {href: '#' + target, label} : undefined };
}

module.exports = { renderProgrammePage, school, topic, esc, link, rows };
