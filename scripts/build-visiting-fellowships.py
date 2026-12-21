#!/usr/bin/env python3
"""訪學資助頁生成器。資料：content/visiting-fellowships-data.json（每項一個計劃）。
新增計劃：在資料檔加一項（欄位照現有項目），然後執行
  python3 scripts/build-visiting-fellowships.py && node scripts/render-visiting-fellowships.cjs && node scripts/apply-page-hero.cjs visiting-fellowships
截止日（deadline_iso）已過的項目會自動移到「已截止」頁籤。"""
import json,copy,datetime,os,re
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TODAY=os.environ.get('TODAY') or datetime.date.today().isoformat()
CK=TODAY
def R(tab,group,cid,title,uz,ue,vc,v,en,tags,glabel,rows,hl,more,href="",src=None):
    dl=''.join(f'<dt>{k}</dt><dd{(" class=\""+c+"\"") if c else ""}>{x}</dd>' for k,x,c in rows)
    desc=(f'<p class="ap-top"><span class="ap-uni">{uz} <i>{ue}</i></span><span class="ap-v {vc}">{v}</span></p><p class="ap-en">{en}</p>'
      '<div class="ap-tags">'+''.join(f'<span>{t}</span>' for t in tags)+'</div>'
      f'<div class="ap-g"><b>{glabel}</b><dl>{dl}</dl></div><p class="ap-hl"><b>一句話：</b>{hl}</p>')
    src=src or []
    m=more+f'<p class="cd-source">移民署官方須知的中文整理，核對：{CK}。</p><ul>'+''.join(f'<li><a href="{h}" target="_blank" rel="noopener">{t}</a></li>' for h,t in src)+'</ul>'
    return {"group":group,"tab":tab,"id":cid,"region":"臺灣","title":title,"chips":[],"desc":desc,"more":m,"primary":{"label":"官方說明","href":href}}

SRCN='資料整理自學術資訊帳號及官方公告，並連官方頁；以官方最新公告為準'
def F(e):
    tab,vc,v=e['tab'],e['vc'],e['v']
    di=e.get('deadline_iso') or ''
    if tab!='closed' and di and di<TODAY:
        tab,vc,v='closed','no','已截止'
    rows=[('資助',e['fund'],'ap-fee'),('期間',e['period'],''),('對象',e['who'],''),('截止',e['deadline'],'ap-tbd' if vc!='no' else 'ap-no')]
    more=f"<h4>要點</h4><p>資助：{e['fund']}。期間：{e['period']}。對象：{e['who']}。截止：{e['deadline']}。</p>"
    c=R(tab,tab,e['id'],e['title'],e['uz'],e['ue'],vc,v,e['en'],e['tags'],'重點',rows,e['hl'],more,href=e['url'],src=[(e['url'],'官方頁面')])
    c['more']=c['more'].replace('移民署官方須知的中文整理',SRCN); c['region']=e['region']
    c['_d']=di or '9999'
    return c
data=json.load(open(ROOT+'/content/visiting-fellowships-data.json'))
c=[F(e) for e in data]
order={'uk':0,'us':1,'eu':2,'closed':3}
c.sort(key=lambda x:(order[x['tab']], x['_d'] if x['tab']!='closed' else ''.join(chr(255-ord(ch)) for ch in x['_d'])))
for x in c: x.pop('_d')
def P(cid,title,badge,chips,desc,more):
    return {"group":"prep","tab":"prep","id":cid,"region":"申請","badge":badge,"title":title,"chips":chips,"desc":desc,"more":more+f'<p class="cd-source">OTC 整理，核對：{CK}。</p>'}
c+=[P('p-type','看清資助','類型',['有津貼','只包食宿','自備經費'],'訪學分三種：有現金津貼（如哈佛國際 US$75,000）、只包食宿（如牛津聖約翰）、不設津貼只給掛靠（如費正清、LSE）。先算清自己要多少錢。','<h4>建議</h4><p>不設津貼的計劃，要配合單位或國家留學基金等外部經費一起用。</p>'),
    P('p-host','先找導師','關鍵',['合作導師','邀請信','提名'],'LSE 要教員提名、愛丁堡要校內支持、JSPS 由日方代申，很多計劃先要有對方教授點頭。','<h4>建議</h4><p>先讀對方近年論文，寫一封具體的合作郵件，附研究計劃摘要。</p>'),
    P('p-docs','申請材料','文件',['研究計劃','推薦信','預算'],'常見要求：研究計劃、履歷、兩封推薦信、預算，部分要說明為何必須親身到訪（如館藏類）。','<h4>建議</h4><p>館藏類要寫清楚要看哪些檔案、為何不能遠程。</p>'),
    P('p-time','時間規劃','時間',['提前一年','冬季截止','時差'],'大部分 2027/28 訪學在 2026 年 12 月至 2027 年 3 月截止，截止時間常用英國或美東時間，換算成香港時間常是凌晨。','<h4>建議</h4><p>按本頁截止日排優先次序，先交 1 月截止的。</p>')]
