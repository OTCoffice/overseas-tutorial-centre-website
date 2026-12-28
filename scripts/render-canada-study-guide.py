# 加拿大留學總頁：標準 hero＋卡片目錄。用法：python3 -I scripts/render-canada-study-guide.py
import json,re,subprocess,urllib.parse,pathlib
F=pathlib.Path('zh/countries/canada/index.html')
CK='2026-12-28'
IR='https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/'
C='/zh/countries/canada/'
def R(tab,uni,uen,v,vt,title,en,tags,head,rows,hl,off=None,see=None,src=None):
    dl=''.join(f'<dt>{k}</dt><dd{" class="+c if c else ""}>{x}</dd>' for k,x,c in rows)
    desc=(f'<p class="ap-top"><span class="ap-uni">{uni} <i>{uen}</i></span><span class="ap-v {v}">{vt}</span></p><p class="ap-en">{en}</p>'
          f'<div class="ap-tags">{"".join(f"<span>{t}</span>" for t in tags)}</div><div class="ap-g"><b>{head}</b><dl>{dl}</dl></div><p class="ap-hl"><b>重點：</b>{hl}</p>')
    c=dict(tab=tab,region='加拿大',title=title,chips=[],desc=desc)
    if off:
        c['primary']={'label':'官方說明','href':off}
        c['more']=f'<p>{hl}</p><ul>'+''.join(f'<li>{k}：{x}</li>' for k,x,_ in rows)+f'</ul><p>來源：{src}；核對日期 {CK}。以官方最新公布為準。</p>'
    if see: c['secondary' if off else 'primary']={'label':'查看專頁','href':see}
    return c
