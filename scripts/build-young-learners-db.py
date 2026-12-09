import json,re,subprocess,sys
import os
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'
def strip(s): return re.sub(r'<[^>]+>','',s or '').strip()
RATE={'£':1,'NZ$':0.44,'CA$':0.54,'US$':0.75,'A$':0.49}
recs=[]
def add(**k):
    k.setdefault('faith',''); k.setdefault('grades',''); k.setdefault('fee',''); k.setdefault('feeNote','')
    k.setdefault('feeAnnual',None); k.setdefault('cur','')
    k['feeGBP']=round(k['feeAnnual']*RATE[k['cur']]) if k['feeAnnual'] else None
    if not k.get('band'):
        if k['feeGBP']: k['band']='貴校' if k['feeGBP']>=25000 else '平校'
    k['alliance']='私校聯盟' if k['type']=='私校' else '公校聯盟'
    k['checked']=k.get('checked','2026-12-09')
    recs.append(k)

# ---------- New Zealand ----------
NZZH={'AGS':'奧克蘭文法學校','MAGS':'艾伯特山文法學校','EGGS':'埃普索姆女子文法學校','西湖男校':'西湖男子高中','西湖女校':'西湖女子高中','朗伊托托':'朗伊托托學院','塔卡普納':'塔卡普納文法學校','長灣書院':'長灣學院','ASHS':'奧爾巴尼高中','麥克林':'麥克林學院','BDSC':'博塔尼丘中學','帕庫蘭加':'帕庫蘭加學院','格倫多伊':'格倫多伊學院','埃文代爾':'埃文代爾學院','MRGS':'羅斯基爾山文法學校','漢密男校':'漢密爾頓男子高中','希爾克斯':'希爾克斯高中','陶朗加男':'陶朗加男子學院','芒格努伊':'芒格努伊山學院','北帕男校':'北帕默斯頓男子高中','納皮爾男':'納皮爾男子高中','惠市男校':'威靈頓學院','惠市女校':'威靈頓女子學院','惠市高中':'威靈頓高中','翁斯洛':'翁斯洛學院','伯恩賽德':'伯恩賽德高中','基城男校':'基督城男子高中','基城女校':'基督城女子高中','卡什米爾':'卡什米爾高中','奧塔哥男':'奧塔哥男子高中','奧塔哥女':'奧塔哥女子高中','尼爾森男':'尼爾森學院','尼爾森女':'尼爾森女子學院','皇后鎮中':'瓦卡蒂普高中','聖心書院':'奧克蘭聖心書院','聖彼得':'聖彼得學院','巴拉丁':'巴拉丁聖心學院','教區女校':'教區女子學校','金斯威':'金斯威學校','懷卡托教':'懷卡托教區女子學校','漢密聖心':'漢密爾頓聖心女子學院','艾奧納':'艾奧納學院','拉斯基爾':'拉斯基爾學院','聖帕特':'威靈頓聖帕特里克學院','聖比德':'聖比德學院','麥格拉申':'約翰麥格拉申學院','聖希爾達':'聖希爾達學院','國王學院':'國王學院','聖卡斯伯':'聖卡斯伯特學院','聖肯特':'聖肯蒂根學院','克里斯汀':'克里斯汀學校','松林學校':'松林學校','ACG':'ACG 學校集團','聖保羅':'聖保羅聯合學校','旺格努伊':'旺格努伊聯合學校','蘇格蘭':'蘇格蘭學院','瑪格麗特':'瑪格麗特皇后學院','馬斯登':'塞繆爾馬斯登學院','聖安德魯':'聖安德魯學院','基督學院':'基督學院','朗吉魯魯':'朗吉魯魯女子學校','聖瑪格麗':'聖瑪格麗特學院'}
CITYEN={'奧克蘭':'Auckland','北岸':'North Shore','漢密爾頓':'Hamilton','陶朗加':'Tauranga','北帕':'Palmerston North','納皮爾':'Napier','威靈頓':'Wellington','基督城':'Christchurch','但尼丁':'Dunedin','尼爾森':'Nelson','皇后鎮':'Queenstown','霍克斯灣':"Hawke's Bay",'懷拉拉帕':'Wairarapa','旺格努伊':'Whanganui','多個校區':'Auckland'}
NZFAITH={'國王學院':'聖公會','聖肯特':'長老會','蘇格蘭':'長老會','聖安德魯':'長老會','基督學院':'聖公會','聖瑪格麗':'聖公會','聖卡斯伯':'長老會','聖保羅':'聖公會','旺格努伊':'聖公會','朗吉魯魯':'長老會','瑪格麗特':'長老會','馬斯登':'聖公會'}
# official fee checks (annual tuition, NZD)
NZFEE={'麥克林':(26000,'2027 年學費（官網）','https://www.macleans.school.nz/international-students/fees'),
 '奧塔哥男':(17600,'2026 年學費＋行政費 NZ$550（官網）','https://obhs.school.nz/our-approach/international/fees'),
 '伯恩賽德':(19000,'2026 年學費，含作業本（官網）','https://www.burnside.school.nz/international-fees/'),
 '北帕男校':(16500,'2026 年學費（官網）','https://www.pnbhs.school.nz/'),
 '漢密男校':(20000,'2027 年學費；2026 年 NZ$18,000（官網）','https://www.hbhs.school.nz/our-international-fees/'),
 '國王學院':(77500,'2027 年學費 NZ$57,000＋寄宿 NZ$20,500（官網）','https://www.kingscollege.school.nz/admissions/international-students/fees-for-international-students'),
 '聖瑪格麗':(56984,'2027 年估算學費（含寄宿，官網）','https://stmargarets.school.nz/'),
 '聖心書院':(22300,'2027 年學費（官網）',None),'漢密聖心':(20000,'2027 年四學期學費（官網）',None),'聖比德':(22000,'2027 年學費；寄宿另 NZ$23,000（官網）',None)}
