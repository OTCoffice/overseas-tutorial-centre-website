#!/usr/bin/env python3
# 校招題庫第一批 100 題（OTC 原創模擬題，非歷年真題）。
# python3 scripts/campus-question-bank.py → apps/campus-written-test/questions.js（繁簡兩版）；生成時重算數字題。
# 題目格式：add(卷, 科, 小類, 題幹, [正確, 錯, 錯, 錯], 解析, calc=算式, num=按數字排序, mat=材料)
import json, os, random, itertools, datetime, opencc
ROOT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
Q=[]
def add(p,sec,sub,stem,opts,ex,calc=None,num=False,mat=None):
    assert len(opts)==4 and len(set(opts))==4,(stem,opts)
    if calc is not None: assert str(calc)==str(opts[0]),(stem,calc,opts[0])
    Q.append(dict(p=p,s=sec,b=sub,q=stem,o=opts,e=ex,num=num,m=mat))
X,F,N='xc','fin','en'
# ───────── 言語理解 10
Y='言語理解'
add(1,X,Y,'支付清算系統一旦中斷，受影響的不只是一家銀行，而是整條交易鏈。因此，系統的備份工作必須＿＿＿，不能等到出事才臨時補救。<br>填入最恰當的詞語是：',['未雨綢繆','亡羊補牢','按部就班','循序漸進'],'後文說「不能等到出事才臨時補救」，所以要填「事先做好準備」的詞，即「未雨綢繆」。「亡羊補牢」恰好是出事後才補救，意思相反。')
add(2,X,Y,'有些商家把手續費悄悄加進商品標價，不作任何說明。這種做法＿＿＿了消費者的知情權。<br>填入最恰當的詞語是：',['侵犯','干涉','違背','削減'],'「知情權」是權利，固定搭配是「侵犯權利」。「干涉」多接事務或自由，「違背」多接意願或承諾，「削減」多接數量或開支。')
add(1,X,Y,'跨境匯款過去要層層中轉，費用高、到帳慢。新的安排＿＿＿了中間環節，也讓收費更加＿＿＿。<br>依次填入最恰當的詞語是：',['減少　透明','縮小　清晰','降低　公開','削弱　明顯'],'「環節」是數量概念，用「減少」；「縮小」接範圍，「降低」接程度，「削弱」接力量，都不搭配「環節」。「收費透明」也是常用說法。')
add(2,X,Y,'移動支付普及後，一些老年人因不熟悉智能手機而感到不便。有的地方因此保留現金窗口，有的把字體放大、步驟減少，還有的安排專人協助。這些做法看似增加了成本，卻讓更多人留在服務範圍之內。<br>這段文字意在說明：',['推廣新技術時要兼顧不同人群','老年人應當盡快學會移動支付','現金支付比移動支付更加安全','保留人工窗口會加重銀行負擔'],'文段先提出老年人不便，再列舉三種照顧做法，最後落在「讓更多人留在服務範圍之內」，重點是兼顧不同人群。其餘三項或文中沒有提到，或只抓住了讓步的部分。')
RULE='某銀行規定：單筆轉帳超過五萬元，須經短信驗證；超過二十萬元，除短信驗證外，還須人臉識別。首次向某一收款人轉帳，不論金額大小，一律延遲二十四小時到帳，客戶可在此期間撤回。'
add(1,X,Y,RULE+'<br>根據這段文字，下列說法正確的是：',['首次向某人轉帳三千元，也要延遲到帳','單筆轉帳八萬元，必須進行人臉識別','單筆轉帳二十五萬元，只須短信驗證','任何轉帳都可在二十四小時內撤回'],'首次轉帳「不論金額大小」一律延遲，所以三千元也適用。八萬元只須短信驗證；二十五萬元兩項驗證都要；能撤回的只限首次向該收款人的轉帳。')
order=['因此，風控模型必須不斷更新','詐騙手法變化很快','但更新模型也不能只靠歷史數據','昨天有效的規則，今天可能就被繞過','還要把一線人員發現的新線索及時加進來']
add(2,X,Y,'把下列句子排成語意連貫的一段話：<br>'+'<br>'.join('①②③④⑤'[i]+x for i,x in enumerate(order)),['②④①③⑤','②①④③⑤','①②④⑤③','④②③①⑤'],'②提出現象，④舉例補充，①用「因此」得出結論，③用「但」轉折說明只靠歷史數據不夠，⑤補充還要做什麼。③和⑤必須相連，且③在前。')
add(1,X,Y,'下列句子中，沒有語病的一句是：',['這套系統上線後，平均處理時間由三秒縮短到一秒。','通過這次培訓，使員工的風險意識明顯提高了。','能否及時對帳，是減少差錯的關鍵。','本月的投訴量比上月減少了一倍。'],'「通過……使……」連用，句子缺少主語；「能否」是兩面，「減少差錯」是一面，前後不對應；「減少」不能用「一倍」，減少一倍就等於零。')
add(2,X,Y,'一個人的信用，不是靠一次守約建立起來的，＿＿＿＿＿＿。<br>填入橫線處，銜接最恰當的一句是：',['卻可能因為一次失約而受損','所以只要守約一次就足夠了','而且每一個人都需要有信用','因為信用記錄是可以查詢的'],'前半句說建立信用很慢，後半句應形成對比，說失去信用很快。「所以只要守約一次」與前文矛盾，另外兩句轉移了話題。')
add(1,X,Y,'有人認為，手續費越低，商戶越受益。事實上，如果費率低到支付機構無法負擔風控和維護的支出，服務質量就會下降，最終受損的仍是商戶和消費者。<br>作者最可能同意的觀點是：',['費率應能維持支付服務的正常投入','手續費收得越高，服務質量就越好','商戶選擇支付機構時不必考慮費率','支付機構不應該向商戶收取手續費'],'作者反對的是「越低越好」，理由是過低會影響正常投入，所以同意費率應能維持必要支出。他並沒有說「越高越好」，不要推得太遠。')
add(2,X,Y,'「沉沒成本」是指已經付出、無法收回的支出。理性的人做決定時，應看今後的收益和成本，而不是已經花掉的錢。<br>下列哪一項，是受沉沒成本影響而作出的決定？',['電影很難看，但因為票已經買了，仍堅持看完','影院太遠，來回要三小時，於是決定不去看','比較了兩家影院的票價，買了較便宜的一家','看完電影覺得很值得，於是推薦給朋友去看'],'票錢已經花掉，繼續看也收不回來，卻因此堅持看完，正是受沉沒成本影響。其餘三項考慮的都是今後的成本或收益。')
# ───────── 數量關係 10
S='數量關係'
add(1,X,S,'一項系統測試，甲單獨做要 12 天，乙單獨做要 18 天。兩人合作 4 天後，甲調走，餘下由乙單獨完成，乙還需要多少天？',['8 天','6 天','9 天','10 天'],'設總量為 36，甲每天做 3，乙每天做 2。合作 4 天做了 20，餘下 16，乙還要 16÷2＝8 天。',f'{(36-4*5)//2} 天',True)
add(2,X,S,'某商品進價 240 元，按進價加 25% 定價，再打九折賣出。這件商品的利潤率（利潤÷進價）是：',['12.5%','10%','15%','20%'],'定價 240×1.25＝300 元，九折賣 270 元，利潤 30 元。30÷240＝12.5%。',f'{(240*1.25*.9-240)/240*100:g}%',True)
add(1,X,S,'甲、乙兩地相距 290 公里。貨車從乙地出發開往甲地，每小時 50 公里；1 小時後，客車從甲地出發開往乙地，每小時 70 公里。客車出發後多少小時兩車相遇？',['2 小時','2.4 小時','2.5 小時','3 小時'],'貨車先走 50 公里，還剩 240 公里。兩車每小時共走 120 公里，240÷120＝2 小時。',f'{(290-50)/120:g} 小時',True)
add(2,X,S,'從 5 名技術人員和 4 名業務人員中選 3 人組成小組，要求兩類人員都至少有 1 人。共有多少種選法？',['70 種','60 種','74 種','84 種'],'9 人選 3 人共 84 種。減去全是技術人員的 10 種，再減去全是業務人員的 4 種，得 70 種。',f"{sum(1 for c in itertools.combinations('TTTTTBBBB',3) if len(set(c))==2)} 種",True)
add(1,X,S,'某系統有兩條互相獨立的線路，發生故障的概率分別是 0.1 和 0.05。至少有一條線路正常的概率是：',['0.995','0.85','0.95','0.985'],'兩條同時故障的概率是 0.1×0.05＝0.005，所以至少一條正常的概率是 1－0.005＝0.995。',f'{1-0.1*0.05:g}',True)
add(2,X,S,'某部門有 80 人，其中會英語的 52 人，會日語的 30 人，兩種都不會的 12 人。兩種語言都會的有多少人？',['14 人','10 人','12 人','18 人'],'至少會一種的有 80－12＝68 人。52＋30－68＝14 人。',f'{52+30-(80-12)} 人',True)
add(1,X,S,'小陳前 6 次測驗的平均分是 82 分。第 7 次測驗後，7 次的平均分變為 84 分。他第 7 次得了多少分？',['96 分','90 分','94 分','98 分'],'7 次總分 84×7＝588，前 6 次總分 82×6＝492，相差 96 分。',f'{84*7-82*6} 分',True)
wd='星期'+'一二三四五六日'[datetime.date(2027,3,15).weekday()]; assert datetime.date(2027,1,15).weekday()==4
add(2,X,S,'2027 年 1 月 15 日是星期五。同年 3 月 15 日是星期幾？（2027 年不是閏年）',['星期一','星期二','星期三','星期日'],'1 月 15 日到 2 月 15 日是 31 天，到 3 月 15 日再加 28 天，共 59 天。59÷7 餘 3，星期五往後數 3 天是星期一。',wd)
add(1,X,S,'收單機構提供兩種收費方案：甲方案按交易額的 0.6% 收取；乙方案按交易額的 0.38% 收取，每筆另加 1.1 元。單筆交易額超過多少元時，選乙方案更划算？',['500 元','300 元','450 元','600 元'],'設交易額為 x，兩方案相等時 0.6%x＝0.38%x＋1.1，即 0.22%x＝1.1，x＝500。超過 500 元，乙方案較便宜。',f'{round(1.1/.0022)} 元',True)
add(2,X,S,'把 10000 元存兩年，年利率 5%。按複利（每年計息一次）比按單利多得多少利息？',['25 元','20 元','50 元','75 元'],'單利兩年得 1000 元；複利得 10000×1.05²－10000＝1025 元，多 25 元，也就是第一年 500 元利息在第二年產生的利息。',f'{round(10000*1.05**2-10000-1000)} 元',True)
# ───────── 數字推理 5
R='數字推理'; ask='<br>問號處應填：'
add(1,X,R,'3，7，15，31，63，？'+ask,['127','95','125','131'],'後一項＝前一項×2＋1。63×2＋1＝127。',63*2+1,True)
add(2,X,R,'2，6，12，20，30，？'+ask,['42','40','44','56'],'相鄰兩項之差為 4、6、8、10，下一個差是 12，30＋12＝42。也可看作 1×2、2×3、3×4……6×7。',6*7,True)
add(1,X,R,'1，4，13，40，121，？'+ask,['364','242','361','363'],'後一項＝前一項×3＋1。121×3＋1＝364。',121*3+1,True)
add(2,X,R,'5，7，12，19，31，？'+ask,['50','43','45','62'],'從第三項起，每一項等於前兩項之和。19＋31＝50。',19+31,True)
add(1,X,R,'4，9，25，49，121，？'+ask,['169','144','196','225'],'各項依次是 2、3、5、7、11 的平方，底數是連續質數，下一個是 13，13²＝169。',13**2,True)
# ───────── 圖形推理 5
G='圖形推理'
def svg(b,w=64,label=''): return f'<svg viewBox="0 0 {w} 64" width="{w}" height="64" role="img" aria-label="{label}">{b}</svg>'
LN='fill="none" stroke="currentColor" stroke-width="2"'
def seq(L): return '<span class="fig">'+''.join(f'<i>{x}</i>' for x in L)+'<i class="qm">？</i></span>'
import math
def wheel(a,b):
    def sec(k,f):
        t=[math.radians(-90+45*k),math.radians(-90+45*(k+1))]; p=[(32+28*math.cos(z),32+28*math.sin(z)) for z in t]
        return f'<path d="M32 32L{p[0][0]:.1f} {p[0][1]:.1f}A28 28 0 0 1 {p[1][0]:.1f} {p[1][1]:.1f}Z" {f}/>'
    s=sec(a,'fill="currentColor"')+sec(b,'fill="#ae9340"')+f'<circle cx="32" cy="32" r="28" {LN}/>'
    for k in range(4):
        t=math.radians(45*k); s+=f'<path d="M{32-28*math.cos(t):.1f} {32-28*math.sin(t):.1f}L{32+28*math.cos(t):.1f} {32+28*math.sin(t):.1f}" stroke="currentColor" stroke-width="1"/>'
    return svg(s,label=f'圓分八格，深色在第{a+1}格，金色在第{b+1}格')
