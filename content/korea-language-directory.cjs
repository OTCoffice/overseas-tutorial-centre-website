const {pageShell}=require('../site');
const g=require('./global-language-directory.json').find(c=>c.slug==='south-korea');
const {government}=require('./language-school-government.cjs');
const C=require('./korea-language-courses.json');
const tabOf=r=>/首爾/.test(r)?'seoul':/京畿|仁川/.test(r)?'capital':/釜山/.test(r)?'busan':'regional';
const a={path:'/zh/language-school-alliance/south-korea/',name:'韓國語校',titleZh:'韓國語言學校｜學校目錄・申請代辦｜海外督導 OTC',
 summaryZh:`按地區比較韓國 ${g.schools.length} 筆語學堂與校區資料、學費及開課日。附高麗大學韓國語中心海外碩士學歷認證、海牙認證與 D-4-1 簽證文件說明。`,
 shareImageZh:'/assets/social/south-korea-language-schools-share-20261211.png',socialImageVersion:'v=20261211-us-style',socialImageWidth:1200,socialImageHeight:600,socialImageSource:'share-only',
 programmes:g.schools.map((s,i)=>{const c=C[s.url];const facts=c?[['上課時間',c.time],['費用',c.fee],['簽證',c.visa]].filter(x=>x[1]).map(([h,t])=>h+'：'+t).join('；')+'。':'';
  let fee=c&&c.fee?c.fee.replace(/^費用：/,'').split('；')[0].replace(/學費\s*/g,''):'';if(!fee||/未列/.test(fee))fee='以官網為準';
  return {fee,id:'ks-'+(i+1),subject:tabOf(s.region),status:'check',region:s.city,badge:s.type==='語言學校'?'語言學校':'大學附設',code:s.nameZh||s.name,title:s.nameZh?s.name:'',
  duration:s.region,intro:c?.intro||s.summary.split('。')[0]+'。',background:s.type,language:(c&&c.term)||'程度按分班測試',deadline:(c&&c.intake)||'開課日、週數與截止按官方當期公告',url:c?.guide?c.src:s.url,guide:c?.guide,
  details:[c?['官方課程資料',facts]:['官方課程資料','學期、上課時間與學費未在官網公開頁核到，以校方當期招生公告為準。'],...(c?.schedule?[['2027 年報名與開課',c.schedule]]:[]),['申請前確認','名額、宿舍、分班及 D-4 簽證材料按校方當期公告核對；語學堂錄取不等於簽證核准。']],
  sources:[...(c?.guide?.sources||(c?[['課程／學費官方頁',c.src]]:[])),['學校官方網站',s.url]],checked:c?.checked||(c?'2026-11-29':s.checkedAt)};}),
 guide:[]};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const link=(url,text)=>`<a href="${esc(url)}" target="_blank" rel="noopener">${esc(text)}</a>`;
