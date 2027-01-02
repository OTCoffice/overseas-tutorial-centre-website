# OTC website publishing instructions

## 固定發布規範：Cloudflare 免費部署（2027-01-01 使用者確認）

所有網站更新、發布、驗收及回滾，先讀並遵守 [Cloudflare 操作規範](docs/CLOUDFLARE-OPERATIONS.md)。這是持續有效的專案要求，不需使用者每次提醒；其他文件中的舊 Vercel 發布步驟不得沿用。

- 正常發布只推送 GitHub `main`，由 Cloudflare Workers Builds 自動建置、測試及部署至 `otc-portal-free`。不要另外執行 Vercel deploy、建立 Vercel deploy hook，或手動上傳舊成品覆蓋新的 Cloudflare 部署。
- 永久保留 `vercel.json` 的 `git.deploymentEnabled: false`，Vercel 保持 Hobby。每次更新前後確認沒有新增 Vercel 建置；不能只以 Git push 成功宣稱網站已上線。
- Cloudflare Workers／Workflows／Builds 保持 Free。先核對相關免費額度及超額付費狀態；額度不足或無法確認零新增費用時，停止需要消耗額度的步驟、保存工作並說明具體阻礙。不要購買、升級、開啟按量付費或自動儲值。
- 更新前記錄基準提交、目前成功的 Cloudflare 版本、路由／設定變更及回滾版本；保留並行內容和最新共用頁腳，不 force-push，不盲目還原整份舊設定。
- 更新後確認該提交的 Cloudflare 建置 Ready、正式版本接收流量，驗證根域名、www、otc 的 HTTPS／轉址及修改過的頁面／功能；維持 strict TLS，保留郵件 MX/TXT。
- 登入、權限、私有檔案、工作流或付款程式有改動時，加做相關隔離帳戶驗收；不更改真實客戶帳戶、不發起真實付款。純文案／規範更新按影響範圍檢查，不重跑有外部副作用的測試。
- 真實測試郵件必須有明確收件人與封數授權，先確認免費額度及超額付費關閉，再以新防重複識別碼寄送並查詢送達；不把舊郵件 delivered 當作新郵件測試。AI 語音／生成未確認免費額度前維持停用。
- 密鑰只留在 Cloudflare Secrets 或既有安全儲存；不得顯示、寫入 Git、靜態網站、建置日誌或備份包。隔離測試完成後移除臨時寄信憑據並恢復模擬寄信。
- 回滾優先使用 Cloudflare 已驗證的歷史版本，必要時暫停 Cloudflare Builds 防止覆蓋；不以新 Vercel 建置或重新開通 Pro 作為例行回滾。
- 每次交付保存提交、建置／版本、驗收範圍與結果、Vercel 無新增建置及費用狀態、備份／回滾位置。未測、失敗或刻意停用項目要明列，不宣稱所有生產功能均已端到端測試。
- 每次網站更新（含文案、規範及設定更新）完成後，必須同步更新交接備份包、回滾記錄及 SHA256 校驗碼，保留前版備份；逐項核對包內清單／雜湊、ZIP CRC、壓縮包與本地檔案一致，確認完整後才宣稱交付完成。不需使用者另行提醒；不得為補備份推送額外提交、觸發 Vercel 建置或開通付費備份資源。具體順序見操作規範的「記錄與備份」。
- 每次更新收尾時，必須在當次對話主動向使用者回報三項結果，不等使用者追問：網站部署／驗收結果（含失敗或未測項）、交接備份包與回滾記錄的完整性／校驗結果及可開啟位置、Vercel 更新前後建置核對結果（有無新增）。同時明確交代免費方案／額度及有無新增扣費；無法核對的項目必須標明未確認，不能報成通過。回報順序及格式見固定操作規範的「每次更新後主動回報」。

## 官網目錄與上下級連結（2026-12-21）

新增網頁、卡片、頁首捷徑或篩選按鈕前，核對既有的上一級、同層分類和下級入口。同一排只用一種分類標準。地區、學科、學歷、申請條件、比較資料及委託服務分區呈現。院校或單一專題放入所屬分類，其他位置需要引用時連回同一內容，避免重複計數。