nz=json.load(open(R+'content/new-zealand-schools.json'))
TYPE={'公立中學':'公校','教會整合':'整合校','私立學校':'私校'}
for c in nz['cards']:
    if c[0] not in TYPE: continue
    tab,short,region,desc,ex=c[0],c[1],c[2],strip(c[3]),c[4]
    chips=ex.get('chips',[])
    en=re.split(r'[（。]',desc)[0].strip()
    hl=desc.split('。',1)[1].strip() if '。' in desc else ''
    city=region.split('・')[0]
    gender='男校' if '男校' in chips or '男校' in desc[:60] else '女校' if '女校' in chips or '女校' in desc[:60] else '混校'
    if short=='國王學院': gender='混校'
    curr=[x for x in ['NCEA','劍橋','IB'] if x in chips or x in desc]
    if not curr: curr=['NCEA']
    if 'NCEA' not in curr and tab!='私立學校': curr.insert(0,'NCEA')
    board=['寄宿','寄宿家庭'] if ('寄宿' in chips or '設寄宿' in desc or '寄宿學校' in desc or '校內寄宿' in desc) else ['寄宿家庭']
    faith=next((f for f in ['天主教','聖公會','長老會','基督教'] if f in chips or f in desc),'') or NZFAITH.get(short,'')
    g=re.search(r'Year \d+–\d+',desc); grades=g.group(0) if g else 'Year 9–13'
    stage=['初中','高中'] if not g or int(re.findall(r'\d+',g.group(0))[0])<=9 else ['高中']
    if short=='聖安德魯': stage=['小學','初中','高中']
    url=(ex.get('primary') or {}).get('href','')
    rec=dict(id='nz-'+str(len(recs)),zh=NZZH.get(short,short),en=en,short=short,country='紐西蘭',cc='NZ',city=city,cityEn=CITYEN.get(city,''),area=region,
        type=TYPE[tab],grades=grades,stage=stage,board=board,gender=gender,curr=curr,faith=faith,highlight=hl,url=url,cat=tab)
    if short in NZFEE:
        a,n,u=NZFEE[short]; rec.update(feeAnnual=a,cur='NZ$',fee=f'NZ${a:,}／年',feeNote=n)
        if u: rec['feeUrl']=u
    else:
        rec['band']='貴校' if tab=='私立學校' else '平校'
        rec['feeNote']='私校國際生學費一般高於公校（以官網為準）' if tab=='私立學校' else '公立及整合校國際生學費約 NZ$16,500–26,000／年（同類學校官網區間）'
    add(**rec)

