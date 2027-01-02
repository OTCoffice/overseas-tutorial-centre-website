const a = require('./australia-sponsor-employers.json');
const data = { asOf: '2026-10-31', total: 6522 };
const wa = t => 'https://wa.me/447947991572?text=' + encodeURIComponent(t);
const SRC = 'https://immi.homeaffairs.gov.au/visas/employing-and-sponsoring-someone/labour-agreements/list-of-current-labour-agreements';
module.exports = () => {
  let html = require('./professional-service-page.cjs')(a);
  const svc = a.items.map(([t, p]) => `<article><h3>${t}</h3><p>${p}</p><a class="se-cta" href="${wa('想諮詢澳洲擔保僱主陪跑：' + t)}">立即諮詢</a></article>`).join('');
  const body = `<section class="se" id="service"><h2>陪跑服務</h2><p>從挑僱主到交材料，一步步跟着走。收費另議，開始前書面列明。</p><div class="se-svc">${svc}</div></section>
<section class="se" id="directory"><h2>僱主名錄</h2>
<p>澳洲內政部現行勞工協議清單，截至 ${data.asOf}，共 ${data.total} 條協議。<a href="${SRC}">官方原表</a></p>
<ul class="se-warn"><li>簽了協議只代表有資格擔保，不代表正在招人。</li><li>一般的 482 標準擔保僱主：法例已准許移民部公布名冊，但名冊尚未上線，故本頁未收錄。<sup><a href="#se-note">註</a></sup></li><li>擔保和提名費用依法由僱主承擔，向申請人收「名額費」的先別付款。</li></ul>
<p class="se-note" id="se-note">註：2026 年 4 月通過的移民修正法案新增《移民法》第 140GD 條，移民部「可以」（並非必須）在官網公布獲批擔保僱主的名稱、ABN 等資料（<a href="https://www.legislation.gov.au/C2026A00039/asmade/2026-04-08/text/original/pdf">法案原文</a>）。官方未見說明名冊遲未公布的原因；一般理解：以往沒有公開安排，部分資料涉及個人信息；有擔保資格不等於正在招人；僱主怕求職信湧至，也有人借名單兜售「保證擔保」。移民部曾應資訊公開申請發放過舊名單（只有僱主名稱），只能當找工作線索，擔保資格仍須向僱主確認。</p>
<div class="se-tabs" role="group" aria-label="協議類別"></div>
<div class="se-subs" role="group" aria-label="細分類別"></div>
<input class="se-q" type="search" placeholder="搜尋僱主英文名" aria-label="搜尋僱主英文名">
<p class="se-count" aria-live="polite"></p>
<div class="se-list"></div>
<button type="button" class="se-more">顯示更多</button>
<noscript><p>請開啟瀏覽器腳本功能，或直接查看<a href="${SRC}">官方原表</a>。</p></noscript>
</section>
`;
  const at = id => { const i = html.indexOf('<h2 id="' + id + '"'); if (i < 0) throw Error('template markers changed'); return html.lastIndexOf('<section', i); };
  const s = at('topic-0'), e = at('topic-4');
  html = html.slice(0, s) + body + html.slice(e);
  html = html.replace('<a class="page-parent-link" href="/zh/services/">', '<a class="page-parent-link" href="/zh/services/australia-industry-sponsorship/">');
  const css = `<style>
.professional-page .se h3{font-size:14px;margin:0 0 4px;line-height:1.45}
.professional-page .se p{font-size:13px;line-height:1.7;margin:4px 0}
.se-svc,.se-list{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin-top:10px}
.se-list{grid-template-columns:repeat(3,minmax(0,1fr))}
.se-svc article,.se-item{border:1px solid #d9dce1;border-top:3px solid #1b263d;border-radius:6px;padding:10px 11px;background:#fff;display:flex;flex-direction:column;gap:4px;min-width:0}
.se-item b{font-size:12.5px;line-height:1.45;overflow-wrap:anywhere;color:#1b263d}
.se-item span{font-size:11.5px;color:#5b6472}
.professional-page .se .se-cta{margin-top:auto;align-self:flex-start;font-size:12px;line-height:1.4;padding:5px 12px;border-radius:4px;background:#74333a;color:#fff;text-decoration:none}
.professional-page .se .se-note{font-size:11px;line-height:1.65;color:#6b7280;margin:4px 0 10px}
.se-warn{margin:8px 0;padding:8px 10px 8px 26px;background:#fbf2f1;border:1px solid #ecd3d0;border-radius:6px;font-size:12.5px;line-height:1.7}
.se-tabs,.se-subs{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0}
.se-tabs button,.se-subs button{font:inherit;font-size:12px;line-height:1.4;padding:5px 10px;border:1px solid #c8ced6;border-radius:4px;background:#f6f7f9;color:#364152;cursor:pointer}
.se-subs button{font-size:11.5px;background:#fff}
.se-tabs button[aria-pressed=true],.se-subs button[aria-pressed=true]{background:#1b263d;border-color:#1b263d;color:#fff}
.se-q{width:220px;max-width:100%;height:30px;box-sizing:border-box;padding:4px 8px;font-size:12px;border:1px solid #c8ced6;border-radius:4px}
.se-q:focus{font-size:16px}
.se-more{margin-top:12px;font:inherit;font-size:13px;padding:7px 18px;border:1px solid #1b263d;border-radius:4px;background:#fff;color:#1b263d;cursor:pointer}
.se-more[hidden],.se-subs:empty{display:none}
@media(max-width:900px){.se-svc{grid-template-columns:repeat(2,minmax(0,1fr))}.se-list{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:560px){.se-svc,.se-list{grid-template-columns:minmax(0,1fr)}}
</style>`;
  return html.replace('</head>', css + '</head>').replace('</body>', '<script src="/assets/au-employers.js?v=20270102" defer></script></body>');
};
