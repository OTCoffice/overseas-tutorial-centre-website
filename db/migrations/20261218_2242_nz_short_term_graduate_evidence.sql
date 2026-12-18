-- NZ short-term graduate work: official current policy, checked 2026-12-18.
-- Actual launch 2026-11-23: https://www.immigration.govt.nz/about-us/news-centre/post-study-and-short-term-graduate-work-visas-now-on-enhanced-immigration-online/
-- Previous planned date was 2026-11-16; do not use it.
INSERT INTO otc_education.relocation_route_verifications(release_id,route_id,requirement_key,official_url,checked_on,verified_value,effective_from,effective_to) VALUES
('run-2026-12-04','run:nz-short-term-graduate-work','qualification','https://www.immigration.govt.nz/visas/short-term-graduate-work-visa/','2026-12-18','{"kind":"manual","label":"NZQCF 5–7級非學位資格","note":"完成紐西蘭學生簽證所對應的資格；排除語言、預科、銜接、微證書及符合Post-Study Work Visa的資格。"}'::jsonb,'2026-11-23',NULL),
('run-2026-12-04','run:nz-short-term-graduate-work','study_weeks','https://www.immigration.govt.nz/visas/short-term-graduate-work-visa/','2026-12-18','{"kind":"min","field":"nz_eligible_fulltime_study_weeks","threshold":24,"unit":"週","label":"紐西蘭合資格全日制學習週數","note":"不計主要假期、重修不合格科目或其他資格轉入的學分；須另核課程資格。"}'::jsonb,'2026-11-23',NULL),
('run-2026-12-04','run:nz-short-term-graduate-work','funds','https://www.immigration.govt.nz/visas/short-term-graduate-work-visa/','2026-12-18','{"kind":"min","field":"nz_available_maintenance_funds","threshold":5000,"unit":"NZD","label":"可用生活資金","note":"須有可用資金證明；不等於全部簽證費用。"}'::jsonb,'2026-11-23',NULL),
('run-2026-12-04','run:nz-short-term-graduate-work','application_window','https://www.immigration.govt.nz/visas/short-term-graduate-work-visa/','2026-12-18','{"kind":"manual","label":"學生簽證到期後的申請期限","note":"須在對應學生簽證到期後3個月內申請；以實際日期核對，不換算固定90日。"}'::jsonb,'2026-11-23',NULL),
('run-2026-12-04','run:nz-short-term-graduate-work','previous_graduate_visa','https://www.immigration.govt.nz/visas/short-term-graduate-work-visa/','2026-12-18','{"kind":"manual","label":"不得重複取得畢業工簽","note":"曾獲短期畢業工簽或Post-Study Work Visa者不符合。"}'::jsonb,'2026-11-23',NULL),
('run-2026-12-04','run:nz-short-term-graduate-work','work_and_duration','https://www.immigration.govt.nz/visas/short-term-graduate-work-visa/','2026-12-18','{"kind":"info","label":"停留及工作權","note":"最長6個月，不可續簽；受僱工作不限職業或僱主，仍須符合職業註冊及其他工作限制，不得以業主身份經營。"}'::jsonb,'2026-11-23',NULL),
('run-2026-12-04','run:nz-short-term-graduate-work','family','https://www.immigration.govt.nz/visas/short-term-graduate-work-visa/','2026-12-18','{"kind":"info","label":"家屬安排","note":"伴侶與受養子女須另申請；可支持訪客簽證，但不因本簽證關係取得工作或學生簽證資格。"}'::jsonb,'2026-11-23',NULL),
('run-2026-12-04','run:nz-short-term-graduate-work','health_character','https://www.immigration.govt.nz/visas/short-term-graduate-work-visa/','2026-12-18','{"kind":"manual","label":"健康、品格與真實意圖","note":"依個人情形核對醫療、品格及真實意圖證明。"}'::jsonb,'2026-11-23',NULL),
('run-2026-12-04','run:nz-short-term-graduate-work','scholarship','https://www.immigration.govt.nz/visas/short-term-graduate-work-visa/','2026-12-18','{"kind":"manual","label":"政府獎學金例外","note":"Manaaki紐西蘭獎學金資助者須取得相關政府機構的書面批准。"}'::jsonb,'2026-11-23',NULL) ON CONFLICT DO NOTHING;
-- Readback assertions: 9 distinct keys, 9 dated official sources, both thresholds match.
-- Checkpoint: CRICOS 3600, Mon Master 7467, ROR 1744, Kyushu EJU pending.
-- NZ short-term graduate work: 9 evidence records, partial verification only.
-- Production metadata READY; direct public GET / rendering and CSV download unavailable in this environment.
-- Known engine gap: max kind unsupported in current main; requires boundary tests before release.