保留原稿及舊錨點。發佈時會在所有頁面產生後，由 `lib/navigation/index.cjs` 整理靜態成品。`groups.json` 記錄每頁的分類名稱與成員，`parent-map.json` 和 `parent-downlinks.json` 記錄跨頁歸屬與入口。修改這些頁面的分類或路徑時，一併核對設定、首屏、列表和總目錄。使用 `node --test tests/site-navigation.test.cjs` 在臨時副本驗證，另檢查手機及桌面版的跳轉、篩選、搜尋和返回上級。

## 最新 Hero 手機尺寸（2026-12-13）

新建或修訂頁面先核對本節及 [官網排版規格](docs/WEB-COPY-STYLE-ZH.md)。本節的手機尺寸優先於下文舊範例。

- 立即諮詢、返回上級、全站目錄與分類格的手機可見邊框高度以 **22px** 為準。寬度按文字收緊，上下內距接近零，按鈕間距約 4px。保留鍵盤焦點、點擊和連結功能。
- 除 H1 外，頁首文字的字體、字號、字重和行高與本頁正文小字一致。共用正文樣式，分類名和統計數同樣大小。H1 稍大，用繁體思源宋體 700。台灣冬校正文 12px、H1 22px 是範例，其他頁依當頁正文。
- 在至少 320px、375px、390px 和桌面寬度實際驗收。分類能一行就排一行，窄屏再換行。測量最終渲染值，檢查文字完整、無水平溢出、可聚焦和可點。36px 可用於正文的灰色卡片按鈕，手機 Hero 用 22px。
- [台灣冬校](/zh/summer-school-alliance/taiwan/) 是已確認尺寸的實例。新頁沿用相同排版規則，現有頁只在指定範圍改動。保留來源與生成頁的同步。

## 官網文案規則（使用者確認，2026-09-30）

所有 OTC 官網新建與修改任務，先讀 [網頁製作 Prompt](docs/WEB-COPY-STYLE-ZH.md)，預設沿用繁體中文、簡短名詞標題、自然精簡文案，避免套話及重複提醒。使用者當次要求優先。
Notion 原稿：https://www.notion.so/3eafd1e7e12081fa89a0c2d394fd3e4c

For every new or updated Herald article, follow [docs/HERALD-PUBLISHING-WORKFLOW.md](docs/HERALD-PUBLISHING-WORKFLOW.md).

Required before declaring sharing verified:
- Article-specific cover visible in the article, with OG and Twitter image metadata pointing to the same public, versioned image.
- Pass `python3 scripts/check-herald-share.py content/ARTICLE.json` and repeat with `--live` after deployment.
- Visually inspect desktop/mobile and the user-specified social platform's unsent composer preview; HTTP success is not proof of a rendered card.
- Record unchecked or failing platform previews as pending; never invent a successful result or a cache diagnosis.
- Do not post to social accounts without explicit authorization. Preserve existing user drafts.
- Retain unrelated content and concurrent changes; never force-push to publish an article.

For user-assigned prospect enquiries, complete the linked article AND the relevant service page before sending the pair in the existing DM conversation. Each page needs its own topic-specific visible cover and matching OG/Twitter image. Service pages must explain scope, free versus third-party costs, steps and a working contact action; use `path` in the service JSON to run the share checker. Read workflow section 7. This standing workflow covers assigned prospects only, not unsolicited bulk outreach or public social posts.

## Fast publishing (default for individual articles/services)

Use `node scripts/render-herald.cjs --article content/ARTICLE.json --service content/SERVICE.json` after preparing the approved content and each page's cover. `--service` is optional and uses a matching `.cjs` renderer. Do not run `node generate-site.js` for one article; it regenerates hundreds of unrelated pages and images. Use `--dry-run` to verify rendering without writes. The targeted command runs local cover checks and upserts only the selected search/sitemap records. New articles still need registration in `insightsArticles` and links in the Herald/category indexes.

Reuse the existing Herald and service-desk templates. Keep wording plain. Batch the approved page pair in one commit/deployment. Test each X preview directly in a fresh empty compose page; do not spend repeated cycles on the home composer. Leave the empty composer between the two preview checks so each URL gets a fresh card. Never publish the test drafts. Preserve user drafts. A failed platform preview remains pending and must be reported accurately.


## 分享條位置（2026-11-14）

新建與修改頁面時，社媒分享條放在正文與聯絡區之後、網站 footer 之前，且每頁只保留一組。共用 `pageShell` 預設 `shareAtBottom: true`；獨立 HTML 同步處理。保留分享、Email 與複製連結功能，手機版允許換行。


