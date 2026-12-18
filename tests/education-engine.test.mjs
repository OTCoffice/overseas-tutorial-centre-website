import test from 'node:test';import assert from 'node:assert/strict';import {assess,validateProfile} from '../lib/education-engine.mjs';
const p={qualificationCountry:'TW',grade:3,gradeScale:'gpa4.3',level:'master',intakeYear:2028,countries:['GB'],subjects:['finance'],completedSubjects:['statistics'],englishTest:'IELTS Academic',englishScore:7,englishComponentMin:6.5};
const c={id:'fixture',intake_year:2028,review_status:'approved',reviewed_on:'2026-12-01',official_url:'https://example.org/course',subjects:['finance']};
const r={programme_id:'fixture',review_status:'approved',intake_year:2028,qualification_country:'TW',institution_scope:'all',grade_scale:'gpa4.3',min_grade:3,english_test:'IELTS Academic',english_min:7,english_component_min:6.5,required_subjects:['statistics'],additional_review:false,reviewed_on:'2026-12-01',source_url:'https://example.org/requirements'};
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

test('rule belongs to exact programme',()=>assert.equal(assess(p,c,[{...r,programme_id:'other'}],now).status,'review_required'));
test('rule with no programme identity is not applicable',()=>assert.equal(assess(p,c,[{...r,programme_id:undefined}],now).status,'review_required'));
test('unknown institution scope does not match unknown applicant institution',()=>assert.equal(assess(p,c,[{...r,institution_scope:undefined}],now).status,'review_required'));
test('unverified programme cannot generate a formal grade gap',()=>{for(const course of [{...c,review_status:'pending'},{...c,intake_year:2027},{...c,reviewed_on:'2024-01-01'}]){const x=assess({...p,grade:2},course,[r],now);assert.equal(x.status,'review_required');assert.equal(x.gaps.length,0);}});
test('invalid calendar date is not a verified source date',()=>assert.equal(assess(p,c,[{...r,reviewed_on:'2026-11-31'}],now).status,'review_required'));
test('source remains fresh throughout its 365th UTC calendar day',()=>assert.equal(assess(p,{...c,reviewed_on:'2025-12-13'},[{...r,reviewed_on:'2025-12-13'}],now).status,'published_thresholds_met'));

test('unknown awarding institution must not bypass institution-specific requirements',()=>assert.equal(assess(p,c,[r,{...r,institution_scope:'uni-x'}],now).status,'review_required'));
test('exact institution uses its own threshold',()=>assert.equal(assess({...p,institutionId:'uni-x'},c,[r,{...r,institution_scope:'uni-x',min_grade:3.5}],now).status,'needs_improvement'));
test('pending or stale specific rule blocks general fallback',()=>{for(const rule of [{...r,institution_scope:'uni-x',review_status:'pending'},{...r,institution_scope:'uni-x',reviewed_on:'2024-01-01'}])assert.equal(assess({...p,institutionId:'uni-x'},c,[r,rule],now).status,'review_required')});
test('different known institution can use all-institutions rule',()=>assert.equal(assess({...p,institutionId:'uni-y'},c,[r,{...r,institution_scope:'uni-x'}],now).status,'published_thresholds_met'));
test('pending general or malformed scope blocks formal comparison',()=>{for(const rule of [{...r,review_status:'pending'},{...r,institution_scope:null}])assert.equal(assess(p,c,[r,rule],now).status,'review_required')});
test('prior intake specific rule does not block current general rule',()=>assert.equal(assess(p,c,[r,{...r,institution_scope:'uni-x',intake_year:2027}],now).status,'published_thresholds_met'));
test('multiple matching institution rules remain unresolved',()=>assert.equal(assess({...p,institutionId:'uni-x'},c,[r,{...r,institution_scope:'uni-x'},{...r,institution_scope:'uni-x',min_grade:3.5}],now).status,'review_required'));

import { resolveAwardingInstitution } from '../lib/education-engine.mjs';
test('verified awarding institution gate 1',async()=>{let binds;const q=await resolveAwardingInstitution(async(s,...v)=>{binds=v;return [{id:"uni-x"}]},{...p,institutionId:'uni-x'});assert.equal(q.institutionId,"uni-x");assert.deepEqual(binds,["uni-x","TW"])});
test('verified awarding institution gate 2',async()=>{const q=await resolveAwardingInstitution(async()=>[],{...p,institutionId:'uni-x'});assert.equal(q.institutionId,undefined);assert.equal(assess(q,c,[r,{...r,institution_scope:"uni-other"}],new Date("2026-12-14")).status,"review_required")});
test('verified awarding institution gate 3',async()=>{const q=await resolveAwardingInstitution(async()=>[{id:"wrong"}],{...p,institutionId:'uni-x'});assert.equal(q.institutionId,undefined)});
test('verified awarding institution gate 4',async()=>{const q=await resolveAwardingInstitution(async()=>[{id:"uni-x"},{id:"uni-x"}],{...p,institutionId:'uni-x'});assert.equal(q.institutionId,undefined)});
test('verified awarding institution gate 5',async()=>{const q=await resolveAwardingInstitution(async()=>{throw Error("unexpected query")},{...p,institutionId:" "});assert.equal(q.institutionId,undefined)});
test('verified awarding institution gate 6',async()=>{assert.throws(()=>validateProfile({...p,qualificationCountry:["TW"]}));assert.throws(()=>validateProfile({...p,countries:[["GB"]]}))});

