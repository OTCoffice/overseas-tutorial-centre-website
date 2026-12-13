import test from 'node:test';import assert from 'node:assert/strict';import {assess,validateProfile} from '../lib/education-engine.mjs';
const p={qualificationCountry:'TW',grade:3,gradeScale:'gpa4.3',level:'master',intakeYear:2028,countries:['GB'],subjects:['finance'],completedSubjects:['statistics'],englishTest:'IELTS Academic',englishScore:7,englishComponentMin:6.5};
const c={id:'fixture',intake_year:2028,review_status:'approved',reviewed_on:'2026-12-01',official_url:'https://example.org/course',subjects:['finance']};
const r={review_status:'approved',intake_year:2028,qualification_country:'TW',institution_scope:'all',grade_scale:'gpa4.3',min_grade:3,english_test:'IELTS Academic',english_min:7,english_component_min:6.5,required_subjects:['statistics'],additional_review:false,reviewed_on:'2026-12-01',source_url:'https://example.org/requirements'};
const now=new Date('2026-12-13T12:00:00Z');
test('matching published requirements only',()=>assert.equal(assess(p,c,[r],now).status,'published_thresholds_met'));
test('no GPA conversion',()=>assert.equal(assess({...p,gradeScale:'gpa4'},c,[r],now).status,'review_required'));
test('no future intake extrapolation',()=>assert.equal(assess(p,c,[{...r,intake_year:2027}],now).status,'review_required'));
test('grade gap',()=>assert.equal(assess({...p,grade:2.9},c,[r],now).status,'needs_improvement'));
test('missing language component',()=>assert.equal(assess({...p,englishComponentMin:null},c,[r],now).status,'review_required'));
test('conflicting rules',()=>assert.equal(assess(p,c,[r,{...r,min_grade:3.5}],now).status,'review_required'));
test('stale source',()=>assert.equal(assess(p,c,[r],new Date('2028-01-01')).status,'review_required'));
test('invalid numeric range',()=>assert.throws(()=>validateProfile({...p,grade:5})));

test('null and blank grade thresholds require review',()=>{for(const min_grade of [null,'',' ',false,'NaN',5])assert.equal(assess(p,c,[{...r,min_grade}],now).status,'review_required');});
test('missing or malformed English threshold requires review',()=>{for(const english_min of [null,'',' ',false,'NaN',10])assert.equal(assess(p,c,[{...r,english_min}],now).status,'review_required');});
test('invalid language component threshold requires review',()=>{for(const english_component_min of ['',' ',false,'NaN',10])assert.equal(assess(p,c,[{...r,english_component_min}],now).status,'review_required');});
test('valid PostgreSQL numeric strings remain comparable',()=>assert.equal(assess(p,c,[{...r,min_grade:'3.0',english_min:'7.0',english_component_min:'6.5'}],now).status,'published_thresholds_met'));
