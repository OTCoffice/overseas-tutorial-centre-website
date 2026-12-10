const {pageShell}=require('../site');
const a=require('./uk-global-talent-support.json');
const desk=require('./service-desk.cjs');
const summerHero=require('./summer-alliance-hero.cjs');
const intro='你好，我想諮詢英國 Global Talent。\n研究學科：\n博士獲授時間：\n現居地與身份期限：\n研究經歷與成果狀態：\n需要協助的材料：';
const wa='https://wa.me/447947991572?text='+encodeURIComponent(intro);
const email='mailto:office@overseasuk.com?subject='+encodeURIComponent('英國 Global Talent諮詢')+'&body='+encodeURIComponent(intro);
const groups=a.groups;
module.exports=()=>{
// Reuse the exact service-desk styles rather than applying a separate type scale.
const css=desk().match(/<style>[\s\S]*?<\/style>/)[0].replace(/\.service-desk-page \.service-hero-layout\{[^}]*\}\.service-desk-page \.service-hero-panel\{[^}]*\}\.service-desk-page \.service-hero-panel a\{[^}]*\}/,'');
let hero=summerHero().split('<section class="band service-review-strip"')[0];
hero=hero.replace('SUMMER SCHOOL HUB','UK GLOBAL TALENT').replace('海外督導｜寒暑校聯盟','海外督導｜英國 Global Talent').replace('UK · Australia · New Zealand · Malaysia · Singapore · Thailand · USA · Canada','學術研究 · British Academy · 文書陪跑').replace('為中學生提供全球優質暑期學術項目，探索興趣，提升背景，為未來升學做好準備。','學術 CV、研究計劃、成果整理與推薦信準備。');
hero=hero.replace(/<div class="actions">[\s\S]*?<\/div>/,`<div class="actions"><a class="btn btn-primary" href="${wa}">陪跑諮詢</a><a class="btn btn-secondary" href="${email}">發送需求</a></div>`);
hero=hero.replace(/<aside class="service-hero-panel"[\s\S]*?<\/aside>/,`<aside class="service-hero-panel" aria-label="英國 Global Talent"><a href="#routes"><strong>學術路線</strong><span>四條背書途徑</span></a><a href="#outputs"><strong>研究成果</strong><span>未發表與會議經歷</span></a><a href="#services"><strong>申請服務</strong><span>學術材料與文件</span></a><a href="#fees"><strong>費用</strong><span>服務與第三方費用</span></a></aside>`);
const strip=``;
const feesTable=`<div class="salary-scroll"><table><caption>官方申請費（英鎊；主申請人）</caption><thead><tr><th>項目</th><th>費用</th><th>說明</th></tr></thead><tbody><tr><td>Stage 1 背書</td><td>£561</td><td>一般背書申請</td></tr><tr><td>Stage 2 簽證</td><td>£205</td><td>與背書費合共 £766</td></tr><tr><td>指定重要獎項途徑</td><td>£766</td><td>免背書者申請簽證時支付</td></tr><tr><td>IHS</td><td>成人通常每年 £1,035</td><td>按申請年期及個人情況計算</td></tr></tbody></table></div>`;
const sections=groups.map(([id,title,desc,rows],i)=>`<section class="desk-section" id="${id}"><header class="desk-section-head"><h2><b>${String(i+1).padStart(2,'0')}</b>${title}</h2><p>${desc}</p></header><div class="desk-rows">${rows.map(([name,detail,url])=>detail==='FEES'?feesTable:url?`<a class="desk-row" href="${url==='WA'?wa:url==='MAIL'?email:url}"><strong>${name}</strong><span>${detail}</span><i aria-hidden="true">↗</i></a>`:`<div class="desk-row"><strong>${name}</strong><span>${detail}</span></div>`).join('')}</div></section>`).join('');
const body=css+hero+strip+`<main class="band desk-index"><nav class="desk-jump" aria-label="GTV 內容">${groups.map(([id,title],i)=>`<a href="#${id}">${String(i+1).padStart(2,'0')} ${title}</a>`).join('')}</nav>${sections}<div class="desk-note"><p>資料核查：2026 年 10 月 20 日。資格、材料及費用以 Home Office 與背書機構最新要求為準。</p><p>本頁為公開資訊及學術文件準備服務說明；申請結果由背書機構與 Home Office 決定。</p></div><figure class="singapore-share-proof"><img src="${a.shareImageZh}?${a.socialImageVersion}" width="${a.socialImageWidth}" height="${a.socialImageHeight}" loading="lazy" alt="本頁題頭與服務導覽"></figure></main>`;
return pageShell({title:a.titleZh,path:a.path,description:a.summaryZh,current:'services',lang:'zh-Hant',locale:'zh',bodyClass:'service-desk-page singapore-service-page',image:a.shareImageZh+'?'+a.socialImageVersion,imageWidth:a.socialImageWidth,imageHeight:a.socialImageHeight,imageAlt:'英國 Global Talent｜學術研究陪跑',body:body+'<style>.salary-scroll{overflow-x:auto}.salary-scroll table{width:100%;border-collapse:collapse;text-align:left}.salary-scroll th,.salary-scroll td{padding:14px;border-bottom:1px solid #ccd4d9}.salary-scroll th{background:#18394d;color:white}.salary-scroll caption{text-align:left;padding:12px;font-weight:700}.singapore-share-proof{max-width:600px;margin:28px 0 0}.singapore-share-proof img{display:block;width:100%;height:auto}</style>'});
};
