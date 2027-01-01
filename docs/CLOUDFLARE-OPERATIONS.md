# Cloudflare 免費部署、驗收與回滾

這是 OTC 網站的固定操作規範，適用後續所有更新。日常維護直接遵循已授權的流程，不需使用者再次提醒；新增付費服務、額外寄信或其他超出任務的操作不在此授權內。

## 正式環境與發布來源

| 項目 | 固定設定 |
| --- | --- |
| 儲存庫／正式分支 | `OTCoffice/overseas-tutorial-centre-website`／`main` |
| 正式 Worker | `otc-portal-free`，帳戶 `d64f2af38813ad4f4c2f61fc426cf471` |
| 網域 | `overseasuk.com`；www、otc 跳轉至根域名，保留路徑及查詢字串 |
| 建置 | `npm run build:cloudflare && npm run test:cloudflare` |
| 自動部署 | Cloudflare Workers Builds 執行 `npx wrangler deploy`；設定為根目錄 `wrangler.jsonc` |
| 版本與資產 | `OTC_WORKER_VERSION`、`ASSETS`；靜態優先，API 及舊 workflow callback 路徑先進 Worker |
| 工作流 | `REGISTRATION_WORKFLOW` → `otc-free-registration`；`DEADLINE_WORKFLOW` → `otc-free-deadline` |
| Vercel | Hobby；`vercel.json` 必須保留 `git.deploymentEnabled: false` |

`vercel.json` 仍是既有轉址、rewrite 和 header 的資料來源；保留它不代表使用 Vercel 發布。不可刪除此檔，亦不可將其中的自動部署旗標改回 true。

2027-01-01 跳轉循環修復：舊 bulk redirect 曾令根域名永久跳到 www，訪客瀏覽器留有快取，與 www→根域名形成循環。Redirect Rules 第 1 條「OTC stale-cache loop breaker」把無查詢字串的 www／otc 請求以 307 轉到根域名並加 `?from=www`；首頁 `otc-redirect-repair` 腳本清掉舊快取。兩者保留，不要新增任何根域名→www 的跳轉。

## 更新前

