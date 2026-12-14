-- Only modules deliberately linked to a study area are included.
-- Public links go to the university. Private paper metadata stays aggregated.
WITH selected AS (
  SELECT m.slug,m.module_code,m.name_en,m.name_zh,m.syllabus_url,m.institution_slug,
    i.name_en AS institution_en,i.name_zh AS institution_zh,
    f.slug AS field_slug,f.name_en AS field_en,f.name_zh AS field_zh
  FROM otc_education.exam_modules m
  JOIN otc_education.exam_institutions i ON i.slug=m.institution_slug
  JOIN otc_education.exam_module_fields mf ON mf.module_slug=m.slug
  JOIN otc_education.exam_fields f ON f.slug=mf.field_slug
)
SELECT json_build_object(
  'modules', coalesce((SELECT json_agg(m ORDER BY (slug='hsuhk-fin2001') DESC,
    (institution_slug='hsuhk') DESC, institution_slug,module_code) FROM selected m), '[]'::json),
  'questions', coalesce((SELECT json_agg(q.payload::json ORDER BY (q.module_slug='hsuhk-fin2001') DESC,
    (m.institution_slug='hsuhk') DESC, q.module_slug,q.id)
    FROM otc_education.exam_practice_catalogue q
    JOIN selected m ON m.slug=q.module_slug), '[]'::json),
  'sources', coalesce((SELECT json_agg(s ORDER BY (document_type IN ('final_paper','midterm_paper')) DESC,
    academic_year_start DESC NULLS LAST,module_slug,id) FROM (
    SELECT id,module_slug,academic_year_start,term,title,document_type,source_url,exam_date
    FROM otc_education.exam_paper_catalogue
    WHERE module_slug IN (SELECT slug FROM selected)
  ) s), '[]'::json),
  'coverage', coalesce((SELECT json_agg(c ORDER BY academic_year_start DESC NULLS LAST,module_slug) FROM (
    SELECT s.module_slug,s.academic_year_start,
      count(*)::int AS records,
      count(*) FILTER (WHERE s.verification <> 'official' AND s.document_type IN ('final_paper','midterm_paper','final_cover_only','exam_fragment'))::int AS leads,
      count(*) FILTER (WHERE s.verification = 'official' AND s.material_access='institution_only' AND s.document_type IN ('final_paper','midterm_paper'))::int AS restricted,
      count(*) FILTER (WHERE s.verification = 'official' AND s.material_access='official_public' AND s.document_type IN ('final_paper','midterm_paper'))::int AS papers
    FROM otc_education.exam_paper_sources s JOIN selected m ON m.slug=s.module_slug
    GROUP BY s.module_slug,s.academic_year_start
  ) c), '[]'::json)
) AS catalogue;
