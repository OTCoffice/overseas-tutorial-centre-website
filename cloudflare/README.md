# Cloudflare production hosting

Production: `otc-portal-free`, account `d64f2af38813ad4f4c2f61fc426cf471`.
The apex, www and otc routes serve this Worker; alias hosts redirect to the apex through the zone canonical redirect rule. Keep mail DNS and strict TLS unchanged.

Run the existing static publishing build first, then `npm run build:cloudflare` and `npm run test:cloudflare`. Generated public files and bundles are ignored. The build adapts all existing API handlers, webhook raw bodies, cookies and managed workflows; it reads routes and headers from vercel.json. Vercel Git automatic deployments are disabled in that file to prevent duplicate builds. No Cloudflare Git automatic deployment is configured yet.

Publish only through the authorized official Cloudflare MCP. Keep the current full production secret binding set; never export credentials to source or static assets. Static assets run before the Worker except API and retired workflow callbacks. Workers and Workflows must remain on Free; AI provider calls remain disabled. Upload assets with a fresh completion token for each deployment.

Bindings: ASSETS, OTC_WORKER_VERSION (version_metadata), REGISTRATION_WORKFLOW -> otc-free-registration / RegistrationWorkflow, DEADLINE_WORKFLOW -> otc-free-deadline / DeadlineWorkflow. Compatibility date 2026-12-31; flags nodejs_compat and nodejs_compat_populate_process_env. Workers.dev and previews disabled in production.

Deploy the full Worker with secrets, update both managed Workflow definitions to the new script, then deploy the same Worker again so bindings capture the new Workflow versions. Definition updates alone do not update the version pinned by existing Worker bindings. Default workflow retries, deadline sleep and idempotency must be preserved. The optional notification sink is restricted to the named isolated QA database and preview mode; never add the staging sink flag to production.

Verify public routes, production anonymous API permission boundaries, isolated authenticated role tests, static checksums, redirects, TLS and mail DNS after each release. Preserve the Vercel historical deployment until rollback is no longer needed. Current DNS origin targets are retained solely for rollback; active Worker routes handle production traffic. Roll back by removing only the three OTC Worker routes and the newly created canonical alias ruleset, then restoring the www/otc DNS proxy flags to their recorded previous values. Full records and exact IDs are in the migration output backup, not this repository. Do not delete Neon or Resend marketplace integrations when managing Vercel billing.
