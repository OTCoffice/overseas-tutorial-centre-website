const {pageShell}=require('../site');
const a=require('./ireland-language-study.json');
const schools=require('./global-language-directory.json').find(c=>c.slug==='ireland').schools;
const esc=s=>String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const regions=[...new Set(schools.map(s=>s.region))];
const faq='https://www.irishimmigration.ie/coming-to-study-in-ireland/frequently-asked-questions-for-students/';
const eligible='https://www.irishimmigration.ie/coming-to-study-in-ireland/what-are-my-study-options/a-third-level-course-or-a-language-course/';
const ice='https://www.iceireland.com/english-courses-dublin/english-academic-year-dublin/';
const {renderCardDirectory}=require('./card-directory.cjs');
const work=faq;
const contact='https://wa.me/447947991572?text='+encodeURIComponent('你好，我想申請愛爾蘭語言遊學。年齡：\n護照及現居地：\n開課月份及週數：\n英語程度：\n預算及住宿需要：');
const ilsc='https://ilsc.com/language-schools/destinations/city/dublin';
const ucc='https://www.ucc.ie/en/esol/courses/swp';
const dcu='https://english.dcu.ie/courses/academic-year-programme';
const hour='https://www.englishour.ie/';
const isd='https://www.irishimmigration.ie/coming-to-study-in-ireland/planning-to-study-in-ireland/';
const C=(tab,region,title,desc,href,more)=>({tab,region,title,desc,primary:href?{label:'官方說明',href}:undefined,more:more?'<p>'+more+'</p><p>核對日期：2026年12月31日。</p>':'<p>'+desc+'</p><p>OTC 整理，2026年12月31日。</p>'});
const cards=[
C('看程度','起點','零起步','連字母和最基本單詞都不熟：部分學年班要求至少達到 A1，未達要先一對一補到 A1 再入班。出發前先在家補詞彙和聽力。','https://qualifax.ie/course/64595','愛爾蘭課程資料庫 Qualifax 收錄的一個學年英語課程：年滿18歲、基本 A1；測出 A0 者不能直接入讀。'),
C('看程度','起點','小學水平','大約相當於 A1：能入部分學年班。讀滿25週、天天開口，日常會話能明顯進步；要讀大學授課課程通常還差很遠。',hour,'Englishour 以入學測試按 A1 至 C2 分班。升幅因人而異，不作保證。'),
C('看程度','起點','基礎較好','達到 A2（能應付簡單日常對話）：選校明顯變多，例如 ICE、UCC 的學年班以 A2 起收。',ucc,'UCC Study & Work 課程：A2 或以上、18歲以上。'),
C('選課程','成人','學年班','25週上課加假期，每週最少15小時。非歐盟學生可申請最長8個月學生居留。',isd,'愛爾蘭移民局：列入 ILEP 的英語課程須最少25週、每週15小時、出勤85%並完成結業考試。'),
C('選課程','短期','短期班','按週報讀，適合先試水或假期提升。訪客身份不能打工。',faq,'短期訪客不享有學生工作權。'),
C('選課程','未成年','寒暑營','課程加活動和住宿照護，年齡、營期按學校公布；未成年須家長同意。','https://www.iceireland.com/'),
C('選學校','都柏林','Englishour','市中心三處校舍，15小時班，按 A1 至 C2 分班，適合低起點查詢。學費按官網價目表。',hour,'官網：上午及下午班每週15小時；先測試後分班。'),
C('選學校','都柏林','ILSC','學年班25週加8週假期；課程平台列明由初級到高級均收，下單前向校方確認。學費按官網。',ilsc,'校方都柏林頁：Study & Work 課程25週學習加8週假期。程度範圍來自第三方課程平台。'),
C('選學校','馬拉海德','ICE','A2 起，每週15小時，18歲以上。學年班列價 €3,710，含首本教材、醫療保險和學習保障。',ice,'Irish College of English 學年課程：25週、每週15小時、A2起、€3,710。'),
C('選學校','科克','UCC','科克大學語言中心。A2 起，每週16或20節；學費 €5,135 或 €6,215，考試費另計。',ucc,'UCC Study & Work：8個月，25週授課；班額最多15人。'),
C('選學校','都柏林','DCU','都柏林城市大學語言中心，學年班每週20小時（上午）。程度要求和學費向校方確認。',dcu,'DCU 學年課程列入 ILEP；每週20小時，週一至週五上午。'),
C('讀書規定','課程','讀多久','學年班授課不少於25週。',isd),
C('讀書規定','課時','每週課','每週不少於15小時，週一至週五。',isd),
C('讀書規定','出勤','出勤率','至少85%，不達標可能影響續居留。',faq),
C('讀書規定','考試','結業考','課程結束須參加認可英語考試。',isd),
C('讀書規定','居留','八個月','學年班最長可獲8個月許可，以移民官批准為準。',isd),
C('讀書規定','打工','工時限','持學生居留每週最多20小時；6月至9月及12月15日至1月15日最多40小時。不保證找到工作。',faq),
C('讀書規定','續讀','最多三期','英語課程最多三期、合共兩年，續讀須升一級。',faq),
C('讀書規定','升學','讀完後','兩年後要繼續留下讀書，須入讀合資格的高等教育課程。',faq),
C('費用預算','學費','課程費','學年班列價由數千歐元起，例如 €3,710（ICE，15小時）至 €6,215（UCC，20節）。',ice),
C('費用預算','資金','生活金','6至8個月課程按每月 €833 證明，8個月約 €6,665，學費另外先付。','https://www.irishimmigration.ie/?p=20671','愛爾蘭移民局公告：2025年6月30日起，6至8個月課程每月須證明 €833。'),
C('費用預算','代辦','代辦費','語校代辦服務費為 £0；學費、簽證、住宿等第三方費用另付。',null),
C('費用預算','住宿','住哪裡','寄宿家庭或合租房，都柏林房租高，科克等城市可一併比較。',null),
C('費用預算','其他','雜項','機票、簽證費、居留登記費、翻譯及考試費按實際另計。',null),
C('費用預算','收入','打工賺','兼職收入只作補貼，不能當作出發前的資金。',faq),
C('申請步驟','第一步','測程度','做分班測試或發英文情況，先定能進哪一班。',null),
C('申請步驟','第二步','選學校','按程度、城市、課時和預算挑2至3所，核對 ILEP 名單。',eligible),
C('申請步驟','第三步','拿錄取','交表、繳學費、取得錄取信和保險。',null),
C('申請步驟','第四步','辦簽證','中國護照須先辦長期學習簽證，備齊學費收據和資金證明。',eligible),
C('申請步驟','第五步','到埗後','入學報到，辦理居留登記，之後按規定上課。',faq)
];
const tabs=['看程度','選課程','選學校','讀書規定','費用預算','申請步驟'].map(t=>({id:t,label:t}));
const anchors={'看程度':'level','選課程':'courses','選學校':'schools','讀書規定':'work-study','費用預算':'fees','申請步驟':'application'};
for(const k in anchors)cards.find(c=>c.tab===k).id=anchors[k];
const graybar=`<style id="cd-graybar">html body .cd .cd-btns{display:flex;flex-wrap:nowrap;gap:0;margin-top:auto;background:#e1e4e8;border:1px solid #c8ced6;border-radius:5px;overflow:hidden}html body .cd .cd-btns .cd-p,html body .cd .cd-btns .cd-p:visited,html body .cd .cd-btns .cdx-btn{display:flex;align-items:center;justify-content:center;flex:1 1 0;min-width:0;background:transparent;color:#364152;border:0;border-radius:0;box-shadow:none;padding:7px 5px;min-height:36px;font:inherit;font-size:12px;text-decoration:none;white-space:nowrap}html body .cd .cd-btns>*+*{border-left:1px solid #c8ced6!important}html body .cd .cd-btns .cdx-btn{background:#4b5563;color:#fff;cursor:pointer}</style><script src="/assets/cd-detail.js?v=20261226c" defer></script>`;
module.exports=()=>{
const dir=renderCardDirectory({title:'語言遊學',subtitle:'先看自己的英文起點，再挑課程和學校；附讀書規定、費用和申請步驟。',searchPlaceholder:'搜尋 A1、打工、費用',groupTitle:'全部要點',tabs,tipLabel:'先說清楚',tip:'能否學好看起點、出勤和平時開口多少；錄取、簽證分別審核，不作保證。',cards}).replace('<main class="cd" id="directory">','<section class="cd" id="guide">').replace('</main>','</section>');
return pageShell({title:a.titleZh,description:a.summaryZh,path:a.path,locale:'zh',lang:'zh-Hant',current:'summer',shareAtBottom:true,image:a.shareImageZh+'?v='+a.socialImageVersion,imageWidth:a.socialImageWidth,imageHeight:a.socialImageHeight,imageAlt:'愛爾蘭語言遊學｜低起點、25週課程、免費代辦',body:`
<style>.ireland-study-hero .service-hero-panel a::before,.ireland-study-hero .service-hero-panel a::after{content:none!important}.ireland-study-body{max-width:1120px;padding-top:12px;padding-bottom:28px}.ireland-study-body h2{font-size:20px}.ireland-study-body section{margin:14px 0}
.ireland-filter{padding:16px;background:#eee9de;border-top:3px solid #b99a41}.ireland-filter-grid{display:grid;grid-template-columns:2fr 1fr 1fr auto;gap:12px;align-items:end}.ireland-filter label{display:block;font-size:13px;font-weight:700}.ireland-filter input,.ireland-filter select,.ireland-filter button{width:100%;min-width:0;padding:10px;border:1px solid #b3b5b3;background:white;font:inherit;font-size:14px}.ireland-filter button{cursor:pointer;background:#17374b;color:white}.ireland-school-list{list-style:none;padding:0;display:grid;grid-template-columns:1fr 1fr;gap:0 24px}.ireland-school-list li{border-bottom:1px solid #d8d0c2;padding:12px 0;min-width:0}.ireland-school-list small{display:block;color:#53646c}.ireland-school-list [hidden]{display:none!important}.ireland-study-body details summary{cursor:pointer;padding:14px 0;font-weight:700}.ireland-study-body #school-result{margin-bottom:0}
@media(max-width:700px){.ireland-filter-grid{grid-template-columns:1fr 1fr}.ireland-filter-grid>div:first-child{grid-column:1/-1}.ireland-school-list{grid-template-columns:1fr}}</style>
<section class="page-hero services-hero ireland-study-hero"><div class="band"><div class="service-hero-layout"><div>
<div class="eyebrow">OTC · 寒暑校聯盟</div><h1>語言遊學</h1><h2>愛爾蘭 Ireland</h2>
<p class="hero-sub">英文只有小學水平，能不能去？按起點選班、選校、算費用。</p><div class="actions" style="display:flex;gap:8px;flex-wrap:wrap"><a class="btn btn-primary" style="font-size:12px;padding:6px 14px" href="${contact}">立即諮詢</a><a class="btn btn-secondary btn-back" style="font-size:12px;padding:6px 14px" href="/zh/summer-school-alliance/ireland/" title="返回上級：愛爾蘭寒暑校">← 返回上級</a><a class="btn btn-secondary" style="font-size:12px;padding:6px 14px" href="/zh/site-directory/">全站目錄</a></div></div>
<aside class="service-hero-panel" aria-label="重點"></aside></div></div></section>
<main class="band ireland-study-body">${dir}
<section id="directory"><h2>自助選校</h2><p>收錄既有官方課程表快照中的${schools.length}筆機構／校區，按地區及官方名單篩選。資料快照：2026年10月9日；不是${schools.length}個獨立品牌，也不代表全部短期營隊。最新課程資格須在報名前查閱兩份官方名單。</p>
<div class="ireland-filter"><div class="ireland-filter-grid"><div><label for="school-query">學校／城市／機構代碼</label><input id="school-query" type="search" placeholder="例如 Dublin、Cork、ICE" autocomplete="off"></div><div><label for="school-region">地區</label><select id="school-region"><option value="">全部地區</option>${regions.map(r=>`<option value="${esc(r)}">${esc(r)}</option>`).join('')}</select></div><div><label for="school-register">官方課程名單</label><select id="school-register"><option value="">全部名單</option><option>ILEP</option><option>TrustEd Ireland</option></select></div><button type="button" id="school-reset">清除條件</button></div><p id="school-result" role="status" aria-live="polite">${schools.length}筆結果</p></div>
<p><small>這是25週以上合資格英語課程的機構／校區名錄。年齡、學費、班期及短期營隊另向學校確認；名單類別不是學校排名。</small></p>
<ul class="ireland-school-list" id="school-list">${schools.map(s=>`<li data-keywords="${esc([s.name,s.officialName,s.city,s.region,s.providerCode].join(' ').toLowerCase())}" data-region="${esc(s.region)}" data-register="${esc(s.type)}"><strong><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.name)} ↗</a></strong><small>${esc(s.city)} · ${esc(s.region)} · ${esc(s.type)} · ${esc(s.providerCode)}</small><a href="https://wa.me/447947991572?text=${encodeURIComponent('我想查詢愛爾蘭語言遊學：'+s.name+'。開課月份／週數／年齡／預算：')}">查詢此校課程與免費代辦</a></li>`).join('')}</ul><p id="school-empty" hidden>沒有符合的學校，請減少條件或清除篩選；也可聯絡OTC查詢。</p>
<p><a href="${eligible}">最新ILEP官方課程表 ↗</a> · <a href="https://www.trustedireland.ie/check-eligible-courses-for-study-visas">最新TrustEd官方課程表 ↗</a></p></section>
<script>(()=>{const q=document.getElementById('school-query'),r=document.getElementById('school-region'),t=document.getElementById('school-register'),rows=[...document.querySelectorAll('#school-list>li')];function filter(){let n=0;const terms=q.value.trim().toLowerCase().split(/\\s+/).filter(Boolean);rows.forEach(row=>{const show=terms.every(x=>row.dataset.keywords.includes(x))&&(!r.value||row.dataset.region===r.value)&&(!t.value||row.dataset.register===t.value);row.hidden=!show;if(show)n++;});document.getElementById('school-result').textContent=n+' / '+rows.length+'筆符合條件';document.getElementById('school-empty').hidden=n!==0;}q.addEventListener('input',filter);r.addEventListener('change',filter);t.addEventListener('change',filter);document.getElementById('school-reset').addEventListener('click',()=>{q.value=r.value=t.value='';filter();q.focus();});})();</script>
<section id="sources"><p><small>核對日期：2026年12月31日。學費、班期以對應入學日期的正式報價為準。</small></p></section>
<section id="contact"><h2>遊學諮詢</h2><p>英文情況、出發月份和預算發來，免費評估。</p><div class="actions"><a class="btn btn-primary" href="${contact}">WhatsApp 諮詢</a><a class="btn btn-secondary" href="mailto:office@overseasuk.com?subject=Ireland%20English%20Study">電郵諮詢</a></div></section>
</main>${graybar}`});};
