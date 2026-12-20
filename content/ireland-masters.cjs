const { renderProgrammePage, school, topic, esc, link, rows } = require('./masters-programmes.cjs');
const a=require('./ireland-masters.json');
const hero=`<section class="page-hero services-hero" data-hero-refined="true" aria-label="愛爾蘭碩士"><div class="band"><div class="service-hero-layout"><div><div class="eyebrow">OTC · 愛爾蘭留學</div><h1>愛爾蘭碩士</h1><h2>授課型碩士 · 2027 入學</h2><p class="hero-sub">比較八所大學的學費、均分和雅思要求，也可查畢業留愛和資金證明。</p><div class="actions"><a class="btn btn-primary" href="https://wa.me/447947991572?text=愛爾蘭碩士">立即諮詢</a><a class="btn btn-secondary btn-back" href="/zh/services/" title="留學服務">← 返回上級</a><a class="btn btn-secondary" href="/zh/site-directory/">全站目錄</a></div></div><aside class="service-hero-panel"></aside></div></div></section>`;
const card=p=>{
 const name=p.region+' · '+p.title;
 const consult='https://wa.me/447947991572?text='+encodeURIComponent('想問愛爾蘭碩士「'+name+'」（'+p.en+'）');
 return `<article class="cd-card" id="${p.id}" data-subject="${p.subject}">
<div class="cd-top"><span class="cd-region"><b>${esc(p.region)}</b><br>${esc(p.regionEn)}</span><span class="cd-badge">${esc(p.badge)}</span></div>
<h3>${esc(p.title)}</h3><div class="hk-en" lang="en">${esc(p.en)}</div>
<p class="hk-focus">${esc(p.focus)}</p><dl class="em-facts">${rows(p.facts)}</dl>
<template class="cd-more"><strong>${esc(p.en)}</strong><p>${esc(p.focus)}</p><h4>官方說明｜中文摘要</h4><dl class="em-facts">${rows(p.facts)}</dl>${p.details.map(([h,t])=>`<h4>${esc(h)}</h4><p>${esc(t)}</p>`).join('')}<p class="cd-source">核對日期 2026-12-16 · 中文摘要，非官方譯文。標明「第三方」的數字來自留學資訊網站，以學校當年公告為準。</p><ul class="em-sources">${p.sources.map(([t,u])=>`<li>${link(u,t)}</li>`).join('')}</ul></template>
<div class="cd-btns"><a class="cd-p" href="${esc(p.url)}" target="_blank" rel="noopener" aria-label="${esc(name)} 官方說明">官方說明</a><a class="cd-s" href="${consult}" target="_blank" rel="noopener" aria-label="${esc(name)} 立即諮詢">立即諮詢</a></div></article>`;
};

