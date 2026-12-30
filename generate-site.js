require('./scripts/render-global-guide.cjs');
require('./scripts/render-uk-tax-support.cjs');
require('child_process').execFileSync('python3',['scripts/render-swt-china-herald.py'],{stdio:'inherit'});
require('./scripts/render-travel-services.cjs');
require("./scripts/render-us-eb1a-niw.cjs");
require('./scripts/render-us-eb3.cjs');
require('./scripts/render-poland-vet.cjs');
require("./scripts/render-uk-global-talent.cjs");

// Preserve visual communication planning and directory links after full generation.
require("./scripts/render-visual-communication.cjs");

// Keep UK private school directory and category pages in sync.
require("./scripts/render-uk-day-schools.cjs");

// Preserve the Singapore internship service and navigation after full generation.
require("./scripts/render-singapore-internship.cjs");
require("./scripts/render-europe-agriculture.cjs");
require("./scripts/render-singapore-work-pass.cjs");

// Preserve the source-backed Singapore internship Herald guide.
require('./scripts/render-singapore-guide.cjs');

// Preserve professional website and career services after full generation.
require("./scripts/render-professional-services.cjs");

// Preserve the three-country masters comparison and official sources.
require("child_process").execFileSync("python3",["scripts/render-masters-comparison.py"],{stdio:"inherit"});

// Preserve the nursing hub, country guide and navigation.
require('./scripts/render-nursing.cjs');

require('./scripts/render-korea-winter.cjs');

// Preserve Canada K–12 directories and application service.
require("./scripts/render-canada-schools.cjs");

// Preserve veterinary certification pages and vocational-training navigation.
require("./scripts/render-veterinary-training.cjs");

// Preserve the source-backed volunteer alliance and UK sponsor directory.
require('./scripts/render-volunteer-alliance.cjs');

require('./scripts/render-us-community-college.cjs');

// Preserve OPT job support, guide and navigation.
require("./scripts/render-opt-support.cjs");

// Preserve Greece country guide and study information.
require('./scripts/render-greece.cjs');

// Preserve Taiwan university introductions and winter comparison.
require('./scripts/render-taiwan-winter.cjs');

// Preserve music planning and the subject/service directory entries.
require('./scripts/render-music-study.cjs');
require('./scripts/render-accounting-finance.cjs');
require('./scripts/render-uk-top-up.cjs');

// Preserve CSC masters, doctoral and joint-training routes.
require('./scripts/render-csc.cjs');

require('./scripts/render-swt-terms.cjs');

// Keep the application pricing policy and service navigation current.
require('./scripts/render-application-fees.cjs');
require('./scripts/render-job-search-registration.cjs');

// Preserve Hong Kong minor homestay guidance and service.
require('./scripts/render-hk-guardianship.cjs');

// Preserve UK-first hub and Japan school planning.
require('./scripts/render-private-school-hub.cjs');

// Preserve the affordable study guide and directory entries.
require('./scripts/render-affordable-countries.cjs');

// Preserve public school country pages and navigation.
require('./scripts/render-public-school-alliance.cjs');

// Keep Korea K-12 school records, application materials and contact entry in sync.
require("./scripts/render-korea-schools.cjs");

// Preserve photography planning and navigation after full generation.
require("./scripts/render-photography-art.cjs");

// Preserve social work category and navigation.
require('./scripts/render-social-work.cjs');

// Preserve the country and university application directory after full generation.
require('./scripts/render-university-directory.cjs');

// Keep the Europe mobility guide linked from the Chinese services overview.
require('./scripts/preserve-europe-mobility-guide.cjs');

// Preserve IH Bangkok school page and Thailand directory entry.
require("./scripts/render-ih-bangkok.cjs");

// Preserve the dated policy reporting and its Herald entries after full generation.
require('child_process').execFileSync('python3',['scripts/render-education-policy-20261116.py'],{stdio:'inherit'});

// Preserve Ireland language study within the summer-school alliance.
require("./scripts/render-ireland-language-study.cjs");

// Keep the approved East Sussex partnership copy in the existing comparison layout.
require("child_process").execFileSync("python3",["scripts/render-east-sussex-comparison.py"],{stdio:"inherit"});

// Preserve the course-selection page and both search indexes after generation.
require('./scripts/render-course-selection-alliance.cjs');

