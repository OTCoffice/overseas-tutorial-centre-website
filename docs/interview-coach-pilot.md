# OTC Interview Coach — preview pilot

A separate module inside the existing verified-email client portal. No student PII or proprietary bank is committed to this public repository. This is a private development pilot, not a student release. Automated authorization and cancellation tests are available in `tests/interview-coach.test.mjs`; real voice quality and Safari/iOS still need live checks.

## Configure a private preview only
1. Confirm the branch preview is protected and uses an isolated Neon database/auth configuration; do not run migrations against production.
2. Apply db/interview-coach-pilot.sql to preview. Grant a synthetic verified test account one credit, with expiry. No automatic payment entitlement yet.
3. Create a dedicated, restricted OpenAI project and configure usage controls. Set OTC_INTERVIEW_OPENAI_KEY as a sensitive preview-only Vercel environment variable, never in client code or Git. Set OTC_INTERVIEW_PILOT=enabled only in preview after migration. Set OTC_INTERVIEW_DATABASE_HOST to the exact isolated database hostname; the API refuses any mismatch and runs only in Vercel preview. Optionally set OTC_INTERVIEW_REALTIME_MODEL to a verified supported Realtime model.
4. Test /client-portal/interview-coach/ on the preview deployment. The endpoint is explicitly disabled in production. Use a synthetic test account, not client data.
5. Verify unauthenticated and unverified users denied, no grant/expired/revoked grant denied, concurrent requests cannot overspend credits, missing configuration fails closed, browser microphone denied/accepted, English and Cantonese quality, follow-up behavior, final feedback, disconnect, failure paths, Safari/iOS and Chrome, and no sensitive records in logs. An uncertain upstream error consumes a reserved credit; staff must review before refunding it. The 30-minute UI clock is advisory; provider Realtime maximum is 60 minutes. Hard server-side cutoff and reliable connection accounting are release blockers.

## Next phase
- Secure staff entitlement UI, verified payment integration, server-side session lifecycle and budget limits, revocation/hangup, rate limits, privacy/retention notices and consent review.
- Privately import the approved OTC 96-question bank and student-specific approved profiles; keep data and internal assessment rubrics outside public Git and avoid exposing privileged material to client-side realtime session events.
- Separate written Chinese test, consent-based report storage, teacher review and student feedback, audit/retention/deletion. Test before real student access.
- Current pilot is generic; it does not claim to reproduce the university's official interview.

Reference: https://developers.openai.com/api/docs/guides/voice-webrtc?voice-api=realtime

## Chinese handwriting practice (2026-12-09)
- Five original OTC prompts in `lib/interview-writing-bank.mjs`; not official HKU questions. HKU's supplied invitation specifies an early Zoom arrival and pen/A4 paper, without a published task duration, word count or rubric. The optional 10-minute timer and 150–250-character suggestion are OTC exercises only.
- The existing interview Function dispatches `?writing=1`; no new Function, storage service or voice-credit consumption. Creation requires verified identity and an active coaching grant (or existing interview teacher role).
- Photos are compressed to JPEG in the browser to remove metadata, previewed before submission, and validated again by MIME/signature/size on the server. Up to three 750KB pages per immutable submission; 15 slots per owner enforced by a unique database constraint. Images remain in private Neon JSONB, accessible only to their verified owner and existing authorized interview teachers. Teacher access and vision processing are disclosed and explicitly accepted before upload.
- Seven-day expiry and opportunistic physical deletion use the existing isolated preview gate; the temporary database expiry can shorten availability. Owners can delete photos/results. A request UUID prevents duplicate submissions. Rewrite submissions link only to the owner's same-task original.
- Explicit generation sends only task and photos to Responses vision (`gpt-4.1-mini`, `store:false`). One atomic claim prevents duplicate paid calls; failures are not retried automatically. Exact OCR substrings are required for suggested corrections, unreadable photos cannot have sentence corrections. OCR accuracy still requires a teacher checking the original photo.
- Unapproved OCR/draft is omitted from every student detail response. Existing teacher allowlist may read it, edit a final note, confirm image/text review and publish. Teacher identity/time are recorded. Students only see published comments, never the unpublished draft. A manual teacher comment is supported when generation fails.
- `node --test tests/interview-writing.test.mjs` checks security gates, draft privacy and image/evidence validation. Local PostgreSQL integration also checks real upload/idempotence, ownership, concurrent generation, publication, rewrite links, storage cap, deletion and expiry. Live image processing and actual handwriting quality must be verified separately.

