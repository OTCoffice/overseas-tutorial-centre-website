# OTC Global Education Database / 智能選校 foundation
Independent of Xiaoxi. No probability estimates, commission-based ranking or applicant PII.
This is a reviewable backend foundation, not a deployed service. Existing OTC uses Neon Postgres and Vercel. Provision a dedicated OTC-owned Neon database or isolated project; never reuse a customer-data connection as the public API credential. Apply db/otc-education.sql using a dedicated migration role. Create a read-only role with USAGE on otc_education and SELECT on the catalogue tables; configure OTC_EDUCATION_DATABASE_URL server-side only. Configure OTC_EDUCATION_WRITE_URL only in an approved import environment, not in the public function. Run node --test tests/education-engine.test.mjs.
 
## Sources
- ROR full v2 dump https://ror.readme.io/docs/data-dump (CC0, GeoNames attribution). Download the official release, verify publisher archive checksum, extract JSON, then run scripts/import-education-ror.mjs with release version, retrieval date and DOI. ROR identity is not accreditation. Record source and hash. Do not enumerate API pages for complete imports.
- CRICOS https://cricos.education.gov.au/ (registration, not admission); HESA/Discover Uni https://www.hesa.ac.uk/support/tools-and-downloads/unistats (coverage limitations); College Scorecard https://collegescorecard.ed.gov/data/ (US outcomes); Hong Kong Qualifications Register https://www.hkqr.gov.hk/. Separate adapters still needed; confirm redistribution rights and version before import.
- For individual course admission rules, use reviewed official university sources and exact intake, qualification origin, grade scale and institutional scope; do not infer equivalence. Programme/requirement import and reviewer console are future work; do not mark unreviewed data approved.
- Outcomes table stores geographic and cohort definitions, not predictions. Xiaoxi optional licensed anonymous cases only; no dependency.
 
## Release gates
1. Connect database, run migration and verify grants. Import ROR snapshot and validate counts/status; implement source-specific course and outcome adapters and approved rule ingestion.
2. Run tests and integration tests with real PostgreSQL. Confirm empty catalogue and missing credentials return honest statuses. Configure rate limiting before public launch. Verify API deployment on preview.
3. Connect approved OTC frontend to POST /api/education-plan/ with validated profile fields. Do not expose credentials or submit personal details. Consent-based CRM and narrative AI are separate later modules. Use official data citations, verified dates, no implied admission guarantee.

## Vercel Hobby function budget (2026-12-13)
The main site already uses 12 API entrypoints. Education operations MUST remain handlers in lib/ and route through api/study-helper.js with explicit otcEducation dispatch and stable rewrites. Never add separate files under api/ for education. Run `node --test tests/education-routing.test.mjs tests/education-engine.test.mjs` and confirm preview READY before release. Do not upgrade billing or change production configuration without approval.

## Profile workflow v2
Anonymous academic/work/portfolio tags, manually transcribed percentage grades, exclusions, same-currency tuition budget, exam/result dates, employment-country statistics and print output. Extended inputs stay client-side; career lookup sends only country and search term. Pending course records are separate from approved results. No document upload or automated transcript OCR yet. Run node --test tests/education-advisory.test.mjs before release; verify browser form and POST. No student examples or personal information in the repository.