// Preserve change-of-major guidance and its service/search navigation.
require('./scripts/render-change-of-major.cjs');

// Preserve the simplified Europe exchange service and its search records.
require('./scripts/render-europe-exchange-service.cjs');
require('./scripts/render-erasmus-mundus.cjs');
require('./scripts/render-hungary-scholarship.cjs');
require('./scripts/render-france-apprenticeship.cjs');
require('./scripts/render-english-apprenticeship.cjs');

// Preserve admissions interview and supplemental application coaching.
require("./scripts/render-university-interview.cjs");

// Preserve Japan welding to Australia guide and its discovery links.
require('./scripts/render-japan-welder.cjs');

// Preserve Japan highly skilled professional guidance and calculator.
require("./scripts/render-japan-hsp.cjs");

// Preserve the source-backed Australian electrician service.
require("./scripts/render-australia-electrician-service.cjs");

// Preserve Australian trade pathways and discovery links.
require("./scripts/render-australia-blue-collar-service.cjs");
require("./scripts/render-canada-blue-collar.cjs");

// Preserve the Australian welding service and its discovery links.
require("./scripts/render-australia-welder-service.cjs");

// Preserve current US visa guidance and its discovery entries.
require("./scripts/render-us-visa-support.cjs");

// Preserve current Chinese personal statement support.
require("./scripts/render-personal-statement-zh.cjs");

// Preserve the SOP editing service and its discovery entries.
require("./scripts/render-uk-sop-editing.cjs");

// Keep the Japan English-taught application service source-backed.
require("child_process").execFileSync(process.execPath,["scripts/render-herald.cjs","--service","content/japan-sgu.json"],{stdio:"inherit"});

// Preserve SWT and camp work card directories and their share metadata.
require("child_process").execFileSync(process.execPath,["scripts/render-herald.cjs","--service","content/us-swt-service.json","--service","content/us-camp-work.json"],{stdio:"inherit"});

// Preserve the France card directory, original course search and current share metadata.
require("child_process").execFileSync(process.execPath,["scripts/render-herald.cjs","--service","content/france-study-work-settlement-service-zh.json"],{stdio:"inherit"});

// Preserve the source-backed Finland admissions and graduate residence guide.
require("./scripts/render-finland-study.cjs");

// Preserve academic appeal support and directory entries.
require('./scripts/render-academic-appeal-service.cjs');

// Preserve the admissions rule directory and its source-backed entries.
require('./scripts/render-uk-admissions-rules.cjs');

require('./scripts/render-japan-care-study.cjs');

