-- Additive migration, tested on a Neon child branch of otc_education.
CREATE TABLE IF NOT EXISTS otc_education.relocation_destinations (
 release_id text NOT NULL REFERENCES otc_education.releases(id), destination_code text NOT NULL, name text NOT NULL, search_alias text NOT NULL, region text NOT NULL CHECK(region IN ('europe','global')), source_url text NOT NULL, upstream_reviewed_on date, upstream_metrics jsonb NOT NULL, source_links jsonb NOT NULL, PRIMARY KEY(release_id,destination_code)
);
CREATE TABLE IF NOT EXISTS otc_education.relocation_routes (
 release_id text NOT NULL REFERENCES otc_education.releases(id), id text NOT NULL, destination_code text NOT NULL, title text NOT NULL, route_type text NOT NULL CHECK(route_type IN ('remote','work','business','investment','retirement','citizenship','other')), stage text NOT NULL CHECK(stage IN ('study_work','employment','residence','citizenship')), source_url text NOT NULL, upstream_reviewed_on date, upstream_status text, upstream_threshold text, upstream_family text, upstream_permanent text, source_links jsonb NOT NULL, upstream_details jsonb NOT NULL, verification_status text NOT NULL DEFAULT 'upstream_only' CHECK(verification_status='upstream_only'), PRIMARY KEY(release_id,id), FOREIGN KEY(release_id,destination_code) REFERENCES otc_education.relocation_destinations(release_id,destination_code)
);
CREATE TABLE IF NOT EXISTS otc_education.relocation_route_verifications (
 release_id text NOT NULL, route_id text NOT NULL, requirement_key text NOT NULL, official_url text NOT NULL, checked_on date NOT NULL, verified_value jsonb NOT NULL, effective_from date, effective_to date, PRIMARY KEY(release_id,route_id,requirement_key,checked_on), FOREIGN KEY(release_id,route_id) REFERENCES otc_education.relocation_routes(release_id,id)
);
CREATE INDEX IF NOT EXISTS relocation_routes_destination_type_idx ON otc_education.relocation_routes(destination_code,route_type);
CREATE OR REPLACE VIEW otc_education.relocation_country_education AS
 SELECT d.*,COALESCE(i.institution_count,0) AS institution_count,COALESCE(p.programme_count,0) AS programme_count,COALESCE(c.catalogue_count,0) AS catalogue_count
 FROM otc_education.relocation_destinations d
 LEFT JOIN (SELECT country::text AS code,count(*) AS institution_count FROM otc_education.institutions GROUP BY country) i ON i.code=d.destination_code
 LEFT JOIN (SELECT i.country::text AS code,count(*) AS programme_count FROM otc_education.programmes p JOIN otc_education.institutions i ON p.institution_id=i.id GROUP BY i.country) p ON p.code=d.destination_code
 LEFT JOIN (SELECT country::text AS code,count(*) AS catalogue_count FROM otc_education.catalogue_entries GROUP BY country) c ON c.code=d.destination_code;