## Mandatory page creation / revision gate (2026-11-15, user correction)

**This is a blocking instruction for every OTC website page, not a suggestion.** Always read `docs/WEB-COPY-STYLE-ZH.md` and inspect the current approved reference page **before** modifying source or output. Follow the user's named reference (e.g. 「美國留學」) literally; find that actual page and its image/stylesheet first. If unable to locate the exact reference, do not improvise a visually unrelated cover.

1. **Find source of truth**: inspect `AGENTS.md`, the style document, the exact reference page, target page, its renderer/source, existing cover and shared footer. Avoid editing generated HTML alone if the renderer will overwrite it.
2. **No unrelated image reuse**: image file, visible headline, H1, page title, canonical, OG/Twitter title/description and link destination must all refer to the **same exact subject**. European mobility MUST NOT use a Europe exchange, agriculture, study-abroad-US, or any unrelated service image. An existing file is not a shortcut for a new page-specific asset.
3. **User's latest cover spec wins**: for named US-study visual reference, use the approved navy/brick red/gold/warm-white academic header, Noto Serif TC Chinese and Georgia English. Share cover **1200×600** (see 分享題圖新規則 2026-11-24 below), max 3 short right-hand information items. Match actual image dimensions. The latest user instruction can override dimensions.
4. **Separate header from share cover**: editing share preview does not authorize redesign of the webpage hero. Preserve the authentic OTC service-desk layout and palette. No made-up oversized card-based design or unrelated scenic illustrations.
5. **Verify before commit**: check actual image bytes, PNG/JPG MIME and dimensions; inspect the image visually; verify that the rendered page loads the real file. OG/Twitter images and text must match the page and the intended share cover. Do not point og:image at SVG when platform support is uncertain. Never publish broken or mismatched images.
6. **Footer utilities mandatory**: exactly one `page-utility-bar` after main/contact and before `site-footer`, using existing OTC CSS and working page URL for all share targets, email and copy link; do not show it near the hero.
7. **Publishing QA**: inspect desktop and mobile, check all source/renderer regeneration behavior, links, image fetch, live deployment commit, and *actual* social share preview. Do not say fixed/live/verified merely because GitHub accepted a commit. Record any unchecked item.
8. **Publication safeguards**: policy route verification and site layout changes are distinct. Do not silently turn unverified immigration route data into verified claims when publishing a layout fix.

**Incident to prevent repeating:** On 2026-11-15 the Europe 36-country page wrongly borrowed an unrelated Europe Exchange cover, used wrong headline and off-standard dimensions, and its styling and footer share bar were repeatedly altered without first following the approved reference. Corrective work MUST use the actual US-study reference and pass the checks above; no fallback to another existing-topic image.

## 頁面精簡與通用聯絡資訊（2026-11-18 使用者確認，適用所有新建及修改頁面）

以下要求今後一律遵守；與舊版範本中要求保留框列、快捷列或聯絡側欄的規則衝突時，以本節為準。同步修改原稿／產生器與輸出頁面，避免重新產生後復原舊版。

1. **頁頭不堆重複或空泛的框。** 不為填滿版面增加沒有實際內容的卡片、色框、小標或快捷入口；同一組資訊不可在題頭、快捷列及側欄反覆呈現。沒有獨立用途的框列直接刪除，讓讀者從簡潔題頭直接進入正文。不得因沿用範本而強行保留。
2. **費用說明只寫一次。** 在正文集中說明免費範圍、後續報價及第三方費用；不在頁頭、側欄、提示框或頁末再次重述同一收費內容。需要導引時可連至該費用段落，不複製說明。
3. **「相關服務」只放服務連結。** 僅列相關服務頁名稱與連結；不得混入 WhatsApp、電話、Email、微信、聯絡卡或重複的服務／費用介紹。
4. **通用聯絡方式統一放在通用頁腳。** 公司電話、WhatsApp、Email、微信、地址等共用資料使用網站統一 footer 聯絡區；不散放在正文、服務側欄或「相關服務」內，也不為單頁另造一組聯絡資訊。

提交前核對桌面與手機：頁頭無重複框列、費用說明僅一處、「相關服務」沒有聯絡資料、通用聯絡方式僅位於共用頁腳。社媒分享、Email 分享及複製本頁連結仍使用 footer 前唯一的分享條；分享功能不等於公司聯絡方式。

## 分享題圖新規則（2026-11-24 使用者確認，取代先前所有題圖尺寸與版式規定）

