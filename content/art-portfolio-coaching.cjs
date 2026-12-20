const { renderCardDirectory } = require('./card-directory.cjs');
const a = require('./art-portfolio-coaching.json');
const transition = require('./art-portfolio-transition.cjs');
const shStyles = `<style id="sh-portfolio-css">
#sheridan{scroll-margin-top:86px;max-width:1120px;margin:12px auto 18px;padding:0 20px;color:#1b263d}
#sheridan h2{margin:0 0 6px;padding-left:10px;border-left:4px solid #74333a;font-size:20px}
#sheridan .sh-source{color:#665944;font-size:12px;margin:0 0 10px}
#sheridan .sh-case{display:grid;grid-template-columns:1.6fr 1fr;gap:16px;align-items:center;border:1px solid #ded3c4;background:#fff;border-radius:6px;padding:12px}
#sheridan figure{padding:0;margin:0;max-width:none}
#sheridan svg{display:block;width:100%;height:auto}
#sheridan figcaption{display:grid;grid-template-columns:repeat(3,1fr);margin:6px 0 0;color:#74333a;text-align:center;font-weight:700;font-size:12px}
#sheridan h3{font-size:16px;color:#142033;margin:0 0 4px;line-height:1.4}
#sheridan p{margin:0;font-size:14px;line-height:1.65}
#sheridan .sh-programs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:10px 0}
#sheridan .sh-item{background:#fdfbf7;display:flex;flex-direction:column;padding:12px;border-radius:6px;border:1px solid #e4dcc8}
#sheridan .sh-item h3 span{font-family:Georgia,serif;color:#765527;font-size:14px}
#sheridan .sh-item>p{margin-bottom:10px}
#sheridan .sh-more{position:relative;margin-top:auto}
#sheridan .sh-more a,#sheridan .sh-more summary{font:inherit;font-size:12px;font-weight:600;line-height:1.3;box-sizing:border-box;white-space:nowrap;display:flex;justify-content:center;align-items:center;width:50%;height:36px;min-height:36px;padding:0;border:1px solid #c8ced6;cursor:pointer;list-style:none;text-decoration:none}
#sheridan .sh-more a{position:absolute;left:0;top:0;background:#e1e4e8;color:#364152;border-radius:5px 0 0 5px}
#sheridan .sh-more a:hover{background:#d5dae0}
#sheridan .sh-more summary{background:#4b5563;color:white;border-left:0;margin-left:50%;border-radius:0 5px 5px 0}
#sheridan .sh-more summary::-webkit-details-marker{display:none}
#sheridan .sh-more summary:hover{background:#374151}
#sheridan .sh-more summary::after{content:"＋";margin-left:5px}
#sheridan .sh-more details[open] summary::after{content:"−"}
#sheridan details{margin:0;border:0;padding:0;background:transparent;box-shadow:none}
#sheridan details p{font-size:13px;margin-top:8px}
#sheridan a:focus-visible,#sheridan summary:focus-visible{outline:3px solid #b88a3b;outline-offset:1px}
@media(max-width:960px){#sheridan .sh-case{grid-template-columns:1fr;gap:10px}#sheridan .sh-programs{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:700px){#sheridan{padding:0 12px}#sheridan h2{font-size:17px}#sheridan h3{font-size:15px}#sheridan .sh-case,#sheridan .sh-item{padding:10px}#sheridan .sh-programs{grid-template-columns:1fr;gap:8px}
html:root body:is(body,#otc-compact-layout) .services-hero .service-hero-layout>div :is(p,h2,.eyebrow,.btn),html:root body:is(body,#otc-compact-layout) .services-hero #hero-facts.hf-compact>a :is(.hf-value,.hf-count),html:root body:is(body,#otc-compact-layout) #sheridan p,html:root body:is(body,#otc-compact-layout) .cd .cd-card .cd-desc p.ap-hl{font-family:"Noto Sans TC",sans-serif!important;font-size:12px!important;font-weight:400!important;line-height:1.5!important;letter-spacing:0!important}
html:root body:is(body,#otc-compact-layout) .services-hero .service-hero-layout h1{font:700 22px/1.28 "Noto Serif TC","Noto Serif CJK TC",serif!important}
html:root body:is(body,#otc-compact-layout) .services-hero .service-hero-layout .actions,html:root body:is(body,#otc-compact-layout) .services-hero #hero-facts.hf-compact:has(>a:nth-child(5)){display:flex!important;flex-flow:row wrap!important;gap:4px!important;align-items:center!important;justify-content:flex-start!important}
html:root body:is(body,#otc-compact-layout) .services-hero .service-hero-layout .actions a.btn,html:root body:is(body,#otc-compact-layout) .services-hero #hero-facts.hf-compact:has(>a:nth-child(5))>a{display:inline-flex!important;box-sizing:border-box!important;align-items:center!important;justify-content:center!important;flex:0 0 auto!important;white-space:nowrap!important;width:max-content!important;min-width:0!important;height:22px!important;min-height:22px!important;max-height:22px!important;padding:0 5px!important;margin:0!important;gap:0!important}
html:root body:is(body,#otc-compact-layout) .services-hero #hero-facts.hf-compact>a :is(.hf-value,.hf-count){display:inline!important;margin:0!important;padding:0!important}
html:root body:is(body,#otc-compact-layout) .services-hero #hero-facts.hf-compact>a :is(.hf-note,.hf-more),html:root body:is(body,#otc-compact-layout) .services-hero #hero-facts.hf-compact>a::before{display:none!important}
html:root body:is(body,#otc-compact-layout) .cd .cd-bar .cd-search{min-width:0!important}
}
</style>`;
const shSection = `<section id="sheridan" aria-labelledby="sh-heading">
<h2 id="sh-heading">謝爾丹學院 Sheridan College｜作品集</h2>
<p class="sh-source">加拿大學士班 · 動畫與插畫 2027–28 參考指南 · 核對日期 ${a.sheridan.date}</p>
<div class="sh-case">
<figure><svg viewBox="0 0 660 148" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="三幅構圖示意。左圖觀察傘骨，中圖雨傘與站牌重疊，右圖錯開兩者，讓傘面傾斜表達風向。">
<defs>
 <g id="sh-umbrella" stroke="#263D51" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M0 -4V88q0 18-13 13-5-2-5-8"/><path d="M-65 45 Q-58 2 0 0 Q52 -2 65 45 Q43 33 29 45 Q0 32 -28 45 Q-47 34 -65 45Z" fill="currentColor"/><path d="M-28 45Q-25 9 0 0Q26 11 29 45M0 0V39"/></g>
 <g id="sh-stop" stroke="#354E64" stroke-width="2"><path d="M0 0V92"/><rect x="-13" y="0" width="26" height="34" rx="3" fill="#f7f1df"/><path d="M-8 16H8M-8 21H8M-8 26H3"/><path d="M-9 8H9" stroke-width="6" stroke="#a44c3a"/></g>
 <g id="sh-rain" fill="none" stroke="#678299" stroke-width="1.4" opacity=".7"><path d="M20 20l-5 9M42 12l-7 12M33 42l-8 12M123 16l-5 9M117 35l-7 12M82 11l-9 15M163 12l-5 8M190 13l-11 18M197 47l-8 12M168 47l-14 22M179 85l-7 10M200 91l-10 14M32 84l-7 13M59 96l-7 10M134 84l-8 13M95 82l-5 9"/><path d="M13 116H198M20 122h66M93 127h37M150 122h40M44 132h33"/></g>
</defs>
<rect width="212" height="148" rx="3" fill="#f6f2e9"/><g stroke="#b5ac9a" fill="none" stroke-dasharray="4 4"><ellipse cx="105" cy="66" rx="85" ry="22"/><path d="M13 64H201M106 11V139M47 17L164 91M58 95L143 18"/></g><use href="#sh-umbrella" transform="translate(105 21) scale(1.13)" color="none"/>
<g transform="translate(224)"><rect width="212" height="148" rx="3" fill="#e6e9e6"/><use href="#sh-rain"/><use href="#sh-stop" transform="translate(109 24)"/><use href="#sh-umbrella" transform="translate(103 25) scale(.9)" color="#f0e7ce"/></g>
<g transform="translate(448)"><rect width="212" height="148" rx="3" fill="#dce8ec"/><use href="#sh-rain"/><use href="#sh-stop" transform="translate(166 24)"/><use href="#sh-umbrella" transform="translate(87 24) rotate(19) scale(.92)" color="#b75039"/></g>
</svg>
<figcaption><span>01 觀察傘骨</span><span>02 試排構圖</span><span>03 調整視角</span></figcaption>
</figure>
<div><h3>過程頁練習｜雨天等公車</h3>
<p>怎麼畫出風有多大？先畫傘骨和弧線，再試兩張小稿。第一版的雨傘擋住站牌。第二版把傘移向左邊，讓傘面傾斜，雨絲也跟著偏。遮住文字，請朋友猜猜風從哪邊吹。</p>
</div></div>
<p class="sh-source">OTC 練習示意，僅供理解構圖和修改過程。這是自擬練習，請勿當成校方考題、錄取範本或繳交素材。</p>
<div class="sh-programs">${a.sheridan.schools.map(s=>`<div class="sh-item"><h3>${s.title} <span lang="en">${s.name}</span></h3><p>${s.summary}</p><div class="sh-more"><a href="${s.url}" target="_blank" rel="noopener noreferrer" aria-label="${s.title}官方說明（新視窗）">官方說明</a><details><summary aria-label="${s.title}詳情">詳情</summary><p>${s.details}</p></details></div></div>`).join('')}</div>
<p>動畫與插畫申請作品須由本人創作，文字和圖像都不可使用生成式 AI。當年度指定角色、題目、檔案規格與期限請查 Sheridan Applicant Portal。</p>
</section>`;
module.exports = () => {
  let html = require('./professional-service-page.cjs')(a);
  html = html.replace(/(<aside class="service-hero-panel">)([\s\S]*?)(<\/aside>)/, (m, o, inner, c) => o + inner.replace(/<a href="(#[^"]+)"><strong>([^<]+)<\/strong><span>[^<]*<\/span><\/a>/g, '<a href="$1" aria-label="$2"></a>') + c);
  html = html.replace('</head>', '<style id="hero-panel-plain">.service-hero-panel a::before,.service-hero-panel a::after{content:none!important;display:none!important}</style></head>');
  html = html.replace(/(<section><h2 id="topic-4">[\s\S]*?<\/p>)<div class="actions">[\s\S]*?(?=<p>相關服務：)/, '$1');
  const tabs = ["路線總覽", "視覺表達", "八大門類", "申請階段", "院校要求", "導師安排", "服務費用", "常見問題"].map(t => ({ id: t, label: t }));
  const C = (tab, title, region, desc, extra = {}) => ({ tab, title, region, desc, ...extra });
  const cards = a.cards.map(c => C(c[0], c[1], c[2], c[3], c[4] || {}));
  const dir = renderCardDirectory({
    title: '作品輔導', subtitle: '38 張卡：五步路線、八個視覺表達方法、八大門類、申請階段、院校要求、導師與費用；按頁籤篩選，或搜尋關鍵詞。',
    searchPlaceholder: '搜尋 情緒板、插畫、總審', groupTitle: '作品輔導',
    tabs, tipLabel: '先說清楚', tip: '作品由你自己做，我們負責方向、回饋和把關；代畫代做的作品集，面試一問就露餡。',
    cards
  }).replace('<main class="cd" id="directory">', '<section class="cd" id="directory">').replace('</main>', '</section>');
  const start = html.indexOf('<section><h2 id="topic-0">'), end = html.indexOf('<section><h2 id="topic-4">');
  if (start < 0 || end < 0) throw Error('topic markers changed');
  const intro = `<section class="cv-intro"><h2>先看定位</h2><p>${a.intro}</p></section>`;
  const css = `<style>html body .cd input.cd-search{width:220px!important;max-width:100%;flex:0 0 auto!important;height:30px;padding:4px 8px;font-size:12px}html body .cd input.cd-search:focus{font-size:16px}html body .cd input.cd-search::placeholder{font-size:12px}.cd .cd-fee-table{overflow-x:auto}.cd .cd-fee-table .btn{white-space:nowrap!important;padding:8px;min-width:3.5em}.cd .cd-fee-table caption{text-align:left;font-weight:700;margin-bottom:8px}.cd .cd-fee-table td:nth-child(2),.cd .cd-fee-table td:last-child{white-space:nowrap}</style>`;
  const graybar = '<style id="cd-graybar">/* 官方說明｜詳情 灰條（2026-11-28 規則） */\nhtml body .cd .cd-btns{display:flex;flex-wrap:nowrap;gap:0;margin-top:auto;background:#e1e4e8;border:1px solid #c8ced6;border-radius:5px;overflow:hidden}\nhtml body .cd .cd-btns .cd-p,html body .cd .cd-btns .cd-p:visited,html body .cd .cd-btns .cd-s,html body .cd .cd-btns .cd-s:visited,html body .cd .cd-btns .cdx-btn{display:flex;align-items:center;justify-content:center;flex:1 1 0;min-width:0;background:transparent;color:#364152;border:0;border-radius:0;box-shadow:none;padding:7px 5px;min-height:36px;font:inherit;font-size:12px;line-height:1.4;text-decoration:none;white-space:nowrap}\nhtml body .cd .cd-btns>*+*{border-left:1px solid #c8ced6!important}\nhtml body .cd .cd-btns .cd-p:hover,html body .cd .cd-btns .cd-s:hover{background:#d5dae0;color:#1b263d}\nhtml body .cd .cd-btns .cdx-btn{background:#4b5563;color:#fff;cursor:pointer}\nhtml body .cd .cd-btns .cdx-btn:hover{background:#374151;color:#fff}\nhtml body .cd .cd-btns a:focus-visible,html body .cd .cd-btns button:focus-visible{outline:2px solid #526780;outline-offset:-2px}\n</style>';
  const dir2 = dir.replace(/<div class="cd-top"><span class="cd-region">[^<]*<\/span><\/div>\s*<h3>([^<]*)<\/h3>(\s*<div class="cd-desc">)<p class="ap-top">([\s\S]*?)<\/p><p class="ap-en">([^<]*)<\/p>/g, (m, t, mid, top, en) => `<div class="cd-top ap-head">${top}</div>\n<h3>${t} <span class="ap-en">${en}</span></h3>${mid}`);
  const S = require('./card-page-styles.cjs');
  return (html.slice(0, start) + intro + shSection + dir2 + transition + html.slice(end)).replace("</head>", css + graybar + S.apcss + S.rulecss + shStyles + "</head>");
};