1. 讀 `AGENTS.md`、本規範及相關內容／功能規則；取得最新 `main`，檢查工作目錄，保留其他人的未提交內容與並行更新。不要 force-push。
2. 以唯讀方式記錄目前提交、Cloudflare 成功建置／活動版本、Vercel 最新建置 ID／時間。核對 Cloudflare 仍是 Free、Vercel 仍是 Hobby、自動部署旗標仍為 false。
3. 核對本次會使用的免費額度。建置目前免費額度為每月 3,000 分鐘、同時一個建置；配額或產品規則可能改變，依 [官方限制](https://developers.cloudflare.com/workers/ci-cd/builds/limits-and-pricing/) 及帳戶實際用量核對。額度不足或無法確認時，保存工作並停止相關消耗步驟，不能自行升級或啟用超額付費。
4. 記錄一個可回滾的成功 Cloudflare 版本及 Git 基準。涉及 DNS、redirect、binding 或 runtime 變更時，另存變更前設定；保存的是設定與 Secret 名稱／類型，不能匯出 Secret 值。
5. 修改指定範圍的來源與相應成品，保留最新共用頁腳。按既有工具做必要的定向建置；不要為一篇文章重建全站。執行與改動風險相符的檢查，不為規範文字改動新增無意義測試。

## 發布與每次更新後驗收

1. 合併／推送經核對的更新至 `main`，由現有 Cloudflare Git 連線自動建置及發布。不要額外執行手動部署、重複 deploy hook 或 Vercel CLI。
2. 等待對應提交的 Cloudflare 建置 Ready；核對活動版本、正式流量及提交對應關係。Git push 成功、建置排隊或只看到 HTTP 200 都不足以宣稱本次更新已上線。
3. 驗證根域名、www、otc 的 HTTPS、無轉址循環、正確 canonical host；抽查路徑及查詢字串保留。不得弱化 strict TLS 或改動與網站更新無關的郵件 MX/TXT。
4. 對修改頁面核對實際線上內容／版本、連結、圖片及相關桌面／手機功能；按頁面規則檢查分享圖與共用頁腳。規範文件等非公開內容更新，確認未被當作網站靜態資產發布。
5. 每次核對公開登入入口與匿名 API 權限邊界。涉及登入／會話／權限／後端時，使用既有隔離客戶、學生及管理員帳戶，核對登入、角色、個案隔離、非管理員拒絕、登出及舊會話失效；不改真實客戶資料。
6. 檔案、媒體、發票、學習、工作流、付款及通知的驗收按改動範圍執行。維持私有檔案授權、raw webhook 簽章驗證、idempotency、重試與 deadline。付款只用隔離 Stripe sandbox，不能建立真實交易。
7. 通知設定可先唯讀核對 Secret 綁定、workflow 與既有送達記錄，但不能聲稱已重測新信。寄真信需另有明確收件人與封數授權：刷新免費額度、確認超額付費關閉、只向批准收件人寄送標記測試信、使用新且固定的防重複識別碼，再確認新郵件 ID 及 delivered；記錄前後用量。逾時先查詢現有 outbox／工作流，不能盲目重寄。完成後恢復模擬模式並移除隔離環境臨時憑據。
8. AI 語音／生成未確認免費額度前保持停用，不能因一般「驗收網站」而呼叫付費模型；已刻意停用的正式功能不得擅自開通。
9. 唯讀查詢 Vercel 最新建置，與更新前比較，確認本次提交沒有產生新建置。確認沒有付費升級、按量付費、自動儲值或新增收費服務。
10. 保存本次提交、Cloudflare 建置／版本、驗收結果、限制、Vercel 無新增建置、免費額度與費用狀態、回滾位置；如實區分正式唯讀檢查、隔離端到端測試和未測項目。

若檢查失敗，先判斷是否影響正式服務；不能為節省時間而略過故障或宣稱通過。修復後只重跑受影響的檢查。

## 密鑰與建置設定

密鑰只留在既有安全儲存或 Cloudflare Secrets，不能輸出到聊天、Git、靜態資產、建置日誌或備份包。保留 `keep_vars: true` 及必要 runtime bindings；建置不需要客戶資料庫或寄信密鑰便不複製至建置環境。

工作流程式或 binding 有變更時，核對新部署的 workflow 版本確實更新；只修改 Workflow definition 不代表既有 Worker binding 已改為新版本。正常仍使用已驗證的自動部署流程，不能另用舊 bundle 手動覆蓋。確有維修需要改用官方 API 時，先驗證完整環境、Workflow definition 及重新綁定的部署次序，並記錄與自動部署的協調方式。

## 回滾

優先保留 Cloudflare 與現有資料庫，不觸發 Vercel 新建置。

1. 先記錄故障提交／版本與現況，必要時在該 Worker Settings → Builds 暫停建置，保留 Git 連線，避免下一次推送覆蓋回滾結果。
2. 在 Cloudflare Deployments 選擇當次更新前已驗證的歷史版本，核對 Secret／工作流／資產相容性及進行中任務影響，再回滾至 100% 流量。不要任意終止真實語音或 deadline 任務，不以舊資料庫覆蓋目前客戶資料。
3. 重驗三個網域、HTTPS、受影響功能、登入／權限、工作流與郵件 DNS。需要恢復設定時只還原本次差異，不能盲目重播整份舊帳戶配置。
4. 在 Git 修正或回復有問題的提交，保留其他人的改動；完成驗收後才恢復 Cloudflare 自動建置。記錄回滾前後版本、時間、原因與結果。

2027-01-01 的初始參考版本（僅供識別，後續以當次備份為準）：

- 正式成功版本：`38718aa7-ade0-4df5-a8b6-ae6e3472991f`。
- 較早 Git 成功版本：`d5573bd4-bbba-4687-b8cc-336c7974cbc7`。
- 遷移期完整版本：`da277ba5-0f91-4e22-91f6-15f0abc5f0a1`。

原 Vercel 歷史部署只作最後緊急備援，不是日常回滾；使用前需核對 Hobby 可用性及限制，不承諾等同原 Pro。不得刪 Neon／Resend 整合、重開 Pro 或建立 Vercel 新建置。

若確需恢復遷移前路由，以原遷移備份為依據，只移除本次建立的三條 OTC Worker routes、恢復 www／otc 的原代理旗標，並處理新增 canonical ruleset；保留原 bulk redirect 修復、郵件 MX/TXT 及 strict TLS。此步驟不能作為未核對現況便直接執行的預設操作。

## 記錄與備份

每次網站更新（包括文案、規範、設定及程式更新）完成後，必須同步更新交接備份包、回滾記錄與校驗碼，並確認檔案完整；這是持續有效的交付要求，不需使用者再次提醒。不能只留下 Git 提交或沿用上次 ZIP，亦不能在備份未驗證時宣稱整項更新已完成。

依以下順序收尾，不為補備份再觸發額外發布：

1. 完成本次 Cloudflare 部署及必要驗收，保存不含密鑰的操作記錄：日期、範圍、Git 基準／結果提交、Cloudflare 前後版本／建置、設定差異、驗收證據、用量、Vercel 最新建置前後、未測或停用功能。
2. 保留上一版交接包，使用時間或提交識別歷史版本，記錄其 SHA256。將本次來源／設定快照或 patch、固定規範的最新快照、部署及驗收證據補入新的交接備份包；保留歷史證據，標明舊記錄的適用時間，不能將舊驗收冒充本次結果。來源快照核對到確切 Git 提交。
3. 更新回滾記錄：本次提交／版本、更新前已驗證版本、可用回滾目標、備份位置、操作步驟、影響與保留項目。文件更新不表示真的執行回滾；維持 Cloudflare Free、Vercel 自動部署關閉及既有生產資料。
4. 重新產生包內 `SHA256SUMS`（不含清單本身），涵蓋所有內容檔案；打包後另產生整個 ZIP 的 `.sha256`，避免將 ZIP 自己的雜湊放回 ZIP 造成循環。
5. 對最終交付的 ZIP 重新驗證：CRC 通過、清單檔案無遺漏或重複、所有 SHA256 相符、ZIP 與交付目錄逐位元一致，必要來源快照與記錄的 Git 提交一致；檢查不含憑據值或未授權客戶資料。保存檔案數、ZIP 雜湊、驗證時間及結果。
6. 完整性通過後才替換對外提供的最新交接包，保留前版；交付可開啟的備份包、回滾說明與校驗碼位置。缺少記錄、清單不符或驗證失敗就先修復，不能標為完成。

這些備份整理與校驗在本地安全交付位置完成，不額外 Git push、不觸發 Vercel 建置、不啟用付費儲存或備份服務。每次仍須核對網站更新本身沒有新增 Vercel 建置或付費服務。

原搬遷交接包名為 `migration-handover-20270101.zip`，含切換前後 Cloudflare 設定、程式變更 patch、驗收證據及 `SHA256SUMS`，已作為任務交付檔保存。未來記錄應寫在當次任務的安全交付位置，不提交客戶資料或真實寄信明細至公開原始碼。

配置／程式備份不等同全庫資料備份。保留現有生產 Neon 資料庫與登入服務；建立新分支、快照或資料複本前也要確認免費額度及授權，不為「備份」自行開通付費資源。