# ---------- UK private ----------
exec(open(R+'scripts/young-learners-extra.py').read())
sys.path.insert(0,'.')
ukp=json.loads(subprocess.check_output(['node','-e',"console.log(JSON.stringify(require('./content/uk-school-directory.cjs').schools))"],cwd=R))
UKZH={'Notting Hill Prep':'諾丁山預備學校','Eaton Square Prep':'伊頓廣場預備學校','Eaton House Schools':'伊頓屋學校','Devonshire House':'德文郡屋學校','Orchard House':'果園屋學校','Prospect House':'展望屋學校','Broomwood':'布魯姆伍德學校','Kneller Hall Junior':'內勒堂小學部','Kneller Hall Senior':'內勒堂中學部','Hampton Court House':'漢普頓宮學校','Knightsbridge School':'騎士橋學校','London Park Schools':'倫敦公園學校','Sancton Wood':'桑克頓伍德學校','Concord College':'康科德學院','TASIS England':'英國美國學校','Gordonstoun':'戈登斯頓學校','Christ College Brecon':'布雷肯基督學院','Rochester Independent College':'羅切斯特獨立學院','St Clare’s, Oxford':'牛津聖克萊爾學院','Hampstead Fine Arts College':'漢普斯特德藝術學院','Hurtwood House':'赫特伍德學院','St Andrew’s College':'劍橋聖安德魯學院','Cardiff Sixth Form College Cambridge':'加的夫高中學院劍橋校區','Abingdon School':'阿賓頓學校','Ackworth School':'阿克沃斯學校','ACS International School Cobham':'ACS 科巴姆國際學校','Adcote School for Girls':'阿德科特女子學校','Aldenham School':'奧登漢姆學校','Ampleforth College':'安普爾福斯公學','Ardingly College':'阿丁利公學','Badminton School':'巴德明頓女子學校','Barnard Castle School':'巴納德城堡學校','Bedales School':'比德爾斯學校','Bede’s Senior School':'比德中學','Bedford School':'貝德福德公學','Berkhamsted School':'伯克翰斯德學校','Bishop’s Stortford College':'主教斯托福德學院','Bloxham School':'布洛克斯漢姆學校','Blundell’s School':'布倫德爾學校','Bootham School':'布特姆學校','Bournemouth Collegiate School':'伯恩茅斯學院學校','Bredon School':'布雷登學校','Brentwood School':'布倫特伍德學校','Brighton College':'布萊頓公學','Westminster School':'威斯敏斯特公學','Westonbirt School':'韋斯頓伯特學校','Whitgift School':'惠特吉夫特學校','Woldingham School':'沃爾丁漢姆女子學校','Woodbridge School':'伍德布里奇學校','Worksop College':'沃克索普學院','Worth School':'沃斯公學','Wycombe Abbey':'威科姆修道院女校','Eton College':'伊頓公學','Harrow School':'哈羅公學','Rugby School':'拉格比公學','Fettes College':'菲特斯公學','Glenalmond College':'格倫阿爾蒙德學院','Loretto School':'洛雷托學校','Strathallan School':'斯特拉蘭學校'}
UKG={'Abingdon School':'男校','Adcote School for Girls':'女校','Badminton School':'女校','Bedford School':'男校','Whitgift School':'男校','Woldingham School':'女校','Wycombe Abbey':'女校','Eton College':'男校','Harrow School':'男校','Westminster School':'男校'}
UKF={'Ampleforth College':'天主教','Worth School':'天主教','Woldingham School':'天主教','Bootham School':'貴格會','Ackworth School':'貴格會'}
UKC={'St Clare’s, Oxford':['IB'],'ACS International School Cobham':['IB','AP'],'TASIS England':['IB','AP'],'Fettes College':['IB','A-Level'],'Sancton Wood':['GCSE']}
UKFEE={'Eton College':(21099,'2025/26 每學期 £21,099（第三方匯總）','https://www.etoncollege.com/'),
 'Harrow School':(21245,'2025/26 每學期 £21,245（第三方匯總）','https://www.harrowschool.org.uk/'),
 'Westminster School':(21992,'2025/26 寄宿最高每學期 £21,992（第三方匯總）','https://www.westminster.org.uk/'),
 'Brighton College':(22125,'2025/26 寄宿最高每學期 £22,125（第三方匯總）','https://www.brightoncollege.org.uk/'),
 'Gordonstoun':(21300,'2025/26 寄宿最高每學期 £21,300（第三方匯總）','https://www.gordonstoun.org.uk/'),
 'Wycombe Abbey':(20500,'2026 寄宿每學期 £20,500（第三方匯總）','https://www.wycombeabbey.com/'),
 'Whitgift School':(20538,'2026/27 全寄宿每學期 £20,538 含稅（官網）','https://www.whitgift.co.uk/admissions/fees'),
 'Concord College':(21000,'寄宿每學期 £21,000 含稅（官網）','https://concordcollegeuk.com/admissions/boarding-fees/')}