Y,N,T,FE='ap-yes','ap-no','ap-tbd','ap-fee'
cards=[]
a=cards.append
# 選校
a(R('選校','大學','University','ok','本科碩博','大學學位','Bachelor · Master · PhD',['學術研究','Co-op 可選','3–4 年'],'看條件',[('本科年費','全國平均 CAD 41,746（2025/26）',FE),('適合','高中成績好、想拿學位','')],'學位畢業生申請畢業工簽沒有專業限制。','https://www.educanada.ca/programs-programmes/index.aspx?lang=eng',C+'programmes/','EduCanada、加拿大統計局'))
a(R('選校','公立學院','College · Polytechnic','tbd','查專業','文憑課程','Diploma · Certificate',['偏應用','1–3 年','多有實習'],'看條件',[('年費','約 CAD 16,000–25,000',FE),('工簽','多數要符合指定專業',T)],'報名前先用課程 CIP 代碼核對能否拿畢業工簽。',IR+'work/after-graduation/eligibility.html',C+'pgwp/','EduCanada、IRCC'))
a(R('選校','多倫多大學','University of Toronto','ok','代表大學','本科文理','Arts and Science',['安大略省','QS 前 40','競爭激烈'],'看條件',[('首年學費','約 CAD 66,110（第三方資料，2026/27）',FE),('另付','雜費及醫保','')],'預算和成績都要高，需同時備好穩妥校。',see='/zh/universities/canada/university-of-toronto/'))
a(R('選校','英屬哥倫比亞大學','UBC','ok','代表大學','本科文科','Bachelor of Arts',['溫哥華','2026/27','30 學分'],'看條件',[('首年學費','CAD 51,530',FE),('漲幅','在讀期間每年最多 3%','')],'工程首年約 CAD 66,200，專業之間差距大。','https://students.ubc.ca/?p=1386','/zh/universities/canada/university-of-british-columbia/','UBC 學費表'))
a(R('選校','曼尼托巴大學','University of Manitoba','ok','預算友好','本科文理','Arts · Science',['溫尼伯','秋冬兩學期','含醫保'],'看條件',[('文科','約 CAD 24,000／年',FE),('理科','約 CAD 28,000；工程約 31,400',FE)],'想讀正規大學而預算有限，可先看中部省份。','https://umanitoba.ca/explore/student-experience/tuition-and-financial-supports','/zh/universities/canada/university-of-manitoba/','曼尼托巴大學'))
a(R('選校','喬治布朗','George Brown Polytechnic','ok','代表學院','文憑課程','Diploma · Postgraduate',['多倫多市中心','2026/27','兩學期'],'看條件',[('基本學費','CAD 16,762 起／2 學期',FE),('另付','雜費及醫保；部分專業更貴','')],'學院學費比大學低很多，重點看就業對口。','https://www.georgebrown.ca/node/41166',None,'George Brown 學費頁'))
# 申請
a(R('申請','時間表','Timeline','ok','提早一年','申請節奏','12–18 months ahead',['定方向','備語言','投申請'],'怎麼做',[('前 12–18 月','定學段、專業、預算、省份',''),('前 9–12 月','選校、材料、首輪遞交','')],'熱門、帶實習和獎學金課程截止更早。',see=C+'application/'))
a(R('申請','成績材料','Documents','ok','必備','材料清單','Transcripts and references',['成績單','推薦信','個人陳述'],'要準備',[('通用','成績單、畢業或在讀證明、CV',''),('另加','藝術要作品集；研究型要研究計劃','')],'最終清單以每個課程官網為準。',see=C+'programmes/'))
a(R('申請','語言成績','Language test','tbd','逐校不同','英語要求','IELTS · TOEFL',['雅思','托福','法語'],'看條件',[('本科常見','雅思 6.5；托福 86 左右',T),('高要求','多大碩士雅思 7.0（各 6.5）','')],'沒有全國統一分數，按課程查。',see=C+'programmes/'))
a(R('申請','碩士名校','Master&#39;s','ok','代表課程','名校碩士','McGill · Toronto',['麥吉爾','多倫多','2026/27'],'看條件',[('麥吉爾研究型','CAD 21,349',FE),('多大資訊碩士','CAD 46,080',FE),('多大工程碩士','CAD 72,850',FE)],'研究型通常比授課型便宜，資助機會也較多。',see=C+'costs/'))
a(R('申請','平價碩士','Affordable option','ok','預算友好','紀念大學','Memorial University',['紐芬蘭省','文科 MA','工程 MEng'],'看條件',[('一年制 MA','全程 CAD 6,654（符合 Plan C）',FE),('兩年制','全程 CAD 9,666',FE)],'學費低，但生活費證明照樣要足額。','https://www.mun.ca/become/graduate/programs-and-courses/english/',C+'costs/','紀念大學'))
a(R('申請','代辦服務','Application support','ok','免費初評','院校申請','School application',['選校建議','材料清單','代遞跟進'],'委託項目',[('我們做','初評、選校、遞交、跟進 offer',''),('你提供','護照、學歷成績、預算、入學季',''),('另付','院校申請費、考試、翻譯等',FE)],'符合條件的公立院校申請免代辦費。',see='/zh/services/canada-school-application/'))
# 學簽
a(R('學簽','錄取信','Letter of acceptance','ok','必須','指定院校','Designated Learning Institution',['DLI','院校驗證','單獨上傳'],'要準備',[('來源','指定院校名單內的學校',''),('核實','移民局向院校確認','')],'交留位費前先查學校在名單內。',IR+'study-permit/prepare/designated-learning-institutions-list.html',C+'study-permit/','IRCC'))
a(R('學簽','省級證明','PAL · TAL','tbd','多數要','證明信','Attestation letter',['大專本科要','公立碩博免','中小學免'],'誰要交',[('要交','多數大專及本科申請人',T),('免交','公立院校學位型碩博、K–12',Y)],'魁北克另需省批准書 CAQ。',IR+'study-permit/get-documents.html',C+'study-permit/','IRCC'))
a(R('學簽','年度名額','2027 cap','tbd','有上限','配額政策','309,670 applications',['2026/12/1 公布','各省分配','與 2026 持平'],'2027 年',[('須附證明信的受理上限','309,670 份',T),('學簽簽發目標','403,000（2026 為 408,000）','')],'名額由省分給學校，拿到錄取信後盡早辦。','https://www.canada.ca/en/immigration-refugees-citizenship/news/notices/2027-provincial-territorial-allocations-international-student-cap.html',None,'IRCC 2026 年 12 月 1 日公告'))
a(R('學簽','生活費用','Proof of funds','no','不含學費','資金證明','CAD 23,448',['單人一年','魁省另計','學費另加'],'金額',[('2026/9/1 起','CAD 23,448',FE),('單人加一名家屬','CAD 29,192',FE)],'首年學費和往返機票要另外準備。',IR+'study-permit/get-documents/financial-support.html',C+'study-permit/','IRCC'))
a(R('學簽','入境旅行','POE letter · eTA','ok','出發前查','登機文件','Passport · eTA · LOA',['介紹信','旅行證','不要托運'],'隨身帶',[('台灣護照','有身分證字號者搭機需 eTA',''),('大陸護照','普通護照通常需訪客簽證','')],'入境介紹信不是學簽，也不能代替旅行證件。',IR+'study-permit.html',C+'study-permit/','IRCC'))
a(R('學簽','持牌代理','Licensed representative','tbd','有界限','誰能代辦','RCIC · Lawyer',['選校歸 OTC','簽證歸持牌','不保結果'],'分工',[('OTC','選校、院校申請、文件清單',Y),('持牌顧問或律師','學簽建議及代理',T)],'有償代理移民申請須具加拿大認可資格。','https://www.canada.ca/en/immigration-refugees-citizenship/services/immigration-citizenship-representative.html',None,'IRCC'))
# 費用
a(R('費用','公立中學','TDSB','ok','2026/27','高中學費','Toronto public board',['九至十二年級','寄宿另計','監護另計'],'一年',[('合計','CAD 17,900',FE),('包含','學費 17,000、保險 500、申請費 400','')],'申請費不退；寄宿和監護另行詢價。','https://www.tdsb.on.ca/internationalstudents/Home/Fee-Schedules',C+'schools/','多倫多教育局'))
a(R('費用','私立中小學','Private schools','tbd','差距大','私校學費','Day · Boarding',['走讀','寄宿','逐校報價'],'年費',[('走讀','CAD 15,000–30,000',FE),('寄宿','CAD 63,000–83,000',FE)],'公立中小學約 CAD 10,000–17,000。','https://www.educanada.ca/programs-programmes/index.aspx?lang=eng','/zh/private-school-alliance/canada/','EduCanada'))
a(R('費用','大學平均','Tuition average','tbd','看專業','大學學費','National average',['本科','研究生','2025/26'],'年均',[('本科','CAD 41,746',FE),('研究生','CAD 24,028',FE)],'做預算要換成目標課程的收費表。','https://www150.statcan.gc.ca/n1/daily-quotidien/250910/dq250910d-eng.htm',C+'costs/','加拿大統計局'))
a(R('費用','食宿示例','Winnipeg','ok','中等城市','生活開支','Room and board',['合租','12 個月','校方估算'],'一年',[('房租連水電','CAD 9,540–19,070',FE),('膳食','CAD 3,820',FE)],'新生另留約 CAD 2,065 安家費。','https://umanitoba.ca/international/financial-resources',C+'costs/','曼尼托巴大學'))
a(R('費用','魁北克省','Quebec','tbd','另一套','魁省財力','Quebec threshold',['蒙特利爾','2026 年','另需 CAQ'],'單人一年',[('基本生活資金','CAD 24,617',FE),('另付','學費和往返旅費','')],'讀麥吉爾按魁北克標準，不套用 23,448。','https://www.quebec.ca/en/education/study-quebec/required-conditions/costs-studies',C+'costs/','魁北克政府費用標準'))
a(R('費用','預算試算','Budget tool','ok','免費用','家庭預算','Family budget',['加元計算','可改數字','看月結餘'],'算什麼',[('收入','每年可負擔金額',''),('支出','學費、醫保、機票、房租、膳食','')],'先算每年能負擔多少、能支持幾年。',see=C+'costs/'))
# 打工
a(R('打工','校外工作','Off-campus work','ok','可以','在讀打工','24 hours per week',['正常學期','指定假期','合併計算'],'時數',[('學期中','每週最多 24 小時',Y),('指定假期','不限時數',Y)],'超時可能失去學生身份，工時要自己記。',IR+'work/work-off-campus.html',C+'work/','IRCC'))
a(R('打工','資格限制','Who cannot','no','不一定行','不能打工','Language or prep only',['語言班','興趣課','先修課'],'誰不行',[('語言或興趣課','通常不可校外工作',N),('進正課前的先修','通常不可',N)],'讀語言班那段時間別指望打工收入。',IR+'work/work-off-campus.html',C+'work/','IRCC'))
a(R('打工','實習課程','Co-op · Internship','ok','免另辦','帶薪實習','Student work placement',['課程必修','2026/4/1 起','專上學生'],'新規',[('工簽','不用另辦 co-op work permit',Y),('舊許可','有效期內照用','')],'選課時問清實習是否必修、誰安排僱主。',IR+'work.html',C+'work/','IRCC'))
a(R('打工','遠程工作','Remote work','tbd','分情況','海外僱主','Foreign employer',['境外公司','遠程','守學簽條件'],'怎麼算',[('時數','一般不計入 24 小時上限',T),('前提','持續符合學簽條件','')],'情況特殊時先問持牌顧問。',IR+'work/work-off-campus.html',None,'IRCC'))
a(R('打工','收入與資金','Funds vs wages','no','不能抵','工資作用','Not proof of funds',['收入不保證','財力另證','學費另備'],'做預算',[('學簽','不能用預期工資抵財力證明',N),('生活','打工只當補貼','')],'別把打工當學費主要來源。',see=C+'costs/'))
a(R('打工','打工度假','Working holiday','tbd','另一條路','不讀書去','IEC open work permit',['18–35 歲','指定國家地區','開放工簽'],'看條件',[('年齡','多數 35 歲以下',''),('名額','按國家地區分配',T)],'想先體驗再決定讀不讀書，可看這條。',see='/zh/services/canada-working-holiday/'))
# 畢業
a(R('畢業','畢業工簽','PGWP','tbd','要核對','畢業工簽','Post-Graduation Work Permit',['看院校','看課程','看語言'],'三層核對',[('學校','在指定院校名單',''),('課程','具體課程符合資格',''),('本人','語言、全日制、期限','')],'同一所學校不是每個課程都符合。',IR+'work/after-graduation/eligibility.html',C+'pgwp/','IRCC'))
a(R('畢業','語言門檻','CLB · NCLC','tbd','按層次','畢業語言','CLB 7 or CLB 5',['聽說讀寫','四項都要','英或法語'],'最低要求',[('大學學位','CLB 7',T),('學院等非大學課程','CLB 5',T)],'入學語言過了，畢業時仍要交成績。',IR+'work/after-graduation/eligibility.html',C+'pgwp/','IRCC'))
a(R('畢業','工簽長度','Duration','ok','最長三年','能留多久','Up to 3 years',['碩士優待','看課程長度','看護照期限'],'長度',[('碩士滿 8 個月','可申請 3 年',Y),('8 個月至不足 2 年','通常不超過課程長度',''),('2 年或以上','最長 3 年',Y)],'護照快到期會縮短工簽，先換護照。',IR+'work/after-graduation/eligibility.html',C+'pgwp/','IRCC'))
a(R('畢業','專業清單','Field of study','tbd','非學位看','指定專業','CIP code',['六位代碼','學院文憑','2026 凍結'],'怎麼查',[('學位畢業','沒有專業限制',Y),('非學位','多數要在清單內',T)],'2026 年清單不增不減，之後可能調整。',IR+'work/after-graduation/eligibility.html',C+'pgwp/','IRCC'))
a(R('畢業','快速移民','Express Entry','tbd','不保證','經驗移民','Canadian Experience Class',['加國工作經驗','語言分數','打分抽選'],'看條件',[('經驗','1 年（1,560 小時）技術工作',''),('結果','按分數抽選，不保證',T)],'讀書不等於移民，選專業時一併看職業。','https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry.html','/zh/services/canada-express-entry/','IRCC'))
a(R('畢業','轉身份','Study to PR','tbd','看省份','省提名路','Provincial nomination',['安省','卑詩','亞省等'],'怎麼選',[('省提名','各省條件不同',T),('選校','讀書省份影響後路','')],'想留下的話，選省份和選學校同樣重要。',see='/zh/services/canada-study-to-pr/'))

