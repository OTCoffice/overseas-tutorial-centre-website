-- OTC-owned catalogue. Run with a dedicated migration role, not the web role.
CREATE SCHEMA IF NOT EXISTS otc_education;
CREATE TABLE IF NOT EXISTS otc_education.releases (
 id text PRIMARY KEY, source_name text NOT NULL, source_url text NOT NULL CHECK(source_url LIKE 'https://%'),
 licence text NOT NULL, version text NOT NULL, checked_on date NOT NULL, checksum text NOT NULL,
 imported_at timestamptz NOT NULL DEFAULT now(), UNIQUE(source_name,version)
);
CREATE TABLE IF NOT EXISTS otc_education.institutions (
 id text PRIMARY KEY, name text NOT NULL, country char(2) NOT NULL, website text, status text NOT NULL,
 release_id text NOT NULL REFERENCES otc_education.releases(id), updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS otc_education.programmes (
 id text PRIMARY KEY, institution_id text NOT NULL REFERENCES otc_education.institutions(id),
 name text NOT NULL, level text NOT NULL CHECK(level IN ('bachelor','master','doctorate','foundation','diploma')),
 subjects text[] NOT NULL, official_url text NOT NULL CHECK(official_url LIKE 'https://%'),
 duration_months integer CHECK(duration_months>0), tuition numeric CHECK(tuition>=0), currency char(3), fee_year integer,
 intake_year integer NOT NULL CHECK(intake_year BETWEEN 2000 AND 2100),
 release_id text NOT NULL REFERENCES otc_education.releases(id), reviewed_on date NOT NULL,
 review_status text NOT NULL CHECK(review_status IN ('pending','approved','withdrawn')),
 CHECK((tuition IS NULL AND currency IS NULL AND fee_year IS NULL) OR (tuition IS NOT NULL AND currency IS NOT NULL AND fee_year IS NOT NULL))
);
CREATE INDEX IF NOT EXISTS otc_programme_lookup ON otc_education.programmes(level,intake_year,review_status);
CREATE INDEX IF NOT EXISTS otc_programme_subject ON otc_education.programmes USING gin(subjects);
CREATE TABLE IF NOT EXISTS otc_education.requirements (
 id text PRIMARY KEY, programme_id text NOT NULL REFERENCES otc_education.programmes(id),
 qualification_country char(2) NOT NULL, institution_scope text NOT NULL DEFAULT 'all',
 grade_scale text NOT NULL, min_grade numeric NOT NULL CHECK(min_grade>=0),
 english_test text, english_min numeric, english_component_min numeric,
 required_subjects text[] NOT NULL DEFAULT '{}', additional_review boolean NOT NULL DEFAULT true,
 source_url text NOT NULL CHECK(source_url LIKE 'https://%'), release_id text NOT NULL REFERENCES otc_education.releases(id),
 reviewed_on date NOT NULL, intake_year integer NOT NULL, review_status text NOT NULL CHECK(review_status IN ('pending','approved','withdrawn')),
 CHECK((english_test IS NULL AND english_min IS NULL AND english_component_min IS NULL) OR (english_test IS NOT NULL AND english_min IS NOT NULL AND english_min>=0))
);
CREATE INDEX IF NOT EXISTS otc_rule_lookup ON otc_education.requirements(programme_id,qualification_country,intake_year,review_status);
CREATE TABLE IF NOT EXISTS otc_education.outcomes (
 id text PRIMARY KEY, country char(2) NOT NULL, subject_or_occupation text NOT NULL,
 metric text NOT NULL, value numeric NOT NULL, unit text NOT NULL, cohort text NOT NULL, geography text NOT NULL,
 release_id text NOT NULL REFERENCES otc_education.releases(id), source_url text NOT NULL, reviewed_on date NOT NULL
);
CREATE TABLE IF NOT EXISTS otc_education.awards (
 id text PRIMARY KEY, programme_id text REFERENCES otc_education.programmes(id), name text NOT NULL, eligibility text NOT NULL,
 amount numeric, currency char(3), intake_year integer, source_url text NOT NULL, release_id text NOT NULL REFERENCES otc_education.releases(id), reviewed_on date NOT NULL
);
-- No applicant PII, individual case records or commission data in this public-catalogue schema.
REVOKE ALL ON SCHEMA otc_education FROM PUBLIC;
REVOKE ALL ON ALL TABLES IN SCHEMA otc_education FROM PUBLIC;