CATN={'prep-schools':'小學預備','day-schools':'走讀中學','boarding-schools':'寄宿學校','sixth-form':'高中國際'}
for s in ukp:
    n=s['name']; cat=s['category']; det=s['detail']
    parts=det.split('｜')
    county=parts[0] if cat=='boarding-schools' and len(parts)>1 and not re.search(r'[/\d]',parts[0]) else ''
    stage={'prep-schools':['小學'],'day-schools':['初中','高中'],'boarding-schools':['初中','高中'],'sixth-form':['高中']}[cat]
    if n in('Knightsbridge School','Hampton Court House','London Park Schools'): stage=['小學','初中','高中'] if n!='London Park Schools' else ['初中','高中']
    if n=='Gordonstoun' or n=='Christ College Brecon': stage=['小學','初中','高中']
    board=[]
    if cat=='boarding-schools' or '寄宿' in det: board+=['寄宿']
    if '走讀' in det or cat in('prep-schools','day-schools'): board+=['走讀']
    curr=UKC.get(n,['預備課程'] if cat=='prep-schools' else ['GCSE','A-Level'])
    hl={'prep-schools':'倫敦走讀預備學校，為 11+／13+ 升讀中學做準備。','day-schools':'走讀為主，適合有家人在英國或住寄宿家庭的學生。','boarding-schools':'校內寄宿，宿舍老師負責生活照顧，週末有活動。','sixth-form':'以 16–19 歲高中課程為主，國際生比例較高。'}[cat]
    if cat!='boarding-schools': hl=det.replace('｜','，')+'。'+hl
    elif county: hl=f'{county}，{parts[1]}。'+hl
    rec=dict(id='uk-'+str(len(recs)),zh=UKZH.get(n,n),en=n,short='',country='英國',cc='UK',city=s['region'],cityEn=county,area=s['region'],
        type='私校',grades=(parts[0] if re.search(r'\d',parts[0]) else '') if cat!='boarding-schools' else '13–18 歲為主',stage=stage,board=board,gender=UKG.get(n,'混校'),curr=curr,
        faith=UKF.get(n,''),highlight=hl,url=s['source'],cat=CATN[cat])
    if n=='Westminster School': rec['gender']='男校'; rec['highlight']+='13–16 歲男生，高中部男女合校。'
    if n in UKFEEFIX:
        t,note=UKFEEFIX[n]; rec.update(feeAnnual=t*3,cur='£',fee=f'£{t*3:,}／年',feeNote=note)
        if n in UKFEE: rec['url']=UKFEE[n][2]
    elif n in UKFEE:
        t,note,u=UKFEE[n]; rec.update(feeAnnual=t*3,cur='£',fee=f'£{t*3:,}／年',feeNote=note,url=u)
    else:
        if cat=='boarding-schools': rec.update(band='貴校',feeNote='英國寄宿學費普查平均約 £53,900／年含稅（ISC 2026），以學校為準')
        elif cat=='sixth-form': rec.update(band='貴校',feeNote='國際高中學院多為寄宿收費，以學校為準')
        else: rec.update(band='貴校' if '倫敦' in s['region'] else '平校',feeNote='倫敦走讀平均約 £27,300／年含稅（ISC 2026），以學校為準' if '倫敦' in s['region'] else '倫敦外走讀平均約 £22,400／年含稅（ISC 2026），以學校為準')
    add(**rec)