所有新建及修改的服務頁、專題頁，社媒分享題圖（OG／Twitter）一律採用「美國留學」款式：**1200×600 PNG**，深海軍藍底、左側「海外督導 OTC＋中文標題＋英文副標＋overseasuk.com」、右側磚紅／金色直帶上的米白卡片（「服務重點」＋3項短重點）、底部金色橫線。參考圖 `assets/social/us-study-share-20261114-v3.png`。

- 不再使用頁頭擷取長條圖（`native-*`，如 1333×232），也不用 compact-square 或 1200×440；長條圖在 Threads 等平台會被裁切。
- 生成：在 `content/us-style-share-cards.json` 加一項（route、slug、head、en、items），執行 `python3 scripts/generate-us-style-share.py <slug>`，輸出 `assets/social/<slug>-share-<日期>.png`。標題過長時在 head 用 `\n` 手動斷行，避免末行只剩一字。
- 元數據：`content/service-native-headers.json`（如有該頁）把 image、version、width=1200、height=600 更新，舊圖記入 previousImage；頁面來源 JSON 設 `shareImageZh`、`socialImageVersion`、`socialImageWidth: 1200`、`socialImageHeight: 600`、`socialImageSource: "share-only"`（分享圖不放進正文）。OG／Twitter 圖片、寬高、alt 必須一致，跑 `python3 scripts/check-herald-share.py content/<頁>.json`。
- 已發到 Threads 的連結會緩存舊預覽：換圖後如要更新，刪除舊回覆，以 `?v=<日期>` 版本參數重發。


## 資訊按鈕配色（2026-11-28 使用者確認）

「官方說明」與「詳情」在同一條灰色背景內左右等寬並列，手機也不換行；整條容器底色 #e1e4e8、邊框與中間分隔線 #c8ced6；左側「官方說明」深灰字 #364152，hover #d5dae0；右側「詳情」按鈕改深灰底 #4b5563、白字 #fff，hover #374151。兩項之間無空隙，保持同一條框，外框裁切圓角；保留清楚鍵盤 focus 樣式，動態插入按鈕亦須遵守。「官方說明」連到原始官方來源；「詳情」顯示該來源相關內容的中文版本，標明中文節譯／摘要、來源與核對日期，不能重複卡片文案或拿 OTC 推廣文字充當官方說明。

修改時同步頁面原稿與輸出，確認動態插入的詳情按鈕也套用；優先用頁面範圍樣式，未經要求不批量重設其他既有頁面。後續新建／修訂頁面沿用此規則；頁首、題圖及主要諮詢入口的品牌配色另按原設計。

## 緊湊項目目錄（2026-11-28 使用者確認）

以使用者提供的 DIY 目錄截圖為參考：每張卡對應一個具體項目／院校／網站，不把資格、費用、流程拆成內容重複的介紹卡。小題頭直接接分類、搜尋、資助與狀態篩選、結果數及卡片；桌面三欄、平板兩欄、手機一欄。卡片固定呈現地區、項目名、學制、短介紹、背景、語言、期限，少量標籤，細邊框與柔和底色，縮小留白，不設通欄大表格或粗深藍頂線。官方說明與中文詳情維持同一灰條等寬並列。共用獎學金、DIY、簽證及服務說明集中於目錄下方摺疊欄，保留原有錨點。逐項核對招生屆別，區分 EMJM 全獎、學費減免、自費、申請中與待開放；未定日期寫明預計或待公告。精選目錄明列非完整名單，附官方完整目錄。縮小題頭屬本次已授權改版；分享題圖沿用已核准版本。以頁面範圍樣式與單頁定向重建實施，核對篩選交集、空結果、中文詳情與手機無橫向溢出。

## 緊湊搜尋框（2026-11-28 使用者修訂）

搜尋框保持緊湊：桌面與手機預設寬 220px、max-width:100%、高 30px、內距 4px 8px、提示與未聚焦文字 12px；手機不得 width:100%／flex-basis:100% 撐滿整行。輸入聚焦可用 16px 避免 iOS 自動放大，placeholder 仍為 12px；保留搜尋標籤、鍵盤操作與清除功能。只改指定頁，沿用到後續新建目錄。

## 卡片頁新建／修訂、灰條按鈕與省 token 操作（2026-11-29 使用者確認）