## Configured preview (2026-12-08)
- Dedicated OpenAI project, US$10 monthly hard limit and 80%/100% spend alerts. Hard enforcement is not instantaneous.
- API service-account key is stored only as a branch-scoped Vercel Secret; expires 2027-01-07. The initial unused key was revoked and replaced. No key material is committed.
- Independent schema-only Neon branch `otc-interview-pilot`, with separate Auth endpoint and cookie-signing secret. It contains no copied client records and expires 2026-12-15. Renew or replace it before that date to continue testing.
- `DATABASE_URL`, `NEON_AUTH_BASE_URL` and interview configuration are scoped to `feature/interview-coach-pilot`. Database host pinning fails closed if an integration overwrites the branch connection.
- UI cancellation stops late microphone streams, aborts pending SDP requests and prevents a second start while cancellation settles. Access refresh no longer overwrites connection errors. Without recording consent, captions remain only in page memory. Consented sessions use the private review workflow below.
- Run `node --test tests/interview-coach.test.mjs tests/client-portal.test.mjs tests/client-invoices.test.mjs`.

## Scoring gate
Live synthetic English/Cantonese tests showed that the model sometimes assigned follow-up scores even when the candidate had requested ending instead of answering. The pilot therefore requests qualitative feedback only (one observed strength and two preparation priorities); numerical assessment is deferred until a validated rubric and teacher review are in place. Do not treat this pilot as a validated admissions, language or clinical assessment.

## Five-step review pilot (2026-12-08)

1. Optional explicit recording consent enables mixed student/examiner MediaRecorder audio and automated student transcription (`gpt-transcribe`). No retroactive recording. Media and text are private to the authenticated owner.
2. `/api/interview-coach/?review=1` stores bounded audio chunks and timestamped turns in the isolated Neon branch. Playback fetches authenticated chunks and assembles a browser Blob, never a public media URL. Timestamps approximate event arrival, not precise alignment.
3. Explicit one-time AI review uses Responses (`gpt-4.1-mini`, `store:false`), schema-constrained qualitative guidance and verified verbatim evidence. Transcripts are untrusted and may contain recognition errors. No pronunciation/fluency/numerical/admissions assessment. Provider errors or uncertain calls are not automatically retried.
4. A chosen question starts a new credited Realtime interview linked to the original owner record. The student can view both rounds; AI summary compares saved text if the original still exists. No guarantees of improvement.
5. An isolated `otc_interview_teachers` allowlist grants review access only to verified email identities and only after a student submits that session. It grants no portal administrator permissions. Withdrawal removes future teacher access. Teacher opinions require real authenticated teacher input.

### Storage and recovery
- DDL: `db/interview-review-pilot.sql`; idempotent initialization is preview-only after identity verification and DB host pinning. No production migration.
- Maximum 20 sessions per owner, 240 turns / 120k JSON characters, 256 audio chunks of at most 512k bytes and 16MB per session. Chunk inserts lock the parent row; retries are idempotent.
- Seven-day logical expiry, checked on every read/write; expired rows are physically purged opportunistically on review requests, including cascading audio deletion. Manual deletion removes primary records/chunks immediately. Provider backups follow provider retention, not this logical expiry. The temporary Neon branch expires December 15, which can shorten availability. No unrequested new storage subscription.
- Failed uploads retain a download backup in browser memory and a retry-save action. Completed uploads are marked complete only when all numbered chunks exist. Saved unfinished sessions can be closed explicitly. Page close cannot guarantee the last upload; the UI warns about unsaved recordings. Browser memory backups disappear on navigation.
- Teacher activation must be performed in the isolated DB for the user-designated verified mailbox. No client payload or sign-up grants teacher access. Do not commit private allowlist entries or student data.

### Verification and limits
- 49 Node tests cover existing portal gates plus review ownership, teacher submission, frozen transcripts, upload limits/idempotence, missing audio, evidence validation and concurrent paid calls.
- Local PostgreSQL (PGlite) integration checks actual DDL/bytea SQL, idempotence, retry links, teacher submission/withdrawal, expiry and cascading deletion.
- Browser test with synthetic oscillator audio verifies MediaRecorder capture, saved replay, transcript display, structured-review UI and teacher note persistence. This is a synthetic development test, not proof of real OpenAI transcription or advice quality.
- Live OpenAI review and new transcription configuration require deployment verification. Real microphone mixed-track recording, Safari/iOS and long/background recordings still need human checks. Existing hard server-side voice cutoff/accounting and validated scoring remain release blockers.

- Review dispatch reuses the existing interview Function to stay within the current 12-Function Hobby limit. No plan upgrade or extra endpoint deployment is needed.

