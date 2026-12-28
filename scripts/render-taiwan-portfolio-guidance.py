#!/usr/bin/env python3
# 備審指導頁：以特殊選才頁為版型，只換文字與卡片。python3 -I scripts/render-taiwan-portfolio-guidance.py
import re, html as H, urllib.parse as U
SRC='zh/services/taiwan-special-admission/index.html'
SLUG='taiwan-portfolio-guidance'; ROUTE=f'/zh/services/{SLUG}/'; URL='https://overseasuk.com'+ROUTE
NAME='備審指導'
TITLE='備審指導｜台灣大學申請、四技二專甄選、研究所推甄備審資料怎麼做｜海外督導 OTC'
DESC='備審資料一對一指導：學習歷程自述、多元表現綜整心得、課程學習成果、研究所推甄讀書計畫，附件數與字數規定。只指導修改，不代寫。'
IMG='/assets/social/taiwan-portfolio-guidance-share-20261228.png'
ASK='你好，想諮詢備審指導。\n申請管道（個人申請／四技甄選／推甄）：\n想報的學校科系：\n繳交截止日：\n目前做到哪裡：'
CAC='https://www.cac.edu.tw/'; JCTV='https://www.jctv.ntut.edu.tw/'
DOC='https://www.hs.ntnu.edu.tw/static/webroot/G162269157089196/application/NW174106749602890.pdf'
GROUPS=[('way','申請管道','先分清是哪一種備審'),('item','繳交項目','大學申請入學二階'),('write','寫法重點','教授看什麼'),('svc','指導服務','怎麼幫')]
def card(g,i,title,desc,key,more,href=None): return (g,i,title,desc,key,more,href)
C=[
card('way','w1','個人申請','學測過第一階段篩選後，向各校系繳審查資料，再看面試或筆試。','每個校系看的項目不同。','件數、項目與截止日以當年度簡章校系分則為準。',CAC),
card('way','w2','四技甄選','技高、綜高學生向技專校系繳學習歷程備審資料。','件數上限依各系科組學程所訂。','在聯合會系統勾選中央資料庫檔案，或自行上傳 PDF，擇一。',JCTV),
card('way','w3','技優甄審','競賽得獎或持乙級以上技術士證者適用。','備審要把技能經歷講清楚。','資格與名額以聯合會當年度簡章為準。',JCTV),
card('way','w4','特殊選才','不以學測分數為主，看特殊表現或經歷。','各校規定差很多，先查簡章。','身分資格與優先規定見 OTC 特殊選才頁。',None),
card('way','w5','研究所推甄','大學應屆生或畢業生向系所繳書面資料，再面試。','常見：自傳、讀書或研究計畫、成績單。','推薦信、著作、語言成績是否必交，依各系所簡章。',None),
card('way','w6','轉學書審','部分轉學招生看在校成績與書面資料。','轉系理由要具體。','採筆試或書審各校不同，以轉學簡章為準。',None),
card('item','i1','修課紀錄','高中各學期修課與成績，由中央資料庫提供。','有落差的科目，在自述裡交代。','應屆生原則由系統帶入；資料有誤要儘早向學校反映。',CAC),
card('item','i2','學習成果','課程學習成果：書面報告、實作作品、探究成果等。','至多 3 件，選跟科系有關的。','每件交代做什麼、自己負責哪部分、遇到什麼問題。',DOC),
card('item','i3','多元表現','社團、幹部、服務、競賽、自主學習等。','至多 10 件，不是越多越好。','校系有列重點項目的，先放重點項目。',DOC),
card('item','i4','綜整心得','多元表現綜整心得，自己做成一個 PDF 上傳。','至多 800 字、圖片至多 3 張。','挑兩三件串起來寫能力與改變，不要逐項抄清單。',DOC),
card('item','i5','歷程自述','學習歷程反思、就讀動機、未來學習計畫。','動機要扣到該系課程。','各校系要求的子項目與篇幅以分則與審查指引為準。',CAC),
card('item','i6','其他資料','校系指定或其他有利審查的資料。','只放跟科系有關的。','有的校系另要郵寄或指定格式，逐校核對。',CAC),
card('write','r1','對準校系','先讀簡章分則和審查指引，再決定放什麼。','一套備審不能全部校系通用。','列出每個校系看重的能力，再對到手上的經歷。',CAC),
card('write','r2','成果寫法','開頭一頁摘要：題目、動機、做法、結果。','教授先看摘要。','重點、摘要、真實、脈絡四件事寫清楚。',None),
card('write','r3','自述結構','為什麼讀這系、做過什麼、入學後學什麼。','每一段都要有例子。','少用熱情、努力這類形容詞，改寫具體事情。',None),
card('write','r4','讀書計畫','分入學前、大一大二、大三大四寫。','寫得出課名和方向才像真的查過。','研究所再加研究興趣、想做的題目與方法。',None),
card('write','r5','常見扣分','流水帳、照抄範本、堆獎狀、校名寫錯。','送出前逐校核對一次。','不同校系的版本分開存檔，檔名寫清楚。',None),
card('write','r6','檔案限制','大小與格式超過規定，系統收不下。','截止日前一天就傳完。','上傳後務必按確認送出並下載核對清單。',CAC),
card('svc','s1','材料盤點','看成績、作品和經歷，挑出能用的。','沒有大獎也能做。','提供目錄、學習歷程摘要和目標校系即可開始，不需身分證件。',None),
card('svc','s2','逐稿回饋','自己寫，老師逐段指出問題和改法。','只指導，不代寫。','成果和自述必須是本人的經歷與文字。',None),
card('svc','s3','面試對練','用備審內容練追問。','寫進去的都要答得出來。','費用按校系數與稿件量評估報價。',None),
]
e=H.escape
def article(c,g):
    gid,i,title,desc,key,more,href=c
    src=f'<ul><li><a href="{href}" target="_blank" rel="noopener">資料來源</a></li></ul>' if href else ''
    btn=f'<a class="cd-p" href="{href}" rel="noopener" target="_blank">官方說明</a>' if href else ''
    return f'''<article class="cd-card" data-tab="{gid}" data-sec="{gid}" id="{i}">
<div class="cd-top ap-head"><span class="ap-uni">{g}</span></div>
<h3>{title}</h3>
<div class="cd-desc"><p>{desc}</p><p class="ap-hl"><b>重點：</b>{key}</p></div>
<template class="cd-more"><h4>說明</h4><p>{more}</p>{src}<p class="cd-source">OTC 整理，核對：2026-12-28。以當年度簡章為準。</p></template>
<div class="cd-btns">{btn}</div>
</article>'''
s=open(SRC).read()
head,rest=s.split('<body',1)
for a in re.findall(r'<title>(.*?)</title>',head): head=head.replace(a,TITLE)
odesc=re.search(r'name="description" content="([^"]*)"',head).group(1); head=head.replace(odesc,DESC)
head=head.replace('https://overseasuk.com/zh/services/taiwan-special-admission/',URL).replace('/assets/social/taiwan-special-admission-share-20261225.png?v=20261225',IMG+'?v=20261228').replace('content="特殊選才"',f'content="{NAME}"')
s=head+'<body'+rest
wa='https://wa.me/447947991572?text='+U.quote(ASK,safe='')
hf=''.join(f'<a href="#sec-{g}"><strong class="hf-value">{n}<span class="hf-count">（{sum(c[0]==g for c in C)} 項）</span></strong><span class="hf-note"></span><span class="hf-more">查看 →</span></a>' for g,n,_ in GROUPS)
a=s.index('<section class="page-hero'); b=s.index('<main id="directory">',a)
s=s[:a]+f'''<section class="page-hero services-hero" data-share-image="{IMG}?v=20261228" data-share-width="1200" data-share-height="600" aria-label="{NAME}"><div class="band"><div class="service-hero-layout"><div><div class="eyebrow">OTC · 台灣升學</div><h1>{NAME}</h1><h2>自述怎麼寫｜成果怎麼挑</h2><p class="hero-sub">備審不是堆獎狀。先看校系要什麼，再從做過的事裡挑，自己寫、老師逐段改。</p><div class="actions"><a class="btn btn-primary" href="{wa}">立即諮詢</a><a class="btn btn-secondary btn-back" href="/zh/services/categories/study/" title="返回上級：留學申請">← 返回上級</a><a class="btn btn-secondary" href="/zh/site-directory/">全站目錄</a></div><p>海外督導 OTC｜海圖規劃・留學諮詢</p></div><aside class="service-hero-panel hf-compact" id="hero-facts" aria-label="重點數字">{hf}</aside></div></div></section>'''+s[b:]
s=re.sub(r'(<nav class="mm-crumb".*?</a> / )特殊選才',r'\g<1>'+NAME,s,flags=re.S)
a=s.index('<div class="cd-head">'); b=s.index('<p class="cd-empty">',a)
tabs='<button type="button" class="cd-tab on" data-tab="all">全部</button>'+''.join(f'<button type="button" class="cd-tab" data-tab="{g}">{n}</button>' for g,n,_ in GROUPS)
grid=''
for g,n,d in GROUPS:
    cs=[c for c in C if c[0]==g]
    grid+=f'<div class="cd-sec" data-sec="{g}" role="heading" aria-level="3" id="sec-{g}"><strong>{n}</strong><span>{d}</span><em>{len(cs)} 項</em></div>\n'+'\n'.join(article(c,n) for c in cs)+'\n'
s=s[:a]+f'''<div class="cd-head"><h2>備審目錄</h2><p>申請管道、繳交項目、寫法重點與指導方式。</p></div>
<div class="cd-bar">{tabs}<input class="cd-search" type="search" placeholder="自述、成果、推甄" aria-label="搜尋"></div>
<div class="cd-tip"><b>先說清楚：</b>OTC 只指導與修改建議，不代寫、不保證錄取。特殊選才另見<a href="/zh/services/taiwan-special-admission/">特殊選才</a>。</div>
<div class="cd-grouphead">全部項目<span><span class="cd-count">{len(C)}</span> 項</span></div>
<div class="cd-grid">{grid}</div>
'''+s[b:]
# 分享條
a=s.index('<div class="page-utility-bar"'); b=s.index('<footer class="site-footer"',a)
bar=s[a:b]
ot=re.search(r'intent/tweet\?text=([^&]+)',bar).group(1)
bar=bar.replace(ot,U.quote(TITLE,safe='')).replace('taiwan-special-admission',SLUG)
s=s[:a]+bar+s[b:]
import os; os.makedirs('zh/services/'+SLUG,exist_ok=True); open(f'zh/services/{SLUG}/index.html','w').write(s)
print(len(C), 'cards')
