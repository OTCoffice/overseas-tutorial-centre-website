-- Source snapshot only, no applicant data or grants.
CREATE TABLE IF NOT EXISTS otc_education.uk_student_sponsor_evidence (
 release_id text NOT NULL REFERENCES otc_education.releases(id),
 source_row_id integer NOT NULL CHECK (source_row_id>0),
 sponsor_name text NOT NULL, town text NOT NULL, additional_locations text NOT NULL,
 sponsor_type text NOT NULL, status text NOT NULL,
 route text NOT NULL CHECK (route IN ('Student','Child Student')),
 immigration_compliance text NOT NULL,
 PRIMARY KEY (release_id,source_row_id)
);