適用所有代理（Codex、ChatGPT、Claude）。與舊規則衝突時以本節為準。

### 新建服務頁清單
1. 以 `content/ielts-coaching.json`／`.cjs` 為範本建立 `content/<slug>.json`／`.cjs`。
2. `content/us-style-share-cards.json` 加題圖項目，執行 `SHARE_DATE=<日期> python3 scripts/generate-us-style-share.py <slug>`，PNG 量化成 64 色。
3. `content/service-native-headers.json` 加該路由（image、version、width 1200、height 600）；否則 og 尺寸變成 1200×630，分享檢查失敗。加後對該頁執行 `content/service-native-header.cjs` normalizer。
4. `content/short-labels.json` 的 services 與 pageTitles 加四字短名；`content/service-desk.cjs` 加入分類。
5. 分類頁入口卡、`zh/site-directory/` 用字串定點插入；搜尋及 sitemap 由 `node scripts/render-herald.cjs --service content/<slug>.json` 處理。
6. `python3 scripts/check-herald-share.py content/<slug>.json` 必須 PASS。

### 內容豐富度
以「全球求職網站大全」目錄為樣本：內容頁約 30–40 張卡、6–9 個頁籤；每張卡有地區、四字標題、2–3 個 chips、具體數字或做法。政策、分數、費用類卡片必附「官方說明」連結及 `<template class="cd-more">` 中文摘要（來源、核對日期）。數字先查官方來源；查不到就寫「以官方公佈為準」，不編造。

### 「官方說明｜詳情」灰條（必須手動注入）
`/assets/cd-detail.js` 預設把「詳情」畫成全寬深藍按鈕，灰條不會自動套用。每個新建或修訂的卡片頁都要在 `</head>` 前注入（.cjs 頁放進 head 注入字串；只有輸出 HTML 的頁直接插入）：

```html
<style id="cd-graybar">
html body .cd .cd-btns{display:flex;flex-wrap:nowrap;gap:0;margin-top:auto;background:#e1e4e8;border:1px solid #c8ced6;border-radius:5px;overflow:hidden}
html body .cd .cd-btns .cd-p,html body .cd .cd-btns .cd-p:visited,html body .cd .cd-btns .cd-s,html body .cd .cd-btns .cd-s:visited,html body .cd .cd-btns .cdx-btn{display:flex;align-items:center;justify-content:center;flex:1 1 0;min-width:0;background:transparent;color:#364152;border:0;border-radius:0;box-shadow:none;padding:7px 5px;min-height:36px;font:inherit;font-size:12px;line-height:1.4;text-decoration:none;white-space:nowrap}
html body .cd .cd-btns>*+*{border-left:1px solid #c8ced6!important}
html body .cd .cd-btns .cd-p:hover,html body .cd .cd-btns .cd-s:hover{background:#d5dae0;color:#1b263d}
html body .cd .cd-btns .cdx-btn{background:#4b5563;color:#fff;cursor:pointer}
html body .cd .cd-btns .cdx-btn:hover{background:#374151;color:#fff}
html body .cd .cd-btns a:focus-visible,html body .cd .cd-btns button:focus-visible{outline:2px solid #526780;outline-offset:-2px}
</style>
```

沒有官方來源的卡只留「詳情」，不編造連結。驗收：本地無頭瀏覽器截圖看灰條並排；上線後用瀏覽器 JS 讀 `getComputedStyle`，`.cd-btns` 應為 rgb(225,228,232)、`.cdx-btn` 為 rgb(75,85,99)（網頁抓取工具會去掉 `<style>`，不能用來驗樣式）。

### 省 token 操作（強制，開工時先聲明）
- 只讀需要的部分：用 grep／腳本抽取 h1、頁籤、卡片標題或指定 JSON 鍵，不整頁 cat 大型 HTML。
- `apply-short-labels.cjs` 可加路徑片段只改指定頁，例如 `node scripts/apply-short-labels.cjs services/government-paperwork`；不加片段會改動全站數百頁（2026-12-26）。
- 單頁定向：禁止 `node generate-site.js` 全站重建；共用腳本（apply-short-labels、apply-hub-cards、render-opt-support）會改動大量無關頁，跑完只保留本次相關檔，其餘 `git checkout --`。
- 外部數字並行查證一輪；網頁抓取只問具體問題，不要求全文。
- 不重做已完成的題圖、已上線內容或已模擬通過的 diff；擴充內容只改 JSON 卡片陣列。
- 只傳本次增量 diff；推送前在新 clone 模擬套用並逐檔比對一致。
- 截圖只裁切需要檢查的區域；回報只寫結果與下一步。

