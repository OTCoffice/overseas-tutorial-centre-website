const { renderCardDirectory } = require('./card-directory.cjs');
const a = require('./north-america-university-esl.json');
const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');

function summerCard([tab, title, region, desc, extra = {}]) {
  const base = { tab, title, region, desc, ...extra };
  const v = extra.summer;
  if (!v) return base; // UIUC has a separate budget breakdown. The advice cards also keep their own markup.
  const { id, en, alias, qs, status } = extra;
  const labels = { dated: '已列日期', pending: '班期待確認', closed: '暑期不開班' };
  const fields = [['term','班期'],['tuition','學費'],['housing','住宿'],['age','年齡'],['deadline','報名截止']];
  if (!labels[status] || !v.sources?.length || !v.program || !v.note || fields.some(([key]) => !v[key])) {
    throw new Error('Incomplete summer entry: ' + id);
  }
  const facts = fields.map(([key,label]) => `<dt>${label}</dt><dd${key === 'tuition' ? ' class="ap-fee"' : ''}>${esc(v[key])}</dd>`).join('');
  const links = v.sources.map(([name, url]) => {
    if (new URL(url).protocol !== 'https:') throw Error('Invalid source: ' + id);
    return `<li><a href="${esc(url)}" target="_blank" rel="noopener">${esc(name)}</a></li>`;
  }).join('');
  const names = `<p class="esl-names" lang="en">${esc(en)} · ${esc(alias)}</p><p class="esl-program" lang="en">${esc(v.program)}</p>`;
  return {
    ...base, badge: labels[status],
    desc: `${names}<div class="ap-g"><dl>${facts}</dl></div>`,
    primary: { label: '官方說明', href: v.sources[0][1] },
    more: `<p class="cd-source">中文摘要 · ${esc(a.updated)} 核對${qs ? ' · ' + esc(qs) : ''}</p>${names}<p>${esc(v.note)}</p><strong>資料來源</strong><ul>${links}</ul>`
  };
}

function summerDirectory(){
  const root = document.getElementById('directory');
  const list = selector => Array.from(root.querySelectorAll(selector));
  const tabs = list('.cd-tab');
  const cards = list('.cd-card');
  const headings = list('.cd-sec');
  const search = root.querySelector('.cd-search');
  const status = root.querySelector('#esl-status');
  const empty = root.querySelector('.cd-empty');
  const count = root.querySelector('.cd-count');
  const tabName = '申請要點';
  let area = 'all';
  function update() {
    const key = search.value.trim().toLowerCase();
    const groups = new Map();
    let total = 0;
    status.disabled = area === tabName;
    for (const button of tabs) {
      const selected = button.dataset.tab === area;
      button.classList.toggle('on', selected);
      button.setAttribute('aria-pressed', String(selected));
    }
    for (const c of cards) {
      const {tab, sec, summer} = c.dataset;
      const regionMatches = area === 'all' ? tab !== tabName : tab === area;
      const termMatches = status.disabled || status.value === 'all' ||
        (status.value === 'current' ? (summer !== 'closed' || key !== '') : status.value === summer);
      const match = regionMatches && termMatches && (!key || c.textContent.toLowerCase().includes(key));
      c.style.display = match ? '' : 'none';
      if (match) {
        total++;
        groups.set(sec, (groups.get(sec) || 0) + 1);
      }
    }
    for (const h of headings) {
      const n = groups.get(h.dataset.sec) || 0;
      h.style.display = n ? '' : 'none';
      h.querySelector('em').textContent = n + ' 項';
    }
    empty.style.display = total ? 'none' : 'block';
    count.textContent = String(total);
  }
  function reset() {
    area = 'all';
    search.value = '';
    status.value = 'current';
  }
  function reveal() {
    const target = document.getElementById(location.hash.slice(1));
    if (target && root.contains(target) && target !== root) {
      const card = target.closest('.cd-card');
      reset();
      if (card?.dataset.summer === 'closed') status.value = 'all';
      if (card?.dataset.tab === tabName || ['visa','pick'].includes(target.dataset.sec)) area = tabName;
      update();
      target.scrollIntoView({block:'start'});
    } else {
      update();
    }
  }
  for (const b of tabs) b.addEventListener('click', () => {
    if (area === tabName || b.dataset.tab === tabName) search.value = '';
    area = b.dataset.tab;
    update();
  });
  root.querySelector('#esl-reset').addEventListener('click', () => { reset(); update(); });
  search.addEventListener('input',update);
  status.addEventListener('change',update);
  window.addEventListener('hashchange',reveal);
  // Hero links call the matching tab, so begin a new regional search.
  document.getElementById('hero-facts')?.addEventListener('click', e => {
    const link = e.target.closest('a[data-cd-tab]');
    if (!link) return;
    reset();
    // The regional hero totals include closed programs. The directory initially omits them.
    if (link.dataset.cdTab !== tabName) status.value = 'all';
  },true);
  reveal();
}

