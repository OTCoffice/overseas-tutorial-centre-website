-- Official evidence, manual only; partial route coverage, checked 2026-12-19.
-- TP 2023 API (45 rows, Singapore Open Data Licence) DNS failure; no import, no repeated retry.
-- Resume CRICOS 3600; Mon Master 7467; ROR delta 1744/2996; Kyushu EJU.
-- Production deployment READY; public GET inaccessible; no visual or API acceptance.
INSERT INTO otc_education.relocation_route_verifications (release_id,route_id,requirement_key,official_url,checked_on,verified_value,effective_from,effective_to) VALUES
('run-2026-12-04','run:finland-eu-blue-card','salary_gross_2026','https://migri.fi/en/eu-blue-card','2026-12-19','{"kind":"manual","label":"2026年度每月稅前薪資","note":"至少3937 EUR；附帶福利不計入。"}','2026-01-01','2026-12-31'),
('run-2026-12-04','run:finland-eu-blue-card','confirmed_job','https://migri.fi/en/eu-blue-card','2026-12-19','{"kind":"manual","label":"已確認工作","note":"申請前須已確認高度合資格工作。"}',NULL,NULL),
('run-2026-12-04','run:finland-eu-blue-card','employment_duration','https://migri.fi/en/eu-blue-card','2026-12-19','{"kind":"manual","label":"工作期限","note":"工作須至少6個月。"}',NULL,NULL),
('run-2026-12-04','run:finland-eu-blue-card','higher_qualification','https://migri.fi/en/eu-blue-card','2026-12-19','{"kind":"manual","label":"高等專業資格","note":"至少三年高等教育學位，或符合高等專業技能證明；後者一般為至少五年相當級別專業經驗，例外須另核。"}',NULL,NULL),
('run-2026-12-04','run:denmark-pay-limit-scheme','salary_2026','https://www.nyidanmark.dk/en-GB/You-want-to-apply/Work/Pay-Limit-Scheme','2026-12-19','{"kind":"manual","label":"2026年度薪資門檻","note":"工作年薪至少552000 DKK；首次申請年度門檻與續簽規則分開。"}','2026-01-01','2026-12-31'),
('run-2026-12-04','run:denmark-pay-limit-scheme','job_offer','https://www.nyidanmark.dk/en-GB/You-want-to-apply/Work/Pay-Limit-Scheme','2026-12-19','{"kind":"manual","label":"丹麥工作邀約","note":"須獲得丹麥工作邀約。"}',NULL,NULL),
('run-2026-12-04','run:denmark-pay-limit-scheme','education_field','https://www.nyidanmark.dk/en-GB/You-want-to-apply/Work/Pay-Limit-Scheme','2026-12-19','{"kind":"manual","label":"學歷及職業領域","note":"此計劃不要求指定學歷背景或指定職業領域；其他要求仍須核對。"}',NULL,NULL)
ON CONFLICT DO NOTHING;
-- Readback: [{"evidence":"125","evidenced":"32","batch":"7","annual":"2","manual":"7"}]