# ---------- UK public colleges ----------
UKPZ={'HSDC':'漢普郡南唐斯學院','East Sussex College Group':'東薩塞克斯學院集團','Varndean College':'瓦恩丁學院','Chichester College Group':'奇切斯特學院集團','Brockenhurst College':'布羅肯赫斯特學院','Bexhill College':'貝克斯希爾學院','HRUC（Harrow、Richmond、Uxbridge）':'哈羅里士滿烏克斯橋學院','Kingston College（South Thames Colleges Group）':'金斯頓學院','Cambridge Regional College':'劍橋區域學院','WQE（Wyggeston & Queen Elizabeth I College）':'威格斯頓與伊麗莎白一世學院','York College':'約克學院','John Leggott College':'約翰萊戈特學院','New City College':'新城學院','Capital City College':'首都城市學院','Lincoln College':'林肯學院','Cardiff and Vale College':'加的夫與谷地學院','Gower College Swansea':'斯旺西高爾學院','St David’s Catholic Sixth Form College':'聖大衛天主教高中學院'}
pu=json.load(open(R+'content/public-school-uk-schools.json'))
for s in pu['schools']:
    m=re.search(r'£([\d,]+(?:\.\d+)?)',s['fee']); a=int(float(m.group(1).replace(',',''))) if m else None
    rec=dict(id='ukc-'+str(len(recs)),zh=UKPZ.get(s['name'],s['name']),en=re.sub(r'（.*?）','',s['name']),short='',country='英國',cc='UK',city=s['location'].split('｜')[-1] if '正式' in s['location'] else s['location'],cityEn='',area=s['region'].replace('英格蘭｜','英格蘭'),
        type='公校',grades='16–19 歲',stage=['高中'],board=['寄宿家庭'],gender='混校',curr=['A-Level','BTEC'],faith='天主教' if 'Catholic' in s['name'] else '',
        highlight=s['courses']+'。'+s.get('limit',''),url=s['url'],cat='公立學院',checked=pu.get('verified','2026-10-30'))
    if a: rec.update(feeAnnual=a,cur='£',fee=s['fee'] if len(s['fee'])<18 else f'£{a:,}／年起',feeNote=s['fee']+'（官網／校方回覆）')
    else: rec.update(band='平校',fee='',feeNote=s['fee'])
    add(**rec)

# ---------- Canada private ----------
for zh,en,city,cen,g,curr,note in [
 ('上加拿大學院','Upper Canada College','多倫多','Toronto','男校',['IB'],'寄宿由 Year 8 起；主要入學年 Year 9–11。'),
 ('阿普爾比學院','Appleby College','奧克維爾','Oakville','混校',['安省課程'],'學校 G7–12；校內寄宿 G9–12。'),
 ('里德利學院','Ridley College','聖凱瑟琳斯','St. Catharines','混校',['IB'],'JK–G12；Junior Boarding G7–8，Senior 寄宿 G9–12。'),
 ('聖邁克爾大學學校','St. Michaels University School','維多利亞','Victoria','混校',['卑詩課程'],'JK–G12；寄宿限 G9–12。'),
 ('主教學院學校','Bishop’s College School','舍布魯克','Sherbrooke','混校',['魁省課程'],'G7–12，英語授課，位於魁北克。')]:
    rec=dict(id='ca-'+str(len(recs)),zh=zh,en=en,short='',country='加拿大',cc='CA',city=city,cityEn=cen,area=city,type='私校',grades='',stage=['初中','高中'],board=['寄宿','走讀'],gender=g,curr=curr,faith='',highlight=note,url='/zh/private-school-alliance/canada/',cat='加拿大私校')
    if en=='Upper Canada College': rec.update(feeAnnual=87580,cur='CA$',fee='CA$87,580–89,570／年',feeNote='2026–27 國際寄宿生學費（官網）',url='https://www.ucc.on.ca/tuition')
    else: rec.update(band='貴校',feeNote='安省寄宿私校國際生學費多在 CA$80,000 以上（同類學校官網），以學校為準')
    add(**rec)

# ---------- Public boards (other countries) ----------
g=json.load(open(R+'content/public-school-global.json'))
ZH={'Vancouver School Board':'溫哥華教育局','Toronto District School Board':'多倫多公校教育局','Thames Valley District School Board':'泰晤士河谷教育局','Box Hill High School':'博士山高中','Balwyn High School':'鮑爾溫高中','Indooroopilly State High School':'英多普利州立高中','Adelaide High School':'阿德萊德高中','NSW Government Schools':'新州政府學校','East Side Union High School District':'東區聯合高中學區','Chino Valley Unified School District':'奇諾谷聯合學區','政府及政府資助中學':'新加坡政府中學','Ressu IB World School':'雷蘇 IB 學校'}
CN={'canada':('加拿大','CA'),'australia':('澳洲','AU'),'usa':('美國','US'),'singapore':('新加坡','SG'),'finland':('芬蘭','FI')}
for c in g:
    if c['code'] not in CN: continue
    for s in c['schools']:
        reg=s['region'].split('｜')
        curr=['IB'] if 'IB' in s['course'] else ['本地課程']
        rec=dict(id=c['code']+'-'+str(len(recs)),zh=ZH.get(s['name'],s['name']),en=s['name'] if s['name']!='政府及政府資助中學' else 'MOE Government Schools (AEIS)',short='',country=CN[c['code']][0],cc=CN[c['code']][1],
            city=reg[-1],cityEn='',area=s['region'],type='公校',grades='',stage=['高中'] if '高中' in s['course'] or 'IB' in s['course'] else ['初中','高中'],board=['寄宿家庭'],gender='混校',curr=curr,
            highlight=s['course']+'。'+s['note'],url=s['url'],cat=c['name'],band='平校',feeNote='公立學校國際生收費，按學區／學校公佈為準',checked='2026-10-30')
        if c['code']=='usa': rec['highlight']+=' F-1 讀公立高中累計最多 12 個月。'
        add(**rec)

