-- Apply only to the isolated interview preview branch. No real student data.
CREATE TABLE IF NOT EXISTS otc_interview_teachers (email text PRIMARY KEY);
CREATE TABLE IF NOT EXISTS otc_interview_reviews (
 id uuid PRIMARY KEY, user_id text NOT NULL, created_at timestamptz NOT NULL DEFAULT now(), expires_at timestamptz NOT NULL DEFAULT now()+interval '7 days',
 mode text NOT NULL, parent_id uuid, focus text NOT NULL DEFAULT '', consent_version text NOT NULL DEFAULT 'review-v1',
 turns jsonb NOT NULL DEFAULT '[]', feedback text NOT NULL DEFAULT '', ended boolean NOT NULL DEFAULT false,
 mime text NOT NULL DEFAULT '', chunk_count integer NOT NULL DEFAULT 0, audio_bytes integer NOT NULL DEFAULT 0,
 upload_complete boolean NOT NULL DEFAULT false, analysis jsonb, analysis_state text NOT NULL DEFAULT 'none',
 review_requested boolean NOT NULL DEFAULT false, teacher_note text NOT NULL DEFAULT '', teacher_id text, reviewed_at timestamptz
 );
CREATE TABLE IF NOT EXISTS otc_interview_audio (
 session_id uuid NOT NULL REFERENCES otc_interview_reviews(id) ON DELETE CASCADE,
 seq integer NOT NULL CHECK(seq>=0 AND seq<256), content bytea NOT NULL, PRIMARY KEY(session_id,seq));