w=[(i,5-i) for i in range(5)]
add(1,X,G,'觀察圖形變化規律，選出問號處的圖形：<br>'+seq([wheel(*x) for x in w[:4]]),[wheel(*w[4]),wheel(4,0),wheel(3,1),wheel(1,4)],'深色格每次順時針移一格，金色格每次逆時針移一格。第五個圖中，深色在正下方偏左的第 5 格，金色在第 2 格（從正上方起順時針數）。')
P8=[(12,12),(32,12),(52,12),(52,32),(52,52),(32,52),(12,52),(12,32)]
def dot(i): return svg(f'<rect x="2" y="2" width="60" height="60" {LN}/><path d="M22 2V62M42 2V62M2 22H62M2 42H62" stroke="currentColor" stroke-width="1"/><circle cx="{P8[i][0]}" cy="{P8[i][1]}" r="7" fill="#74333a"/>',label='九宮格，圓點在'+['左上','上中','右上','右中','右下','下中','左下','左中'][i])
pos=[0]
for st in (1,2,3,4): pos.append((pos[-1]+st)%8)
add(2,X,G,'圓點沿九宮格外圈移動。觀察規律，選出問號處的圖形：<br>'+seq([dot(i) for i in pos[:4]]),[dot(pos[4]),dot(7),dot(1),dot(4)],'圓點順時針移動，步數依次是 1、2、3，下一次移 4 格：從左下出發，經左中、左上、上中，停在右上。')
def arr(d,f): return svg(f'<g transform="rotate({d} 32 32)"><path d="M32 6L50 30H39V58H25V30H14Z" fill="{"currentColor" if f else "none"}" stroke="currentColor" stroke-width="2"/></g>',label=f'{"實心" if f else "空心"}箭頭，順時針轉{d}度')
add(1,X,G,'觀察圖形變化規律，選出問號處的圖形：<br>'+seq([arr(45*i,i%2==0) for i in range(4)]),[arr(180,True),arr(180,False),arr(135,True),arr(225,False)],'箭頭每次順時針轉 45 度，並且實心、空心交替。第五個應指向正下方，實心。')
def grid(s): return svg(''.join(f'<rect x="{2+20*(i%3)}" y="{2+20*(i//3)}" width="20" height="20" fill="{"currentColor" if i in s else "none"}" stroke="currentColor" stroke-width="1.5"/>' for i in range(9)),label='九宮格，塗黑第'+'、'.join(str(i+1) for i in sorted(s))+'格')
a,b={0,1,4,8},{1,2,4,6}; c,d={0,3,4,5},{2,4,5,8}
eq=lambda x,y,z:f'<span class="fig"><i>{grid(x)}</i><b>＋</b><i>{grid(y)}</i><b>＝</b>'+(f'<i>{grid(z)}</i>' if z else '<i class="qm">？</i>')+'</span>'
add(2,X,G,'前一行按某種規律由左邊兩個圖形得到右邊的圖形。按同樣規律，選出第二行問號處的圖形：<br>'+eq(a,b,a^b)+eq(c,d,None),[grid(c^d),grid(c|d),grid(c&d),grid({0,2,3,5,8})],'兩個圖形疊在一起，都塗黑的格子變白，只有一個塗黑的格子保留黑色（去同存異）。第二行相同的是第 5、6 格，去掉後剩下第 1、3、4、9 格。')
def poly(n,k):
    p=' '.join(f'{32+29*math.sin(2*math.pi*i/n):.1f},{33-29*math.cos(2*math.pi*i/n):.1f}' for i in range(n))
    ds=[(32,34)] if k==1 else [(32+(9)*math.sin(2*math.pi*i/k),36-(9)*math.cos(2*math.pi*i/k)) for i in range(k)]
    return svg(f'<polygon points="{p}" {LN}/>'+''.join(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="3" fill="#74333a"/>' for x,y in ds),label=f'{n}邊形，內有{k}個點')
add(2,X,G,'觀察圖形變化規律，選出問號處的圖形：<br>'+seq([poly(3+i,6-i) for i in range(4)]),[poly(7,2),poly(7,3),poly(8,2),poly(6,2)],'外框邊數依次是 3、4、5、6，下一個是 7；框內圓點依次是 6、5、4、3，下一個是 2。每個圖的邊數加點數都是 9。')
# ───────── 邏輯判斷 10
L='邏輯判斷'
add(1,X,L,'如果系統升級，就必須停機。昨晚系統沒有停機。<br>由此可以推出：',['昨晚系統沒有升級','昨晚系統升級失敗','昨晚系統已經升級','無法判斷是否升級'],'「升級→停機」，否定後件就能否定前件：沒有停機，所以沒有升級。')
add(2,X,L,'所有通過筆試的人都交了學歷證明，有些海外畢業生沒有交學歷證明。<br>由此可以推出：',['有些海外畢業生沒有通過筆試','所有海外畢業生都沒有通過筆試','有些海外畢業生通過了筆試','交了學歷證明的人都通過了筆試'],'沒交證明的人一定沒通過筆試，而有些海外畢業生沒交，所以這些人沒通過。其餘三項都超出了條件。')
sol=[p for p in itertools.permutations('甲乙丙丁戊') if p[2]=='戊' and p.index('甲') not in(0,4) and p.index('丁')==p.index('甲')+1 and p.index('乙')<p.index('丙')]; assert len(sol)==1
add(1,X,L,'甲、乙、丙、丁、戊五人參加比賽，沒有並列名次。已知：甲不是第一，也不是最後；丁的名次緊跟在甲之後；乙的名次在丙之前；戊是第三名。<br>第二名是誰？',['丙','甲','乙','丁'],'戊第三。甲若第二，丁就要第三，與戊衝突，所以甲第四、丁第五。剩下第一、第二給乙和丙，乙在丙前，因此丙第二。',sol[0][1])
r=[]
for x in '甲乙丙丁':
    st=[x=='乙',x=='丁',x!='丙',x!='丁']
    if sum(st)==1: r.append(x)
assert r==['丙']
add(2,X,L,'甲、乙、丙、丁四人中，有一人弄錯了報表。甲說：「是乙。」乙說：「是丁。」丙說：「不是我。」丁說：「乙說的不對。」<br>已知四人中只有一人說了真話，弄錯報表的是：',['丙','甲','乙','丁'],'乙和丁的話互相矛盾，必有一真一假，唯一的真話就在兩人之中，所以甲、丙說的都是假話。丙說「不是我」為假，弄錯報表的就是丙。',r[0])
add(1,X,L,'某商場安裝自助收銀機後，當月銷售額上升了 15%。經理認為，這是自助收銀機帶來的效果。<br>下列哪一項如果為真，最能削弱經理的看法？',['當月商場正好舉辦了全年力度最大的促銷','自助收銀機的採購和維護費用並不便宜','有一部分顧客不太會使用自助收銀機','附近另一家商場也打算安裝自助收銀機'],'要削弱「甲導致乙」，最有力的是指出另一個原因。大促銷同樣可以解釋銷售額上升。其餘三項沒有說明銷售額為什麼上升。')
add(2,X,L,'某銀行認為，提前發送還款提醒，可以減少信用卡逾期。<br>下列哪一項如果為真，最能支持這個看法？',['把條件相近的客戶隨機分兩組，收到提醒的一組逾期率明顯較低','調查顯示，多數客戶認為還款提醒的內容寫得清楚、態度也好','發送一條還款提醒的成本，只相當於一次人工催收的很小一部分','有一部分客戶從來沒有收過提醒，也從來沒有發生過逾期'],'兩組客戶條件相近，只差有沒有提醒，結果不同，最能說明提醒有效。客戶滿意、成本低都不能證明逾期減少；最後一項反而不支持。')
add(1,X,L,'溫度計：測溫<br>下列詞語之間的關係，與上面最相似的是：',['天平：稱重','鋼筆：墨水','書架：木材','醫生：醫院'],'溫度計是工具，測溫是它的主要用途。天平用來稱重，關係相同。鋼筆和墨水是配合使用，書架和木材是成品與材料，醫生和醫院是人員與工作地點。')
add(2,X,L,'逆向選擇：交易之前，一方掌握對方不知道的不利信息，結果高風險的人更願意參加交易。<br>下列屬於逆向選擇的是：',['有人得知自己患病後隱瞞病情，購買高額醫療保險','有人買了車輛保險之後，開車不如以前那樣小心','保險公司因為當年自然災害較多，賠付支出增加','有客戶比較多家公司後，選了保費最低的一家'],'關鍵是「交易之前」隱瞞不利信息，第一種情況符合。買保險後變得不小心，發生在交易之後，屬於道德風險。')
add(1,X,L,'只有年滿十八歲，才能申請這張信用卡。小林成功申請了這張信用卡。<br>由此可以推出：',['小林已經年滿十八歲','年滿十八歲的人都能申請成功','沒有申請的人都未滿十八歲','小林的收入符合銀行的要求'],'「只有……才……」表示年滿十八歲是必要條件，申請成功就一定滿足。但滿足年齡不代表必然成功，題中也沒有提到收入。')
C=[]
for city in itertools.permutations(['上海','深圳','北京']):
    for job in itertools.permutations(['風控','技術','法務']):
        if job[city.index('深圳')]=='風控' and job[1]=='技術' and city[2]!='深圳': C.append((city,job))
assert C and all(c[0][0]=='深圳' and c[1][0]=='風控' and c[1][2]=='法務' for c in C) and len({c[0][1] for c in C})==2
add(2,X,L,'甲、乙、丙三人分別在上海、深圳、北京工作，分別負責風控、技術、法務。已知：在深圳工作的人負責風控；乙負責技術；丙不在深圳。<br>由此可以確定的是：',['甲在深圳負責風控','乙在上海負責技術','丙在北京負責法務','丙在上海負責風控'],'乙負責技術，所以不在深圳；丙也不在深圳，因此在深圳負責風控的是甲。乙、丙誰在上海、誰在北京，條件不夠，不能確定。')
# ───────── 資料分析 10
D='資料分析'
def tbl(h,rows,note): return '<table><thead><tr>'+''.join(f'<th>{x}</th>' for x in h)+'</tr></thead><tbody>'+''.join('<tr>'+''.join(f'<td>{x}</td>' for x in r)+'</tr>' for r in rows)+f'</tbody></table><small>{note}</small>'
n={'2023':(320,48000,8),'2024':(384,54000,12),'2025':(432,62100,18)}
M1=tbl(['年份','交易筆數（億筆）','交易額（億元）','其中：跨境筆數（億筆）'],[(k,*v) for k,v in n.items()],'某支付機構業務數據。數字為練習虛構。')
g=lambda i,x,y:n[y][i]/n[x][i]-1
add(1,X,D,'2024 年，該機構的交易筆數比上年增長了：',['20%','16.7%','18%','24%'],'（384－320）÷320＝64÷320＝20%。注意要除以上年的數，用 384 去除就會得到 16.7%。',f'{g(0,"2023","2024")*100:g}%',True,M1)
add(1,X,D,'2025 年，該機構的交易額比上年增長了：',['15%','12.5%','13%','17%'],'（62100－54000）÷54000＝8100÷54000＝15%。',f'{g(1,"2024","2025")*100:.4g}%',True,M1)
add(1,X,D,'2025 年，平均每筆交易的金額約為：',['143.75 元','140.63 元','148.20 元','150.00 元'],'交易額和筆數的單位都帶「億」，可以直接相除：62100÷432＝143.75 元。140.63 元是 2024 年的數，150 元是 2023 年的數。',f'{62100/432:.2f} 元',True,M1)
add(1,X,D,'2025 年，跨境筆數占全部交易筆數的比重約為：',['4.2%','3.1%','3.6%','4.8%'],'18÷432≈4.17%，約 4.2%。3.1% 是 2024 年的比重。',f'{18/432*100:.1f}%',True,M1)
add(1,X,D,'2023 年到 2025 年，跨境筆數的年均增長率為：',['50%','40%','62.5%','75%'],'兩年間由 8 增至 18，是原來的 2.25 倍。1.5×1.5＝2.25，所以年均增長 50%。不能用總增長 125% 除以 2。',f'{((18/8)**.5-1)*100:g}%',True,M1)
z={'東部':(540,8),'中部':(315,5),'西部':(208,4),'東北':(102,2)}; base={k:round(v[0]/(1+v[1]/100),6) for k,v in z.items()}
assert list(base.values())==[500,300,200,100]
M2=tbl(['地區','商戶數（萬戶）','比上年同期增長'],[(k,v[0],f'{v[1]}%') for k,v in z.items()],'2025 年 6 月末某機構簽約商戶數。數字為練習虛構。')
T=sum(v[0] for v in z.values()); B=sum(base.values()); inc={k:z[k][0]-base[k] for k in z}
add(2,X,D,'2024 年 6 月末，東部的商戶數為：',['500 萬戶','490 萬戶','496 萬戶','505 萬戶'],'基期＝現期÷（1＋增長率），540÷1.08＝500 萬戶。若誤用 540×（1－8%），會得到約 496.8 萬戶。',f'{base["東部"]:g} 萬戶',True,M2)
add(2,X,D,'2025 年 6 月末，四個地區的商戶數合計為：',['1165 萬戶','1155 萬戶','1175 萬戶','1265 萬戶'],'540＋315＋208＋102＝1165 萬戶。可先看尾數：0＋5＋8＋2＝15，尾數是 5，再估算大小。',f'{T} 萬戶',True,M2)
add(2,X,D,'2025 年 6 月末，東部商戶數占四個地區合計的比重約為：',['46.4%','43.2%','48.5%','50.1%'],'540÷1165≈46.35%，約 46.4%。',f'{540/T*100:.1f}%',True,M2)
add(2,X,D,'四個地區合計，2025 年 6 月末的商戶數比上年同期增長約：',['5.9%','4.8%','6.5%','8.0%'],'上年同期分別是 500、300、200、100，合計 1100 萬戶；現在 1165 萬戶，增加 65 萬戶，65÷1100≈5.9%。直接把四個增長率平均得 4.75%，是錯的。',f'{(T/B-1)*100:.1f}%',True,M2)
assert inc['東部']>inc['中部']+inc['西部']+inc['東北'] and inc['中部']<3*inc['西部']
add(2,X,D,'根據材料，下列說法正確的是：',['東部增加的商戶數，超過其他三個地區增加數之和','中部增加的商戶數，是西部增加數的三倍以上','東北的商戶數，比上年同期有所減少','2024 年 6 月末，西部的商戶數超過 210 萬戶'],'增加數依次為東部 40、中部 15、西部 8、東北 2 萬戶。40 大於 15＋8＋2＝25，正確。15 不到 8 的三倍；東北增長 2%；西部上年同期是 200 萬戶。',mat=M2)
# ───────── 金融與支付 25
E='經濟金融'
add(1,F,E,'其他條件不變，中央銀行在公開市場買入國債，直接的影響是：',['增加銀行體系的流動性','減少銀行體系的流動性','提高法定存款準備金率','直接增加財政稅收收入'],'央行買入國債，就要付出資金，銀行體系的錢變多。賣出國債則相反。')
add(2,F,E,'中央銀行下調法定存款準備金率，通常會使商業銀行：',['可用於放貸的資金增加','必須上繳的準備金增加','所有存款利率立即上升','資本充足率自動提高'],'準備金率下調後，銀行必須留存的準備金減少，可以動用的資金就增加。')
add(1,F,E,'1 美元兌人民幣由 7.20 元變為 7.00 元，這表示：',['人民幣對美元升值','人民幣對美元貶值','美元對人民幣升值','兩種貨幣同時升值'],'換 1 美元需要的人民幣變少了，說明人民幣更值錢，即人民幣對美元升值。')
add(2,F,E,'其他條件不變，市場利率上升時，已經發行的固定利率債券，價格通常會：',['下跌','上漲','保持不變','先固定後上漲'],'新發行的債券利息更高，舊債券就沒那麼吸引人，只有降價才有人買。債券價格與市場利率反向變動。')
add(1,F,E,'自統計 2025 年 1 月份數據起，中國人民銀行把下列哪一項新納入狹義貨幣（M1）的統計口徑？',['個人活期存款','個人定期存款','銀行理財產品','居民持有的國債'],'修訂後的 M1 包括流通中貨幣、單位活期存款、個人活期存款和非銀行支付機構客戶備付金，後兩項是新納入的。')
add(2,F,E,'按現行存款保險制度，同一存款人在同一家投保銀行的存款本息，最高償付限額為人民幣：',['50 萬元','20 萬元','30 萬元','100 萬元'],'最高償付限額為 50 萬元，保費由銀行交，存款人不用付。超出部分依法從銀行的清算財產中受償。',num=True)
add(1,F,E,'某商品的需求缺乏價格彈性。其他條件不變，企業提高價格後，銷售收入通常會：',['增加','減少','不變','變為零'],'需求缺乏彈性，表示漲價後銷量下降的比例小於價格上升的比例，所以總收入增加。')
add(2,F,E,'小王辭去年薪 12 萬元的工作，讀一年碩士，學費 10 萬元。生活費不論讀不讀書都一樣。只考慮這些因素，他讀書的機會成本是：',['22 萬元','2 萬元','10 萬元','12 萬元'],'機會成本包括實際多付的學費 10 萬元，也包括放棄的工資 12 萬元，共 22 萬元。生活費兩種情況都一樣，不算在內。',f'{12+10} 萬元',True)
add(1,F,E,'在商業銀行的資產負債表上，客戶存款屬於：',['負債','資產','所有者權益','營業收入'],'存款是銀行欠客戶的錢，要還本付息，所以是負債。銀行發放的貸款才是銀行的資產。')
add(2,F,E,'某公司負債 300 萬元，所有者權益 200 萬元。之後股東投入現金 50 萬元，公司又用現金償還借款 30 萬元。此時公司的資產總額為：',['520 萬元','470 萬元','500 萬元','580 萬元'],'原來資產＝300＋200＝500 萬元。股東投入使資產加 50，還款使資產減 30，得 520 萬元。驗算：負債 270＋權益 250＝520。',f'{300+200+50-30} 萬元',True)
add(1,F,E,'一家銀行的資產大於負債，但短期內拿不出足夠現金應付客戶提款。它面對的主要是：',['流動性風險','匯率風險','操作風險','國別風險'],'資產足夠，只是一時變不成現金，這是流動性風險。操作風險來自流程、人員或系統出錯。')
add(1,F,E,'受中國人民銀行授權，計算並公布貸款市場報價利率（LPR）的機構是：',['全國銀行間同業拆借中心','中國銀聯股份有限公司','上海證券交易所','中國證券登記結算公司'],'報價行提出報價，由全國銀行間同業拆借中心計算後公布。')
Z='支付常識'
add(1,F,Z,'中國銀聯成立的年份和總部所在地是：',['2002 年，上海','1997 年，北京','2002 年，深圳','2012 年，上海'],'中國銀聯成立於 2002 年 3 月，總部設在上海。')
add(2,F,Z,'在中國銀聯體系內，銀聯國際主要負責：',['銀聯的境外業務和受理網絡','內地存款保險基金的管理','人民幣紙幣的設計和印製','內地商業銀行的設立審批'],'銀聯國際負責銀聯的國際業務，包括拓展境外受理網絡、推動境外發卡等。其餘三項都不是銀行卡組織的職責。')
add(1,F,Z,'銀聯標準卡的卡號，通常以哪兩個數字開頭？',['62','37','45','53'],'銀聯標準卡通常以 62 開頭。開頭幾位用來識別發卡機構和卡組織，不同卡組織有各自的號段。')
add(2,F,Z,'在銀行卡業務中，與商戶簽約、為商戶處理刷卡交易並結算款項的一方是：',['收單機構','發卡機構','持卡人','徵信機構'],'收單機構服務商戶，發卡機構服務持卡人，卡組織在兩者之間轉接和清算。')
add(1,F,Z,'持卡人在商店刷信用卡時，最終決定是否批准這筆交易的通常是：',['發卡機構','商店收銀員','終端機製造商','商店的開戶銀行'],'交易信息經收單機構、卡組織送到發卡機構，由發卡機構檢查額度、卡片狀態和風險後批准或拒絕。')
add(2,F,Z,'每天交易結束後，匯總各機構之間應收和應付的金額，算出淨額。這個過程稱為：',['清算','授信','開戶','掛失'],'清算是算清各方應收應付多少；之後真正劃轉資金，稱為結算。')
add(1,F,Z,'甲銀行應付乙銀行 80 萬元，乙銀行應付甲銀行 65 萬元。按雙邊淨額結算，結果是：',['甲付乙 15 萬元','乙付甲 15 萬元','甲付乙 80 萬元','甲付乙 145 萬元'],'應收應付互相抵消，80－65＝15 萬元，由應付較多的甲銀行支付。這樣可以減少實際劃轉的資金。',f'甲付乙 {80-65} 萬元')
add(1,F,Z,'網聯平台主要處理的是：',['非銀行支付機構涉及銀行帳戶的網絡支付業務','證券交易所的股票撮合成交業務','各地海關進出口貨物的報關業務','上市公司年度財務報告的審計業務'],'網聯為非銀行支付機構和銀行之間提供統一的轉接清算通道，不再需要逐家直接連接。')
add(1,F,Z,'人民幣跨境支付系統（CIPS）的主要用途是：',['為跨境人民幣業務提供清算結算服務','為個人辦理出境旅遊的簽證手續','為內地居民提供個人徵信報告','為上市公司提供股票發行服務'],'CIPS 專門處理跨境人民幣支付的清算和結算。')
add(2,F,Z,'關於環球銀行金融電信協會（SWIFT），下列說法正確的是：',['它主要傳送金融報文，本身不替客戶保管資金','它是各國商業銀行共同的中央銀行','它負責制定各國貨幣之間的官方匯率','它直接向個人客戶發放跨境消費貸款'],'SWIFT 是金融機構之間傳送標準化報文的網絡，傳的是付款指令，資金由銀行之間的帳戶另行劃轉。')
add(1,F,Z,'手機支付常用「支付標記化」技術，它的主要作用是：',['用替代號碼代替真實卡號，減少卡號洩露','把信用卡的可用額度自動提高到最高','讓商戶可以直接看到持卡人的密碼','使每筆交易都不必經過任何驗證'],'商戶和手機保存的是替代號碼，即使洩露，也難以拿到別處使用。')
add(2,F,Z,'與磁條卡相比，芯片卡更難被複製盜刷，主要因為：',['交易時會產生每次不同的動態數據','卡片的外形比磁條卡更大更厚','芯片卡不能在境外的商店使用','芯片卡的交易不需要發卡機構處理'],'磁條上的信息固定不變，複製後可以重用；芯片每次交易都產生不同的驗證數據，截取了也不能重複使用。')
add(1,F,Z,'銀行員工發現，某客戶連續多天把大額現金拆成多筆，每筆都略低於報告標準，又說不清資金來源。較恰當的做法是：',['按內部程序上報可疑交易，不向客戶透露','告訴客戶已被懷疑，請他換一家銀行','因為每筆都低於標準，所以不必處理','建議客戶用親友名義分開辦理存款'],'故意拆分交易避開報告標準，是典型的可疑特徵。應按程序上報，並且保密，不能提醒客戶。')
# ───────── 英語 25
V='詞彙語法'
def fill(p,s,o,e): add(p,N,V,s,o,e)
fill(1,'The bank will ______ the payment once the customer\'s identity has been checked.',['process','proceed','promise','prevent'],'process a payment 意為「處理付款」。proceed 是不及物動詞，要說 proceed with；prevent（阻止）與句意相反。')
fill(2,'Merchants are charged a small ______ each time a customer pays by card.',['fee','fare','prize','wage'],'fee 指服務收取的費用；fare 是車船票價；prize 是獎品；wage 是工資。')
fill(1,'If the refund ______ by Friday, please contact our support team.',['has not arrived','had not arrived','would not arrive','not arrived'],'if 引導的真實條件句談將來的事，從句用現在時或現在完成時，不用 would；最後一項缺少助動詞。')
fill(2,'The new rules will come into ______ on 1 March.',['effect','affect','efficiency','effort'],'come into effect 是固定搭配，意為「生效」。affect 通常作動詞，意為「影響」。')
fill(1,'We are looking for a colleague ______ can work night shifts.',['who','whose','whom','what'],'先行詞是人，從句中缺主語，用 who。whom 作賓語，whose 表示所屬，what 不能引導定語從句。')
fill(2,'Not until the audit was finished ______ the mistake.',['did they discover','they discovered','they did discover','have they discovered'],'not until 放句首，主句要部分倒裝，而且全句是過去時，用 did they discover。')
fill(1,'We must carefully ______ the risk of fraud before we enter a new market.',['assess','access','assist','assemble'],'assess 意為「評估」；access 是「進入、取得」；assist 是「協助」；assemble 是「集合、組裝」。前兩個拼寫相近，考試常考。')
fill(2,'The number of overseas users ______ risen sharply since last year.',['has','have','are','were'],'the number of ＋ 複數名詞作主語時，謂語用單數；句中有 since，用現在完成時，所以是 has risen。')
fill(1,'All payments are settled in US dollars unless ______ stated.',['otherwise','therefore','moreover','likewise'],'unless otherwise stated 是合同和公告常用語，意為「除非另有說明」。')
fill(2,'The two accounts did not match, so the finance team had to ______ them.',['reconcile','recommend','recruit','recite'],'reconcile accounts 意為「對帳、核對差異」，是金融英語常用詞。recommend 是推薦，recruit 是招聘，recite 是背誦。')
RD='閱讀理解'
A="<p>When a traveller pays by card in another country, at least two decisions are made in the background. First, the terminal checks whether the card is accepted. Then the bank that issued the card decides whether to approve the payment.</p><p>Some shops also offer to charge the customer in his or her home currency. This looks convenient, because the traveller sees a familiar figure at once. However, the exchange rate is set by the shop's payment provider, not by the traveller's bank, and it often includes an extra margin. For this reason, many banks advise customers to pay in the local currency.</p><p>Travellers should also tell their bank about long trips. Unusual foreign spending may be treated as a warning sign, and the card may be blocked.</p>"
B1="<p><b>To:</b> All merchants<br><b>From:</b> Merchant Services<br><b>Subject:</b> Planned maintenance</p><p>Our payment gateway will be upgraded on Sunday 14 March 2027, from 01:00 to 04:00 (Beijing time). During this period, online card payments will not be available. Payments at shop terminals will work as usual, but refunds requested during the upgrade will be handled after 04:00. Please do not send the same refund request twice, as this may lead to duplicate refunds.</p><p>Merchants who have not yet installed version 5 of our plug-in must do so before 10 March. Older versions will stop working after the upgrade.</p><p>If you need help, our support line will be open throughout the upgrade.</p>"
assert datetime.date(2027,3,14).weekday()==6
B2="<p>Digital wallets are often praised for bringing financial services to people who have never had a bank account. A phone and a number are enough to receive wages, pay bills and send money home.</p><p>Yet opening a wallet is only the first step. Many new wallets are opened and then rarely used. Some users do not trust the service. Others live where few shops accept it, so they withdraw all their money in cash as soon as it arrives.</p><p>Providers that do better tend to start with the shops rather than the customers. Once people can spend digital money nearby, they have a reason to keep it in the wallet. The number of accounts, therefore, says little about success. How often the accounts are used says much more.</p>"
def rd(p,m,s,o,e): add(p,N,RD,s,o,e,mat=m)
rd(1,A,'Who decides whether to approve the payment?',['The bank that issued the card','The shop that sells the goods','The maker of the terminal','The traveller\'s employer'],'第一段末句：由發卡銀行（the bank that issued the card）決定是否批准。')
rd(1,A,'Why does paying in the home currency look convenient?',['The traveller sees a familiar figure.','The exchange rate is always better.','The payment needs no approval.','The shop offers a special discount.'],'第二段說旅客馬上看到熟悉的金額（a familiar figure）。文中反而指出，匯率往往不划算。')
rd(1,A,'The word "margin" in paragraph 2 most probably means:',['an additional amount added to the rate','the blank space at the edge of a page','a mistake made by the machine','a gift given to regular customers'],'從上下文看，匯率由商店的支付服務商設定，並加了 extra margin，所以銀行建議不要用。這裡指匯率上額外加收的差價。')
rd(1,A,'What do many banks advise travellers to do?',['Pay in the local currency','Pay in their home currency','Carry only cash on long trips','Ask the shop to set the rate'],'第二段末句：many banks advise customers to pay in the local currency。')
rd(1,A,'According to the passage, a card may be blocked abroad because:',['unusual foreign spending looks suspicious','the traveller pays in the local currency','the terminal accepts too many cards','the bank has no exchange rate that day'],'末段說，不尋常的境外消費可能被視為警示信號（a warning sign），卡因此可能被凍結。')
rd(2,B1,'What is the main purpose of this message?',['To tell merchants about a planned upgrade','To invite merchants to a training event','To announce higher card payment fees','To apologise for lost customer data'],'主題寫明 Planned maintenance，正文說明升級時間和注意事項。')
rd(2,B1,'Which service will NOT be available from 01:00 to 04:00?',['Online card payments','Payments at shop terminals','The telephone support line','All three of these services'],'正文說網上刷卡暫停，商店終端照常，支持熱線在升級期間也開放。')
rd(2,B1,'A merchant asks for a refund at 02:00 during the upgrade. What will happen?',['It will be handled after 04:00.','It will be refused at once.','It will be handled within one hour.','It must be sent again at 03:00.'],'升級期間提出的退款會在 04:00 之後處理，而且不要重複提交，以免重複退款。')
rd(2,B1,'What must merchants using an older plug-in do?',['Install version 5 before 10 March','Close their shops on 14 March','Call the support line every day','Change to another card terminal'],'第二段：未安裝第 5 版的商戶，必須在 3 月 10 日之前安裝，舊版在升級後會停用。')
rd(2,B1,'Why are merchants asked not to send a refund request twice?',['The customer may be refunded twice.','The support line may become busy.','The plug-in may need reinstalling.','The bank may charge a higher fee.'],'原文 this may lead to duplicate refunds，意為可能造成重複退款。')
rd(2,B2,'What is the main idea of the passage?',['Regular use matters more than opening accounts.','Cash is safer than any digital wallet.','Shops should stop accepting cash payments.','Everyone should open several digital wallets.'],'第二段說很多錢包開了不用，末段說帳戶數量說明不了成功，使用頻率才說明問題。')
rd(2,B2,'According to the passage, what is needed to use a digital wallet?',['A phone and a number','A bank account and a card','A shop licence and a terminal','A computer and a password'],'第一段：A phone and a number are enough。')
rd(2,B2,'Why do some users take out all their money as cash?',['Few shops near them accept the wallet.','Their wages are always paid in cash.','The wallet charges them every hour.','The law does not allow them to save.'],'第二段：住的地方很少商店接受（few shops accept it），所以錢一到就全部提走。')
rd(2,B2,'What do the more successful providers usually do first?',['Work with local shops','Advertise to customers','Reduce the wages they pay','Open more bank branches'],'末段：start with the shops rather than the customers，先從商店入手。')
rd(2,B2,'Which figure would the author find most useful in judging success?',['Payments made per account each month','The total number of accounts opened','The number of staff in the company','The price of the phones people use'],'末句說帳戶用得多頻繁更能說明問題，所以「每個帳戶每月付款次數」最有用。')
# ───────── 檢查與排位
assert len(Q)==100
cnt=lambda f:sum(1 for x in Q if f(x))
assert (cnt(lambda x:x['s']==X),cnt(lambda x:x['s']==F),cnt(lambda x:x['s']==N))==(50,25,25)
assert cnt(lambda x:x['p']==1)==50, [cnt(lambda x:x['p']==1)]
assert len({x['q']+(x['m'] or '') for x in Q})==100
import re
rng=random.Random(20261226); use=[0]*4
val=lambda s:float(re.search(r'[\d.]+',s)[0])
mats=[]; out=[]
for i,x in enumerate(Q):
    good=x['o'][0]
    if x['num']: o=sorted(x['o'],key=val)
    else:
        o=x['o'][1:]; rng.shuffle(o); k=min(range(4),key=lambda j:(use[j],rng.random())); o.insert(k,good)
    a=o.index(good); use[a]+=1
    m=None
    if x['m']:
        if x['m'] not in mats: mats.append(x['m'])
        m=mats.index(x['m'])
    out.append(dict(id=i+1,p=x['p'],s=x['s'],b=x['b'],q=x['q'],o=o,a=a,e=x['e'],m=m))
assert min(use)>=20,use
for x in out: assert not re.search(r'[選项項][ABCD]|[ABCD]\s*[項项]',x['e']),x
UI=json.load(open(os.path.join(ROOT,'content/campus-question-ui.json')))
t=dict(ui=UI,mats=mats,qs=out); t=json.loads(re.sub('＿+',lambda m:'<span style=white-space:nowrap>'+m[0]+'</span>',json.dumps(t,ensure_ascii=False))); js=json.dumps(t,ensure_ascii=False,separators=(',',':'))
sc=opencc.OpenCC('t2s').convert(js)
for a_,b_ in (('帐','账'),('「','“'),('」','”')): sc=sc.replace(a_,b_)
json.loads(sc)
open(os.path.join(ROOT,'apps/campus-written-test/questions.js'),'w').write('window.OTC_BANK={t:'+js+',\ns:'+sc+'};\n')
print('ok 100 題；答案分布',use,'材料',len(mats))