require('./scripts/render-uk-seasonal-worker.cjs');
require('./scripts/render-btec-hnd-progression.cjs');
require('./scripts/render-japan-gijinkoku-change.cjs');
require('./scripts/render-music-masters-hk-sg.cjs');
require('./scripts/render-japan-ceramics-masters.cjs');
require('./scripts/render-singapore-uec.cjs');
require('./scripts/render-uk-cancer-masters.cjs');
require('./scripts/render-business-phd.cjs');
require('./scripts/render-psychology-bachelor.cjs');
require('./scripts/render-ecology-masters.cjs');
require('./scripts/render-france-informatics.cjs');
require('./scripts/render-materials.cjs');
require('./scripts/render-agriculture-masters.cjs');
require('./scripts/render-architecture.cjs');
require('./scripts/render-game-design.cjs');
require('./scripts/render-card-service.cjs')('korea-permanent-residence');
require('./scripts/render-card-service.cjs')('uk-primary-teacher');
require('./scripts/render-card-service.cjs')('senior-study');
require('./scripts/render-card-service.cjs')('taiwan-special-admission');
require('./scripts/render-card-service.cjs')('vancouver-study-tour');
require('./scripts/render-card-service.cjs')('rehabilitation-study');
require('./scripts/render-card-service.cjs')('us-physiotherapy');
require('./scripts/render-card-service.cjs')('world-physiotherapy');
require('./scripts/render-card-service.cjs')('uk-physiotherapy');
require('./scripts/render-card-service.cjs')('australia-physiotherapy');
require('./scripts/render-card-service.cjs')('headhunting');
require('./scripts/render-card-service.cjs')('campus-written-test');
require('./scripts/render-card-service.cjs')('hong-kong-design-jobs');
require('./scripts/render-card-service.cjs')('hong-kong-design-masters');
require('./scripts/render-card-service.cjs')('australia-postdoc');
require('./scripts/render-card-service.cjs')('child-english');
require('./scripts/render-card-service.cjs')('english-speaking');
require('./scripts/render-card-service.cjs')('nyc-id-card');
require('./scripts/render-card-service.cjs')('australia-482-progress');
require('./scripts/render-biomedical-engineering.cjs');
require('./scripts/render-electrical-engineering.cjs');
require('./scripts/render-rule-page.cjs')('engineering-choice');
require('./scripts/render-rule-page.cjs')('uk-engineering-top-up'); // /zh/services/uk-engineering-top-up/
require('./scripts/render-anthropology.cjs');
require('./scripts/render-music-therapy.cjs');
require('./scripts/render-sports-leisure.cjs');
require('./scripts/render-finance.cjs');
require('./scripts/render-guangzhou-international-high-schools.cjs');
require('./scripts/render-mainland-masters-hk-mo-tw.cjs');
require('./scripts/render-summer-research.cjs');
require('./scripts/render-operations-research-phd.cjs');
require('./scripts/render-taiwan-entry-permit.cjs');
require('./scripts/render-korea-work-visa.cjs');
['canada-doctor', 'japan-korea-working-holiday', 'tu-dresden', 'acupuncture-abroad', 'singapore-masters', 'canada-spouse-sponsorship', 'lost-passport', 'agency-refund', 'overseas-medical-help', 'korea-summer', 'japan-summer', 'european-languages', 'us-e2-investor', 'hong-kong-school-transfer'].forEach(require('./scripts/render-rule-page.cjs'));
require('./scripts/render-korea-offer-comparison.cjs');
require('./scripts/render-korea-business-transfer.cjs');
require('./scripts/render-visiting-fellowships.cjs');
require('./scripts/render-italy-media-masters.cjs');
require('./scripts/render-art-masters-uk-hk.cjs');
require('./scripts/render-spain-study.cjs');
require('./scripts/render-germany-music.cjs');
require('./scripts/render-belgium-study.cjs');
require('./scripts/render-australia-working-holiday.cjs');
require('./scripts/render-korea-transfer-service.cjs');
require('./scripts/render-diploma-to-degree-abroad.cjs');
require('./scripts/render-high-school-to-degree.cjs');
require('./scripts/render-hong-kong-taught-masters.cjs');
require('./scripts/render-chsi-report-guide.cjs');
require('./scripts/render-austria-red-white-red-card.cjs');
require('./scripts/render-chinese-major-abroad.cjs');
require('./scripts/render-chinese-masters.cjs');
require('./scripts/render-film-directing-masters.cjs');
require('./scripts/render-canada-us-study-work-compare.cjs');
require('./scripts/render-hong-kong-maritime-logistics-masters.cjs');
require('./scripts/render-australia-hong-kong-stream.cjs');
require('./scripts/render-australia-nz-teaching.cjs');

require('./scripts/render-australia-dama-cleaner.cjs');

require('./scripts/render-immigration-info.cjs');
require('./scripts/render-confidentiality.cjs');
require('./scripts/apply-pay-note.cjs');
require('./scripts/render-othm-qualifications.cjs');
require('child_process').execFileSync(process.execPath,['scripts/render-herald.cjs','--service','content/mainland-kaoyan.json','--service','content/taiwan-business-graduate-exam.json'],{stdio:'inherit'});
require('./scripts/render-stage-design.cjs');
// Preserve December website gap guides and discovery records.
require('child_process').execFileSync(process.execPath,["scripts/render-herald.cjs","--service","content/uk-masters-deferral.json","--service","content/poland-masters.json","--service","content/italy-masters.json","--service","content/germany-rental-deposit.json","--service","content/uk-masters.json","--service","content/masters-application.json"],{stdio:'inherit'});
// 全站 hero＋頂部返回條（必須最後執行）
for (const f of ['apply-page-hero.cjs','apply-hero-facts.cjs','apply-page-hero.cjs']) require('child_process').execFileSync(process.execPath,[require('path').join(__dirname,'scripts',f)],{stdio:'inherit'});
