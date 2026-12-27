const { renderCardDirectory } = require('./card-directory.cjs');
const a = require('./australia-job-search-coaching.json');
const W = '/zh/australia-job-search-coaching/#topic-4';
module.exports = () => {
  let html = require('./professional-service-page.cjs')(a);
  html = html.replace(/(<aside class="service-hero-panel">)([\s\S]*?)(<\/aside>)/, (m, o, inner, c) => o + inner.replace(/<a href="(#[^"]+)"><strong>([^<]+)<\/strong><span>[^<]*<\/span><\/a>/g, '<a href="$1" aria-label="$2"></a>') + c);
  html = html.replace('</head>', '<style id="hero-panel-plain">.service-hero-panel a::before,.service-hero-panel a::after{content:none!important;display:none!important}</style></head>');
  html = html.replace(/(<section><h2 id="topic-4">[\s\S]*?<\/p>)<div class="actions">[\s\S]*?(?=<p>相關服務：)/, '$1');
  const tabs = ['選崗位', '投履歷', '薪酬權益', '辦簽證', '委託代辦'].map(t => ({ id: t, label: t }));
  const C = (tab, title, region, desc, extra = {}) => ({ tab, title, region, desc, ...extra });
  const cards = a.cards.map(c => C(c[0], c[1], c[2], c[3], c[4] || {}));
  const dir = renderCardDirectory({
    title: '澳洲求職', subtitle: `共 ${a.cards.length} 項，分五大類：選崗位、投履歷、薪酬權益、辦簽證、委託代辦。每類之下按小標題分組。`, groups: a.groups,
    searchPlaceholder: '搜尋 專業、行業、482', groupTitle: '澳洲求職',
    tabs, tipLabel: '先說清楚', tip: '不包工作、不包擔保；收錢「包擔保」的違法，千萬別信。',
    cards
  }).replace('<main class="cd" id="directory">', '<section class="cd" id="directory">').replace('</main>', '</section>');
  const start = html.indexOf('<section><h2 id="topic-0">'), end = html.indexOf('<section><h2 id="topic-4">');
  if (start < 0 || end < 0) throw Error('topic markers changed');
  const w = a.workRights;
  const intro = `<section id="vevo" aria-labelledby="vevo-title">
    <h2 id="vevo-title">${w.heading}</h2><p>${w.lead}</p>
    <ol>${w.steps.map(([label, text]) => `<li><strong>${label}</strong>　${text}</li>`).join("")}</ol>
    <details><summary>${w.exampleTitle}</summary><p lang="en">${w.example}</p></details>
    <p class="au-note">${w.extra} <time datetime="${w.verified}">${w.verified} 核對</time></p>
  </section>`;
  const lead = `<section class="cv-intro"><h2>先看定位</h2><p>${a.intro}</p></section>`;
  const workCss = `<style id="au-work-rights">
html:root body:is(body,#otc-compact-layout) .services-hero .service-hero-layout :is(.eyebrow,h2,p,.actions,.actions a.btn,#hero-facts.hf-compact,#hero-facts.hf-compact>a,#hero-facts.hf-compact>a :is(strong,span)){font-family:inherit!important;font-size:12px!important;font-weight:400!important;line-height:1.65!important}
html:root body:is(body,#otc-compact-layout) .services-hero .service-hero-layout h1{font-family:"Noto Serif CJK TC","Noto Serif TC",serif!important;font-weight:700!important;font-size:22px!important;line-height:1.3!important}
@media(max-width:700px){html:root body:is(body,#otc-compact-layout) .services-hero .service-hero-layout :is(.eyebrow,h2,p,.actions,.actions a.btn,#hero-facts.hf-compact,#hero-facts.hf-compact>a,#hero-facts.hf-compact>a :is(strong,span)){line-height:1.5!important}}
html:root body:is(body,#otc-compact-layout) #vevo{scroll-margin-top:105px;padding:12px 0;line-height:1.6;color:#1b263d;overflow-wrap:anywhere}
html:root body:is(body,#otc-compact-layout) #vevo :is(p,ol,li,summary,a,time){font-size:13px;line-height:1.6}
html:root body:is(body,#otc-compact-layout) #vevo h2{font-size:17px;margin:0 0 6px;padding:0 0 0 9px;border:0;border-left:3px solid #b39740}
#vevo ol{padding-inline-start:1.55em;margin:8px 0}#vevo li+li{margin-top:6px}#vevo p{margin:5px 0}#vevo a{text-decoration:underline;text-underline-offset:2px;color:#164f69}#vevo details{background:#f8f6ed;padding:8px 12px;border-left:2px solid #6f8279}#vevo summary{font-weight:600;cursor:pointer}#vevo :is(summary,a):focus-visible{outline:2px solid #526780;outline-offset:2px}#vevo time{white-space:nowrap}#vevo .au-note{color:#536070}
</style>`;
  const css = `<style>#mechanical-engineer{scroll-margin-top:100px}@media(max-width:700px){html:root body:is(body,#otc-compact-layout) .services-hero h1{font-family:"Noto Serif CJK TC","Noto Serif TC",serif!important;font-size:22px!important;font-weight:700!important;line-height:1.3!important}html:root body:is(body,#otc-compact-layout) .services-hero :is(.eyebrow,h2,p,.oah-kicker,.oah-desc,.oah-links a,.hero-sub,.hf-value,.hf-count,.btn,.oah-btn),html:root body:is(body,#otc-compact-layout) .cd .cd-card :is(.ap-body,.ap-hl){font-family:inherit!important;font-size:12px!important;font-weight:400!important;line-height:1.5!important}html:root body:is(body,#otc-compact-layout) .services-hero .actions{display:flex!important;gap:4px!important;flex-wrap:wrap!important;align-items:center!important}html:root body:is(body,#otc-compact-layout) .services-hero .actions .btn{box-sizing:border-box!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;min-width:0!important;flex:0 0 auto!important;width:max-content!important;min-height:22px!important;height:22px!important;padding:0 5px!important;margin:0!important;white-space:nowrap!important}html:root body:is(body,#otc-compact-layout) .services-hero a:focus-visible{outline:2px solid #fff!important;outline-offset:1px!important}html:root body:is(body,#otc-compact-layout) .services-hero #hero-facts.hf-compact{display:flex!important;flex-wrap:wrap!important;gap:4px!important;min-width:0!important}html:root body:is(body,#otc-compact-layout) .services-hero #hero-facts.hf-compact>a{display:inline-flex!important;align-items:center!important;justify-content:center!important;flex:0 0 auto!important;width:max-content!important;min-width:0!important;height:22px!important;min-height:22px!important;box-sizing:border-box!important;padding:0 5px!important;white-space:nowrap!important}html:root body:is(body,#otc-compact-layout) .services-hero #hero-facts.hf-compact :is(.hf-value,.hf-count){font-family:inherit!important;font-weight:400!important;font-size:12px!important;line-height:1.5!important}html:root body:is(body,#otc-compact-layout) .services-hero #hero-facts.hf-compact .hf-note{display:none!important}}html body .cd input.cd-search{width:220px!important;max-width:100%;flex:0 0 auto!important;height:30px;padding:4px 8px;font-size:12px}html body .cd input.cd-search:focus{font-size:16px}html body .cd input.cd-search::placeholder{font-size:12px}.cd .cd-fee-table{overflow-x:auto}.cd .cd-fee-table .btn{white-space:nowrap!important;padding:8px;min-width:3.5em}.cd .cd-fee-table caption{text-align:left;font-weight:700;margin-bottom:8px}.cd .cd-fee-table td:nth-child(2),.cd .cd-fee-table td:last-child{white-space:nowrap}</style>`;
  const graybar = '<style id="cd-graybar">/* 官方說明｜詳情 灰條（2026-11-28 規則） */\nhtml body .cd .cd-btns{display:flex;flex-wrap:nowrap;gap:0;margin-top:auto;background:#e1e4e8;border:1px solid #c8ced6;border-radius:5px;overflow:hidden}\nhtml body .cd .cd-btns .cd-p,html body .cd .cd-btns .cd-p:visited,html body .cd .cd-btns .cd-s,html body .cd .cd-btns .cd-s:visited,html body .cd .cd-btns .cdx-btn{display:flex;align-items:center;justify-content:center;flex:1 1 0;min-width:0;background:transparent;color:#364152;border:0;border-radius:0;box-shadow:none;padding:7px 5px;min-height:36px;font:inherit;font-size:12px;line-height:1.4;text-decoration:none;white-space:nowrap}\nhtml body .cd .cd-btns>*+*{border-left:1px solid #c8ced6!important}\nhtml body .cd .cd-btns .cd-p:hover,html body .cd .cd-btns .cd-s:hover{background:#d5dae0;color:#1b263d}\nhtml body .cd .cd-btns .cdx-btn{background:#4b5563;color:#fff;cursor:pointer}\nhtml body .cd .cd-btns .cdx-btn:hover{background:#374151;color:#fff}\nhtml body .cd .cd-btns a:focus-visible,html body .cd .cd-btns button:focus-visible{outline:2px solid #526780;outline-offset:-2px}\n</style>';
  const dir2 = dir.replace(/<div class="cd-top"><span class="cd-region">[^<]*<\/span><\/div>\s*<h3>([^<]*)<\/h3>(\s*<div class="cd-desc">)<p class="ap-top">([\s\S]*?)<\/p><p class="ap-en">([^<]*)<\/p>/g, (m, t, mid, top, en) => `<div class="cd-top ap-head">${top}</div>\n<h3>${t} <span class="ap-en">${en}</span></h3>${mid}`);
  const S = require('./card-page-styles.cjs');
  return (html.slice(0, start) + lead + dir2 + intro + html.slice(end)).replace("</head>", css + graybar + S.apcss + S.rulecss + workCss + "</head>").replace('留學申請 · 專業陪跑','留學申請 · 專業代辦');
};
