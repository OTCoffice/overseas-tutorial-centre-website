-- Official government portal evidence checked 2026-12-19; manual review only.
-- Checkpoint: CRICOS 3600; Mon Master 7467; Temasek 2023 CSV not downloaded (DNS); Kyushu EJU pending.
-- 9 rows, 2 routes, conditional pension/salary and settlement branches not universal gates.
BEGIN;
INSERT INTO otc_education.relocation_route_verifications (release_id,route_id,requirement_key,official_url,checked_on,verified_value,effective_from,effective_to) VALUES
('run-2026-12-04','run:germany-skilled-worker-18a-18b','qualification','https://www.make-it-in-germany.com/en/visa-recognition/visa-types/qualified-professionals','2026-12-19','{"kind":"manual","label":"學歷認可","note":"§18a 為認可職業資格；§18b 為德國認可或可比大學學歷。"}',NULL,NULL),
('run-2026-12-04','run:germany-skilled-worker-18a-18b','job_offer','https://www.make-it-in-germany.com/en/visa-recognition/visa-types/qualified-professionals','2026-12-19','{"kind":"manual","label":"合資格工作","note":"須有德國僱主具體聘用邀約，非輔助工作；工作不必與原學歷相關。"}',NULL,NULL),
('run-2026-12-04','run:germany-skilled-worker-18a-18b','professional_licence','https://www.make-it-in-germany.com/en/visa-recognition/visa-types/qualified-professionals','2026-12-19','{"kind":"manual","label":"受規管職業","note":"如屬受規管職業須取得執業許可。"}',NULL,NULL),
('run-2026-12-04','run:germany-skilled-worker-18a-18b','first_employment_age_salary_2026','https://www.make-it-in-germany.com/en/visa-recognition/visa-types/qualified-professionals','2026-12-19','{"kind":"manual","label":"首次工作及年齡例外","note":"首次赴德工作且年齡超過45歲者，2026年須年薪至少55,770歐元或足夠退休保障。"}','2026-01-01','2026-12-31'),
('run-2026-12-04','run:germany-skilled-worker-18a-18b','employment_approval','https://www.make-it-in-germany.com/en/visa-recognition/visa-types/qualified-professionals','2026-12-19','{"kind":"manual","label":"僱用審批","note":"通常須聯邦就業局審批工作條件。"}',NULL,NULL),
('run-2026-12-04','run:germany-freelance-self-employment-visa','business_branch','https://www.make-it-in-germany.com/en/visa-recognition/visa-types/other/self-employment','2026-12-19','{"kind":"manual","label":"§21(1) 創業分支","note":"一般須證明經濟利益或區域需求、正面經濟影響及自有資金或貸款承諾；德國畢業生或研究人員相關創業另有豁免。"}',NULL,NULL),
('run-2026-12-04','run:germany-freelance-self-employment-visa','freelance_branch','https://www.make-it-in-germany.com/en/visa-recognition/visa-types/other/self-employment','2026-12-19','{"kind":"manual","label":"§21(5) 自由職業分支","note":"須有項目資金、必要執照及生活費保障。"}',NULL,NULL),
('run-2026-12-04','run:germany-freelance-self-employment-visa','age_pension','https://www.make-it-in-germany.com/en/visa-recognition/visa-types/other/self-employment','2026-12-19','{"kind":"manual","label":"退休保障","note":"超過45歲須證明足夠退休保障；不等於年齡上限。"}',NULL,NULL),
('run-2026-12-04','run:germany-freelance-self-employment-visa','settlement_branches','https://www.make-it-in-germany.com/en/visa-recognition/visa-types/other/self-employment','2026-12-19','{"kind":"manual","label":"永居分支","note":"創業者可能三年後申請，自由職業者可能五年後申請；仍須核對其他永居條件。"}',NULL,NULL)
ON CONFLICT DO NOTHING RETURNING route_id,requirement_key;
COMMIT;
-- Readback: 9 unique rules; 9 manual; 1 year-limited salary rule.
SELECT count(*) AS evidence_count,count(distinct (route_id,requirement_key)) AS distinct_rules FROM otc_education.relocation_route_verifications WHERE checked_on='2026-12-19' AND route_id IN ('run:germany-skilled-worker-18a-18b','run:germany-freelance-self-employment-visa');