function withSummerFilters(html, cards) {
  const byId = new Map(cards.filter(c => c.status).map(c => [c.id, c.status]));
  const n = status => cards.filter(c => c.status === status).length;
  const controls = `<div class="esl-tools"><label for="esl-status">2027 暑期</label>
<select id="esl-status">
<option value="current">開班及待確認</option>
<option value="dated">已列日期（${n('dated')}）</option>
<option value="pending">班期待確認（${n('pending')}）</option>
<option value="closed">暑期不開班（${n('closed')}）</option>
<option value="all">全部紀錄（${byId.size}）</option>
</select><button id="esl-reset" type="button">清除篩選</button></div>`;
  // Replace only the shared directory's inline filter. Keep its detail dialog and controls.
  const inline = /<\/section><script>[\s\S]*?<\/script>/;
  if (!inline.test(html)) throw new Error('Directory script moved');
  return html.replace(/<article class="cd-card"[^>]* id="([^"]+)">/g, (tag, id) =>
      byId.has(id) ? tag.slice(0,-1) + ` data-summer="${byId.get(id)}">` : tag)
    .replace('data-tab="all">全部</button>', 'data-tab="all">全部地區</button>')
    .replace('<div class="cd-tip">', () => controls + '<div class="cd-tip">')
    .replace('class="cd-count"', 'class="cd-count" aria-live="polite"')
    .replace(inline, () => `</section><script>(${summerDirectory.toString()})();</script>`);
}

