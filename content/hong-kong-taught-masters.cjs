const { renderProgrammePage, school, topic, esc, link, rows } = require('./masters-programmes.cjs');
const a=require('./hong-kong-taught-masters.json');
const hero=`<section class="page-hero services-hero" data-hero-refined="true" aria-label="港碩申請"><div class="band"><div class="service-hero-layout"><div><div class="eyebrow">OTC · 香港留學</div><h1>港碩申請</h1><h2>香港授課型碩士 · 2027 入學</h2><p class="hero-sub">比較八所大學的學費、入學要求和申請輪次。想兼讀或跨境上課，也可查學制和晚課安排。</p><div class="actions"><a class="btn btn-primary" href="https://wa.me/447947991572?text=港碩申請">立即諮詢</a><a class="btn btn-secondary btn-back" href="/zh/services/" title="留學服務">← 返回上級</a><a class="btn btn-secondary" href="/zh/site-directory/">全站目錄</a></div></div><aside class="service-hero-panel"></aside></div></div></section>`;
// 港碩代辦：評估報價，專業不限（2026-12-23 使用者確認，取代 £50）。新加坡院校不適用。
const payLink='https://wa.me/447947991572?text=%E4%BD%A0%E5%A5%BD%EF%BC%8C%E6%83%B3%E8%A9%95%E4%BC%B0%E5%A0%B1%E5%83%B9%EF%BC%9A';
const pay='<style id="cd-pay">html body .cd .cd-btns a[href*="buy.stripe.com"],html body .cd .cd-btns a[href*="buy.stripe.com"]:visited{background:#b5272d!important;color:#fff!important;font-weight:700}html body .cd .cd-btns a[href*="buy.stripe.com"]:hover{background:#74333a!important;color:#fff!important}</style>';
const card=p=>{
 const u=p.uni;
 const name=u?u.zh:p.code+' · '+p.title;
 const en=u?.en||p.en||p.region;
 const info=u?[['學費',u.fee.replace('按課程定價｜例：','').replace('按課程定價｜','').replace('按學分計｜','').replace('一年全日制 ','').replace('「一帶一路」商務傳意文學碩士','商務傳意').replace('商業分析理學碩士','商業分析')],['成績',u.score.replace('未設統一分數線，要求','')],['語言',u.lang.replace(/（部分.*$/,'')]]:p.facts;
 const date=p.checked||(u?'2026-12-10':/-(jd|llm)$/.test(p.id)?'2026-12-11':'2026-12-02');
 const hk=!/新加坡|南洋|NUS|NTU/.test(p.region)&&!p.id.startsWith('rule-');
 const consult='https://wa.me/447947991572?text='+encodeURIComponent('你好，想諮詢港碩申請「'+name+'」'+(p.en?'（'+p.en+'）':''));
 return `<article class="cd-card" id="${p.id}" data-subject="${p.subject}">
<div class="cd-top"><span class="cd-region">${esc(p.region)}</span><span class="cd-badge">${u?'QS 2027 第 '+u.qs:esc(p.badge)}</span></div>
<h3>${esc(name)}</h3><div class="hk-en" lang="${p.en?'en':'zh-Hant'}">${esc(p.en?en:p.badge+' · '+p.chips[0])}</div>
<p class="hk-focus">${esc(p.focus)}</p><dl class="em-facts">${rows(info)}</dl>
<template class="cd-more"><strong>${esc(en)}</strong><p>${esc(p.focus)}</p><h4>官方說明｜中文摘要</h4><p>${esc(p.intro)}</p><dl class="em-facts">${rows(p.facts)}</dl>${p.details.map(([h,t])=>`<h4>${esc(h)}</h4><p>${esc(t)}</p>`).join('')}<p class="cd-source">核對日期 ${date} · 中文摘要，非官方譯文。費用及要求以入學年度公告為準。</p><ul class="em-sources">${p.sources.map(([t,u])=>`<li>${link(u,t)}</li>`).join('')}</ul></template>
<div class="cd-btns"><a class="cd-p" href="${esc(p.url)}" target="_blank" rel="noopener" aria-label="${esc(name)} 官方說明">官方說明</a>${hk?'':`<a class=\"cd-s\" href=\"${consult}\" target="_blank" rel="noopener" aria-label="${esc(name)} 立即諮詢">立即諮詢</a>`}${hk?`<a class="cd-s" href="${payLink}" target="_blank" rel="noopener" aria-label="${esc(name)} 評估報價">評估報價</a>`:''}</div></article>`;
};