## Teacher credit management
- Verified interview teachers can use the private credit panel to look up one registered verified email, add 1–100 sessions (total live balance capped at 100), extend access by 1–90 days and revoke new interview starts.
- The existing Function dispatches `?credits=1`; it uses the same preview/database-host gates and isolated teacher allowlist. Student payloads cannot grant themselves access. No automatic registration email notification or payment entitlement is added.
- Active balance increments atomically; expired/revoked balances reset to the newly assigned amount. An existing later expiry is preserved. Revocation does not hang up an already connected call or delete recordings.
- Every grant/revoke and its audit insert share one SQL statement. A unique request UUID makes network retries idempotent: duplicate audit insertion rolls back the entire repeated grant change before the matching original receipt is returned.
- Audit records include actor/subject IDs, amount, validity days, optional note, resulting balance/expiry and time. The UI returns only the selected student's recent operations.
- Unit suite: 55 tests passed. Additional PGlite SQL integration covers duplicate-request rollback, balance increments after consumption, cap, revoke and reactivation. No real student's balance was changed for these checks.

## Bound five-round plans and local-time appointments
- Teacher-only private drafts store candidate email, a student-reviewable factual profile and five round banks in Neon, outside public Git. Registration never imports email or profiles automatically. Binding requires the exact candidate email to exist and be verified; unregistered candidates remain unbound.
- The teacher sets an IANA zone, overall validity and five fixed 30-minute slots in local wall time. Temporal rejects DST gaps and ambiguous folds. All enforcement compares Postgres UTC instants; the UI labels the assigned zone. Late starts finish at the original slot end.
- First activation adds five credits exactly once; revision checks prevent duplicate activation. A one-use round and a credit are reserved in the same SQL statement under row locks. Out-of-window or already-used rounds cannot start or consume another credit. A student cannot bypass a bound plan by omitting the round number.
- Only the bound student's own profile, round names and appointment times are returned to their UI. The bank is loaded server-side only for that account. Treat the question text and profile as data; do not store internal teacher rubrics in the Realtime session, whose configuration may be observable to its participant.
- Planned calls return a server-recorded deadline. The browser requests feedback near the end and stops at the deadline. Workflow SDK 5.9 schedules a durable sleep and server-side OpenAI hangup independently of the browser; queue dispatch can add latency, so this is not a millisecond-precision guarantee. Calls are never returned to the browser if deadline scheduling fails. Generic unplanned pilot calls retain the earlier advisory limit.
- Teacher activation requires a successful deadline-service probe on this deployment. The 5-second probe uses a synthetic call record and no microphone or OpenAI call. Verify real probe execution after deployment before claiming durable enforcement operational.
- A dedicated private queue consumer shares no public API handler. To stay within 12 Hobby functions, the unchanged own-account handler is routed through the auth Function's read-only account dispatch; its former URL remains via rewrite. No deployment-protection or sign-in rules are removed.
- Build generated flow and transformed workflow client with `node scripts/build-interview-workflow.mjs`. Generated files contain code, never student banks or secrets, and are ignored by Git. The workflow input is only an opaque live-session ID and its deadline; completion requests immediate run-payload deletion.
- Unit suite: 64 tests. SQL integration additionally covers draft creation, rejected unregistered binding, exact verified binding, activation probe gate, five credits granted once, private student responses, time-window denial and concurrent one-use reservation. Real browser/queue probe and private draft import are post-deployment checks.
- Still private preview only. The existing temporary database expiry and API-key expiry remain as shown in the UI; do not schedule real student sessions beyond available infrastructure lifetime without renewing it. Actual student registration, consent and selected dates are required before activation.

## Whole-page language switching (2026-12-09)
- The sticky English / 繁體中文 / 廣東話 bar translates rendered headings, instructions, questions, examples, status messages, upload/review panels and confirmation prompts in place. Forms, event handlers, selected files, voice language and persisted records remain unchanged. Live voice captions remain original while a call is active, then become available for reading translation after disconnect.
- Translations use the existing preview-only Function (`?translate=1`), verified identity, same-origin checks and the current OpenAI project. `store:false`, bounded batches and an atomic per-user daily character budget limit calls; no API key enters the browser. Failed or incomplete translation leaves the original visible with an explicit retry control. Selected language alone persists locally; translated private text is cached only in page memory.
- Teacher-only language-check UI helps prepare and proofread standalone question-bank translations without committing any student text into public Git. The generated Kwok bank contains embedded English, formal Traditional Chinese and colloquial Cantonese content and works offline; switching language selects questions, approaches, answers and follow-ups together rather than only changing navigation labels.
