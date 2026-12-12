# OTHM 課程頁資料核對（2026-12-12）

任務及定稿：https://app.notion.com/p/434fd1e7e1208174bfe3f76d29ef376b

本頁精選 45 個資歷，涵蓋 3–8 級及八個學科。資料與逐項官方課程頁、規格書 PDF URL、QAN、核對日期見 `content/othm-qualifications.json`。46 個候選課程頁及所連 PDF 均已讀取，成人健康社護新文憑未納入本次精選。資料來自當日官方目錄，不代表 OTC 所有資歷均已開班。

## 官方來源

- 現行目錄：https://othm.org.uk/qualification
- 升學名單：https://othm.org.uk/university-progression
- 英語政策：https://othm.org.uk/english-language
- 教學與評核：https://othm.org.uk/delivery-assessments
- 證書：https://othm.org.uk/e-certificate
- 查驗：https://verification.othm.org.uk/

舊 `/university-progression.html` 已無法使用；新頁及高中升本相關連結改用現行網址。大學例子只匹配官方名單對應資歷，不足三所不補造。沒有明列的大學不借用其他級別名單。

## 差異處理

- 5 級商管延伸文憑 610/0335/9：240 學分、12 必修、2 學年；不把初稿示例 18–24 個月當作本課程正式時長。
- 4 級 IQA 頁同時列 Award 603/5203/6（12 學分、2 必修）與 Certificate 603/5202/4（18 學分、3 必修）；按 PDF 各自對應，沒有沿用網頁首個 QAN。
- 4 級健康社護：網頁寫 2 學年，所連 PDF 寫 1 年；卡片明示待確認，詳情保留差異。
- 5 級專案管理：所連 PDF 合併 4、5 級及延伸文憑；頁面未完整列出學歷要求。單獨文憑入學背景標逐案確認，不套用延伸文憑條件。
- 7 級人力資源 QAN 末碼為 X：603/5897/X。
- 8 級：180 學分，5 必修（120）＋6 選 3（60）。網頁開頭的「6 optional」指選項池，不是要讀 6 科。規格書要求商業相關碩士、至少 3 年相關工作及高層管理經驗，另審履歷、個人陳述、面試、兩名推薦人與研究聯繫。
- 多數 PDF 未列固定 IELTS／TOEFL；卡上明示未列分數，報讀須知另連 OTHM 通用英語政策。通用政策沒有統一托福分數，不自行換算。8 級依自身規格書列雅思 6.5／托福 101 或合適的英語授課碩士證明。

## 內容參考

實際閱讀 https://stonebridge.university/othm/ ，僅參考級別→升學的說明順序與個別評估表達。所有課程數字及院校例子另取 OTHM 官網與規格書；未採用同行的學費或服務承諾。

## 重建與驗收

定向執行 `node scripts/render-othm-qualifications.cjs`；已在全站生成器末段登記，避免日後重建復原舊頁。不執行全站重建。

本地檢查：45 張卡、9 個 hero 分類、單一 h1、三組資料格；全部頁籤、QAN 搜尋、無結果、清除、報讀須知、詳情彈窗及鍵盤關閉。桌面與 390px 手機截圖已目視；兩端無橫向溢出。灰條等寬並排，底色 rgb(225,228,232)、詳情 rgb(75,85,99)。題圖 1200×600 PNG、64 色，未插正文。保留舊錨點 `quality-standards-recognitions`、`othm-qualification-map`。

部署與平台預覽以當次實際結果另行回報，以上本地驗收不等於已上線或已驗證社媒預覽。
