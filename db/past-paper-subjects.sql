-- OTC subject taxonomy. Classifications are study areas, not degree titles.
-- Only modules mapped into this catalogue can appear in the public snapshot.
CREATE TABLE IF NOT EXISTS otc_education.exam_fields (
    slug text PRIMARY KEY CHECK (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
    name_en text NOT NULL UNIQUE,
    name_zh text NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS otc_education.exam_module_fields (
    module_slug text PRIMARY KEY REFERENCES otc_education.exam_modules(slug),
    field_slug text NOT NULL REFERENCES otc_education.exam_fields(slug)
);