## Hero 右側四格：重點數字（2026-12-03 使用者確認）

服務頁題頭右側四色格不再寫「服務對象／服務內容／委託流程／費用＋查看相關內容」。每格放一個本頁的重點數字或事實（分類標題宜短，名稱、數值及說明沿用正文小字），點擊切到下方目錄對應頁籤（`tab`）或跳到對應段落（`href`）。資料寫在 `content/hero-facts.json`，執行 `node scripts/apply-hero-facts.cjs [路徑片段]`；頁面重建後要再跑。數字只取自本頁已核對內容，不與左側簡介重複。

## 每頁必有 hero（2026-12-04 使用者確認，定稿）

所有有 `site-header` 的頁面都必須有 hero，沒有 hero 就不合格。由 `scripts/apply-page-hero.cjs` 統一處理，可重複執行；任何頁面重建後都要再跑（`generate-site.js` 結尾已登記）。執行順序：`apply-page-hero` → `apply-hero-facts` → 再跑一次 `apply-page-hero`（新補的 hero 才能放進色塊）。

**hero 左側**
- 眉題（OTC · 分類）→ 大標題 h1（繁體思源宋體 700，比本頁正文略大）→ 金色副題 → 一兩行簡介。
- 三個小按鈕並排（桌面、手機都不撐滿）：**立即諮詢｜← 返回上級｜全站目錄**，字級與正文小字一致，手機高度採上方最新的 22px。返回上級連到上級頁（優先取 `page-parent-link`，否則取最近上層路徑），title 寫上級頁名。
- 頁面專屬連結（如「移民局 ↗」）不做按鈕，放在按鈕下一行小字連結（`.oah-links`）。

**hero 右側色塊（`content/hero-facts.cjs`，資料 `content/hero-facts.json`）**
- 色塊數量跟正文分類一一對應，有幾個分區就放幾塊（不是固定 4 塊）；5 塊以上桌面三欄，手機兩欄；點擊跳到對應分區錨點。
- 每塊只有兩行：名稱和數值優先排同一行，例如「北美（10 項）」。附加說明要短。文字全部沿用正文小字及常規字重。
- 左側只留細短色條：2px 寬、11px 高，金／青／橙紅／灰藍輪替；不用通欄粗邊框。色塊高度按內容，不拉伸留白。

**沒有 hero 的頁**：自動把頁內 h1、眉題、副題、簡介移入標準海軍藍 hero（`.otc-auto-hero`），h1 及所有錨點 id 保留。
**自訂 hero 的頁**（地球儀、職涯頁等放不進按鈕的）：在 `site-header` 後加 `.otc-backbar`「← 返回上頁｜上一層：上級頁名」。頁尾工具條的 `page-parent-link` 統一為帶「←」的外框按鈕。
**樣式**：集中在 `/assets/otc-page-hero.css`（各頁 `<link id="otc-page-hero-css">`，改後更新 `?v=`），一律 `html:root body:is(body,#otc-compact-layout)` 前綴＋`!important`。新建頁若已有自訂 hero，class 須含 `hero`，腳本才不會重複加。

## 說明性內容不做卡片（2026-12-04 使用者確認）

卡片只用於並列的具體項目（院校、網站、規則、題型等），而且同一頁卡片必須整齊等高：正文統一截成 4 行（`-webkit-line-clamp:4`＋固定高度），完整內容放「詳情」。服務說明（適用情況、流程、所需資料、交付、報價、協議）字數不一，不做卡片，改用整齊版塊：並列原因用等寬小格、流程用編號步驟格、清單用左右兩欄、報價用等寬價格欄；協議摘要、服務邊界、官方資料收進頁底 `<details>`，原錨點保留。分組時盡量讓每組卡數是 3 的倍數（桌面三欄不留單張孤卡）；零星一張的項目改成組下一行提示。範例：`/zh/services/credential-evaluation-document-coordination/`。

## 卡片太多一律收納（2026-12-26 使用者確認）
開頁不可一次攤開超過 40 張卡。新建或重做大型目錄用 `content/fold-directory.cjs`（範本：視覺傳達、藝術碩士）：六張精選、按國家或分類收成一行、先篩選再看、結果 ≤12 項才自動展開。其他 `.cd` 卡片頁由 `assets/cd-detail.js` 末段自動收納（超過 40 張時按 `.cd-sec` 分區或頁籤收合），頁面必須載入該腳本；不要另寫收合程式。

