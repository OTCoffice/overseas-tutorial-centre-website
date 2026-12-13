CREATE TABLE IF NOT EXISTS otc_education.qualification_equivalences (
 id text PRIMARY KEY, receiving_institution text NOT NULL, receiving_unit text NOT NULL,
 qualification_country char(2) NOT NULL, qualification_level text NOT NULL,
 target_standard text NOT NULL, awarding_institution_scope text NOT NULL,
 grade_scale text, min_grade numeric, max_grade numeric, comparison text NOT NULL CHECK(comparison IN ('minimum','range','classification','guidance')),
 conditions jsonb NOT NULL, official_url text NOT NULL CHECK(official_url LIKE 'https://%'),
 checked_on date NOT NULL, intake_year integer,
 release_id text NOT NULL REFERENCES otc_education.releases(id),
 review_status text NOT NULL CHECK(review_status IN ('approved','pending','withdrawn')),
 CHECK((min_grade IS NULL OR grade_scale IS NOT NULL) AND (max_grade IS NULL OR max_grade>=min_grade))
);
CREATE INDEX IF NOT EXISTS equivalence_lookup ON otc_education.qualification_equivalences(receiving_institution,qualification_country,target_standard);
GRANT SELECT ON otc_education.qualification_equivalences TO otc_education_reader;