const notes=guide=>guide.sections.map(([title,body])=>`<div><h4>${esc(title)}</h4><p>${esc(body)}</p></div>`).join('');
const schoolGuide=({guide:g,checked,id})=>`
<details class="school-guide" id="${g.id}" data-school="${id}">
<summary>${esc(g.title)}</summary>
<div class="kg-body">
<div class="kg-notes">${notes(g)}</div>
<p class="kg-example"><b>詢問範例 · <a href="mailto:korean@korea.ac.kr">korean@korea.ac.kr</a></b>「${esc(g.example)}」</p>
<p class="kg-date">${esc(g.deadline)}</p>
<div class="kg-sources"><span>核對 ${checked}</span>${g.sources.map(([t,u])=>link(u,t)).join('')}<a href="#${id}">查看課程與學費 ↓</a></div>
</div></details>`;
const card=p=>`<article class="cd-card" id="${p.id}" data-subject="${p.subject}" data-status="${p.status}">
<div class="cd-top"><span class="cd-region">${esc(p.region)}</span><span class="cd-badge">${esc(p.badge)}</span></div>
<h3>${esc(p.code)}${p.title?` <span>${esc(p.title)}</span>`:''}</h3>
<div class="cd-chips"><span>${esc(p.duration)}</span><span>核對 ${esc(p.checked)}</span></div>
<p class="cd-desc">${esc(p.intro)}${p.guide?` <a href="#${p.guide.id}">學歷認證及詢問範例</a>`:''}</p>
<dl class="em-facts"><div><dt>類別</dt><dd>${esc(p.background)}</dd></div><div><dt>課程</dt><dd>${esc(p.language)}</dd></div></dl>
<p class="em-fee"><b>學費</b> ${esc(p.fee)}</p>
<p class="em-deadline"><b>開課</b> ${esc(p.deadline)}</p>
<template class="cd-more"><p class="cd-source">官方說明｜中文摘要 · 學校資料</p>${p.details.map(([h,t])=>`<h4>${esc(h)}</h4><p>${esc(t)}</p>`).join('')}${p.guide?notes(p.guide):''}<p class="cd-source">核對：${esc(p.checked)}。${p.guide?'依官方資料整理，當期課程以校方公告為準。':'以下為學校官方資料的中文摘要，非官方譯文；當期課程以校方公告為準。'}</p><ul class="em-sources">${p.sources.map(([t,u])=>`<li>${link(u,t)}</li>`).join('')}</ul></template>
<div class="cd-btns"><a class="cd-p" href="${esc(p.url)}" target="_blank" rel="noopener" aria-label="${esc(p.code)} 官方說明">官方說明</a><a class="cd-s" href="https://wa.me/447947991572?text=%E4%BD%A0%E5%A5%BD%EF%BC%8C%E6%83%B3%E8%A9%95%E4%BC%B0%E5%A0%B1%E5%83%B9%EF%BC%9A" target="_blank" rel="noopener">評估報價</a></div>
</article>`;
const guides=[['申請流程','<ol><li>提供學習目標、開課月份、週數、韓語程度與預算。</li><li>比較課程、確認名額、完整報價及取消條款。</li><li>按校方程序準備及遞交申請。</li><li>確認入學，準備 D-4 簽證材料與行前安排。</li></ol>'],
 ['簽證資格',government('south-korea')],
 ['服務費用','<p><b>簽約語學堂：</b>申請代辦及簽證材料協助免收 OTC 代辦費。</p><p><b>未簽約語學堂：</b>校方不付佣金，OTC 只收少量代辦費，比一般韓國本科、插班、碩士申請便宜，按學校於開始前書面確認。</p><p>學費、報名費、住宿、翻譯、保險、簽證官費等第三方費用另付。</p><p>相關服務：<a href="/zh/services/korea-transfer-application/">韓國插班</a> · <a href="/zh/services/korea-undergraduate-application/">韓國本科</a> · <a href="/zh/services/korea-masters-application/">韓國碩士</a></p>'],
 ['資料說明','<p>'+g.sources.map(x=>`<a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.title)} ↗</a>`).join(' · ')+'</p><p>本清單不是全國完整登記冊；收錄不表示每所學校均與 OTC 簽有合作協議。同校不同校區分開列示；實際校區、開課與代辦安排由校方確認。</p>']];
