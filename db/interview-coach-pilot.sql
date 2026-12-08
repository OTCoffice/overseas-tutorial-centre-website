-- Review and apply ONLY to the preview database before enabling the pilot.
-- No student data or real account IDs belong in this repository.
CREATE TABLE IF NOT EXISTS otc_interview_grants (
 user_id text PRIMARY KEY,
 remaining_sessions integer NOT NULL CHECK (remaining_sessions BETWEEN 0 AND 100),
 expires_at timestamptz NOT NULL,
 revoked_at timestamptz
);
-- Grant an explicitly approved verified account ID using a parameterized admin operation:
-- INSERT INTO otc_interview_grants(user_id,remaining_sessions,expires_at)
-- VALUES ($1,$2,$3) ON CONFLICT(user_id) DO UPDATE
-- SET remaining_sessions=EXCLUDED.remaining_sessions, expires_at=EXCLUDED.expires_at, revoked_at=NULL;
