// Deterministic eligibility checks; never estimate admission probabilities.
const scales = {'gpa4':4,'gpa4.3':4.3,'gpa5':5,'percent100':100};
// PostgreSQL numeric values may be strings; null or blank is not a zero threshold.
const threshold=(v,max)=>{if(typeof v!=='number'&&(typeof v!=='string'||!/^\d+(?:\.\d+)?$/.test(v)))return false;const n=Number(v);return Number.isFinite(n)&&n>=0&&n<=max;};
export function publishedEnglishScoreValid(test,value){
 if(typeof value!=="number"&&(typeof value!=="string"||!/^\d+(?:\.\d+)?$/.test(value)))return false;
 const n=Number(value);
 if(test==="IELTS Academic")return Number.isFinite(n)&&n>=0&&n<=9&&Number.isInteger(n*2);
 if(test==="PTE Academic")return Number.isInteger(n)&&n>=10&&n<=90;
 // TOEFL iBT is ambiguous without an explicit report/requirement scale (2026 transition).
 return false;
}
const levels = new Set(['bachelor','master','doctorate','foundation','diploma']);
const tags = x => Array.isArray(x) && x.length<=15 && x.every(v=>typeof v==='string'&&/^[a-z0-9][a-z0-9 -]{0,49}$/.test(v));
// Official IELTS four-section rounding; no inference of missing overall scores.
export function ieltsScoresConsistent(overall,minimum,components){
 const valid=n=>typeof n==='number'&&Number.isFinite(n)&&n>=0&&n<=9&&Number.isInteger(n*2);
 if(overall!=null&&!valid(overall)||minimum!=null&&!valid(minimum))return false;
 if(components!=null){
  if(!Array.isArray(components)||components.length!==4||!Array.from(components).every(valid))return false;
  if(minimum!=null&&minimum!==Math.min(...components))return false;
  if(overall!=null&&overall!==Math.round(components.reduce((a,b)=>a+b,0)/2)/2)return false;
 }
 if(overall==null||minimum==null)return true;
 // With only the reported lowest band, the other three cannot exceed 9.
 return minimum<=overall&&overall<=Math.round((minimum+27)/2)/2;
}
export function validateProfile(p){
 if(!p||typeof p!=='object'||Array.isArray(p))throw Error('Invalid profile');
 const {qualificationCountry, institutionId, grade, gradeScale, level, intakeYear, countries, subjects, completedSubjects=[], englishTest, englishScore, englishComponentMin, englishComponents}=p;
 if(typeof qualificationCountry!=='string'||!/^[A-Z]{2}$/.test(qualificationCountry)||!levels.has(level)||!Number.isInteger(intakeYear)||intakeYear<2026||intakeYear>2040)throw Error('Invalid qualification or intake');
 if(!Array.isArray(countries)||!countries.length||countries.length>10||!countries.every(x=>typeof x==='string'&&/^[A-Z]{2}$/.test(x))||!tags(subjects)||!subjects.length||!tags(completedSubjects))throw Error('Invalid countries or subjects');
 if(grade!=null&&(!Object.hasOwn(scales,gradeScale)||typeof grade!=='number'||!Number.isFinite(grade)||grade<0||grade>scales[gradeScale]))throw Error('Invalid grade or scale');
 if(institutionId!=null&&(typeof institutionId!=='string'||institutionId.length>150))throw Error('Invalid institution');
 if(englishTest!=null&&!['IELTS Academic','TOEFL iBT','PTE Academic'].includes(englishTest))throw Error('Invalid English test');
 for(const n of [englishScore,englishComponentMin])if(n!=null&&(typeof n!=='number'||!Number.isFinite(n)||n<0||n>120))throw Error('Invalid English score');
 if(englishTest==='PTE Academic'&&[englishScore,englishComponentMin].some(n=>n!=null&&!publishedEnglishScoreValid(englishTest,n)))throw Error('Invalid PTE Academic score');
 const validBand=n=>typeof n==='number'&&Number.isFinite(n)&&n>=0&&n<=9&&Number.isInteger(n*2);
 if(englishTest==='IELTS Academic'&&[englishScore,englishComponentMin].some(n=>n!=null&&!validBand(n)))throw Error('Invalid IELTS band');
 if(englishComponents!=null&&(!Array.isArray(englishComponents)||englishComponents.length!==4||englishTest!=='IELTS Academic'||!englishComponents.every(validBand)||(englishComponentMin!=null&&englishComponentMin!==Math.min(...englishComponents))))throw Error('Invalid IELTS components');
 if(englishTest==='IELTS Academic'&&!ieltsScoresConsistent(englishScore,englishComponentMin,englishComponents))throw Error('Inconsistent IELTS scores');
 return {qualificationCountry,institutionId,grade,gradeScale,level,intakeYear,countries,subjects,completedSubjects,englishTest,englishScore,englishComponentMin:englishComponents?Math.min(...englishComponents):englishComponentMin,englishComponents};
}
// A reviewed row must also carry a usable web evidence URL; this is structural, not a host trust check.
export const evidenceUrl=v=>typeof v==='string'&&/^https?:\/\/(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z][a-z0-9-]*(?:[/?#][^\s\\<>"']*)?$/i.test(v);
function selectApplicableRules(p,programmeId,rules,fresh){
 const candidates=rules.filter(r=>r.programme_id===programmeId&&['approved','pending'].includes(r.review_status)&&r.intake_year===p.intakeYear&&r.qualification_country===p.qualificationCountry);
 const specific=candidates.filter(r=>r.institution_scope!=='all');
 const known=typeof p.institutionId==='string'&&p.institutionId.trim().length>0;
 if(specific.some(r=>typeof r.institution_scope!=='string'||!r.institution_scope.trim()))return [];
 if(!known&&specific.length)return [];
 const matching=specific.filter(r=>known&&r.institution_scope===p.institutionId);
 const selected=matching.length?matching:candidates.filter(r=>r.institution_scope==='all');
 if(selected.some(r=>r.review_status!=='approved'||!fresh(r.reviewed_on)||!evidenceUrl(r.source_url)))return [];
 return selected;
}
export function assess(profile,programme,rules,today=new Date()){
 const p=validateProfile(profile);
 const fresh=d=>{if(typeof d!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(d))return false;const ts=Date.parse(d);if(!Number.isFinite(ts)||new Date(ts).toISOString().slice(0,10)!==d)return false;const age=Date.parse(today.toISOString().slice(0,10))-ts;return age>=0&&age<=365*86400000};
 const missing=[],gaps=[];
 const programmeVerified=programme.review_status==='approved'&&programme.intake_year===p.intakeYear&&fresh(programme.reviewed_on)&&evidenceUrl(programme.official_url);
 const applicable=selectApplicableRules(p,programme.id,rules,fresh);
 // Do not resolve conflicting published rules or silently convert GPA scales.
 if(!programmeVerified)missing.push('課程資料未核定本入學年度');
 if(applicable.length!==1)missing.push(applicable.length?'招生規則存在多筆，需人工核對':'未找到適用於此學歷及入學年度的官方要求');
 const r=programmeVerified&&applicable.length===1?applicable[0]:null;
 if(r){
  if(!Object.hasOwn(scales,r.grade_scale)||!threshold(r.min_grade,scales[r.grade_scale])||p.grade==null||p.gradeScale!==r.grade_scale)missing.push('成績或計分制度待核實');
  else if(p.grade<Number(r.min_grade))gaps.push('成績低於公布門檻');
  if(r.english_test==='TOEFL iBT')missing.push('TOEFL iBT 計分制度待核實（1–6 或 0–120／0–30）');
  else if(r.english_test){
   if(!publishedEnglishScoreValid(r.english_test,r.english_min)||p.englishTest!==r.english_test||p.englishScore==null)missing.push('語言成績待核實');
   else if(p.englishScore<Number(r.english_min))gaps.push('語言總分未達門檻');
   if(r.english_component_min!=null){if(!publishedEnglishScoreValid(r.english_test,r.english_component_min)||p.englishTest!==r.english_test||p.englishComponentMin==null)missing.push('語言單項待核實');else if(p.englishComponentMin<Number(r.english_component_min))gaps.push('語言單項未達門檻');}
  }else missing.push('語言條件待核實');
  if((r.required_subjects||[]).some(s=>!p.completedSubjects.includes(s)))missing.push('指定先修科目待核實');
  if(r.additional_review)missing.push('其他選拔條件需個別審核');
 }
 return {programmeId:programme.id,status:gaps.length?'needs_improvement':missing.length?'review_required':'published_thresholds_met',gaps,missing,matchedSubjects:p.subjects.filter(s=>(programme.subjects||[]).includes(s)),sources:[...(evidenceUrl(programme.official_url)?[{url:programme.official_url,checkedOn:programme.reviewed_on}]:[]),...(r?[{url:r.source_url,checkedOn:r.reviewed_on}]:[])],disclaimer:'僅核對已公布條件，不代表錄取決定。'};
}

// Only verified active source-country institution IDs may bypass institution-specific scope gates.
export async function resolveAwardingInstitution(sql,p){
 if(typeof p.institutionId!=="string"||!p.institutionId.trim())return {...p,institutionId:undefined};
 const rows=await sql`SELECT id FROM otc_education.institutions WHERE id=${p.institutionId} AND country=${p.qualificationCountry} AND status='active' LIMIT 2`;
 return {...p,institutionId:rows.length===1&&rows[0].id===p.institutionId?p.institutionId:undefined};
}

// A fee is usable only for the requested intake; never roll historic fees forward.
export function intakeFee(course,year){
 const v=course.tuition;
 const valid=(typeof v==='number'||(typeof v==='string'&&/^\d+(?:\.\d+)?$/.test(v)))&&Number.isFinite(Number(v))&&Number(v)>=0;
 if(!Number.isInteger(year)||course.intake_year!==year||course.fee_year!==year||!valid||typeof course.currency!=='string'||!/^[A-Z]{3}$/.test(course.currency))return {tuition:null,currency:null,feeYear:null};
 return {tuition:v,currency:course.currency,feeYear:year};
}
