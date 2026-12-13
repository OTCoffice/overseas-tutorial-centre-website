CREATE SCHEMA IF NOT EXISTS otc_education;

CREATE TABLE IF NOT EXISTS otc_education.exam_institutions (
    slug text PRIMARY KEY,
    name_en text NOT NULL,
    name_zh text NOT NULL,
    former_names text[] NOT NULL DEFAULT '{}',
    website text NOT NULL CHECK (website LIKE 'https://%')
);

CREATE TABLE IF NOT EXISTS otc_education.exam_modules (
    slug text PRIMARY KEY,
    institution_slug text NOT NULL REFERENCES otc_education.exam_institutions(slug),
    module_code text NOT NULL,
    name_en text NOT NULL,
    name_zh text,
    syllabus_url text NOT NULL CHECK (syllabus_url LIKE 'https://%'),
    UNIQUE (institution_slug, module_code)
);

CREATE TABLE IF NOT EXISTS otc_education.exam_module_links (
    module_slug text NOT NULL REFERENCES otc_education.exam_modules(slug),
    related_module_slug text NOT NULL REFERENCES otc_education.exam_modules(slug),
    relationship text NOT NULL CHECK (relationship IN ('prerequisite_for', 'related_topic')),
    evidence_url text NOT NULL CHECK (evidence_url LIKE 'https://%'),
    PRIMARY KEY (module_slug, related_module_slug, relationship),
    CHECK (module_slug <> related_module_slug)
);

CREATE TABLE IF NOT EXISTS otc_education.exam_paper_sources (
    id text PRIMARY KEY,
    module_slug text NOT NULL REFERENCES otc_education.exam_modules(slug),
    academic_year_start smallint CHECK (academic_year_start BETWEEN 1900 AND 2199),
    term text CHECK (term IN ('semester_1', 'semester_2', 'summer')),
    exam_date date,
    title text NOT NULL,
    document_type text NOT NULL CHECK (document_type IN (
        'final_paper', 'midterm_paper', 'sample_paper', 'mark_scheme',
        'final_cover_only', 'exam_fragment', 'exam_timetable', 'module_outline', 'revision',
        'quiz_answers', 'test_answers', 'availability_guidance'
    )),
    source_url text NOT NULL CHECK (source_url LIKE 'https://%'),
    source_alternates text[] NOT NULL DEFAULT '{}',
    verification text NOT NULL CHECK (verification IN ('official', 'third_party', 'unverified_listing')),
    material_access text NOT NULL CHECK (material_access IN ('official_public', 'third_party_only', 'listing_only', 'institution_only')),
    redistribution text NOT NULL DEFAULT 'unverified' CHECK (redistribution IN ('unverified', 'restricted', 'authorized')),
    notes text NOT NULL DEFAULT '',
    checked_at date NOT NULL,
    UNIQUE (module_slug, source_url),
    CHECK (material_access <> 'official_public' OR verification = 'official')
);

CREATE INDEX IF NOT EXISTS exam_paper_sources_module_year_idx
    ON otc_education.exam_paper_sources (module_slug, academic_year_start DESC NULLS LAST, term, document_type);

-- Record a course's teaching language separately from the observed paper language.
ALTER TABLE otc_education.exam_modules
    ADD COLUMN IF NOT EXISTS instruction_language text,
    ADD COLUMN IF NOT EXISTS instruction_language_basis text,
    ADD COLUMN IF NOT EXISTS instruction_language_source_url text;

ALTER TABLE otc_education.exam_paper_sources
    ADD COLUMN IF NOT EXISTS document_language text;

-- Official public source links only. An exam timetable never becomes a past paper.
CREATE OR REPLACE VIEW otc_education.exam_paper_catalogue AS
    SELECT s.id, s.module_slug, m.module_code, m.name_en, m.name_zh,
           s.academic_year_start, s.term, s.exam_date,
           s.title, s.document_type, s.source_url, s.checked_at,
           s.document_language, m.instruction_language, m.instruction_language_basis,
           m.instruction_language_source_url
    FROM otc_education.exam_paper_sources s
    JOIN otc_education.exam_modules m ON m.slug = s.module_slug
    WHERE s.verification = 'official' AND s.material_access = 'official_public';
