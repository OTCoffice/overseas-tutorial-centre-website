# OTC Interview Coach — preview pilot

A separate module inside the existing verified-email client portal. No student PII or proprietary bank is committed to this public repository. This is an untested development pilot, not a release.

## Configure a private preview only
1. Confirm the branch preview is protected and uses an isolated Neon database/auth configuration; do not run migrations against production.
2. Apply db/interview-coach-pilot.sql to preview. Grant a synthetic verified test account one credit, with expiry. No automatic payment entitlement yet.
3. Create a dedicated, restricted OpenAI project and configure usage controls. Set OTC_INTERVIEW_OPENAI_KEY as a sensitive preview-only Vercel environment variable, never in client code or Git. Set OTC_INTERVIEW_PILOT=enabled only in preview after migration. Optionally set OTC_INTERVIEW_REALTIME_MODEL to a verified supported Realtime model.
4. Test /client-portal/interview-coach/ on the preview deployment. The endpoint is explicitly disabled in production. Use a synthetic test account, not client data.
5. Verify unauthenticated and unverified users denied, no grant/expired/revoked grant denied, concurrent requests cannot overspend credits, missing configuration fails closed, browser microphone denied/accepted, English and Cantonese quality, follow-up behavior, final feedback, disconnect, failure paths, Safari/iOS and Chrome, and no sensitive records in logs. An uncertain upstream error consumes a reserved credit; staff must review before refunding it. The 30-minute UI clock is advisory; provider Realtime maximum is 60 minutes. Hard server-side cutoff and reliable connection accounting are release blockers.

## Next phase
- Secure staff entitlement UI, verified payment integration, server-side session lifecycle and budget limits, revocation/hangup, rate limits, privacy/retention notices and consent review.
- Privately import the approved OTC 96-question bank and student-specific approved profiles; keep data and internal assessment rubrics outside public Git and avoid exposing privileged material to client-side realtime session events.
- Separate written Chinese test, consent-based report storage, teacher review and student feedback, audit/retention/deletion. Test before real student access.
- Current pilot is generic; it does not claim to reproduce the university's official interview.

Reference: https://developers.openai.com/api/docs/guides/voice-webrtc?voice-api=realtime
