-- Apply after past-paper-archive.sql. No student accounts or responses are stored here.
-- Keep review evidence private. Each payload is the exact UTF-8 JSON string reviewed.
CREATE TABLE IF NOT EXISTS otc_education.exam_practice_versions (
    id text NOT NULL CHECK (id ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
    revision integer NOT NULL CHECK (revision > 0),
    module_slug text NOT NULL REFERENCES otc_education.exam_modules(slug),
    payload text NOT NULL,
    source_url text NOT NULL CHECK (source_url LIKE 'https://%'),
    rights text NOT NULL DEFAULT 'pending' CHECK (rights IN ('pending','otc_original','licensed')),
    visibility text NOT NULL DEFAULT 'draft' CHECK (visibility IN ('draft','free','retired')),
    codex_sha256 text CHECK (codex_sha256 ~ '^[a-f0-9]{64}$'),
    gemini_sha256 text CHECK (gemini_sha256 ~ '^[a-f0-9]{64}$'),
    reviewed_on date,
    review_reference text,
    review_notes text,
    PRIMARY KEY (id, revision),
    CHECK ((payload::jsonb ->> 'id') IS NOT DISTINCT FROM id),
    CHECK ((payload::jsonb ->> 'slug') IS NOT DISTINCT FROM module_slug),
    CHECK (visibility <> 'free' OR (
        rights IN ('otc_original', 'licensed') AND reviewed_on IS NOT NULL
        AND length(coalesce(review_reference,'')) > 0 AND length(coalesce(review_notes,'')) > 0
        AND codex_sha256 IS NOT NULL AND gemini_sha256 IS NOT NULL
        AND codex_sha256 = encode(sha256(convert_to(payload,'UTF8')), 'hex')
        AND gemini_sha256 = codex_sha256
    ))
);

CREATE UNIQUE INDEX IF NOT EXISTS exam_practice_one_free_revision
ON otc_education.exam_practice_versions (id) WHERE visibility = 'free';

-- Export a tightly scoped selection. Never expose the underlying tables as a web API.
CREATE OR REPLACE VIEW otc_education.exam_practice_catalogue AS
    SELECT q.id, q.module_slug, q.revision, q.payload
    FROM otc_education.exam_practice_versions q
    WHERE q.visibility = 'free' AND q.rights IN ('otc_original','licensed')
    AND q.codex_sha256 = encode(sha256(convert_to(q.payload,'UTF8')), 'hex')
    AND q.gemini_sha256 = q.codex_sha256;
