// Topic-specific, verified guidance for existing OTC directories, not additional directory cards.
const { renderStudyNote, style } = require('./study-topic-note.cjs');
const notes = {
  "taiwan": {
    "id": "taiwan-southeast-asia-posting",
    "heading": "台灣受聘、外派東南亞：薪水與合約怎麼看",
    "paragraphs": [
      "可以先搜「台幹、海外儲備幹部、派駐、駐外專員」，比起當地直接受聘，更容易找到台灣公司的人事制度及外派待遇。常見職類有鞋材紡織、電子製造、國外業務、採購、品保、生管、工程、財務和供應鏈。遠距接案則不是同一種僱用關係，仍要依法處理當地工作許可。",
      "<strong>公開招聘案例（非平均薪資）</strong>：三芳化學在 104 的海外行銷儲備幹部招聘資料列月薪 NT$53,000–75,000、學士及一年以上經驗；金雨企業的越南業務專員資料列 NT$70,000 起、學士及三年以上經驗。台灣就業通也曾刊載三芳的海外行銷職缺。這些是招聘頁公開數字，不保證當前仍有空缺，也不是保證起薪或實領薪資。",
      "<strong>簽外派合約前分開問</strong>：本薪在哪裡發、以何種貨幣計算；海外津貼、住宿、交通、餐費、返台機票及輪休；當地所得稅、保險、工作許可由誰處理。再比較一年固定薪與實際生活成本，而不是只看當地物價。確認雇主及工作地點，不交求職押金、不把護照交給私人仲介保管。"
    ],
    "sources": [
      [
        "104｜三芳化學徵才",
        "https://www.104.com.tw/company/12b2z0uo?jobsource=google"
      ],
      [
        "104｜金雨企業徵才",
        "https://www.104.com.tw/company/r82esmo"
      ],
      [
        "台灣就業通｜三芳招聘資料",
        "https://job.taiwanjobs.gov.tw/internet/index/JobDetail.aspx?EMPLOYER_ID=84747&HIRE_ID=14742735&R2=11"
      ],
      [
        "經濟部產業發展署｜外派合約參考",
        "https://www.ida.gov.tw/ctlr?PRO=filepath.DownloadFile&f=project&id=667&t=f#page=40"
      ]
    ],
    "verified": "2026-12-27"
  },
  "ual": {
    "id": "ual-hong-kong-ttps",
    "heading": "UAL 畢業後赴港設計求職：高才通與工作簽證",
    "paragraphs": [
      "香港入境處現行合資格大學綜合名單列有 University of the Arts London（UAL，倫敦藝術大學）。但 B／C 類看的是合資格院校頒授、達香港認可學士標準的學位；只讀 UAL 碩士、本科卻不在名單內，不能單憑碩士認定符合。",
      "<strong>先分 B／C 類</strong>：B 類要求申請前五年內至少三年工作經驗；C 類為申請前五年內取得合資格學位、工作經驗不足三年，受年度配額限制。合資格者申請時不必先有香港聘書；一般初次逗留 24 個月。A 類是另一套收入標準。實際仍須查申請時的最新大學名單、學歷核驗和個人入境條件。",
      "IANG 主要適用香港本地認可全日制課程及合資格大灣區合作辦學畢業生，不因 UAL 畢業而自動適用。如走受聘工作路線，需按實際身份及居留情況核對一般就業政策（GEP）或輸入內地人才計劃（ASMTP）；長期居留與永久居民身份是不同程序，不能保證取得。可先整理作品集、選設計職種及投遞公司，再向入境處核對個別資格。"
    ],
    "sources": [
      [
        "香港入境處｜高才通",
        "https://www.immd.gov.hk/eng/services/visas/TTPS.html"
      ],
      [
        "合資格院校綜合名單（第3頁）",
        "https://www.immd.gov.hk/pdf/aggregate_list.pdf"
      ],
      [
        "IANG",
        "https://www.immd.gov.hk/eng/services/visas/IANG.html"
      ],
      [
        "GEP",
        "https://www.immd.gov.hk/eng/services/visas/GEP.html"
      ],
      [
        "ASMTP",
        "https://www.immd.gov.hk/eng/services/visas/ASMTP.html"
      ]
    ],
    "verified": "2026-12-27"
  },
  "architecture": {
    "id": "china-architecture-landscape-studios",
    "heading": "中國建築與景觀事務所：酒店、度假村及自然空間案例",
    "paragraphs": [
      "喜歡自然、現代建築與生活美學的設計，可從事務所的代表作開始研究。下面四家是作品集與設計調研的參考，而非 OTC 合作或招聘承諾。",
      "<strong>GOA 大象設計｜木守西溪</strong>：看杭州濕地、原生樹木及水系怎樣與酒店空間相接。<strong>Neri&amp;Hu 如恩｜三亞療養度假酒店</strong>：以古代城池為設計線索，兩個建築體量形成水庭院，整合公共空間與客房。",
      "<strong>直向建築 Vector Architects｜陽朔糖舍</strong>：原糖廠的工業結構與新建客房、別墅並置，理解舊建築的再利用。<strong>奧雅設計｜惠州中信湯泉度假村</strong>：與其他團隊共同打造，奧雅負責設計發展深化及落地，研究嶺南園林、自然山水與度假景觀。",
      "如果是為作品集找靈感，建議各選一個案例比較基地、平面動線、材料、室內外過渡及景觀關係；如果是找實習或工作，另核對官網招聘、城市及作品集要求。不要把代表作等同正在招聘或可委託的項目。"
    ],
    "sources": [
      [
        "GOA｜木守西溪",
        "https://www.goa.com.cn/project/hangzhou-muh-shoou-xixi"
      ],
      [
        "如恩｜三亞療養度假酒店",
        "https://www.neriandhu.com/en/works/walled-city-sanya-wellness-retreat_4"
      ],
      [
        "直向建築｜陽朔糖舍",
        "https://vectorarchitects.com/en/projects/32"
      ],
      [
        "奧雅｜湯泉度假村",
        "https://www.aoya-hk.com/index.php?a=show&c=index&catid=22&id=311&m=content"
      ]
    ],
    "verified": "2026-12-27"
  }
};
const escape = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
function renderTopicNote(key) {
  const n=notes[key];
  return n ? renderStudyNote({...n,sources:n.sources.map(([label,url])=>[escape(label),escape(url)])}) : '';
}
module.exports = { renderTopicNote, style, notes };