# ---------- UK private: additions ----------
ISC='英國寄宿學費普查平均約 £53,900／年含稅（ISC 2026），以學校為準'
for zh,en,city,area,g,curr,faith,dom,term,note in UK:
    cl=curr.split()
    rec=dict(id='ukx-'+str(len(recs)),zh=zh,en=en,short='',country='英國',cc='UK',city=city.split()[0],cityEn=' '.join(city.split()[1:]),area=area,type='私校',grades='13–18 歲為主',stage=['初中','高中'],board=['寄宿','走讀'],gender=g,curr=cl,faith=faith,
        highlight=f'{area}寄宿學校，{"男校" if g=="男校" else "女校" if g=="女校" else "男女合校"}'+('，提供 IB 國際文憑。' if 'IB' in cl else '。')+'校內寄宿，宿舍老師負責生活照顧。',url='https://www.'+dom+'/',cat='寄宿學校')
    if term: rec.update(feeAnnual=term*3,cur='£',fee=f'£{term*3:,}／年',feeNote=note)
    else: rec.update(band='貴校',feeNote=ISC)
    add(**rec)
for zh,en,city,area,g,dom,ann,note in UKSTATE:
    add(id='uks-'+str(len(recs)),zh=zh,en=en,short='',country='英國',cc='UK',city=city.split()[0],cityEn=city.split()[1],area=area,type='公校',grades='',stage=['初中','高中'],board=['寄宿'],gender=g,curr=['GCSE','A-Level'],
        highlight='公立寄宿學校，學費全免，只收寄宿費；一般只收英國或愛爾蘭護照、或有英國居留權的學生，國際生要先確認資格。',url='https://www.'+dom+'/',cat='公立寄宿',feeAnnual=ann,cur='£',fee=f'£{ann:,}／年（寄宿費）',feeNote=note)
# ---------- USA ----------
USST={'New Hampshire':'新罕布什爾','Massachusetts':'麻省','Connecticut':'康州','New Jersey':'新澤西','Pennsylvania':'賓州','California':'加州','Colorado':'科羅拉多','Oregon':'俄勒岡','Washington':'華盛頓州','Rhode Island':'羅德島','Maine':'緬因','Vermont':'佛蒙特','New York':'紐約州','Delaware':'特拉華','Virginia':'維吉尼亞','Tennessee':'田納西','North Carolina':'北卡','Georgia':'喬治亞','Texas':'德州','Florida':'佛州','Indiana':'印第安納','Michigan':'密西根','Illinois':'伊利諾'}
for zh,en,city,st,area,g,faith,dom,ann,note in US:
    curr=['AP','IB'] if en in USIB else ['AP']
    rec=dict(id='us-'+str(len(recs)),zh=zh,en=en,short='',country='美國',cc='US',city=USST[st],cityEn=city+', '+st,area=area,type='私校',grades='Grade 9–12',stage=['高中'],board=['寄宿','走讀'],gender=g,curr=curr,faith=faith,
        highlight=f'{area}寄宿高中（{USST[st]}），'+('男校。' if g=='男校' else '女校。' if g=='女校' else '男女分校上課。' if g=='分校' else '男女合校。')+'私校可簽 I-20，F-1 學生無讀書年限限制。',url='https://www.'+dom+'/',cat='美國寄宿')
    if en=='Groton School': rec['grades']='Grade 8–12'
    if ann: rec.update(feeAnnual=ann,cur='US$',fee=f'US${ann:,}／年',feeNote=note)
    else: rec.update(band='貴校',feeNote='美國頂尖寄宿高中 2025–26 寄宿學費多在 US$65,000–85,000（第三方匯總），以學校為準')
    add(**rec)
