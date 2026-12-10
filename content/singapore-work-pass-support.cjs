const {pageShell}=require('../site');
const a=require('./singapore-work-pass-support.json');
const desk=require('./service-desk.cjs');
const summerHero=require('./summer-alliance-hero.cjs');
const intro='你好，我想諮詢新加坡工作准證。\n護照國家／地區與年齡：\n現居地及身份：\n學歷與工作經驗：\n目標職位及是否已有雇主：\n固定月薪與需要協助的事項：';
const wa='https://wa.me/447947991572?text='+encodeURIComponent(intro);
const email='mailto:office@overseasuk.com?subject='+encodeURIComponent('新加坡工作准證諮詢')+'&body='+encodeURIComponent(intro);
const groups=a.groups;
module.exports=()=>{
// Reuse the exact service-desk styles rather than applying a separate type scale.
const css=desk().match(/<style>[\s\S]*?<\/style>/)[0].replace(/\.service-desk-page \.service-hero-layout\{[^}]*\}\.service-desk-page \.service-hero-panel\{[^}]*\}\.service-desk-page \.service-hero-panel a\{[^}]*\}/,'');
let hero=summerHero().split('<section class="band service-review-strip"')[0];
hero=hero.replace('SUMMER SCHOOL HUB','SINGAPORE WORK PASSES').replace('海外督導｜寒暑校聯盟','海外督導｜新加坡工作准證').replace('UK · Australia · New Zealand · Malaysia · Singapore · Thailand · USA · Canada','EP · S Pass · 求職與文件支援').replace('為中學生提供全球優質暑期學術項目，探索興趣，提升背景，為未來升學做好準備。','從雇主聘用、薪資與准證條件，到文件、簽發與入職安排。');
hero=hero.replace(/<div class="actions">[\s\S]*?<\/div>/,`<div class="actions"><a class="btn btn-primary" href="${wa}">工簽諮詢</a><a class="btn btn-secondary" href="${email}">發送需求</a></div>`);
hero=hero.replace(/<aside class="service-hero-panel"[\s\S]*?<\/aside>/,`<aside class="service-hero-panel" aria-label="新加坡工作准證"><a href="#routes"><strong>准證類別</strong><span>EP 與 S Pass</span></a><a href="#salary"><strong>薪資門檻</strong><span>年齡、行業與新標準</span></a><a href="#services"><strong>申請服務</strong><span>求職、條件與文件</span></a><a href="#fees"><strong>費用</strong><span>服務與第三方費用</span></a></aside>`);
const strip=``;
const salaryTable=`<div class="salary-scroll"><table><caption>23 歲及以下的固定月薪最低起點</caption><thead><tr><th>類別</th><th>2026 現行</th><th>2027 年 1 月起新申請</th></tr></thead><tbody><tr><td>EP 非金融業</td><td>S$5,600</td><td>S$6,000</td></tr><tr><td>EP 金融服務業</td><td>S$6,200</td><td>S$6,600</td></tr><tr><td>S Pass 非金融業</td><td>S$3,300</td><td>S$3,600</td></tr><tr><td>S Pass 金融服務業</td><td>S$3,800</td><td>S$4,000</td></tr></tbody></table><p>上述新門檻亦適用於 2028 年 1 月起到期准證的續期。年齡較大者按官方年齡表計算。</p></div>`;
const sections=groups.map(([id,title,desc,rows],i)=>`<section class="desk-section" id="${id}"><header class="desk-section-head"><h2><b>${String(i+1).padStart(2,'0')}</b>${title}</h2><p>${desc}</p></header><div class="desk-rows">${rows.map(([name,detail,url])=>detail==='TABLE'?salaryTable:url?`<a class="desk-row" href="${url==='WA'?wa:url==='MAIL'?email:url}"><strong>${name}</strong><span>${detail}</span><i aria-hidden="true">↗</i></a>`:`<div class="desk-row"><strong>${name}</strong><span>${detail}</span></div>`).join('')}</div></section>`).join('');
const body=css+hero+strip+`<main class="band desk-index"><nav class="desk-jump" aria-label="工簽內容">${groups.map(([id,title],i)=>`<a href="#${id}">${String(i+1).padStart(2,'0')} ${title}</a>`).join('')}</nav>${sections}<div class="desk-note"><p>資料核查：2026 年 10 月 20 日。資格與程序以 MOM 最新要求為準。</p><p>OTC 提供教育協調、文件整理與申請支援；受監管的就業、移民或合約意見由當地合資格人士處理。</p></div><figure class="singapore-share-proof"><img src="${a.shareImageZh}?${a.socialImageVersion}" width="${a.socialImageWidth}" height="${a.socialImageHeight}" loading="lazy" alt="本頁題頭與服務導覽"></figure></main>`;
return pageShell({title:a.titleZh,path:a.path,description:a.summaryZh,current:'services',lang:'zh-Hant',locale:'zh',bodyClass:'service-desk-page singapore-service-page',image:a.shareImageZh+'?'+a.socialImageVersion,imageWidth:a.socialImageWidth,imageHeight:a.socialImageHeight,imageAlt:'新加坡工作准證｜EP・S Pass',body:body+'<style>.salary-scroll{overflow-x:auto}.salary-scroll table{width:100%;border-collapse:collapse;text-align:left}.salary-scroll th,.salary-scroll td{padding:14px;border-bottom:1px solid #ccd4d9}.salary-scroll th{background:#18394d;color:white}.salary-scroll caption{text-align:left;padding:12px;font-weight:700}.singapore-share-proof{max-width:600px;margin:28px 0 0}.singapore-share-proof img{display:block;width:100%;height:auto}</style>'});
};
