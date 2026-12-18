-- Historical source-scoped student work-experience programme evidence only.
-- Never infer current admission, a placement offer, immigration eligibility or accreditation.
CREATE TABLE IF NOT EXISTS otc_education.psc_coop_evidence (
 release_id text NOT NULL REFERENCES otc_education.releases(id),
 source_row_id integer NOT NULL CHECK(source_row_id>0),
 institution_name text NOT NULL, programme_name text NOT NULL,
 academic_level text, programme_length text, term_duration text,
 programme_type text, specialization text,
 PRIMARY KEY(release_id,source_row_id)
);