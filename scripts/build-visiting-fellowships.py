#!/usr/bin/env python3
"""訪學資助頁生成器（2026-12-23 改版：地區 → 國家 → 專業）。
資料：content/visiting-fellowships-data.json（逐項核對、附重點）＋content/visiting-fellowships-catalog.json（精簡目錄）。
新增計劃：在 data.json 加一項（欄位照現有項目；country、city、subj 建議填寫，不填會自動推斷），然後執行
  python3 scripts/build-visiting-fellowships.py && node scripts/render-visiting-fellowships.cjs && node scripts/apply-page-hero.cjs visiting-fellowships
截止日（deadline_iso）已過的項目會自動標為「本輪截止」，留在原地區，不再另設頁籤。
頁籤名稱改動時須同步 lib/navigation/groups.json，否則全站建置會報錯。"""
import json,datetime,os,re
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TODAY=os.environ.get('TODAY') or datetime.date.today().isoformat()
slug='visiting-fellowships'
SUBJ={'ALL':'不限專業','HUM':'人文歷史','SOC':'社科法政','ART':'藝術設計','SCI':'理工數學','MED':'醫學生命','BIZ':'商科經濟','ARE':'區域研究'}
TABS=[('uk','英國訪學','英國','牛津、劍橋、倫敦及全英基金'),('us','美國訪學','美國','哈佛、耶魯、史丹福及圖書館'),('ca','加拿大訪學','加拿大','多倫多、麥基爾、卑詩及全加基金'),('we','西歐訪學','西歐','德法荷比奧瑞愛及歐盟'),('no','北歐訪學','北歐','瑞典、丹麥、挪威、芬蘭、冰島'),('se','南歐訪學','南歐','意大利、西班牙、葡萄牙、希臘'),('ce','東歐訪學','中東歐','匈牙利、波蘭、捷克、羅馬尼亞等'),('as','亞洲訪學','亞洲','港澳台、日韓、新加坡、中東'),('ot','澳非拉美','澳非拉美','澳洲、紐西蘭、非洲、拉美')]
CT={'we':'德國 法國 荷蘭 比利時 奧地利 瑞士 愛爾蘭 盧森堡 歐盟跨國','no':'瑞典 丹麥 挪威 芬蘭 冰島 北歐聯合','se':'意大利 西班牙 葡萄牙 希臘 塞浦路斯 馬耳他','ce':'匈牙利 波蘭 捷克 斯洛伐克 羅馬尼亞 保加利亞 克羅地亞 塞爾維亞 斯洛文尼亞 愛沙尼亞 拉脫維亞 立陶宛 烏克蘭 土耳其','as':'香港 澳門 台灣 日本 韓國 新加坡 中國內地 越南 泰國 馬來西亞 印度 以色列 約旦 阿聯酋 卡塔爾','ot':'澳洲 紐西蘭 南非 加納 肯亞 突尼斯 巴西 墨西哥 阿根廷 智利'}
C2T={c:t for t,s in CT.items() for c in s.split()}; C2T.update({'英國':'uk','美國':'us','加拿大':'ca'})
KW=[('HUM','歷史|人文|圖書館|特藏|文學|哲學|宗教|Library|Humanities|History'),('SOC','法學|政治|社會|國際關係|政策|新聞|Law|Policy|Social'),('ART','藝術|設計|博物館|建築|Art|Museum'),('SCI','數學|物理|工程|科學|人工智能|AI|Science|Math'),('MED','醫|生命|健康|Health|Medic|Bio'),('BIZ','商|經濟|金融|管理|Econom|Business'),('ARE','中國研究|亞洲研究|Asia|China')]
def infer(e):
    s=e['uz']+e['ue']+e['en']+''.join(e['tags'])+e['who']+e['hl']
    return [k for k,r in KW if re.search(r,s)][:3] or ['ALL']
def country(e):
    if e.get('country'): return e['country']
    if e['tab'] in('uk','us'): return {'uk':'英國','us':'美國'}[e['tab']]
    s=e.get('region','')+e['uz']
    for c in C2T:
        if c in s: return c
    raise SystemExit(f"{e['id']}：請在 data.json 填 country（可用：{'、'.join(C2T)}）")