module.exports = () => renderProgrammePage(a, {
  hero, card, searchPlaceholder: '搜尋院校、課程、截止日',
  footer: '本頁精選部分課程，資料於 2026 年 12 月 2–28 日分項核對。院校卡列校級要求及學費例子，個別課程要求可能較高。往屆資料僅供參考。',
  sections: [
    ['申請概覽', 'overview', '申請安排', '修讀方式與申請輪次', [
      topic('study-mode', '全日制與兼讀制', '選校時把每週上課時間、修業年期和到校要求列在一起。需要學生簽證的申請人，還要向院校確認所選班別能否辦理入境手續。', 'cuhk-chinese', '中大中文課程'),
      'rounds',
    ]],
    ['學科規劃', 'business', '商管碩士', '行銷、資訊管理與人力資源', [
      topic('mgmt-marketing', '行銷管理', '想研究顧客如何選擇品牌，可從市場研究和消費者分析入手。整理一份自己做過的問卷或市場調查，說清楚結果如何影響行銷決策。', 'polyu-marketing', '理大市場管理'),
      topic('mgmt-information', '資訊系統', '有商科和資訊科技經驗的申請人，可用一個系統導入案例說明業務需求、技術選擇和實施成效。', 'hkust-ism', '科大資訊管理'),
      topic('mgmt-hr', '人力資源', '比較招聘、培訓及組織管理課程時，可從過去參與的團隊項目中選一個人員分工或績效評估問題，說明想深入研究的方向。', 'hkbu-mhrm', '浸大人力資源'),
    ]],
    ['學科規劃', 'media', '傳媒碩士', '品牌傳播與數碼媒體', [
      topic('media-marketing', '整合行銷傳播', '偏好廣告、公關或品牌策劃，可整理一項跨媒體活動，說明目標受眾、渠道選擇和成效。', 'cityu-imc', '城大整合營銷傳播'),
      topic('media-digital', '傳播與新媒體', '想研究社群平台或內容製作，可用一份作品或研究報告，分析不同平台如何影響觀眾參與。', 'cityu-cnm', '城大傳播與新媒體'),
    ]],
    ['學科規劃', 'gba-cs', '計算機', '大灣區就業與港新碩士比較', a.programmes.filter(p => p.subject === 'gba-cs').map(p => p.id), 'section-gba-cs'],
    ['學科規劃', 'electronics', '電子資訊', '本科就業或讀港碩，先看目標職位的學歷要求。薪資與回本試算見中大電子工程「詳情」。', a.programmes.filter(p => p.subject === 'electronics').map(p => p.id), 'section-electronics'],
    ['學科規劃', 'materials', '材料工程', '港三與城大、理大對口課程；其他國家看學科規劃「材料留學」', a.programmes.filter(p => p.subject === 'materials').map(p => p.id), 'section-materials'],
    ['學科規劃', 'environment', '環境碩士', '環境本科接讀或轉向管理；先查目標崗位的招聘要求，再決定讀不讀', a.programmes.filter(p => p.subject === 'environment').map(p => p.id), 'section-environment'],
    ['學科規劃', 'ai', '人工智能', '本科背景、學費與截止日', a.programmes.filter(p => p.subject === 'ai').map(p => p.id), 'section-ai'],
    ['學科規劃', 'social-data', '社科數據', 'AI 倫理、社會數據、計算社科怎麼選', [
      'social-hku-aies', 'social-hku-sda', 'social-cuhksz-css',
      topic('social-choose', '怎麼選', '先定畢業去向。想回內地進大廠做數據類崗位，優先量化課多、實習時間足的兩年制（如港中深計算社會科學）。想一年讀完、留港找研究或分析工作，看港大社會數據分析。喜歡倫理、政策與寫作，看港大人工智能倫理。手上只有一個錄取、另一個還在等：先問清留位費能否退、截止哪天，再決定要不要保底。', 'social-cuhksz-css', '港中深課程'),
      topic('social-after', '台灣與留港', '在香港就讀的內地學生，能在網上申請赴台觀光許可；在深圳就讀走不了這條路。畢業留港工作，港大和港中深應屆畢業生都能按非本地畢業生安排申請，首次逗留一般 24 個月，詳見「畢業留港」。', 'rule-iang', '畢業留港'),
    ], 'section-social-data'],
    ['學科規劃', 'law', '法律課程', '跨科與進階法律研習', [
      topic('law-conversion', '跨科讀法律', '非法學背景可比較各校法律博士（JD）的入學條件、修業年期和後續專業訓練。以執業為目標時，應另查專業資格要求。', 'hku-jd', '港大法律博士'),
      topic('law-advanced', '法學碩士', '已修讀法律的申請人，可先列出要加強的法律領域，再比較普通法、商法等方向的選修課及研究要求。', 'cuhk-llm', '中大普通法'),
    ]],
    ['學科規劃', 'social-work', '社工碩士', '課程與職業資格', [
      topic('social-work-study', '社會工作', '比較中大與理大課程時，要分清進修和專業訓練的差別。若希望畢業後註冊，應向註冊機構核對課程認可及實習要求。', 'polyu-msw', '理大社會工作'),
    ]],
    school(a, 'hku', '香港大學', '工程、商科與法律'),
    school(a, 'cuhk', '香港中文大學', '中文、社工與法律'),
    school(a, 'hkust', '香港科技大學', '資訊系統與商科'),
    school(a, 'polyu', '香港理工大學', '社工與市場管理'),
    school(a, 'cityu', '香港城市大學', '計算機、法律與傳播'),
    school(a, 'other', '其他院校', '浸大、教大與都大'),
    ['入學要求', 'entry', '學歷語言', '學系與課程要求', [
      topic('entry-background', '本科背景', '申請跨科課程時，把學過的先修科目、學分及相關工作經驗逐項對照課程要求。若課名不同，準備課程大綱供學系核對。', 'ai-hkust', '科大人工智能'),
      topic('entry-language', '語言要求', '授課語言和認可的語言考試要分開查。除總分外，逐項確認單科分數、考試版本、成績有效期及能否申請豁免。', 'eduhk-general', '教大語言要求'),
    ]],
    ['材料時程', 'documents', '材料面試', '提交文件與面試安排', ['docs', 'interview', 'rule-interview']],
    ['費用資助', 'costs', '費用預算', '報名費、學費與資助', [
      topic('application-cost', '申請支出', '同時申請多個課程時，逐項列出報名費、成績單寄送和學歷驗證費。付款前核對課程編號，並保存收據。', 'hku-business', '港大商學院'),
      topic('tuition-budget', '學費與資助', '比較按學分和按全期收費的課程時，先換算整個學位的學費，再加住宿及交通。查清獎學金是否另行申請，收到書面確認後才從預算扣除。', 'polyu-general', '理大費用示例'),
    ]],
    ['簽證行前', 'commute', '跨境通勤', '認證與口岸時間', ['rule-commute', 'rule-border'], 'section-commute'],
    ['簽證行前', 'stay', '畢業留港', '非本地畢業生留港安排', ['rule-iang', 'rule-iang-extend'], 'section-rules'],
    ['申請服務', 'services', '專業代辦', '委託範圍與收費', ['service', 'fee', 'related']],
  ],
}).replace('</head>', pay + '</head>');