# ---------- Australia ----------
CATH={'Marist College Ashgrove','St Joseph’s Nudgee College','Loreto Normanhurst','Kincoppal-Rose Bay School','Sacré Cœur','Genazzano FCJ College','Avila College','Siena College','Whitefriars College','Mt Alvernia College','St Rita’s College','Stuartholme School','Santa Maria College','Rostrevor College','Saint Ignatius’ College','Blackfriars Priory School','St Dominic’s Priory College','St Patrick’s College','Chevalier College','Ambrose Treacy College'}
PRES={'Scotch College Melbourne','Scotch College Perth','Scotch College Adelaide','The Scots College','Knox Grammar School','Ravenswood School for Girls','Presbyterian Ladies’ College Sydney','Presbyterian Ladies’ College Melbourne','PLC Armidale','Fairholme College','Somerville House'}
for line in AU_RAW.splitlines():
    city,en,sub,cricos,fee=line.split('|')
    st,cz=AUSTATE[city]
    g='男校' if en in AU_BOYS else '女校' if (en in AU_GIRLS_EXTRA or 'Girls' in en or 'Ladies' in en or 'PLC' in en) else '混校'
    faith=next((v for k,v in [('Anglican','聖公會'),('Church of England','聖公會'),('Lutheran','路德會'),('Catholic','天主教'),('Baptist','浸信會'),('Christian','基督教'),('Presbyterian','長老會'),('Methodist','衛理會')] if k in en),'')
    if en in CATH: faith='天主教'
    if en in PRES: faith=faith or '長老會'
    if en=='The Friends’ School': faith='貴格會'
    if en=='Moriah College': faith='猶太教'
    board=['寄宿','寄宿家庭'] if en in AU_BOARD else ['寄宿家庭']
    curr=[AUCERT[st]]+(['IB'] if en in AU_IB else [])
    rec=dict(id='au-'+str(len(recs)),zh=AU_ZH.get(en,en),en=en,short='',country='澳洲',cc='AU',city=cz,cityEn=sub,area=st,type='私校',grades='Year 7–12',stage=['初中','高中'],board=board,gender=g,curr=curr,faith=faith,
        highlight=f'{st}{cz}私校，'+(f'CRICOS 註冊編號 {cricos}，' if cricos else '')+('設校內寄宿。' if en in AU_BOARD else '國際生住寄宿家庭或監護人家。'),
        url=('https://cricos.education.gov.au/Institution/InstitutionDetails.aspx?ProviderCode='+cricos) if cricos else '',cat='澳洲私校')
    bf=AU_BOARDFEE.get(en)
    if fee:
        rec.update(feeAnnual=int(fee)+(bf or 0),cur='A$',fee=f'A${int(fee):,}／年（學費）',feeNote=f'國際生 Year 12 學費 A${int(fee):,}'+(f'，寄宿另 A${bf:,}' if bf else '')+'（第三方匯總，2026）')
    else:
        rec.update(band='貴校' if en in AU_BOARD else '平校',feeNote='澳洲私校國際生學費約 A$30,000–67,000／年，寄宿另約 A$27,000–44,000（第三方匯總，2026），以學校為準'+(f'；本校寄宿費 A${bf:,}' if bf else ''))
    add(**rec)
# normalise UK area
for r in recs:
    if r['country']=='英國':
        a=r['area'].replace('｜','').replace('威爾斯','威爾士')
        if '倫敦' in a: a='倫敦'
        elif a.startswith('英格蘭') and not a.endswith('部'): a=a+'部'
        r['area']={'劍橋':'英格蘭東部','牛津':'英格蘭東南部'}.get(a,a)
    if r['country']=='澳洲':
        for k,v in [('南澳','南澳'),('新南威爾士','新州'),('昆士蘭','昆州'),('維多利亞','維州'),('西澳','西澳')]:
            if r['area'].startswith(k): r['area']=v
json.dump({'updated':'2026-12-09','rates':{'NZ$':0.44,'CA$':0.54,'£':1},'records':recs},open(R+'content/young-learners-db.json','w'),ensure_ascii=False,indent=0)
import collections
print(len(recs),collections.Counter((r['country'],r['type']) for r in recs),collections.Counter(r['band'] for r in recs),sum(1 for r in recs if r['fee']))