module.exports = () => {
  let html = require('./professional-service-page.cjs')(a);
  html = html.replace('<a class="page-parent-link" href="/zh/services/">', '<a class="page-parent-link" href="/zh/language-school-alliance/">');
  html = html.replace('<nav aria-label="麵包屑"><a href="/zh/services/">服務總覽</a> / 大學語校</nav>', '<nav aria-label="麵包屑"><a href="/zh/language-school-alliance/">語校聯盟</a> / 大學語校</nav>');
  const tabs = a.dir.tabs.map(t => ({ id: t, label: t }));
  const cards = a.cards.map(summerCard);
  const dir = renderCardDirectory({
    title: a.dir.title, subtitle: a.dir.subtitle,
    searchPlaceholder: a.dir.search, groupTitle: a.dir.group || '專業與要點', groups: a.groups,
    tabs, tipLabel: '查閱提醒', tip: a.dir.tip,
    cards
  }).replace('<main class="cd" id="directory">', '<section class="cd" id="directory">').replace('</main>', '</section>');
  const start = html.indexOf('<section><h2 id="topic-0">'), end = html.indexOf('<section><h2 id="topic-4">');
  if (start < 0 || end < 0) throw Error('topic markers changed');
  const intro = `<section class="cv-intro"><h2>暑假能趕上哪一期？</h2><p>${a.intro}</p></section>`;
  const css = `<style>.cd .cd-fee-table{overflow-x:auto}.cd .cd-fee-table .btn{white-space:nowrap!important;padding:8px;min-width:3.5em}.cd .cd-fee-table caption{text-align:left;font-weight:700;margin-bottom:8px}.cd .cd-fee-table td:nth-child(2),.cd .cd-fee-table td:last-child{white-space:nowrap}</style>`;
  const graybar = '<style id="cd-graybar">/* 官方說明｜詳情 灰條（2026-11-28 規則） */\nhtml body .cd .cd-btns{display:flex;flex-wrap:nowrap;gap:0;margin-top:auto;background:#e1e4e8;border:1px solid #c8ced6;border-radius:5px;overflow:hidden}\nhtml body .cd .cd-btns .cd-p,html body .cd .cd-btns .cd-p:visited,html body .cd .cd-btns .cd-s,html body .cd .cd-btns .cd-s:visited,html body .cd .cd-btns .cdx-btn{display:flex;align-items:center;justify-content:center;flex:1 1 0;min-width:0;background:transparent;color:#364152;border:0;border-radius:0;box-shadow:none;padding:7px 5px;min-height:36px;font:inherit;font-size:12px;line-height:1.4;text-decoration:none;white-space:nowrap}\nhtml body .cd .cd-btns>*+*{border-left:1px solid #c8ced6!important}\nhtml body .cd .cd-btns .cd-p:hover,html body .cd .cd-btns .cd-s:hover{background:#d5dae0;color:#1b263d}\nhtml body .cd .cd-btns .cdx-btn{background:#4b5563;color:#fff;cursor:pointer}\nhtml body .cd .cd-btns .cdx-btn:hover{background:#374151;color:#fff}\nhtml body .cd .cd-btns a:focus-visible,html body .cd .cd-btns button:focus-visible{outline:2px solid #526780;outline-offset:-2px}\n</style>';
  const dir2 = withSummerFilters(dir, cards).replace(/<div class="cd-top"><span class="cd-region">[^<]*<\/span><\/div>\s*<h3>([^<]*)<\/h3>(\s*<div class="cd-desc">)<p class="ap-top">([\s\S]*?)<\/p><p class="ap-en">([^<]*)<\/p>/g, (m, t, mid, top, en) => `<div class="cd-top ap-head">${top}</div>\n<h3>${t} <span class="ap-en">${en}</span></h3>${mid}`);
  const apcss = require('./card-page-styles.cjs').apcss;
  const pageStyles = `<style id="na-esl-mobile">
#directory,#directory .cd-sec{scroll-margin-top:108px}
#directory .cd-card:target{border-top-color:#ae9340;box-shadow:0 0 0 1px #ae9340}
#directory .cd-card,#directory .cd-desc,#directory .ap-g dd,.cdx-dlg .cdx-b{min-width:0;overflow-wrap:anywhere}
#directory .cd-card[data-summer] .cd-desc{display:block!important;overflow:visible!important;max-height:none!important;-webkit-line-clamp:unset!important}
#directory .cd-card .cd-badge{background:#e4f0e9;color:#225241;font-weight:700;flex:none}
#directory [data-summer="pending"] .cd-badge{background:#faf1d9;color:#70511a}
#directory [data-summer="closed"] .cd-badge{background:#f3e5e6;color:#74333a}
#directory [data-summer="closed"]{border-top-color:#74333a}
#directory .cd-region{color:#5a6272;line-height:1.5}
.cdx-dlg .cdx-in .cdx-r{display:block;margin-right:34px;overflow-wrap:anywhere;line-height:1.5}
html:root body:is(body,#otc-compact-layout) #directory .cd-card[data-summer] h3{margin:0!important;line-height:1.45!important}
#directory .esl-names,#directory .esl-program,.cdx-dlg .esl-names,.cdx-dlg .esl-program{font:400 12px/1.45 Georgia,serif!important;margin:0 0 2px!important;color:#505a6d}
#directory .esl-program,.cdx-dlg .esl-program{font-weight:700!important;color:#74333a}
#directory .ap-g dl{grid-template-columns:auto minmax(0,1fr);row-gap:5px}
#directory .ap-g dt{color:#505a6d}
#directory .esl-tools{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-bottom:12px;color:#1b263d;font-weight:700}
#directory .esl-tools :is(button,select){box-sizing:border-box;width:auto;min-width:0;max-width:100%;border:1px solid #cfc6b2;background:#fff;color:#1b263d;cursor:pointer;font:inherit;font-size:12px;line-height:1.45;border-radius:6px;padding:5px 8px;min-height:32px}
#directory .esl-tools select:disabled{opacity:.6;cursor:default}
#directory .esl-tools button:hover{background:#f7f5ef}
#directory :is(button,select,input):focus-visible{outline:2px solid #74333a;outline-offset:2px}
@media(max-width:600px){#directory .esl-tools{gap:4px}#directory .esl-tools :is(button,select){padding:4px 5px}#directory .cd-grid{grid-template-columns:minmax(0,1fr)!important}#directory .cd-grid>.cd-card{grid-column:1/-1!important}}
#uiuc{scroll-margin-top:108px}
#topic-7:target,#topic-7:has(#uiuc:target){border-top-color:#ae9340;box-shadow:0 0 0 1px #ae9340}
#topic-7 .ap-g dd{min-width:0;overflow-wrap:anywhere}
html body.professional-page #directory input.cd-search{width:220px!important;min-width:0!important;max-width:100%!important;box-sizing:border-box!important;height:30px!important;min-height:0!important;padding:4px 8px!important;font-size:12px!important}
#directory input.cd-search::placeholder{font-size:12px}
html body.professional-page #directory input.cd-search:focus{font-size:16px!important}
html:root body.professional-page:is(body,#otc-compact-layout) .page-hero.services-hero h1{font:700 22px/1.25 "Noto Serif TC","Noto Serif CJK TC","Songti TC",serif!important}
html:root body.professional-page:is(body,#otc-compact-layout) .page-hero.services-hero :is(.eyebrow,h2,p,.actions .btn,#hero-facts a,#hero-facts .hf-value,#hero-facts .hf-count,#hero-facts .hf-note){font:400 12px/21px "Tiempos Text",Tiempos,Georgia,"Times New Roman","PingFang TC","PingFang SC","Microsoft JhengHei","Microsoft YaHei","Noto Sans TC","Noto Sans SC",serif!important}
@media(max-width:700px){
  html:root body.professional-page:is(body,#otc-compact-layout) .page-hero.services-hero :is(.actions,#hero-facts.service-hero-panel){display:flex!important;flex-flow:row wrap!important;gap:4px!important;justify-content:flex-start!important;align-items:center!important;width:100%!important;min-width:0!important}
  html:root body.professional-page:is(body,#otc-compact-layout) .page-hero.services-hero :is(.actions a.btn,#hero-facts.service-hero-panel>a){display:inline-flex!important;flex:none!important;align-items:center!important;justify-content:center!important;box-sizing:border-box!important;min-width:0!important;width:max-content!important;height:22px!important;min-height:0!important;margin:0!important;padding:0 5px!important;white-space:nowrap!important;letter-spacing:0!important}
  html:root body.professional-page:is(body,#otc-compact-layout) .page-hero.services-hero #hero-facts.service-hero-panel>a::before{top:50%!important;transform:translateY(-50%)!important}
  html:root body.professional-page:is(body,#otc-compact-layout) .page-hero.services-hero #hero-facts :is(.hf-note,.hf-more){display:none!important}
  .services-hero a:focus-visible{outline:2px solid #ffda85!important;outline-offset:1px}
}
</style>`;
  return (html.slice(0, start) + intro + dir2 + html.slice(end).replace('id="topic-4"', 'id="consultation-materials"')).replace("</head>", css + graybar + apcss + pageStyles + "</head>");
};
