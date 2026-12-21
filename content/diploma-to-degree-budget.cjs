'use strict';

const ref = (url, label) => `<a href="${url}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`;
const plymouth = 'https://www.plymouth.ac.uk';
const tmc = 'https://www.tmc.edu.sg';
const gov = 'https://www.gov.uk';
const logistics = plymouth + '/courses/undergraduate/bsc-international-logistics-and-supply-chain-management';
module.exports = {
  html: `<p class="db-intro">如果人民幣 15 至 20 萬要包學費和食宿，這兩個例子都超出預算。英國的試算只含學費和住宿，新加坡則計入全年生活費。</p>
<div class="db-totals">
  <div>
    <h3>英國普利茅斯 · 2026/27 學年</h3>
    <strong>約人民幣 21.54 萬元</strong>
    <p>物流學費 £18,150 ＋ 41 週住宿 £5,781 ＝ £23,931</p>
    <p>按該學年費用試算。${ref(plymouth + '/services/accommodation/halls/gilwell-hall','Gilwell Hall 共用衛浴房')}每週 £141，餐費、交通和假期住宿另計。</p>
  </div>
  <div>
    <h3>新加坡 TMC Academy · 2027 年</h3>
    <strong>約人民幣 21.88 萬元</strong>
    <p>含稅課程費及申請費約 S$23,586 ＋ 生活費 S$16,200 ≈ S$39,786</p>
    <p>校方估計${ref(tmc + '/admissions/international-students','每月生活費')}為 S$1,350 至 S$1,500，此處按每月 S$1,350 計 12 個月。</p>
  </div>
</div>
<p class="db-note">示例匯率為 £1 兌人民幣 9 元、S$1 兌人民幣 5.5 元。兩例均未計機票和簽證費。</p>
<h3 class="db-title">2027 年入學課程及學費</h3>
<table class="db-fees" aria-label="四個本科銜接課程的國際生費用與入學要求">
  <thead><tr><th scope="col">院校及課程</th><th scope="col">國際生費用</th><th scope="col">入學要求</th></tr></thead>
  <tbody>
  <tr><th scope="row">普利茅斯大學 · 理學士<br>${ref(logistics,'國際物流與供應鏈管理')}</th><td>£18,700</td><td>商管背景，須相當於英國 Level 4、5 各 120 學分。${ref(plymouth + '/international/study/international-students-country-guides/china','中國大專')}一般要求均分 70% 或以上，視院校而定。</td></tr>
  <tr><th scope="row">普利茅斯大學 · 工程學士<br>${ref(plymouth + '/courses/undergraduate/beng-mechanical-engineering-top-up','機械工程')}</th><td>£19,800</td><td>工程或相關專業 Level 5 同等學歷。可附上機械設計、材料或力學課綱，供校方評估。</td></tr>
  <tr><th scope="row">北安普頓大學 · 理學士<br>${ref('https://www.northampton.ac.uk/courses/international-banking-and-finance-top-up-bsc-hons/','國際銀行與金融')}</th><td>£19,000</td><td>接受中國大專學歷評估，適合商科、經濟、會計或金融背景。校方會核對已修科目。</td></tr>
  <tr><th scope="row">TMC Academy · 理學士<br>${ref(tmc + '/programmes/bsc-hons-supply-chain-management-aru','供應鏈管理')}</th><td>S$21,238.10</td><td>新加坡面授，英國 Anglia Ruskin University 授位。須獲批豁免 240 學分才可直入大三，修讀 12 個月。雅思 6.0 或同等成績。</td></tr>
  </tbody>
</table>
<p class="db-note">英國三項均為 2027/28 學年一年制學費，雅思一般要求總分 6.0、單項至少 5.5。見${ref(plymouth + '/international/how-to-apply/english-language-requirements/ielts','普利茅斯本科英語要求')}。</p>
<p class="db-note">TMC 把大二和大三入學的課程費合列，另收 S$400 申請費，兩項均須加 9% 消費稅。繳訂金前，請校方書面確認學分豁免、修讀年期、授課地點和應繳費用。</p>
<details class="db-detail">
  <summary>英國學生簽證資金與申請費</summary>
  <p>以普利茅斯物流課程 2027/28 學年、學費尚未繳付為例。倫敦以外的生活資金要求為每月 £1,203，最多計 9 個月。</p>
  <dl>
    <div><dt>${ref(gov + '/student-visa/money','資金證明')}</dt><dd>學費 £18,700 ＋ 生活資金 £10,827 ＝ <b>£29,527</b>。生活資金已包含住宿，無須重複加租金。一般以個人存款證明時，須連續存足 28 天，該段期間結束日距申請日不超過 31 天。</dd></div>
    <div><dt>另付申請費用</dt><dd>境外${ref(gov + '/student-visa','學生簽證費')} £558。${ref(gov + '/healthcare-immigration-application/how-much-pay','醫療附加費')}學生每年 £776，假設簽證超過 12 個月且不超過 18 個月，須繳 £1,164。</dd></div>
    <div><dt>合計準備金額</dt><dd><b>£31,249，約人民幣 28.12 萬元</b>。此數包含須證明的資金和另繳的費用。實際生活開支按租約和個人需要估算。</dd></div>
  </dl>
</details>
<details class="db-detail">
  <summary>選科與回國求職</summary>
  <p>比較目標職位的學歷、專業和技能要求。應徵採購可展示供應商報價與交期分析，機械設計或製造可附工程模型與測試結果，信貸分析則可用公司年報說明現金流和還款風險。</p>
</details>
<p class="db-note">費用示例整理於 2026 年 12 月 19 日。入讀年級以校方審核成績單及課綱後的答覆為準。 <a href="#uk-top-up">查看英國 Top-up 課程 →</a></p>`,
  css: `
.diploma-degree-page #one-year-budget {color:#344454;font-size:13px;line-height:1.65;overflow-wrap:anywhere}
.diploma-degree-page #one-year-budget p {font:inherit;color:inherit;margin:5px 0}
.diploma-degree-page #one-year-budget a {color:#215967;text-decoration:underline;text-underline-offset:3px}
.diploma-degree-page #one-year-budget .db-totals {display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1px;background:#d8dcd9;border:1px solid #d8dcd9;border-radius:8px;overflow:hidden;margin:12px 0 8px}
.diploma-degree-page #one-year-budget .db-totals>div {padding:14px 16px;background:#f9f5ec}
.diploma-degree-page #one-year-budget .db-totals>div+div {background:#edf5f2}
.diploma-degree-page #one-year-budget h3 {color:#1c304b;font-weight:700;margin:0;font-size:14px;line-height:1.5}
.diploma-degree-page #one-year-budget .db-totals strong {display:block;font-size:19px;color:#843d3b;margin-top:4px}
.diploma-degree-page #one-year-budget .db-totals>div+div strong {color:#21675e}
.diploma-degree-page #one-year-budget .db-totals p:last-child,.diploma-degree-page #one-year-budget .db-note {font-size:12px;color:#526270}
.diploma-degree-page #one-year-budget .db-title {margin:18px 0 8px}
.diploma-degree-page #one-year-budget .db-fees {display:table;width:100%;min-width:0;border-collapse:collapse;table-layout:fixed;white-space:normal;margin:0 0 10px;font:inherit;font-size:12px}
.diploma-degree-page #one-year-budget .db-fees :is(th,td) {text-align:left;vertical-align:top;padding:10px 12px;font:inherit;white-space:normal;color:inherit;border:0;border-bottom:1px solid #e2e4e4;background:#fff}
.diploma-degree-page #one-year-budget .db-fees thead th {background:#edf0f4;color:#1c304b;font-weight:700}
.diploma-degree-page #one-year-budget .db-fees thead th:first-child {width:31%}
.diploma-degree-page #one-year-budget .db-fees thead th:nth-child(2) {width:19%}
.diploma-degree-page #one-year-budget .db-fees tbody td:nth-child(2) {font-weight:700;color:#843d3b;font-size:14px}
.diploma-degree-page #one-year-budget .db-detail {margin:10px 0;border:1px solid #d9dfe3;background:#fff;border-radius:6px;padding:0 12px}
.diploma-degree-page #one-year-budget .db-detail summary {display:list-item;cursor:pointer;color:#1c304b;font-weight:600;padding:10px 0}
.diploma-degree-page #one-year-budget .db-detail[open] {padding-bottom:10px}
.diploma-degree-page #one-year-budget .db-detail dl {margin:0}
.diploma-degree-page #one-year-budget .db-detail dl div {display:grid;grid-template-columns:120px minmax(0,1fr);gap:8px;border-top:1px solid #e2e4e4;padding:8px 0}
.diploma-degree-page #one-year-budget .db-detail :is(dt,dd) {margin:0}
@media(max-width:720px){
.diploma-degree-page #one-year-budget .db-totals,.diploma-degree-page #one-year-budget .db-detail dl div {grid-template-columns:minmax(0,1fr);gap:1px}
.diploma-degree-page #one-year-budget .db-fees,.diploma-degree-page #one-year-budget .db-fees tbody {display:block}
.diploma-degree-page #one-year-budget .db-fees thead {position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
.diploma-degree-page #one-year-budget .db-fees tbody tr {display:grid;grid-template-columns:minmax(0,1fr) auto;gap:6px 8px;background:#fff;padding:10px;border-bottom:1px solid #d9dfe3}
.diploma-degree-page #one-year-budget .db-fees tbody :is(th,td) {display:block;padding:0;border:0}
.diploma-degree-page #one-year-budget .db-fees tbody td:last-child {grid-column:1/-1}
}`
};
