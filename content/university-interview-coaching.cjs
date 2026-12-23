const {pageShell}=require('../site');
const a=require('./university-interview-coaching.json');
const {renderCardDirectory}=require('./card-directory.cjs');
module.exports=()=>pageShell({title:a.titleZh,current:'services',lang:'zh-Hant',locale:'zh',path:a.path,description:a.summaryZh,image:a.shareImageZh+'?'+a.socialImageVersion,imageWidth:a.socialImageWidth,imageHeight:a.socialImageHeight,imageAlt:'大學入學面試與補充申請輔導：限時錄影、寫作練習、模擬回饋',shareAtBottom:true,bodyClass:'admissions-interview-page',body:`
<style>
.admissions-interview-page .page-hero .band,.admissions-interview-page .interview-content{max-width:1080px}
.admissions-interview-page .service-hero-grid{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:24px;align-items:center}@media(max-width:900px){.admissions-interview-page .service-hero-grid{grid-template-columns:minmax(0,1fr);gap:12px}}
.admissions-interview-page .interview-content{padding-top:8px;padding-bottom:28px}
.admissions-interview-page .interview-content section{margin:22px 0}
.admissions-interview-page .interview-content p,.admissions-interview-page .interview-content li{font-size:15px;line-height:1.9}
.admissions-interview-page .interview-content .table-wrap{overflow-x:auto}
.admissions-interview-page .interview-content table{width:100%;border-collapse:collapse;font-size:14px;line-height:1.85}
.admissions-interview-page .interview-content th,.admissions-interview-page .interview-content td{padding:10px 12px;text-align:left;vertical-align:top;border-bottom:1px solid #d8d4ca}
.admissions-interview-page .interview-content thead{background:#edf1f4}
.admissions-interview-page .interview-related{border-top:1px solid #c8b89a;padding-top:14px;display:flex;gap:12px 24px;flex-wrap:wrap}
.admissions-interview-page .interview-related h2{font-size:14px;margin:0}
@media(max-width:700px){.admissions-interview-page .services-hero h1{font-size:30px}.admissions-interview-page .interview-content p,.admissions-interview-page .interview-content li{font-size:14px}.admissions-interview-page .interview-content th,.admissions-interview-page .interview-content td{padding:9px 6px}}
</style>
<style id="cd-graybar">
html body .cd .cd-btns{display:flex;flex-wrap:nowrap;gap:0;margin-top:auto;background:#e1e4e8;border:1px solid #c8ced6;border-radius:5px;overflow:hidden}
html body .cd .cd-btns .cd-p,html body .cd .cd-btns .cd-p:visited,html body .cd .cd-btns .cd-s,html body .cd .cd-btns .cd-s:visited,html body .cd .cd-btns .cdx-btn{display:flex;align-items:center;justify-content:center;flex:1 1 0;min-width:0;background:transparent;color:#364152;border:0;border-radius:0;box-shadow:none;padding:7px 5px;min-height:36px;font:inherit;font-size:12px;line-height:1.4;text-decoration:none;white-space:nowrap}
html body .cd .cd-btns>*+*{border-left:1px solid #c8ced6!important}
html body .cd .cd-btns .cd-p:hover,html body .cd .cd-btns .cd-s:hover{background:#d5dae0;color:#1b263d}
html body .cd .cd-btns .cdx-btn{background:#4b5563;color:#fff;cursor:pointer}
html body .cd .cd-btns .cdx-btn:hover{background:#374151;color:#fff}
html body .cd .cd-btns a:focus-visible,html body .cd .cd-btns button:focus-visible{outline:2px solid #526780;outline-offset:-2px}
</style>
<section class="page-hero services-hero"><div class="band service-hero-grid"><div class="service-hero-copy"><div class="eyebrow">OTC · 招生部</div><h1>大學入學面試與補充申請輔導</h1><p class="hero-sub">整理經歷、練習限時作答，透過模擬與回饋改善表達。</p><div class="actions"><a class="btn btn-primary" href="#interview-contact">立即諮詢</a></div></div><aside class="service-hero-panel"></aside></div></section>
<main class="band interview-content">${renderCardDirectory(a.directory)}
<nav class="interview-related" aria-label="相關服務"><h2>相關服務</h2><a href="/zh/services/personal-statement-support/">個人陳述與申請文書</a><a href="/zh/services/university-application-advisory/">大學申請</a></nav></main>`}).replace('<div class="footer-col footer-contact">','<div class="footer-col footer-contact" id="interview-contact">');