## 卡片目錄分區小標題（2026-12-04 使用者確認）

卡片多的目錄頁必須有分類邏輯：頁籤按大類（如大洲），卡片區內再按次區域或子類加分區小標題＋分隔線（如北美／西歐／中歐／大洋洲／東亞），每區標題 14px 粗體、後接 12px 灰色說明、右側項數，標題下一條 36px 長 1px 金色細短線（不用通欄粗線，要細緻），篩選後無卡片的分區自動隱藏；hero 右側色塊與分區一一對應。用法：`directory.groups`（`id`、`label` ≤4 字、`desc` 描述）＋每張卡 `group`；`content/card-directory.cjs` 自動輸出 `.cd-sec`。範例：`content/immigration-info.json`（`node scripts/render-immigration-info.cjs`）。

移民資訊頁（/zh/immigration-info/）是各國工作、居留、移民專頁的總入口：每張卡對應一個 OTC 專頁，卡上數字只取自該專頁已核對內容，「詳情」彈窗自動取專頁簡介及 hero-facts。新增移民／工作類專頁時，要同時在 `content/immigration-info.json` 加卡。

## 資料保密承諾與付款提示（2026-12-07 使用者確認）

- 頁面 `/zh/confidentiality/`（資料保密）：原稿 `content/confidentiality.html`＋`.cjs`，渲染 `node scripts/render-confidentiality.cjs`。通用 PDF 在 `/downloads/otc-confidentiality-undertaking.pdf`（中英文對照，含學生、家長、OTC 三方簽名欄）。
- 收費服務一律要求客戶付款前下載閱讀並**填妥簽名回傳**保密承諾，OTC 會簽後寄回一份；個別客戶另發有姓名的專屬版本時也照此流程。
- 有 Stripe 付款連結的頁面必須在付款按鈕旁顯示「付款前請先下載閱讀《資料保密承諾》」：渲染或修改這類頁面後執行 `node scripts/apply-pay-note.cjs <頁面路徑>`（可重複執行；generate-site.js 已登記）。
- 中文共用頁腳 footer-legal 已加「資料保密」連結（site.js 及現有輸出頁）。

## 中文導航與海外書局頁（2026-12-09 使用者確認）

- 中文頁導航統一為：留學服務｜潤學合集｜學習平台（/learning-platform/）｜暑校寒校｜海外書局（/zh/publishing/）｜客戶中心＋搜尋。新建中文頁照此，不再用「課程學習／留學與服務／出版」等舊項。
- 品牌英文名在頁面上一律寫 **Overseas Publishing House**，不寫 Overseas Publishing。
- 層級：海外督導 → 海外書局 → 留學導報。首頁「服務資源」下有海外書局板塊（書架＋全部書目／留學導報／版權合作）；學習資源只放導報、出國指南、學習工具。
- /zh/publishing/ 由 `content/publishing-house.cjs` 產生（書目陣列 B，按書系分頁籤：遠東文庫、文學譯本、專業教材、考牌練習，書系內分小節）。新書上架時在陣列加一行，執行 `node scripts/render-publishing-house.cjs && node scripts/apply-hero-facts.cjs /zh/publishing`，並更新 hero-facts.json 該頁的數目。封面直接引用 Payhip CDN。

## 簽證移民頁頁底聲明（2026-12-10 使用者確認）

簽證、居留、移民、入籍類頁面，在分享條前放一行小字灰色聲明：OTC 只做前期準備（陪跑），進入正式申請或代理程序由專職執業律師或持牌移民顧問接手，OTC 不擔任法律代理、不提供法律意見。由 `node scripts/apply-legal-note.cjs [路徑片段]` 統一插入（可重複執行）；這類頁面新建或重建後都要再跑。對外文案不要寫成 OTC 代理簽證或提供法律服務。

## 境外移民代理國別說明（2026-12-12 使用者確認，補充上一節）

