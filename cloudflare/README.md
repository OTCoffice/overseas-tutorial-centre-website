# Cloudflare production hosting

固定操作規範：[docs/CLOUDFLARE-OPERATIONS.md](../docs/CLOUDFLARE-OPERATIONS.md)。所有更新均須先確認免費額度，透過現有 Git 自動部署，完成線上驗收、核對 Vercel 無新增建置並保留回滾記錄；不需使用者再次提醒。本文件只補充 runtime 技術細節，舊的手動發布／回滾描述以固定規範為準。

每次更新的交付也必須同步刷新交接備份包、回滾記錄及包內／ZIP 整體 SHA256，保留前版，確認清單、雜湊、ZIP CRC 與檔案內容完整一致後才結案；補備份只在本地完成，不再觸發額外建置或付費資源。

每次收尾須主動向使用者回報網站驗收、備份完整性與交付位置、Vercel 有無新增建置三項實際結果，並交代免費額度／費用；未確認項目如實標明，不等使用者再次提醒。

Production: `otc-portal-free`, account `d64f2af38813ad4f4c2f61fc426cf471`.
The apex, www and otc routes serve this Worker; alias hosts redirect to the apex through the zone canonical redirect rule. Keep mail DNS and strict TLS unchanged.

Run the existing static publishing build first, then `npm run build:cloudflare` and `npm run test:cloudflare`. Generated public files and bundles are ignored. The build adapts all existing API handlers, webhook raw bodies, cookies and managed workflows; it reads routes and headers from vercel.json. Vercel Git automatic deployments are disabled in that file to prevent duplicate builds. Since 2027-01-01 Cloudflare Workers Builds deploys every push to main (config: /wrangler.jsonc; build: `npm run build:cloudflare && npm run test:cloudflare`; deploy: `npx wrangler deploy`).

Publish by pushing to main; do not also deploy manually (a manual upload of older files would overwrite newer pushes). Keep the current full production secret binding set; never export credentials to source or static assets. Static assets run before the Worker except API and retired workflow callbacks. Workers and Workflows must remain on Free; AI provider calls remain disabled. Upload assets with a fresh completion token for each deployment.

Bindings: ASSETS, OTC_WORKER_VERSION (version_metadata), REGISTRATION_WORKFLOW -> otc-free-registration / RegistrationWorkflow, DEADLINE_WORKFLOW -> otc-free-deadline / DeadlineWorkflow. Compatibility date 2026-12-31; flags nodejs_compat and nodejs_compat_populate_process_env. Workers.dev and previews disabled in production.

Normal releases use the existing automatic Wrangler deployment. When changing workflows, verify that the new Worker bindings actually use the updated Workflow versions; definition updates alone do not update versions pinned by existing bindings. For an exceptional authorized API maintenance deployment, preserve the complete environment, synchronize the definitions, and refresh bindings in a coordinated deployment; never overwrite newer Git releases with an old manual bundle. Preserve workflow retries, deadline sleep and idempotency. The optional notification sink is restricted to the named isolated QA database and preview mode; never add the staging sink flag to production.

After each release, verify public routes, production anonymous permission boundaries and changed functionality, plus isolated authenticated role tests when the backend changes. Check content, redirects, TLS, mail DNS and absence of new Vercel builds. Prefer rollback to a verified Cloudflare version, pausing Builds if necessary. DNS/origin rollback to historical Vercel is an emergency fallback only: follow the fixed operations document and exact migration backup IDs, check Hobby limitations, and do not trigger a new Vercel build. Do not delete Neon or Resend integrations or historical data.