import {ieltsScoresConsistent} from '../lib/education-engine.mjs';
test('IELTS official rounding and inconsistent scores',()=>{assert.equal(ieltsScoresConsistent(6.5,5,[6.5,6.5,5,7]),true);assert.equal(ieltsScoresConsistent(6,null,[6.5,6.5,5.5,6]),true);assert.throws(()=>validateProfile({...p,englishScore:8,englishComponents:[7,7,6.5,6.5]}));assert.throws(()=>validateProfile({...p,englishScore:6,englishComponentMin:7}));assert.equal(validateProfile({...p,englishComponents:[7,7,6.5,6.5]}).englishScore,7);});

import { intakeFee } from '../lib/education-engine.mjs';
const feeFixture={"intake_year":2027,"fee_year":2027,"tuition":"15000.50","currency":"GBP"};
for(const [i,[override,year,expected]] of [[{},2027,true],[{"fee_year":2026},2027,false],[{"fee_year":null},2027,false],[{"intake_year":2028},2027,false],[{"tuition":null},2027,false],[{"tuition":""},2027,false],[{"tuition":-1},2027,false],[{"currency":"gbp"},2027,false],[{"tuition":0},2027,true],[{},"2027",false],[{"tuition":"Infinity"},2027,false]].entries())test('intake fee evidence gate '+i,()=>{const result=intakeFee({...feeFixture,...override},year);assert.deepEqual(result,expected?{tuition:override.tuition??feeFixture.tuition,currency:'GBP',feeYear:year}:{tuition:null,currency:null,feeYear:null});});

import {publishedEnglishScoreValid} from '../lib/education-engine.mjs';
test('English published score ranges and ambiguous TOEFL scale',()=>{for(const [name,score,expected] of [["PTE Academic",90,true],["PTE Academic",10,true],["PTE Academic",91,false],["PTE Academic",9,false],["PTE Academic",65.5,false],["PTE Academic","65",true],["IELTS Academic","6.5",true],["IELTS Academic","6.3",false],["TOEFL iBT",100,false],["TOEFL iBT",5,false],["PTE Academic",null,false],["PTE Academic","",false]])assert.equal(publishedEnglishScoreValid(name,score),expected);});
test('PTE invalid scores are rejected before assessment',()=>{for(const score of [9,91,65.5])assert.throws(()=>validateProfile({...p,englishTest:'PTE Academic',englishScore:score,englishComponentMin:50}));});
test('PTE rule is comparable only within its official scale',()=>{const profile={...p,englishTest:'PTE Academic',englishScore:70,englishComponentMin:65};const rule={...r,english_test:'PTE Academic',english_min:65,english_component_min:60};assert.equal(assess(profile,c,[rule],now).status,'published_thresholds_met');assert.equal(assess(profile,c,[{...rule,english_min:9}],now).status,'review_required');});
test('TOEFL untyped score scales cannot produce automatic thresholds met',()=>{for(const [total,component] of [[100,25],[5,4.5]])assert.equal(assess({...p,englishTest:'TOEFL iBT',englishScore:total,englishComponentMin:component},c,[{...r,english_test:'TOEFL iBT',english_min:total,english_component_min:component}],now).status,'review_required');});

test('unusable evidence URL never qualifies a programme or requirement',()=>{for(const url of [null,'','javascript:alert(1)','https://','https://user@example.org','https://example.org/a b','https://example.org/<bad>']){const course=assess(p,{...c,official_url:url},[r],now);assert.equal(course.status,'review_required');assert.equal(course.sources.length,0);const rule=assess(p,c,[{...r,source_url:url}],now);assert.equal(rule.status,'review_required');assert.equal(rule.sources.length,1);}});
test('invalid institution-specific evidence blocks general fallback',()=>{const profile={...p,institutionId:'tw-test'};const rule={...r,institution_scope:'tw-test',source_url:null};assert.equal(assess(profile,c,[r,rule],now).status,'review_required');});
test('valid official URLs with query or fragment remain comparable',()=>{assert.equal(assess(p,{...c,official_url:'https://example.org/course?year=2028#entry'},[{...r,source_url:'https://example.org/requirements'}],now).status,'published_thresholds_met');});

test('IELTS minimum-only report must be arithmetically possible',()=>{assert.equal(ieltsScoresConsistent(9,6,null),false);assert.equal(ieltsScoresConsistent(8.5,6,null),true);assert.throws(()=>validateProfile({...p,englishScore:9,englishComponentMin:6,englishComponents:null}));});