def S(cid,title,desc,href):
    return {"group":"svc","tab":"svc","id":cid,"region":"OTC 服務","badge":"訪學","title":title,"chips":["訪學"],"desc":desc,"more":"<h4>內容</h4><p>"+desc+"</p><p class=\"cd-source\">OTC 服務說明。</p>","secondary":{"label":"查看專頁","href":href}}
c+=[S('svc-vs','訪問學者','聯絡導師、邀請信、研究計劃與簽證文件準備。','/zh/services/visiting-scholar-support/'),
    S('svc-phd','博士申請','研究計劃、導師聯絡與全獎申請。','/zh/services/phd-application-coaching/'),
    S('svc-bphd','商科博士','香港、英美全獎商科博士及在職 DBA。','/zh/subject-planning/business-phd/')]
d=json.load(open(ROOT+'/content/visiting-fellowships.json'))
slug='visiting-fellowships'
n=len([x for x in c if x['tab'] in ('uk','us','eu')])
d.update({"route":f"/zh/services/{slug}/","file":f"zh/services/{slug}/index.html","slug":slug,"path":f"/zh/services/{slug}/",
 "titleZh":"訪學資助｜2027 牛津、劍橋、哈佛、史丹福等國際訪學計劃：津貼、對象與截止日｜海外督導 OTC",
 "summaryZh":f"持續更新：{n} 個 國際訪學及研究資助計劃：牛津、劍橋、LSE、哈佛、史丹福、紐大、洪堡、JSPS 等，列明津貼、期間、申請對象與截止日。",
 "shareImageZh":f"/assets/social/{slug}-share-20261218.png","socialImageVersion":"v=20261218-2","socialTitleZh":"訪學資助","checked":CK})
d['directory']={"title":"訪學計劃","subtitle":f"{n} 個仍可申請的國際訪學及研究資助計劃（持續更新，非完整名單），按截止日排列；資料整理自學術資訊帳號 Every Author 的帖子及各機構官方公告，並附官方連結，以官方最新公告為準。","searchPlaceholder":"院校、學科、資助","tipLabel":"先看截止","tip":"1 月截止最多：哈佛國際 1 月 6 日、牛津聖約翰 1 月 15 日、紐大法學 1 月 15 日；博士生可看伯明翰 CHASM、利瑪竇所、費城圖書。",
 "groupTitle":"全部項目",
 "tabs":[{"id":"uk","label":"英國訪學"},{"id":"us","label":"美國訪學"},{"id":"eu","label":"歐洲日本"},{"id":"closed","label":"已截止"},{"id":"prep","label":"申請要點"},{"id":"svc","label":"相關服務"}],
 "groups":[{"id":"uk","label":"英國","desc":"牛津、劍橋、LSE、伯明翰、約克、愛丁堡、格拉斯哥、皇家學會","heroNote":"牛劍食宿全包","anchor":"sec-uk"},
  {"id":"us","label":"美國","desc":"哈佛、史丹福、紐大、芝大、密大、愛荷華、博物館及圖書館","heroNote":"最高 US$75,000","anchor":"sec-us"},
  {"id":"eu","label":"歐洲日本","desc":"洪堡、康斯坦茨、IIASA、NIAS、JSPS","heroNote":"洪堡每月 €3,000 起","anchor":"sec-eu"},
  {"id":"closed","label":"已截止","desc":"本輪已截止，明年同期留意","heroNote":"明年再申","anchor":"sec-closed"},
  {"id":"prep","label":"申請要點","desc":"資助類型、導師、材料、時間","heroNote":"先找導師","anchor":"sec-prep"},
  {"id":"svc","label":"相關服務","desc":"OTC 訪學及博士服務","heroNote":"訪學、博士","anchor":"sec-svc"}],
 "footer":f"<p>資料整理自學術資訊帳號 Every Author（@everyauthorpub）的 Threads 帖子及各機構官方公告，每項附官方連結；金額、資格及截止時間以各機構最新公告為準。核對：{CK}。</p>",
 "cards":c}
json.dump(d,open(ROOT+f'/content/{slug}.json','w'),ensure_ascii=False,indent=1)
bad=[x['title'] for x in c if len(__import__('re').sub(r'[A-Za-z0-9\-]+','A',x['title']))>4]
print('cards',len(c),'open',n,'closed',len([x for x in c if x['tab']=='closed']),'bad',bad)
