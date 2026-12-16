# OTC 客戶中心

2026-11-17：新增 250 個全球國家／地區選項，可按洲別及中英文搜尋，亦可自由輸入。名稱選項不代表每地每項服務均可承接。目的地名稱及地理分組採用 Unicode CLDR，授權保留於 assets/licenses/unicode-cldr.txt。

公開費用 JSON 及前端成品已移除參考平台名稱及網址；內部來源文件不部署。新增方案 CSV 下載、列印、公開項目比較、錄取處理需求、服務諮詢需求及分類境外服務。諮詢只預填草稿，不會自動送出。

正式環境沒有 AI 模型服務配置，因此未發布可用的 AI 附件擷取功能。直接付款、接受錄取及對外遞交未接通；相關輸入供 OTC 內部核對。

入口 `/client-portal/`，管理頁 `/client-portal/manage/`。沿用官網服務頁的視覺與頁尾；內部管理頁沿用原學生工作台，支援多類客戶服務。

## 帳戶與權限

使用 Neon Auth 電郵與密碼登入，所有個案 API 另行要求電郵已驗證。密碼、驗證碼及 session 均由 Neon 處理，網站不另存密碼。驗證與密碼重設使用電郵 OTP。客戶只看 clientId 等於自己穩定帳戶 ID 的個案；不按電郵自動認領既有個案。

管理員角色存於 otc_portal_members，以帳戶 ID 綁定。登入及註冊不會建立或修改角色。已取消依電郵初始化首個管理員的邏輯；只有既有的明確授權紀錄可授予顧問權限。其他管理員需由持有人另行分配，沒有公開升權 API。

## 服務與文件

客戶可新增服務需求、查看進度及下一步、留言和上傳文件。建立需求不代表正式委託或對外提交。管理員選擇已驗證帳戶分配個案，填寫「對客公開摘要」及「對客下一步／待辦」。內部背景、風險、待辦、操作預覽和批准紀錄不會傳至客戶 API。

文件預設不公開。管理員明確勾選「對客公開全部版本」後，該個案客戶可下載整組版本；勾選前請核對歷史版本。客戶的個案留言供雙方查看。上傳只作內部協調，不會寄信、付款或向院校／政府提交。

附件目前存於私有 Postgres bytea，單份 2 MB、每個案最多 100 份。下載須再核對帳戶、個案及發布權限，沒有公開檔案網址。規模擴大時可遷至私有物件儲存，維持相同權限邊界。

## 製作與部署

- `npm run build:portal` 重新產生前端 bundle 與入口頁。
- 首頁仍由 content/chinese-home.cjs 產生；site.js 的導覽含客戶中心。
- `npm run test:portal` 執行個案權限、資料投影、跨站操作及身份測試。
- `node scripts/client-portal-migrate.mjs` 建立資料表，不會覆寫既有個案；執行前配置 DATABASE_URL（本地可用 .env.local）。
- `node scripts/preview-client-portal.mjs` 啟動 localhost:4317 預覽，只限本機。正式 Cookie 使用 HTTPS。

前端成品已提交，正式部署不執行全站重建。新增 API 使用 Vercel Node 的 api/*.js，服務共用模組位於 lib/*.mjs。預覽與正式環境的 Neon 分支可能不同，應分開確認 schema 和帳戶設定。

必需環境變數：DATABASE_URL、NEON_AUTH_BASE_URL、NEON_AUTH_COOKIE_SECRET。只在部署平台與忽略的本地環境檔管理，不可提交值。

## 寄件服務

目前使用 Neon 共享寄件服務提供驗證及密碼重設。它有共享寄送額度；大量正式客戶上線前應在 Neon 配置 OTC 的自有 SMTP 寄件服務，並實測驗證、重設及垃圾郵件情況。介面不承諾無限寄送。

原 ChatGPT 私人學生工作台保持獨立，沒有自動匯入其私有正式個案。需要遷移時，由持有人匯出、核對後逐案分配，文件亦須重新核對存取權。

## 八步學生申請工作台

2026-11-17 擴充至八步流程與 11 組申請資料。詳細參考、收費來源、六幣匯率及驗收範圍見 [CLIENT-WORKFLOW-REFERENCE.md](CLIENT-WORKFLOW-REFERENCE.md)。提交 OTC 核對只建立內部審核待辦，不能視為對外遞交。收費表保留個別報價及免費適用條件，沒有直接收款功能。

## 作品集輔導（2026-12-16）

頁面 `/client-portal/portfolio/`，後端 `lib/portfolio-coach.cjs`，接口 `/api/client-portfolio/`（經 `api/study-helper.js`）。選題助手每人每日 3 次，結果即時可見；作品點評每人共 3 次、每次最多 6 張圖，系統初評後須由管理員在同頁「老師後台」發布，客戶才看得到。密鑰沿用 `OTC_TRAINING_OPENAI_KEY`／`OPENAI_API_KEY`，模型可用 `OTC_PORTFOLIO_MODEL` 指定（須支援圖片）。資料表 `otc_portfolio_items` 首次使用時自動建立；客戶刪除記錄會清除內容與圖片。測試：`PGLITE=<pglite 路徑> node --test tests/portfolio-coach.test.mjs`。