module.exports = () => renderProgrammePage(a, {
  hero, card, searchPlaceholder: '搜尋院校、課程、均分',
  footer: '本頁精選部分課程，原有院校資料於 2026 年 12 月 16 日核對。QS 為 2027 世界大學綜合排名。學費為非歐盟學生一年全日制，年度見各卡。',
  sections: [
    ['申請概覽', 'overview', '選校方向', '成績、課程與地點', [
      'rounds',
      topic('study-plan', '入學安排', '確認課程的開學月份及上課地點，再從入學日倒推畢業證明、語言考試、住宿和入境手續的準備時間。不同學期的選修安排也要分開查。', 'mu-29', '梅努斯商業分析'),
    ]],
    ['學科規劃', 'marketing', '行銷碩士', '品牌、數碼行銷與客戶項目', [
      topic('digital-marketing', '數碼行銷', '想做網上推廣，可比較數碼策略和內容行銷課程。用一次推廣活動說明目標客群、平台選擇和轉換成效。', 'tcd-2', '聖三一數碼行銷'),
      topic('marketing-practice', '行銷實務', '希望累積客戶項目經驗，可比較企業合作方式、團隊分工和成果評核。申請時挑一個案例，交代自己負責的工作。', 'ucd-7', '都柏林大學行銷'),
    ]],
    ['學科規劃', 'business', '商管碩士', '商業分析、金融與會計', [
      topic('business-analytics', '商業分析', '整理數學、統計及程式設計的修課紀錄，再用一份分析報告說明如何從資料找出業務問題、提出建議。', 'ucd-8', '都柏林大學商業分析'),
      topic('finance-study', '金融與會計', '偏好投資分析或企業融資，可比較金融課程的量化內容。想走會計專業，另查課程與目標專業考試的銜接。', 'ucc-12', '科克企業金融'),
      topic('hotel-management', '酒店管理', '有旅遊或服務業經驗，可從客房收益、人員調度或顧客服務中選一項營運問題，說明希望透過碩士課程補足的能力。', 'tud-32', '都柏林理工酒店管理'),
    ]],
    ['學科規劃', 'technology', '理工碩士', '計算機、數據與人工智能', [
      topic('computing-study', '計算機科學', '先分清課程是給已有程式基礎的學生進修，還是接受跨科申請。核對先修要求後，可整理程式作業，準備解釋演算法和測試方法。', 'tcd-5', '聖三一計算機'),
      topic('ai-study', '數據與人工智能', '比較數據科學與人工智能時，留意統計建模、機器學習和軟件開發的比重。用一個項目說明資料來源、模型選擇和驗證結果。', 'galway-19', '高威人工智能'),
    ]],
    ['學科規劃', 'languages', '語言碩士', '英語教學與翻譯', [
      topic('tesol-study', '英語教學', '想從事教學，可比較課堂觀察、教案設計和語言研究的安排。已有教學經驗的申請人可用一次課堂實例說明研究興趣。', 'ul-23', '利默里克英語教學'),
      topic('translation-study', '翻譯研究', '先查當年開設的語言組合，再比較筆譯、翻譯科技和研究方法。整理譯例時，可附上原文、譯文和處理專有名詞的思路。', 'dcu-27', '都柏林城市大學翻譯'),
    ]],
    school(a, 'tcd', '都柏林聖三一大學', '商科與計算機'),
    school(a, 'ucd', '都柏林大學', '商科與計算機'),
    school(a, 'ucc', '科克大學', '商科、數據與語言'),
    school(a, 'galway', '高威大學', '人工智能與金融'),
    school(a, 'ul', '利默里克大學', '金融與英語教學'),
    school(a, 'dcu', '都柏林城市大學', '計算機與翻譯'),
    school(a, 'other', '其他大學', '梅努斯與都柏林理工'),
    ['入學要求', 'entry', '成績要求', '學位等級與先修科目', [
      'rule-33',
      topic('academic-entry', '先修與語言', '核對本科學位等級後，再查學系要求的指定科目及英語單項分數。若同一所大學有幾個相近課程，請逐一確認考試版本和補交期限。', 'tcd-3', '聖三一行銷要求'),
    ], 'section-rules'],
    ['材料時程', 'documents', '申請準備', '文件與遞交時間', ['docs', 'rule-36']],
    ['費用資助', 'costs', '學費預算', '非歐盟學費與獎學金', [
      topic('tuition-budget', '學費比較', '比較都柏林和其他城市時，按同一入學年度及適用的學費類別計算全期費用，再加租金、押金和通勤開支。每張課程卡都列有學費參考和資料來源。', 'galway-16', '高威學費示例'),
      topic('funding', '校內資助', '先確認獎學金是否適用於目標學院、課程和入學年度。把獎學金申請截止日及通知日期與學費訂金期限並列，預留未獲資助時的資金。', 'dcu-26', '城市大學資助示例'),
    ]],
    ['簽證行前', 'stay', '簽證居留', '資金證明與畢業安排', ['rule-35', 'rule-34']],
    ['申請服務', 'services', '專業代辦', '服務範圍與第三方費用', ['service', 'fee', 'related']],
  ],
});