def zh_date(d): y,m,a=d.split('-'); return f'{y} 年 {int(m)} 月 {int(a)} 日'
rows=[]
for e in json.load(open(f'{ROOT}/content/{slug}-data.json')):
    co=country(e); iso=e.get('deadline_iso') or ''
    st='closed' if e['tab']=='closed' or (iso and iso<TODAY) else 'open'
    rows.append(dict(id=e['id'],country=co,city=e.get('city') or co,zh=e['uz'],en=e['ue'],prog=e['en'],subj=e.get('subj') or infer(e),fund=e['fund'],who=e['who'],period=e['period'],deadline=e['deadline'],iso=iso,hl=e['hl'],url=e['url'],st=st))
for e in json.load(open(f'{ROOT}/content/{slug}-catalog.json')):
    if any(r['url']==e['url'] and r['prog']==e['prog'] for r in rows): continue  # data.json 已有同一計劃時以它為準
    iso=e.get('deadline_iso','')
    st=('closed' if iso<TODAY else 'open') if iso else 'check'
    dl=e.get('deadline') or ((zh_date(iso)+('（本輪已過，留意下一輪）' if st=='closed' else '')) if iso else '看官網本輪公告')
    rows.append(dict(id=e['id'],country=e['country'],city=e['city'],zh=e['zh'],en=e['en'],prog=e['prog'],subj=e['subj'],fund=e['fund'],who=e['who'],deadline=dl,iso=iso,url=e['url'],st=st))
SK=list(SUBJ); cards=[]
for r in rows:
    t=C2T[r['country']]
    assert all(s in SUBJ for s in r['subj']),r['id']
    g=f"{t}-{r['subj'][0]}" if t in('uk','us','ca') else f"{t}-{r['country']}"
    facts=[['專業','、'.join(SUBJ[s] for s in r['subj'])],['資助',r['fund'],'fee'],['對象',r['who']]]
    if r.get('period'): facts.append(['期間',r['period']])
    facts.append(['截止',r['deadline'],r['st']])
    cards.append(dict(mini=True,tab=t,group=g,id=r['id'],region=r['country'],loc=r['city'] if r['country'] in r['city'] or r['city'].startswith('全') else f"{r['country']}・{r['city']}",title=r['zh'],zh=r['zh'],en=r['en'],prog=r['prog'],facts=facts,hl=r.get('hl',''),href=r['url'],subj=r['subj'],st=r['st'],keywords=' '.join([r['country'],r['city']]+[SUBJ[s] for s in r['subj']]),_k=({'open':0,'check':1,'closed':2}[r['st']],r['iso'] or '9999',r['city'])))
cards.sort(key=lambda c:c.pop('_k'))
ids=[c['id'] for c in cards]; assert len(ids)==len(set(ids))
groups=[]
for t,_,short,_n in TABS:
    if t in('uk','us','ca'): groups+=[dict(id=f'{t}-{s}',label=SUBJ[s],desc=short,anchor=f'sec-{t}-{s}') for s in SK]
    else: groups+=[dict(id=f'{t}-{c}',label=c,desc='',anchor=f'sec-{t}-{i}') for i,c in enumerate(CT[t].split())]
groups=[g for g in groups if any(c['group']==g['id'] for c in cards)]
n=len(cards); no=sum(c['st']=='open' for c in cards); nc=len({c['region'] for c in cards}-{'歐盟跨國','北歐聯合'})
def P(cid,title,badge,chips,desc,more):
    return dict(group='prep',tab='prep',id=cid,region='申請',badge=badge,title=title,chips=chips,desc=desc,more=more+f'<p class="cd-source">OTC 整理，核對：{TODAY}。</p>')
extra=[P('p-type','看清資助','類型',['有津貼','只包食宿','自備經費'],'訪學分三種：有現金津貼（如哈佛國際 US$75,000）、只包食宿（如牛津聖約翰）、不設津貼只給研究條件（如費正清、LSE）。先算清自己要多少錢。','<h4>建議</h4><p>不設津貼的計劃，要配合單位或國家留學基金等外部經費一起用。</p>'),
 P('p-host','先找導師','關鍵',['合作導師','邀請信','提名'],'LSE 要教員提名，愛丁堡要校內支持，JSPS 由日方代申，利華休姆由英國大學代申。這類計劃先要有對方教授點頭。','<h4>建議</h4><p>先讀對方近年論文，寫一封具體的合作郵件，附研究計劃摘要。</p>'),
 P('p-docs','申請材料','文件',['研究計劃','推薦信','預算'],'常見要求：研究計劃、履歷、兩封推薦信、預算，部分要說明為何必須親身到訪（如館藏類）。','<h4>建議</h4><p>館藏類要寫清楚要看哪些檔案、為何不能遠程。</p>'),
 P('p-time','時間規劃','時間',['提前一年','秋冬截止','時差'],'美國的大額駐校計劃多在 9 至 11 月截止，圖書館短期資助多在 1 至 3 月，英國學院分散在 9 月至次年 2 月。截止時間常用當地時間，換算成香港時間常是凌晨。','<h4>建議</h4><p>按截止日排優先次序，本輪截止的先備好材料，等下一輪開放。</p>')]
