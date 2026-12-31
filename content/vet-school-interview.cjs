const {pageShell}=require('../site');
const a=require('./vet-school-interview.json');
const {renderCardDirectory}=require('./card-directory.cjs');
const vetCards=require('./vet-cards.cjs');
const GRAY=require('fs').readFileSync(__dirname+'/university-interview-coaching.cjs','utf8').match(/<style id="cd-graybar">[\s\S]*?<\/style>/)[0];
const wa0='https://wa.me/447947991572?text='+encodeURIComponent('我想了解獸醫考試與面試培訓。\n已報學校：\n面試日期與形式：');
module.exports=()=>pageShell({title:a.titleZh,current:'services',lang:'zh-Hant',locale:'zh',path:a.path,description:a.summaryZh,image:a.shareImageZh+'?'+a.socialImageVersion,imageWidth:a.socialImageWidth,imageHeight:a.socialImageHeight,imageAlt:'獸醫學院考試與面試培訓',shareAtBottom:true,bodyClass:'admissions-interview-page vet-iv-page',body:`
<style>
.vet-iv-page .interview-content{max-width:1080px;padding-top:8px;padding-bottom:28px}
.vet-iv-page .interview-content section{margin:22px 0}
.vet-iv-page .interview-content p{font-size:15px;line-height:1.9}
.vet-iv-page .iv-steps{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px;margin:12px 0}
.vet-iv-page .iv-steps div{background:#f7f5ef;border-top:3px solid #c9a24a;padding:10px;font-size:13px;line-height:1.6}
.vet-iv-page .iv-steps b{display:block;color:#1b263d;font-size:14px;margin-bottom:4px}
.vet-iv-page .iv-steps i{font-style:normal;color:#74333a;font-weight:700;margin-right:4px}
.vet-iv-page .iv-fee{border:1px solid #d8d4ca;border-left:4px solid #74333a;padding:12px 16px;background:#fff}
.vet-iv-page .interview-related{border-top:1px solid #c8b89a;padding-top:14px;display:flex;gap:12px 24px;flex-wrap:wrap}
.vet-iv-page .interview-related h2{font-size:14px;margin:0}
@media(max-width:700px){.vet-iv-page .iv-steps{grid-template-columns:1fr 1fr}}
</style>${GRAY}
<main class="band interview-content">
<div class="eyebrow">OTC · 獸醫</div><h1>${a.name}</h1><p class="lead">學前考・面試題庫・全真模擬・書面回饋</p>
<section id="topic-0"><h2>培訓介紹</h2><p>${a.intro}</p><p>學費與入學要求：<a href="/zh/subject-planning/uk-veterinary/">英國獸醫</a>・<a href="/zh/subject-planning/ireland-veterinary/">愛爾蘭獸醫</a>・<a href="/zh/subject-planning/australia-veterinary/">澳洲獸醫</a>・<a href="/zh/subject-planning/new-zealand-veterinary/">紐西蘭獸醫</a>。</p></section>
${renderCardDirectory({...a.directory,...vetCards(a.directory.cards)}).replace('<main class="cd" id="directory">','<section class="cd" id="directory">').replace('</main>','</section>')}
<section id="topic-1"><h2>培訓流程</h2><div class="iv-steps">${a.steps.map((s,i)=>`<div><b><i>${i+1}</i>${s[0]}</b>${s[1]}</div>`).join('')}</div></section>
<section id="topic-2"><h2>費用與學員平台</h2><div class="iv-fee"><p>${a.fee}</p><div class="table-wrap"><table><tbody><tr><th>模擬面試套餐</th><td>HK$2,800</td><td><a class="btn btn-primary" href="${a.stripe}" target="_blank" rel="noopener">付款</a></td></tr></tbody></table></div><p>已付款學員：<a href="/client-portal/">登入客戶中心</a>後，進入「<a href="/client-portal/training/">雅思與面試練習</a> › 獸醫面試」：按目標學校看題、計時自練，或開始英文即時模擬面試。</p></div><p>錄取由院校決定，培訓不保證錄取。</p></section>
<nav class="interview-related" aria-label="相關服務"><h2>相關服務</h2><a href="/zh/services/interview-coaching/">面試輔導</a><a href="/zh/subject-planning/uk-veterinary/">英國獸醫</a><a href="/zh/services/university-interview-coaching/">入學面試</a><a href="/zh/services/personal-statement-support/">申請文書</a></nav></main>`});