TABS=[('選校','學位、文憑、代表院校'),('申請','時間、材料、代辦'),('學簽','錄取信到入境'),('費用','學費與生活費'),('打工','每週 24 小時'),('畢業','工簽與移民')]
d={'title':'加國路線','subtitle':f'按辦事先後分六步；學費為加元，資料核對 {CK}。','tabs':[{'id':t,'label':t} for t,_ in TABS],'searchPlaceholder':'搜尋學校、學簽、費用','cards':cards}
json.dump(d,open('content/canada-study-guide.json','w'),ensure_ascii=False,indent=1)
js="const {renderCardDirectory}=require('./content/card-directory.cjs');const s=require('./content/card-page-styles.cjs');const d=require('./content/canada-study-guide.json');process.stdout.write(JSON.stringify({dir:s.apHead(renderCardDirectory(d)),css:s.apcss+s.rulecss+s.graybar}))"
o=json.loads(subprocess.check_output(['node','-e',js]))
h=F.read_text()
wa='https://wa.me/447947991572?text='+urllib.parse.quote('你好，我想諮詢加拿大留學。\n目前學歷：\n目標課程：\n入學時間：\n預算：')
hero=f'''<section class="page-hero services-hero" aria-label="加拿大留學"><div class="band"><div class="service-hero-layout"><div><div class="eyebrow">OTC · 國家與地區</div><h1>加拿大留學</h1><h2>選校・申請・學簽・畢業工簽</h2><p class="hero-sub">從中小學到博士：學校怎麼挑、要花多少錢、能不能打工、畢業後怎麼留。</p><div class="actions"><a class="btn btn-primary" href="{wa}">立即諮詢</a><a class="btn btn-secondary btn-back" href="/zh/countries/" title="返回上級：國家與地區">← 返回上級</a><a class="btn btn-secondary" href="/zh/site-directory/">全站目錄</a></div></div><aside class="service-hero-panel hf-compact" id="hero-facts" aria-label="重點數字"></aside></div></div></section>
'''
start=h.find('<section class="page-hero')
if start<0: raise SystemExit('hero not found')
end=h.find('<section class="band" id="canada-school-entry">')
assert end>start
h=h[:start]+hero+o['dir']+'\n      '+h[end:]
h=re.sub(r'<style id="(?:ap-facts|rule-card|cd-graybar)">.*?</style>','',h,flags=re.S)
h=h.replace('</head>',o['css']+'</head>',1)
if 'cd-detail.js' not in h: h=h.replace('</body>','<script src="/assets/cd-detail.js" defer></script></body>')
F.write_text(h)
