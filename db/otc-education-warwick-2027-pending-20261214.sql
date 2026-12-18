-- Four individually checked public facts, not licensed bulk source text; pending review only.
WITH c(id,rid,name,url,fee,tags,scope) AS (VALUES
('warwick:2027:marketing-and-strategy','official:warwick:2027:marketing-and-strategy:2026-12-14','MSc Marketing & Strategy','https://www.wbs.ac.uk/courses/masters/marketing-and-strategy/',39500,ARRAY['marketing','strategy']::text[],'Any undergraduate discipline; institutional context and grades considered.'),
('warwick:2027:business-with-art','official:warwick:2027:business-with-art:2026-12-14','MSc Business with Art','https://www.wbs.ac.uk/courses/masters/msc-business-with-art/',39500,ARRAY['business','art']::text[],'Any undergraduate discipline; institutional context and grades considered.'),
('warwick:2027:business-with-artificial-intelligence','official:warwick:2027:business-with-artificial-intelligence:2026-12-14','MSc Business with Artificial Intelligence','https://www.wbs.ac.uk/courses/masters/msc-business-with-artificial-intelligence/',39500,ARRAY['business','artificial intelligence']::text[],'Any undergraduate discipline; institutional context and grades considered.'),
('warwick:2027:accounting-sustainability','official:warwick:2027:accounting-sustainability:2026-12-14','MSc Accounting & Sustainability','https://www.wbs.ac.uk/courses/masters/accounting-sustainability/',44500,ARRAY['accounting','sustainability']::text[],'Related degree not mandatory; professional qualifications or experience may be considered. Institutional context, grades and personal statement assessed.')
), new_release AS (
 INSERT INTO otc_education.releases(id,source_name,source_url,licence,version,checked_on,checksum)
 SELECT rid,'Warwick Business School',url||'requirements/','Individual public factual metadata; copyright retained; commercial redistribution not verified',id||'; September 2027 intake; checked 2026-12-14',DATE '2026-12-14','normalized-facts-sha256:'||encode(sha256(convert_to(jsonb_build_object('id',id,'name',name,'url',url,'fee',fee,'tags',tags,'scope',scope,'year',2027,'ielts_overall',7,'ielts_min',6,'ielts_below_7_max',2,'duration_months',12,'deadline','2027-08-02')::text,'UTF8')),'hex') FROM c
 ON CONFLICT(id) DO NOTHING RETURNING id
), new_programme AS (
 INSERT INTO otc_education.programmes(id,institution_id,name,level,subjects,official_url,duration_months,tuition,currency,fee_year,intake_year,release_id,reviewed_on,review_status)
 SELECT id,'https://ror.org/01a77tt86',name,'master',tags,url,12,fee,'GBP',2027,2027,rid,DATE '2026-12-14','pending' FROM c
 WHERE EXISTS(SELECT 1 FROM otc_education.institutions WHERE id='https://ror.org/01a77tt86' AND country='GB' AND status='active')
 ON CONFLICT(id) DO NOTHING RETURNING id
), new_evidence AS (
 INSERT INTO otc_education.admission_evidence(id,programme_id,qualification_country,intake_year,criterion,facts,official_url,checked_on,release_id,review_status)
 SELECT c.id||':'||e.criterion,c.id,NULL,2027,e.criterion,e.facts,c.url||'requirements/',DATE '2026-12-14',c.rid,'pending'
 FROM c JOIN new_programme p ON p.id=c.id CROSS JOIN LATERAL (VALUES
 ('academic',jsonb_build_object('degree','UK upper second-class bachelor degree or overseas equivalent','notes',c.scope)),
 ('language',jsonb_build_object('test','IELTS Academic','overall',7,'minimum_component',6,'components_at_least_7',2,'maximum_components_below_7',2,'notes','Single sitting; within two years of course start; exemptions subject to university assessment.'))
 ) e(criterion,facts)
 ON CONFLICT(id) DO NOTHING RETURNING id
)
SELECT (SELECT count(*) FROM new_release) AS releases_added,(SELECT count(*) FROM new_programme) AS programmes_added,(SELECT count(*) FROM new_evidence) AS evidence_added;

-- Readback assertions (all true):
WITH p AS (SELECT * FROM otc_education.programmes WHERE id IN ('warwick:2027:marketing-and-strategy','warwick:2027:business-with-art','warwick:2027:business-with-artificial-intelligence','warwick:2027:accounting-sustainability')), a AS (SELECT a.* FROM otc_education.admission_evidence a JOIN p ON p.id=a.programme_id) SELECT count(*)=4 AS four_programmes,count(*) FILTER(WHERE intake_year=2027 AND fee_year=2027 AND review_status='pending' AND currency='GBP' AND duration_months=12)=4 AS exact_scope,(SELECT count(*)=8 FROM a WHERE intake_year=2027 AND review_status='pending' AND qualification_country IS NULL) AS pending_evidence,(SELECT count(*)=4 FROM a WHERE criterion='language' AND facts->>'overall'='7' AND facts->>'minimum_component'='6' AND facts->>'maximum_components_below_7'='2') AS language_bounds,(SELECT count(*)=4 FROM p JOIN otc_education.releases r ON r.id=p.release_id WHERE r.checked_on=DATE '2026-12-14') AS source_links FROM p;
