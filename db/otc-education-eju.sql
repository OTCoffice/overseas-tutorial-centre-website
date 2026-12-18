-- EJU admission routes and historical results are independent: a historical score is never a current cutoff.
CREATE TABLE IF NOT EXISTS otc_education.eju_routes (
 id text PRIMARY KEY,
 institution_id text NOT NULL REFERENCES otc_education.institutions(id),
 faculty text NOT NULL, department text NOT NULL DEFAULT '',
 intake_year integer NOT NULL CHECK(intake_year BETWEEN 2000 AND 2100),
 selection_type text NOT NULL, round text NOT NULL,
 allowed_sessions text[] NOT NULL CHECK(cardinality(allowed_sessions)>0),
 rules jsonb NOT NULL CHECK(jsonb_typeof(rules)='object'),
 application_open timestamptz, application_close timestamptz,
 official_url text NOT NULL CHECK(official_url LIKE 'https://%'),
 source_location text NOT NULL, checked_on date NOT NULL,
 release_id text NOT NULL REFERENCES otc_education.releases(id),
 review_status text NOT NULL CHECK(review_status IN ('pending','approved','withdrawn')),
 UNIQUE(institution_id,faculty,department,intake_year,selection_type,round),
 CHECK(application_open IS NULL OR application_close IS NULL OR application_open<application_close)
);
CREATE INDEX IF NOT EXISTS otc_eju_route_lookup ON otc_education.eju_routes(intake_year,review_status,institution_id);
CREATE TABLE IF NOT EXISTS otc_education.eju_history (
 id text PRIMARY KEY,
 institution_id text NOT NULL REFERENCES otc_education.institutions(id),
 faculty text NOT NULL, department text NOT NULL DEFAULT '',
 cohort_start integer NOT NULL CHECK(cohort_start BETWEEN 2000 AND 2100),
 cohort_end integer NOT NULL CHECK(cohort_end BETWEEN cohort_start AND 2100),
 selection_type text NOT NULL, round text NOT NULL, scope text NOT NULL,
 statistic text NOT NULL CHECK(statistic IN ('minimum','mean','maximum','not_disclosed')),
 scores jsonb NOT NULL CHECK(jsonb_typeof(scores)='object'),
 applicants integer CHECK(applicants>=0), admitted integer CHECK(admitted>=0),
 calculation text NOT NULL, official_url text NOT NULL CHECK(official_url LIKE 'https://%'),
 source_location text NOT NULL, checked_on date NOT NULL,
 release_id text NOT NULL REFERENCES otc_education.releases(id),
 review_status text NOT NULL CHECK(review_status IN ('pending','approved','withdrawn')),
 UNIQUE(institution_id,faculty,department,cohort_start,cohort_end,selection_type,round,scope,statistic),
 CHECK(applicants IS NULL OR admitted IS NULL OR admitted<=applicants)
);
CREATE INDEX IF NOT EXISTS otc_eju_history_lookup ON otc_education.eju_history(institution_id,faculty,cohort_end,review_status);
-- No applicant data or grants. Only independently reviewed evidence may be promoted to approved.