# 求職與實習服務內容改組

核對日期 2026-12-15。只修改求職輔導與實習陪跑兩頁及其來源、定向搜尋記錄。

## 同業與平台比較

| 參考網站 | 可借鑑的內容結構 | 本次 OTC 改動 |
| --- | --- | --- |
| [Graduate Coach](https://graduatecoach.co.uk/one-to-one-coaching/) | 能力盤點、方向、申請資料與面試組成階段服務 | 24 個具體輔導項目寫出做法、準備資料與可約定交付；不沿用其成效數據、收費或導師承諾 |
| [API Intern Group](https://theinterngroup.com/career-fields) | 依職業領域、目的地、實體／遠程形式查找 | 加入行業方向和項目比較清單，清楚標示外部付費供應商，沒有宣稱合作 |
| [Forage](https://www.theforage.com/) | 透過具體工作任務探索職業 | 分開免費模擬、個人作品和正式企業實習，附履歷標示方式 |
| [Higherin](https://higherin.com/search-jobs/internships) | 實習職位與參與者體驗並列 | 招聘清單之外加入工作內容、督導、報酬、回饋與成果核對項目 |

## 內容範圍

求職頁有 24 項輔導與 12 個行業方向。實習頁有 12 個項目或資源入口、15 個可自行完成或約定回饋的作品練習。練習不是新增企業職缺；專業導師與課次須書面確認。原 CV 價目與 Stripe 連結保留。

企業資料取自 [NBCUniversal](https://jobs.smartrecruiters.com/nbcuniversal3/744000153450751)、[Unilever](https://careers.unilever.com/en/uk-and-ireland-early-careers-industrial-placements)、[Channel 4](https://careers.channel4.com/4skills/work-experience)。NBCUniversal 的返校年、全期工作資格與到辦公室要求保留；Unilever 按部門核對，部分已關閉，沒有整體標為開放；Channel 4 是線上體驗。

其他官方入口逐卡附原始來源和核對日期。工作權與報酬說明連至 [Student visa](https://www.gov.uk/student-visa) 和 [intern rights](https://www.gov.uk/employment-rights-for-interns)。不沿用舊頁未證實的未來移民政策、薪資與保證性宣傳。

## 產生與驗收

來源 JSON → 各頁 `.cjs` → 僅供兩頁共用的 `career-support-layout.cjs`。執行 `node scripts/render-herald.cjs --service content/english-cv-interview-support.json --service content/internship-coaching.json`。題圖沿用原有已批准 1200×600 PNG。原主要費用／申請錨點保留。

本地驗收通過 320、375、390、1280 px 寬度，無水平溢出；手機題頭按鈕及分類格高度 22 px，搜尋框 220 px。兩頁搜尋、分類交集、零結果、清除、詳情開關均通過，沒有 JavaScript 錯誤。每頁只有一組頁尾分享條，灰條顏色與詳情按鈕符合規範；站內連結與錨點均存在。分享圖片與 metadata 的本地檢查通過。社交平台未發送預覽尚未重測，不宣稱已驗證平台卡片。
