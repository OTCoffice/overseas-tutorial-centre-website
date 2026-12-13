-- One consistent snapshot of official links and approved original practice material.
-- Only aggregate counts of tentative records are included. No third-party URLs or text.
SELECT json_build_object(
  'modules', (SELECT json_agg(m ORDER BY (module_code='FIN2001') DESC,module_code) FROM (
    SELECT slug,module_code,name_en,name_zh,syllabus_url
    FROM otc_education.exam_modules WHERE institution_slug='hsuhk'
  ) m),
  'questions', coalesce((SELECT json_agg(q.payload::json ORDER BY (q.module_slug='hsuhk-fin2001') DESC, q.module_slug,q.id)
    FROM otc_education.exam_practice_catalogue q
    JOIN otc_education.exam_modules m ON m.slug=q.module_slug
    WHERE m.institution_slug='hsuhk'), '[]'::json),
  'sources', coalesce((SELECT json_agg(s ORDER BY module_slug, academic_year_start DESC NULLS FIRST,id) FROM (
    SELECT id,module_slug,academic_year_start,term,title,document_type,source_url,exam_date
    FROM otc_education.exam_paper_catalogue
    WHERE module_slug IN (SELECT slug FROM otc_education.exam_modules WHERE institution_slug='hsuhk')
  ) s), '[]'::json),
  'coverage', coalesce((SELECT json_agg(c ORDER BY academic_year_start DESC NULLS LAST,module_slug) FROM (
    SELECT s.module_slug,s.academic_year_start,
      count(*)::int AS records,
      count(*) FILTER (WHERE s.verification <> 'official' AND s.document_type IN ('final_paper','midterm_paper','final_cover_only','exam_fragment'))::int AS leads,
      count(*) FILTER (WHERE s.verification = 'official' AND s.material_access='official_public' AND s.document_type IN ('final_paper','midterm_paper'))::int AS papers
    FROM otc_education.exam_paper_sources s JOIN otc_education.exam_modules m ON m.slug=s.module_slug
    WHERE m.institution_slug='hsuhk' GROUP BY s.module_slug,s.academic_year_start
  ) c), '[]'::json)
) AS catalogue;
