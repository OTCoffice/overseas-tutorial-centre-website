-- Run after recognition and Wales/NI migrations. Exact-name candidate is not identity verification.
-- No canonical merge, no award inference from registration, no new grants.
BEGIN;
CREATE OR REPLACE VIEW otc_education.recognition_identity_candidates WITH (security_invoker=true) AS
SELECT e.release_id,e.jurisdiction,e.source_name,e.recognition_status,e.scope_note,
       count(i.id)::integer AS candidate_count,
       CASE WHEN count(i.id)=1 THEN min(i.id) END AS candidate_institution_id,
       CASE WHEN count(i.id)=0 THEN 'unmatched' WHEN count(i.id)=1 THEN 'needs_identifier_review' ELSE 'ambiguous' END AS match_status
FROM otc_education.recognition_evidence e
LEFT JOIN otc_education.institutions i ON i.country='GB' AND e.jurisdiction IN ('GB-SCT','GB-WLS','GB-NIR','GB-ENG')
 AND lower(btrim(i.name))=lower(btrim(e.source_name))
GROUP BY e.release_id,e.jurisdiction,e.source_name,e.recognition_status,e.scope_note;
COMMIT;