const ids=['process','government','service','notes'];const guide=guides.map(([t,b],i)=>`<details class="em-guide" id="${ids[i]}"><summary>${t}</summary><div class="em-guide-body one">${b}</div></details>`).join('');
const render=()=>pageShell({title:a.titleZh,current:'services',bodyClass:'korea-language-page',lang:'zh-Hant',locale:'zh',path:a.path,description:a.summaryZh,image:a.shareImageZh+'?'+a.socialImageVersion,imageWidth:a.socialImageWidth,imageHeight:a.socialImageHeight,imageAlt:a.name,body:`
<main class="em-directory cd" id="directory">
<header class="em-heading"><div><p class="em-kicker">OTC · 語校聯盟</p><h1>${a.name}<span>大學語學院 · 城市與校區</span></h1></div><a class="em-catalogue" href="https://www.studyinkorea.go.kr/in/plan/schoolType.do?tab=korean-language-institute" target="_blank" rel="noopener">官方目錄 ↗</a></header>
<p class="em-intro">按城市比較大學附設語學院與語言學校；先查官方課程，再確認名額與費用。</p>
<div class="em-controls"><div class="em-tabs" role="group" aria-label="項目分類"><button type="button" data-subject="all" aria-pressed="true">全部</button><button type="button" data-subject="seoul" aria-pressed="false">首爾</button><button type="button" data-subject="capital" aria-pressed="false">京仁</button><button type="button" data-subject="busan" aria-pressed="false">釜山</button><button type="button" data-subject="regional" aria-pressed="false">地方</button></div><input id="em-search" type="search" aria-label="搜尋項目" placeholder="學校、城市、校區或簽證"></div>
<div class="em-refine"><select id="em-fund" aria-label="資助類型" hidden><option value="all">全部</option></select><select id="em-status" aria-label="申請狀態" hidden><option value="all">全部</option></select><button type="button" id="em-reset">清除篩選</button></div>
<p class="em-tip"><strong>想讀完語學堂再升學？</strong>插班或本科另看 <a href="/zh/services/korea-transfer-application/">韓國插班</a>；語學堂錄取不等於學位錄取。</p>
<details class="school-guide" id="visa-free-term" open>
<summary>一期免簽｜只讀一期要不要辦 D-4</summary>
<div class="kg-body">
<div class="kg-notes"><div><h4>一般不用辦</h4><p>一期約 10 週，70 天左右。香港特區護照和台灣護照免簽可停留 90 天，讀一期夠用。</p></div><div><h4>先問學校收不收</h4><p>各校規矩不同。成均館大學寫明免簽可以入讀，超過 3 個月就要換 D-4；有的學校可能另有要求，報名前先問清楚。</p></div><div><h4>90 天怎麼算</h4><p>由入境那天算起，不是開學那天。別太早到，結業後也要在期限內離境。</p></div><div><h4>想接著讀第二期</h4><p>要換 D-4。人在韓國不一定換得了，可能要出境重新辦，所以有打算連讀的，出發前就先辦好 D-4。</p></div></div>
<p class="kg-example"><b>出發前</b>香港、台灣護照免辦電子旅行許可（K-ETA），暫定到 2027 年 12 月 31 日。大陸護照沒有這項免簽，只讀一期也要先問學校和領館辦短期簽證（C-3）。</p>
<div class="kg-sources"><span>核對 2026-12-26；能否入境以韓國出入境機關為準</span><a href="https://koreansli.skku.edu/ksli_eng/program/visa.do" target="_blank" rel="noopener">成均館大學簽證說明</a><a href="https://www.immd.gov.hk/pdf/Visa-free%20Access%20or%20Visa-on-arrival%20for%20HKSAR%20passport%20list_Eng.pdf" target="_blank" rel="noopener">香港入境處免簽名單</a><a href="https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=332884" target="_blank" rel="noopener">韓國電子旅行許可公告</a></div>
</div></details>
<details class="school-guide" id="d4-transfer" open>
<summary>D-4 換校｜人在韓國能不能換語學堂</summary>
<div class="kg-body">
<div class="kg-notes"><div><h4>原則：先出境</h4><p>語學堂學生換校，原則上要先離開韓國，拿新學校的入學許可重新辦 D-4 簽證，再入境。</p></div><div><h4>例外：可以留在韓國換</h4><p>一是語學堂停辦等原因，不是學生自己造成的；二是有韓語能力考試（TOPIK）3 級或社會統合課程同等成績，並有正當理由。例外只適用於換到一般大學以上的語學堂。</p></div><div><h4>換校後要申報</h4><p>獲准換校後，15 天內向管轄出入境機關申報，帶護照、外國人登錄證、新學校在學證明和舊學校除籍證明。</p></div><div><h4>先別急著退學</h4><p>東國大學的手冊列明，D-4 學生退學獲受理後 15 天內取消簽證資格。先拿到新學校錄取、問清出入境機關，再辦退學；出席率不好的更要先問。</p></div></div>
<p class="kg-example"><b>三步走</b>先問新學校收不收境內換校生，再問管轄出入境機關（外國人綜合諮詢電話 1345）自己算不算例外，最後才跟原學校辦退學。</p>
<div class="kg-sources"><span>核對 2026-12-23；規定以韓國出入境機關為準</span><a href="https://k-labor.co.kr/main/visa_list.html?lang=ko&amp;v_sign=D-4&amp;v_name=%EC%9D%BC%EB%B0%98%EC%97%B0%EC%88%98" target="_blank" rel="noopener">D-4 居留規定整理（韓文）</a><a href="https://interlang.dongguk.edu/pdf/2026/26%20%EC%96%B4%ED%95%99%EC%97%B0%EC%88%98%EC%83%9D%20%EA%B0%80%EC%9D%B4%EB%93%9C%EB%B6%81_%EC%A4%91%EA%B5%AD%EC%96%B4.pdf" target="_blank" rel="noopener">東國大學語學堂手冊</a></div>
</div></details>
<details class="school-guide" id="d4-to-d2" open>
<summary>D-4 換 D-2｜語學堂出勤率要多少</summary>
<div class="kg-body">
<div class="kg-notes"><div><h4>先守住 70%</h4><p>祥明大學換簽通知：上學期或本學期出勤率低於 70%，要另交原因說明；低於 60% 不受理代辦。各校做法不同。</p></div><div><h4>別只算總平均</h4><p>上例看的是單一學期，上學期高分未必能抵本學期缺課。</p></div><div><h4>延期另有規定</h4><p>法務部指南（2018 年版）：語學研修生出勤率 70% 以下，首次交說明後可延期，連續兩次以上限制延期。</p></div><div><h4>開學前換好</h4><p>淑明女子大學要求開學前由 D-4 換成 D-2；出勤證明、材料清單向本科學校國際處確認。</p></div></div>
<p class="kg-example"><b>怎麼問</b>向本科學校國際處要換簽材料清單；仍不清楚，打外國人綜合諮詢電話 1345。</p>
<div class="kg-sources"><span>核對 2026-12-30；能否換簽由韓國出入境機關審核</span><a href="https://www.smu.ac.kr/_attach/file/2025/01//gnOslxVpMiSNHZWHbPIg.pdf" target="_blank" rel="noopener">祥明大學 D-2 換簽通知</a><a href="https://research.kau.ac.kr/upfile/2022/11/20221108163943-8217.pdf" target="_blank" rel="noopener">法務部留學生簽證指南（韓文）</a><a href="https://www.sookmyung.ac.kr/en/university-life/notice.do?mode=download&amp;articleNo=83890&amp;attachNo=36570" target="_blank" rel="noopener">淑明女子大學簽證指南</a></div>
</div></details>
${a.programmes.filter(p=>p.guide).map(schoolGuide).join('')}
<div class="em-count"><h2>學校目錄</h2><span role="status" aria-live="polite"><b id="em-count">${a.programmes.length}</b> / ${a.programmes.length} 筆學校／校區</span></div>
<div class="em-grid">${a.programmes.map(card).join('')}</div><p id="em-empty" hidden>沒有符合的項目，請調整條件或清除篩選。</p>
<p class="em-checked">名單擴充：${esc(g.updatedAt)} · 按政府目錄及校方資料整理，不代表當期仍有名額。完整名單見 <a href="https://www.studyinkorea.go.kr/in/plan/schoolType.do?tab=korean-language-institute" target="_blank" rel="noopener">Study in Korea</a>。</p>
<section class="em-guides" aria-label="共用申請說明">${guide}</section>
</main>
<style>
.korea-language-page .em-fee{margin:0;font-size:12px;line-height:1.5;color:#74333a;font-weight:700;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.korea-language-page .em-fee b{color:#5b6472;font-weight:600;margin-right:4px}
.korea-language-page .em-directory{max-width:1120px;margin:0 auto;padding:22px 20px 32px;color:#303b43;font-family:Arial,"Noto Sans TC",sans-serif;font-size:13px}
.em-heading{display:flex;align-items:center;justify-content:space-between;gap:16px;border-left:3px solid #74333a;padding-left:12px}.em-heading h1{font-size:24px;line-height:1.35;margin:0;color:#1b263d}.em-heading h1 span{display:block;font-size:12px;font-weight:400;color:#677078;margin-top:3px}.em-kicker{margin:0 0 3px;font-size:10px;letter-spacing:.08em;color:#68756c}.em-catalogue{white-space:nowrap;font-size:12px;color:#44514a}.em-intro{margin:12px 0;color:#606970;font-size:12px}
.em-controls{display:flex;gap:12px;align-items:center;border-top:1px solid #deded8;padding-top:12px}.em-tabs{display:flex;gap:5px;flex-wrap:wrap}.em-tabs button,.em-refine select,.em-refine button,#em-search{font:inherit;font-size:12px;border:1px solid #d4d8d4;background:#fcfcfa;color:#39423d;border-radius:5px;min-height:34px;padding:6px 10px}.em-tabs button{border-radius:18px;cursor:pointer}.em-tabs button[aria-pressed="true"]{background:#344139;color:#fff;border-color:#344139}#em-search{margin-left:auto;flex:0 1 220px;min-width:0;width:220px;max-width:100%;min-height:30px;height:30px;padding:4px 8px;font-size:12px;line-height:20px}#em-search::placeholder{font-size:12px}.em-refine{display:flex;gap:7px;align-items:center;margin:8px 0 10px}.em-refine button{background:transparent;border-color:transparent;color:#68716c;cursor:pointer}.em-tip{padding:8px 10px;margin:0 0 12px;background:#f0f2ef;border:1px solid #e1e4df;border-radius:4px;font-size:12px;line-height:1.6}.em-tip strong{color:#40564a;margin-right:5px}.em-count{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;gap:10px}.em-count h2{font-size:13px;margin:0}.em-count>span{color:#6a736d;font-size:11px}.em-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.korea-language-page .cd-card{background:#fdfdfb;border:1px solid #d5d9d3;border-radius:7px;padding:11px;display:flex;flex-direction:column;gap:7px;min-width:0;scroll-margin-top:100px}.korea-language-page .cd-card[hidden]{display:none}.cd-top{display:flex;gap:7px;align-items:flex-start;justify-content:space-between}.cd-region{font-size:10px;line-height:1.5;color:#727970}.cd-badge{font-size:10px;white-space:nowrap;padding:2px 5px;background:#e9e9e4;color:#64685e;border-radius:3px}.cd-badge.funded{background:#e3ebe3;color:#3b5843}.korea-language-page .cd-card h3{margin:0;font-size:14px;line-height:1.45;color:#29332e}.cd-card h3 span{display:block;font-size:13px;font-weight:600}.cd-chips{display:flex;flex-wrap:wrap;gap:4px}.cd-chips span{font-size:10px;padding:2px 5px;background:#f0f1ec;border:1px solid #e4e6df;border-radius:3px}.cd-desc{font-size:12px;line-height:1.65;margin:0;flex:1;color:#58615a}.em-facts{margin:0;font-size:11px;line-height:1.65}.em-facts>div{display:flex;gap:7px}.em-facts dt{flex:0 0 24px;color:#7a817b}.em-facts dd{margin:0;overflow-wrap:anywhere}.em-deadline{margin:0;font-size:10px;line-height:1.6;background:#f2f3f0;border:1px solid #e7e8e3;padding:5px 6px;border-radius:3px}.em-deadline b{font-weight:400;color:#747c74;margin-right:4px}
.korea-language-page .cd .cd-btns{display:flex;flex-wrap:nowrap;gap:0;background:#e1e4e8;border:1px solid #c8ced6;border-radius:5px;margin-top:1px}
.korea-language-page .cd .cd-btns .cd-p,.korea-language-page .cd .cd-btns .cd-p:visited,.korea-language-page .cd .cd-btns .cdx-btn{display:flex;align-items:center;justify-content:center;flex:1 1 0;min-width:0;background:transparent;color:#364152;border:0;border-radius:0;box-shadow:none;padding:7px 5px;min-height:36px;font:inherit;font-size:12px;line-height:1.4;text-decoration:none}
.korea-language-page .cd .cd-btns .cdx-btn{border-left:1px solid #c8ced6;cursor:pointer}.korea-language-page .cd .cd-btns .cd-p:hover,.korea-language-page .cd .cd-btns .cdx-btn:hover{background:#d5dae0;color:#1b263d}.em-directory :focus-visible{outline:2px solid #526780;outline-offset:2px}.em-checked{font-size:11px;color:#747c74;line-height:1.7;margin:12px 0 20px}.em-guides{border-top:1px solid #d7dcd5}.em-guide{border-bottom:1px solid #d7dcd5}.em-guide summary{padding:12px 0;cursor:pointer;font-weight:600;font-size:13px}.em-guide-body.one{grid-template-columns:1fr}.em-guide-body{padding:0 0 12px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;line-height:1.8}.em-guide-body h3{font-size:13px;margin:0 0 5px}.em-guide-body p{margin:0 0 6px}.em-guide-body a{color:#74333a}.em-guide-body table{width:100%;border-collapse:collapse;font-size:12px}.em-guide-body th,.em-guide-body td{border:1px solid #dde0d8;padding:6px;text-align:left}.em-guide-body ol{padding-left:20px}.korea-language-page .cd-source{font-size:12px;color:#647080}.korea-language-page .cdx-c{display:none}.korea-language-page .cdx-b h4{font-size:14px;margin:12px 0 4px}.korea-language-page .cdx-links{display:none}
@media(max-width:900px){.em-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.em-controls{flex-wrap:wrap}#em-search{flex:0 1 220px}}
@media(max-width:600px){.korea-language-page .em-directory{padding:16px 12px 24px}.em-heading{gap:8px;padding-left:9px}.em-heading h1{font-size:21px}.em-heading h1 span{font-size:10px}.em-catalogue{font-size:10px;white-space:normal;max-width:65px}.em-intro{font-size:11px}.em-controls{gap:8px;padding-top:9px}.em-tabs{width:100%;gap:4px}.em-tabs button{padding:6px 9px;font-size:11px}#em-search{width:220px;max-width:100%;min-width:0;flex:0 1 220px;margin-left:0;font-size:12px}#em-search:focus{font-size:16px}.em-refine{flex-wrap:wrap;gap:4px}.em-refine select,.em-refine button{font-size:11px;padding:6px}.em-grid,.em-guide-body{grid-template-columns:1fr}.korea-language-page .cd .cd-btns .cd-p,.korea-language-page .cd .cd-btns .cdx-btn{min-height:40px}.korea-language-page .site-header .nav{padding-top:8px;padding-bottom:8px;gap:8px}.korea-language-page .site-header .brand small{display:none}.korea-language-page .site-header .brand-mark{width:30px;height:30px}.korea-language-page .site-header .nav-links{gap:2px}.korea-language-page .site-header .nav-links a{font-size:11px;padding:5px 6px}}
.korea-language-page .cd .cd-btns .cd-s,.korea-language-page .cd .cd-btns .cd-s:visited{display:flex;align-items:center;justify-content:center;flex:1 1 0;min-width:0;padding:7px 5px;min-height:36px;font-size:12px;line-height:1.4;text-decoration:none;border-left:1px solid #c8ced6;background:#74333a;color:#fff}
@media(max-width:700px){html:root body.korea-language-page:is(body,#otc-compact-layout) .otc-auto-hero :is(.oah-actions,#hero-facts.hf-compact)>a.oah-btn{height:32px!important;padding:0 12px!important;font-size:13px!important}}
.korea-language-page .cd .cd-btns{overflow:hidden}.korea-language-page .cd .cd-btns .cdx-btn{background:#4b5563;color:#fff}.korea-language-page .cd .cd-btns .cdx-btn:hover{background:#374151;color:#fff}
.korea-language-page .school-guide{scroll-margin-top:86px;border:1px solid #d9d6ca;border-left:3px solid #aa8c42;border-radius:5px;background:#fffdf8;margin:10px 0 12px;overflow-wrap:anywhere}
.korea-language-page .school-guide summary{padding:9px 12px;cursor:pointer;font:700 14px/1.55 "Noto Serif TC","Noto Serif CJK TC",serif;color:#203452}
.korea-language-page .school-guide[open] summary{border-bottom:1px solid #e5dfd0;background:#f8f4ea}
.korea-language-page .kg-body{padding:14px;font-size:13px;line-height:1.7}
.korea-language-page .kg-notes{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px 26px}
.korea-language-page .kg-notes h4{margin:0 0 3px;font-size:14px;color:#783938}
.korea-language-page .kg-notes p{margin:0}
.korea-language-page .kg-example{margin:14px 0 9px;padding:10px 12px;border-radius:4px;background:#edf2ee;color:#253d34}
.korea-language-page .kg-example b{display:block;margin-bottom:4px}
.korea-language-page .kg-date{margin:0 0 10px}
.korea-language-page .kg-sources{display:flex;align-items:baseline;gap:4px 15px;flex-wrap:wrap;padding-top:8px;border-top:1px solid #e5dfd0;font-size:12px;color:#525f6c}
.korea-language-page :is(.school-guide,.cd-desc) a{text-decoration:underline;text-underline-offset:3px;color:#753136}
html:root body.korea-language-page:is(body,#otc-compact-layout) .otc-auto-hero a:focus-visible{outline:2px solid #ffdc83!important;outline-offset:2px}
@media(max-width:760px){
 .korea-language-page .kg-notes{grid-template-columns:minmax(0,1fr)}
 .korea-language-page .kg-body{padding:12px}
 html:root body.korea-language-page:is(body,#otc-compact-layout) .otc-auto-hero .oah-in.has-facts{padding:15px 12px!important;gap:9px!important;grid-template-columns:minmax(0,1fr)!important}
 html:root body.korea-language-page:is(body,#otc-compact-layout) .otc-auto-hero h1{font:700 22px/1.35 "Noto Serif TC","Noto Serif CJK TC",serif!important;margin:4px 0!important}
 html:root body.korea-language-page:is(body,#otc-compact-layout) .otc-auto-hero :is(p,.oah-actions a,.oah-links a,#hero-facts>a,#hero-facts>a *),body.korea-language-page #directory .cd-desc{font:400 12px/1.65 Arial,"Noto Sans TC",sans-serif!important;letter-spacing:normal!important}
 html:root body.korea-language-page:is(body,#otc-compact-layout) .otc-auto-hero p{margin:0!important}
 html:root body.korea-language-page:is(body,#otc-compact-layout) .otc-auto-hero :is(.oah-actions,#hero-facts.hf-compact){display:flex!important;flex-wrap:wrap!important;gap:5px!important;justify-content:flex-start!important;margin:0!important}
 html:root body.korea-language-page:is(body,#otc-compact-layout) .otc-auto-hero .oah-actions{margin:8px 0 5px!important}
 html:root body.korea-language-page:is(body,#otc-compact-layout) .otc-auto-hero :is(.oah-actions,#hero-facts.hf-compact)>a{box-sizing:border-box!important;display:inline-flex!important;flex:0 0 auto!important;align-items:center!important;justify-content:center!important;min-width:0!important;width:max-content!important;min-height:0!important;height:22px!important;white-space:nowrap!important;padding:0 4px!important;gap:0!important}
 html:root body.korea-language-page:is(body,#otc-compact-layout) .otc-auto-hero #hero-facts.hf-compact>a::before{top:calc(50% - 5.5px)!important}
 html:root body.korea-language-page:is(body,#otc-compact-layout) .otc-auto-hero #hero-facts .hf-value{display:inline!important;margin:0!important;white-space:nowrap!important}
 html:root body.korea-language-page:is(body,#otc-compact-layout) .otc-auto-hero #hero-facts :is(.hf-note,.hf-more){display:none!important}
}
</style>
<script>(()=>{const r=document.querySelector('.em-directory'),cards=[...r.querySelectorAll('.cd-card')],q=r.querySelector('#em-search'),fund=r.querySelector('#em-fund'),status=r.querySelector('#em-status'),tabs=[...r.querySelectorAll('.em-tabs button')];let subject='all';const guides=[...r.querySelectorAll('.school-guide[data-school]')];
const searchable=new Map(cards.map(c=>[c,(c.innerText+' '+(guides.find(n=>n.dataset.school===c.id)?.textContent||'')).toLowerCase()]));
function update(){const term=q.value.trim().toLowerCase();let n=0;cards.forEach(c=>{const visible=(subject==='all'||c.dataset.subject===subject)&&(fund.value==='all'||c.dataset.fund===fund.value)&&(status.value==='all'||c.dataset.status===status.value)&&searchable.get(c).includes(term);c.hidden=!visible;if(visible)n++});guides.forEach(g=>g.hidden=document.getElementById(g.dataset.school).hidden);r.querySelector('#em-count').textContent=n;r.querySelector('#em-empty').hidden=n>0}tabs.forEach(t=>t.addEventListener('click',()=>{subject=t.dataset.subject;tabs.forEach(b=>b.setAttribute('aria-pressed',String(b===t)));update()}));q.addEventListener('input',update);fund.addEventListener('change',update);status.addEventListener('change',update);r.querySelector('#em-reset').addEventListener('click',()=>{q.value='';fund.value=status.value='all';subject='all';tabs.forEach(t=>t.setAttribute('aria-pressed',String(t.dataset.subject==='all')));update()});
function reveal(){
  const target=document.getElementById(location.hash.slice(1));
  if(!target||!r.contains(target))return;
  if(target.hidden)r.querySelector('#em-reset').click();
  const details=target.closest('details');
  if(details)details.open=true;
  target.scrollIntoView();
}
addEventListener('hashchange',reveal);
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',()=>{if(a.hash===location.hash)reveal()}));
reveal();})();</script>
<script src="/assets/cd-detail.js?v=20261226c" defer></script>`});

module.exports=()=>{const file=require('path').join(__dirname,'..',a.path,'index.html');require('fs').writeFileSync(file,render().replace(/[ \t]+$/gm,''));return [{type:'Page',title:a.titleZh,url:a.path,desc:a.summaryZh}];};
