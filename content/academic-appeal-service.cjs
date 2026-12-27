const { renderStudyNote, style: noteStyle } = require('./study-topic-note.cjs');
const { pageShell } = require('../site');
const { renderCardDirectory } = require('./card-directory.cjs');
const { heroFacts } = require('./hero-facts.cjs');
const { css, graybar } = require('./card-page-styles.cjs');
const a = require('./academic-appeal-service.json');

const guide = `<section id="late-submission" aria-labelledby="late-heading">
  <h2 id="late-heading">錯過期限，老師還沒回信</h2>
  <div class="late-options">
    <div><h3>入口還開著</h3><p>作品已完成，課程也允許遲交，就先按指定方式提交。重新打開作業頁，核對檔名和提交時間，截圖留存。</p></div>
    <div><h3>入口已關閉</h3><p>在課綱找「Late work」或「Late submissions」。有補交表格或申請期限就先辦理。只有課程接受電郵交件時才用附件提交。</p></div>
    <div><h3>記得的日期不同</h3><p>核對老師的公告、課綱、作業頁及時區。有書面改期通知就附上原文。若只是自己記錯，簡單說明，詢問能否按規定扣分補交。</p></div>
  </div>
  <details open><summary>英文跟進信範本 · 入口已關閉</summary>
    <p>第一封信若只問能否通融，可在原郵件補問交件方式。若已經問清楚，就不用再寄相同內容。</p>
    <blockquote lang="en">Dear Professor [Surname],<br><br>I’m following up on my final project for [course]. I misunderstood the deadline and the submission link is now closed. Would you consider accepting my project with any applicable late penalty? If so, how should I submit it?<br><br>Thank you,<br>[Your name]</blockquote>
    <p>只保留符合自己情況的句子。若有兩個不同的書面日期，可改寫成 <span lang="en">Could you confirm which deadline applies to my section? I’ve attached the two notices I saw.</span></p>
  </details>
</section>`;

const style = `<link rel="stylesheet" href="/assets/study-guide.css?v=20261218a">
<style>
#late-submission,#directory{box-sizing:border-box;max-width:1120px;margin:0 auto;scroll-margin-top:96px}
#late-submission{padding:16px 20px 0;color:#1b263d;overflow-wrap:anywhere}
#late-submission h2{font-size:17px;margin:0 0 10px}
#late-submission .late-options{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
#late-submission .late-options>div{border-top:3px solid #ad8d47;padding:10px 14px;background:#faf8f2}
#late-submission h3,#late-submission summary{font-size:14px;color:#74333a;font-weight:700;line-height:1.5;margin:0}
#late-submission :is(p,blockquote){font:var(--guide-text);margin:5px 0 0}
#late-submission details{margin:12px 0 0;border:1px solid #e3dccc;padding:10px 14px}
#late-submission summary{cursor:pointer}
#late-submission blockquote{color:#1b263d;background:#f4f6f8;border-left:3px solid #395b70;padding:10px 14px;margin:8px 0;font-size:14px;line-height:1.5}
@media(max-width:700px){#late-submission .late-options{grid-template-columns:1fr;gap:6px}#late-submission,#directory{padding-inline:14px}}
</style>`;

module.exports = () => {
  const { tabs, cards } = a.directory;
  const notes = { late:'查看提交時間', scope:'覆核與補考', korea:'校方通知與答辯', prepare:'期限與證據', service:'流程與費用', faq:'常見疑問' };
  const counts = Object.fromEntries(tabs.map(t => [t.id, cards.filter(c => c.tab === t.id).length]));
  const facts = tabs.map(t => ({tab:t.id,value:t.label,count:counts[t.id]+' 項',note:notes[t.id]}));
  const hero = `<section class="page-hero services-hero"><div class="band"><div class="service-hero-layout">
    <div><div class="eyebrow">海外督導 OTC · 學生服務</div><h1>${a.name}</h1>
    <p class="hero-sub">作業剛過期，先看還能不能交。已收到成績或處分通知，就從校方列明的覆核期限查起。</p>
    <div class="actions"><a class="btn btn-primary" href="https://wa.me/447947991572?text=${encodeURIComponent('我想諮詢作業遲交或學業申訴')}">立即諮詢</a><a class="btn btn-secondary btn-back" href="/zh/services/">← 返回上級</a><a class="btn btn-secondary" href="/zh/site-directory/">全站目錄</a></div></div>
    <aside class="service-hero-panel"></aside></div></div></section>`;
  const html = pageShell({ title:a.titleZh, current:'services', lang:'zh-Hant', locale:'zh', path:a.path,
    description:a.summaryZh, image:a.shareImageZh+'?'+a.socialImageVersion,
    imageWidth:1200, imageHeight:600, imageAlt:a.name, bodyClass:'professional-page',
    body:hero+guide+renderStudyNote(a.prospectNote)+renderCardDirectory(a.directory) });
  return heroFacts(html, facts, counts).replace('</head>', css+graybar+style+noteStyle+'</head>')
    .replace('留學申請 · 專業陪跑','留學申請 · 專業代辦');
};