def S(cid,title,desc,href):
    return dict(group='svc',tab='prep',id=cid,region='OTC 服務',badge='訪學',title=title,chips=['訪學'],desc=desc,more=f'<h4>內容</h4><p>{desc}</p><p class="cd-source">OTC 服務說明。</p>',secondary=dict(label='查看專頁',href=href))
extra+=[S('svc-vs','訪問學者','聯絡導師、邀請信、研究計劃與簽證文件準備。','/zh/services/visiting-scholar-support/'),S('svc-phd','博士申請','研究計劃、導師聯絡與全獎申請。','/zh/services/phd-application-coaching/'),S('svc-bphd','商科博士','香港、英美全獎商科博士及在職 DBA。','/zh/subject-planning/business-phd/')]
groups+=[dict(id='prep',label='申請要點',desc='資助類型、導師、材料、時間',anchor='sec-prep'),dict(id='svc',label='相關服務',desc='OTC 訪學及博士服務',anchor='sec-svc')]
soon=[c for c in cards if c['st']=='open' and next((r for r in rows if r['id']==c['id']))['iso']][:3]
tip='；'.join(dict.fromkeys(f"{c['zh']}（{next(r for r in rows if r['id']==c['id'])['deadline']}）" for c in soon))
matrix=[dict(tab=t,label=short,total=sum(c['tab']==t for c in cards),counts={s:sum(c['tab']==t and s in c['subj'] for c in cards) for s in SK}) for t,_,short,_n in TABS]
d=json.load(open(f'{ROOT}/content/{slug}.json'))
d.update({'route':f'/zh/services/{slug}/','file':f'zh/services/{slug}/index.html','slug':slug,'path':f'/zh/services/{slug}/',
 'titleZh':f'訪學資助｜英國、美國、加拿大、歐洲、亞洲、澳洲 {n} 個國際訪學及研究資助計劃：按地區、國家、專業查｜海外督導 OTC',
 'summaryZh':f'{n} 個國際訪學及研究資助計劃，覆蓋 {nc} 個國家和地區，按英國、美國、加拿大、西歐、北歐、南歐、中東歐、亞洲、澳非拉美分區，再按國家和專業篩選，附資助、對象、截止日和官方連結，持續更新。',
 'shareImageZh':f'/assets/social/{slug}-share-20261218.png','socialImageVersion':'v=20261218-2','socialTitleZh':'訪學資助','checked':TODAY,
 'stats':dict(total=n,open=no,countries=nc),'subjects':SUBJ,'matrix':matrix})
d['directory']=dict(title='訪學計劃',subtitle=f'{n} 個計劃，{nc} 個國家和地區；{no} 個現可申請。先選地區，再選專業和狀態。',searchPlaceholder='院校、國家、專業',tipLabel='最近截止',tip=tip,groupTitle='符合項目',
 tabs=[dict(id=t,label=l) for t,l,_,_n in TABS]+[dict(id='prep',label='申請要點')],groups=groups,
 heroTabs=[dict(tab=t,label=s,note=nn) for t,_,s,nn in TABS]+[dict(tab='prep',label='申請要點',note='資助、導師、材料、時間')],
 footer=f'<p>「現可申請」及「本輪截止」附有查到的本輪截止日；「待查公告」是有設此類計劃的機構，本輪日期、金額和資格未逐一核對，申請前以官網公告為準。跨學科計劃會計入多個專業。更新：{TODAY}。</p>',cards=cards+extra)
json.dump(d,open(f'{ROOT}/content/{slug}.json','w'),ensure_ascii=False,indent=1)
print('總數',n,'可申請',no,'國家',nc,{m['label']:m['total'] for m in matrix})
