const {pageShell}=require('../site');
const a=require('./japan-company-support.json');
const {renderCardDirectory}=require('./card-directory.cjs');
const {graybar,apcss,apHead,rulecss}=require('./card-page-styles.cjs');
module.exports=()=>pageShell({title:a.titleZh,current:'services',lang:'zh-Hant',locale:'zh',path:a.path,description:a.summaryZh,image:a.shareImageZh+'?'+a.socialImageVersion,imageWidth:a.socialImageWidth,imageHeight:a.socialImageHeight,imageAlt:a.name,body:`
<section class="page-hero services-hero"><div class="band"><div class="service-hero-layout"><div><div class="eyebrow">OTC · 海外督導</div><h1>${a.name}</h1><h2>登記簽證</h2><p class="hero-sub">日本公司本店遷址、設立、變更登記與經營管理簽證：誰來辦、官費多少、期限多久，一頁看清。</p><div class="actions"><a class="btn btn-primary" href="https://wa.me/447947991572">立即諮詢</a><a class="btn btn-secondary btn-back" href="/zh/services/categories/publishing/" title="返回上級：翻譯出版">← 返回上級</a><a class="btn btn-secondary" href="/zh/site-directory/">全站目錄</a></div></div><aside class="service-hero-panel" aria-label="重點數字"></aside></div></div></section>
${graybar}${apcss}${rulecss}${apHead(renderCardDirectory(a.directory)).replace('<div class="cd-head"><h2>日本公司</h2></div>',`<style>
#jp-cost{margin:16px auto;color:#182b43;background:#faf8f2;border:1px solid #ddd5c5;border-radius:10px;padding:clamp(14px,2vw,24px);font-size:15px;line-height:1.65}
#jp-cost h2{margin:0 0 10px;font-size:20px;color:#182b43}
#jp-cost summary{cursor:pointer;display:flex;gap:8px;align-items:center;flex-wrap:wrap;padding:10px 0;font-weight:700;list-style:none}
#jp-cost summary::-webkit-details-marker{display:none}
#jp-cost summary strong{margin-left:auto;color:#79343c;font-size:17px}
#jp-cost summary:after{content:"＋"}#jp-cost details[open] summary:after{content:"－"}
#jp-cost details{border-top:1px solid #ddd5c5}#jp-cost p{font-size:14px;line-height:1.7;margin:0 0 10px}
#jp-cost a{color:#173c64;text-decoration:underline}#jp-cost .jp-mail{display:inline-block;background:#172a44;color:white;padding:8px 16px;border-radius:5px;text-decoration:none}
#jp-cost :focus-visible{outline:3px solid #997420;outline-offset:3px}
@media(max-width:540px){#jp-cost summary{display:grid;grid-template-columns:1fr auto;gap:0}#jp-cost summary strong{grid-row:2;margin:0}#jp-cost summary:after{grid-column:2;grid-row:1/3}}
</style>
<section id="jp-cost" aria-labelledby="jp-heading">
<h2 id="jp-heading">設立與遷址預算</h2>
<p>先看新舊本店是否屬同一法務局管轄。點選項目查看明細，金額均為日圓。</p>
<details open><summary>遷址 · 同一管轄<strong>約 52,000</strong></summary><p>日方服務費 20,000 ＋ 消費稅 2,000 ＋ 登錄免許稅 30,000。未確定管轄時，先提供新舊市區町村即可。</p></details>
<details><summary>遷址 · 跨管轄<strong>約 98,500</strong></summary><p>日方服務費 35,000 ＋ 消費稅 3,500 ＋ 新舊兩地登錄免許稅合計 60,000。</p></details>
<details><summary>株式會社設立<strong>約 219,500 至 249,500</strong></summary><p>日方服務費 45,000 ＋ 消費稅 4,500 ＋ 登錄免許稅等約 170,000 至 200,000。涉及海外居民或海外法人另計手續費，請註明代表人居住地及出資人類型。</p></details>
<p>依 2026 年 12 月 12 日日方初步資料，僅對服務費按<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shohi/6303.htm">標準稅率 10%</a>試算。未計海外附加費、翻譯、郵寄及 OTC 後續服務。遷址有無海外加費待確認，實際金額以個案書面報價為準。</p>
<a class="jp-mail" href="mailto:office@overseasuk.com?subject=%E6%97%A5%E6%9C%AC%E5%85%AC%E5%8F%B8%E8%A8%AD%E7%AB%8B%E6%88%96%E9%81%B7%E5%9D%80%E5%88%9D%E8%A9%A2&amp;body=%E8%BE%A6%E7%90%86%E4%BA%8B%E9%A0%85%E5%8F%8A%E5%85%AC%E5%8F%B8%E9%A1%9E%E5%9E%8B%EF%BC%9A%0A%E9%A0%90%E5%AE%9A%E8%A8%AD%E7%AB%8B%E5%9C%B0%E6%88%96%E6%96%B0%E8%88%8A%E5%B8%82%E5%8D%80%E7%94%BA%E6%9D%91%EF%BC%9A%0A%E9%A0%90%E5%AE%9A%E6%88%96%E5%AF%A6%E9%9A%9B%E6%97%A5%E6%9C%9F%EF%BC%9A%0A%E4%BB%A3%E8%A1%A8%E4%BA%BA%E5%B1%85%E4%BD%8F%E5%9C%8B%E5%AE%B6%E6%88%96%E5%9C%B0%E5%8D%80%EF%BC%9A%0A%E5%85%B6%E4%BB%96%E5%95%8F%E9%A1%8C%EF%BC%9A">電郵免費中文初詢</a>
</section>`)}`});
