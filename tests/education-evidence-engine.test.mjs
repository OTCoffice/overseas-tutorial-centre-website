import test from 'node:test';
import assert from 'node:assert/strict';
import {evaluateEvidence} from '../lib/education-evidence-engine.mjs';
const now=new Date('2026-12-13T22:00:00Z');
const p={qualificationCountry:'TW',intakeYear:2027,grade:3.1,gradeScale:'gpa4',englishTest:'IELTS Academic',englishScore:7,englishComponents:[7,7,6.5,6.5]};
const e={criterion:'language',qualification_country:null,intake_year:2027,checked_on:'2026-12-13',review_status:'approved',official_url:'https://example.org/test',facts:{test:'IELTS Academic',overall:7,minimum_component:6,components_at_least_7:2,maximum_components_below_7:2}};
const check=(facts,profile=p,changes={})=>evaluateEvidence(profile,[{...e,...changes,facts}],now);
test('combination threshold satisfied',()=>assert.equal(check(e.facts)[0].status,'numeric_threshold_met'));
test('count-only constraint also enforced',()=>assert.equal(check({test:'IELTS Academic',overall:6.5,maximum_components_below_7:1})[0].status,'below_numeric_threshold'));
test('inconsistent count constraints never pass',()=>assert.equal(check({...e.facts,maximum_components_below_7:0}).length,0));
test('conflicting component minimum never passes',()=>assert.equal(check({...e.facts,all_components_min:7}).length,0));
test('invalid maximum count never passes',()=>assert.equal(check({...e.facts,maximum_components_below_7:5}).length,0));
test('zero component count does not require extra results',()=>assert.equal(check({test:'IELTS Academic',overall:7,components_at_least_7:0},{...p,englishComponents:null})[0].status,'numeric_threshold_met'));
test('day-based freshness boundary',()=>assert.equal(check(e.facts,p,{checked_on:'2025-12-13'}).length,1));
test('invalid and future dates excluded',()=>{for(const checked_on of ['2026-02-30','2026-12-14','2025-12-12'])assert.equal(check(e.facts,p,{checked_on}).length,0)});
test('unsupported and out-of-range grade thresholds excluded',()=>{for(const facts of [{minimum:-1,grade_scale:'gpa4'},{minimum:5,grade_scale:'gpa4'},{minimum:3,grade_scale:'unknown'}])assert.equal(check(facts,p,{criterion:'academic',qualification_country:'TW'}).length,0)});
test('out-of-range applicant grade requires review',()=>assert.equal(check({minimum:3,grade_scale:'gpa4'},{...p,grade:5},{criterion:'academic',qualification_country:'TW'})[0].status,'review_required'));
test('no general academic threshold substituted for country rule',()=>assert.equal(check({minimum:3,grade_scale:'gpa4'},p,{criterion:'academic'}).length,0));
test('no historical or mismatched country evidence',()=>{assert.equal(check(e.facts,p,{intake_year:2026}).length,0);assert.equal(check(e.facts,p,{qualification_country:'CN'}).length,0)});

test('inconsistent IELTS result cannot satisfy numeric evidence',()=>{const r=check(e.facts,{...p,englishScore:8})[0];assert.equal(r.status,'review_required');assert.ok(r.missing.length);});
test('unusable source URL never produces independent numeric evidence',()=>{for(const official_url of [null,'','javascript:alert(1)','https://','https://user@example.org/test','https://example.org/a b']){assert.equal(check(e.facts,p,{official_url}).length,0);assert.equal(check({minimum:3,grade_scale:'gpa4'},p,{criterion:'academic',qualification_country:'TW',official_url}).length,0)}});
test('valid academic evidence source retains numeric comparison',()=>assert.equal(check({minimum:3,grade_scale:'gpa4'},p,{criterion:'academic',qualification_country:'TW'})[0].status,'numeric_threshold_met'));

test('impossible minimum-only IELTS report requires review',()=>{const r=check(e.facts,{...p,englishScore:9,englishComponentMin:6,englishComponents:null})[0];assert.equal(r.status,'review_required');assert.ok(r.missing.length);});