`apply-legal-note.cjs` 按頁面路徑分國別：澳洲頁（路徑含 australia）改用「海外督導顧問身在澳洲境外，為澳洲境內及境外客戶提供簽證移民諮詢、材料準備與遞交代理；不在澳洲境內提供移民協助」（2026-12-28 使用者更正：以顧問所在地為準，不以客戶所在地為準）；愛爾蘭頁（ireland）寫「愛爾蘭不設移民顧問發牌制度，境外代理」；紐西蘭頁另加一行「境外只辦學生簽證（2007 年移民顧問發牌法豁免），其他簽證由紐西蘭持牌顧問或律師辦理」；加拿大及其他國家沿用陪跑＋律師接手的預設說明（加拿大 IRPA 第 91 條境外收費代理也違法）。悉尼辦公室不做移民諮詢。

## 英文頁退役（2026-12-16 使用者確認）

- 中文頁為唯一主站。已有同名中文頁的 147 個英文頁全部刪除，舊網址在 `vercel.json` 永久跳轉到 `/zh/` 對應頁；英文讀者用頁頂「English」（Google 翻譯）。
- 不要再新建或重新生成英文版頁面，站內連結一律指向 `/zh/`。
- render 腳本仍可能寫出英文檔或 sitemap 記錄，發佈前執行 `node scripts/prune-english-pages.cjs`。
- `search/index.html` 只作搜尋資料原稿，由多個腳本讀寫，不可刪檔。
- 其餘未有中文頁的英文內容頁：先補中文頁，再在 `vercel.json` 加跳轉並執行同一腳本。工具及登入頁保留。

## 卡片小結標籤（2026-12-23 使用者確認）

卡片底部小結（`.ap-hl`、`.cd-note`）一律用「重點：」；同一張卡已有「重點」字樣時用「提示：」。禁止用「一句話：」「一句話總結」「一句話重點」一類標籤，AI 味太重。

## 代辦報價一律「評估報價」（2026-12-23 使用者確認，取代所有「代辦 £50」類按鈕）

- 官網所有代辦服務（院校申請、研究型碩士、暑研、簽證、政務文件、旅行服務）都不標金額：不寫 £20、£30、£50、£115、£150、£500、¥2,800 等，按鈕和正文一律寫「評估報價」；免費代辦的院校照寫「免費代辦」。
- 按鈕：`label:'評估報價'`，`href:'https://wa.me/447947991572?text=%E4%BD%A0%E5%A5%BD%EF%BC%8C%E6%83%B3%E8%A9%95%E4%BC%B0%E5%A0%B1%E5%83%B9%EF%BC%9A'`。`assets/cd-detail.js` 自動套磚紅底色，並把卡片院校、課程帶進訊息。不要再放 Stripe 付款連結；付款連結在書面報價、客戶確認後另發。
- 例外：官方規費、學費等第三方費用照寫；雅思、模擬面試、英文履歷等固定套餐仍用原付款連結。

## 英國福利公開標價例外（2027-01-02 使用者確認）

`/zh/services/uk-benefits-support/` 公開標價：簡單表格 £30、一般申請 £60、複雜申請 £150、覆核／申訴材料 £150 起；須 FCA 授權或 IAA 註冊的項目寫明不收費代辦。不套用「評估報價」。

## 考務代辦例外（2026-12-26 使用者確認）

`/zh/services/exam-registration/`（考務代辦，上級為政務代辦）代報名費直接標「£10」，每人每場，官方考費另付；不套用「評估報價」。只代報名，不代考、不保分；規定只能本人報名的考試（如托福）寫「陪同本人操作」。

## 共用 Footer 證書區（2027-01-01 使用者確認）

- 唯一資料與樣式來源為 `lib/navigation/credentials.cjs`，正式資格與已完成培訓分組，11px、400 常規細字、左對齊，培訓不顯示時數、不冒充正式資格。不得另造舊版 HTML、CSS 或第二份名單。
- 新頁由 `site.js` 共用 `renderCredentials(locale)` 及同一樣式；本地預覽及發布後處理亦使用該模組。發佈時最後統一所有標準 footer（含非 index HTML），不碰無共用 footer 的登入／管理工具。
- 只有在有已核實證據時才更新共用名單。需要同步靜態檔時執行 `node scripts/sync-footer-creds.cjs [路徑片段]`；舊 `python3 scripts/apply-footer-creds.py` 只是相同工具的相容入口，不能覆蓋新版。
- 回歸檢查：`node --test tests/footer-credentials.test.cjs`；正式全站生成後 `node --test tests/site-navigation.test.cjs`。任何分支同步須保留尚未提交的其他改動，不可強制覆蓋。
