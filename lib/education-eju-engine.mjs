// Deterministic EJU evidence comparison, not an admissions decision. Input lives in memory only.
const inRange = (x,max)=>typeof x==='number'&&Number.isFinite(x)&&x>=0&&x<=max;
const subjects=new Set(['physics','chemistry','biology']);
const dateOnly=s=>typeof s==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&Number.isFinite(Date.parse(s))&&new Date(s).toISOString().slice(0,10)===s;
const sourceOK=e=>e.review_status==='approved'&&typeof e.official_url==='string'&&e.official_url.startsWith('https://')&&dateOnly(e.checked_on instanceof Date?e.checked_on.toISOString().slice(0,10):e.checked_on);
const fresh=(e,now)=>{const d=e.checked_on instanceof Date?e.checked_on.toISOString().slice(0,10):e.checked_on;const age=Date.parse(now.toISOString().slice(0,10))-Date.parse(d);return sourceOK(e)&&age>=0&&age<=365*86400000};
export function validateEjuProfile(p){
 const errors=[];
 if(!p||!Number.isInteger(p.intakeYear)||p.intakeYear<2000||p.intakeYear>2100)return ['無效入學年度'];
 if(typeof p.session!=='string'||!/^\d{4}-[12]$/.test(p.session))errors.push('須指定同一 EJU 年度與場次');
 for(const [k,max] of Object.entries({japanese:400,writing:50,math:200,general:200,science:200}))
  if(p[k]!=null&&!inRange(p[k],max))errors.push(k+' 分數無效');
 if(p.math!=null&&![1,2].includes(p.mathCourse))errors.push('須指定數學課程 1 或 2');
 if(p.general!=null&&p.science!=null)errors.push('同場次不可同時有綜合科目及理科');
 if(p.science!=null&&(!Array.isArray(p.scienceSubjects)||p.scienceSubjects.length!==2||new Set(p.scienceSubjects).size!==2||!p.scienceSubjects.every(x=>subjects.has(x))))errors.push('理科需指定兩門不同科目');
 if(p.language!=null&&!['ja','en'].includes(p.language))errors.push('無效出題語言');
 return errors;
}
export function evaluateEjuRoute(profile,route,now=new Date()){
 const invalid=validateEjuProfile(profile), missing=[], gaps=[], guidance=[];
 const base={id:route.id,officialUrl:route.official_url,intakeYear:route.intake_year,round:route.round,assessment:route.rules?.assessment??null,applicationOpen:route.application_open??null,applicationClose:route.application_close??null};
 if(invalid.length)return {...base,status:'invalid_profile',gaps:invalid,missing,guidance};
 if(profile.intakeYear!==route.intake_year||!fresh(route,now))return {...base,status:'review_required',gaps,missing:['當年度要項尚待核實'],guidance};
 const r=route.rules;
 if(!r||!Array.isArray(r.subjects)||!r.subjects.length||!Array.isArray(r.thresholds)||!Array.isArray(route.allowed_sessions))return {...base,status:'review_required',gaps,missing:['招生條件格式待核'],guidance};
 if(!route.allowed_sessions.includes(profile.session))gaps.push('EJU 場次不符合');
 const has=k=>profile[k]!=null;
 const m2=has('math')&&profile.mathCourse===2;
 const checks={japanese:has('japanese'),writing:has('writing'),general_or_math:has('general')||has('math'),general_or_math1:has('general')||(has('math')&&profile.mathCourse===1),general_or_science:has('general')||has('science'),math1:has('math')&&profile.mathCourse===1,general:has('general'),math_any:has('math'),math2:m2,science_any_two:has('science'),science_physics_chemistry:has('science')&&['physics','chemistry'].every(s=>profile.scienceSubjects?.includes(s))};
 for(const s of r.subjects){
  if(!Object.hasOwn(checks,s)){missing.push('未知科目規則 '+s);continue;}
  if(!checks[s]){
   if(s==='math2'&&has('math'))gaps.push('數學需 Course 2');
   else if((s==='math1'||s==='general_or_math1')&&has('math'))gaps.push('數學需 Course 1，或按指定規則提供綜合科目');
   else if(s==='science_physics_chemistry'&&has('science'))gaps.push('理科需物理及化學');
   else missing.push('缺必要科目 '+s);
  }
 }
 if(!Array.isArray(r.languages)||!r.languages.length)missing.push('出題語言要求待核');
 else if(!profile.language)missing.push('須提供基礎科目出題語言');
 else if(!r.languages.includes(profile.language))gaps.push('出題語言不符合');
 // Explicit thresholds only. Never use historical data here.
 const metrics={japanese:400,writing:50,general:200,math:200,science:200};
 for(const t of r.thresholds){
  const parts=t.metric==='sum'?t.components:[t.metric];
  if(!Array.isArray(parts)||!parts.length||new Set(parts).size!==parts.length||!parts.every(k=>Object.hasOwn(metrics,k))||(parts.includes('general')&&parts.includes('science'))||!inRange(t.value,parts.reduce((n,k)=>n+metrics[k],0))||!['hard','guidance'].includes(t.kind)){missing.push('分數規則待核');continue;}
  if(parts.some(k=>profile[k]==null)){if(t.kind==='hard')missing.push('缺分數 '+parts.filter(k=>profile[k]==null).join('、'));continue;}
  const actual=parts.reduce((n,k)=>n+profile[k],0);
  if(actual<t.value)(t.kind==='hard'?gaps:guidance).push({metric:t.metric,components:parts,shortfall:t.value-actual,required:t.value,kind:t.kind});
 }
 // Score evidence is deliberately conservative: a submitted test alone is not verified validity.
 if(r.english?.status==='required'){
  const en=profile.english;
  if(!en||!Array.isArray(r.english.tests)||!r.english.tests.includes(en.test))missing.push('須提供受認可英語考試成績');
  else if(!dateOnly(en.date)||en.certificateAvailable!==true)missing.push('須核對英語證書及考試日期');
  else {
   if(r.english.minimum!==null)missing.push('英語分數門檻須按考試制度另核');
   if(!route.application_close||!Number.isFinite(Date.parse(route.application_close)))missing.push('英語有效期基準日期待核');
   else if(r.english.validity!== '2 years before application deadline except EIKEN; score certificate needed; confirm permitted format')missing.push('英語有效期規則須另核');
   else if(en.test!=='EIKEN'){
    const close=new Date(route.application_close);const jstDate=new Date(close.getTime()+9*3600000).toISOString().slice(0,10);
    const limit=new Date(jstDate);limit.setUTCFullYear(limit.getUTCFullYear()-2);
    if(en.date>jstDate||Date.parse(en.date)<limit.getTime())gaps.push('英語成績不在認可有效期');
   }
   if(!en.scoreProvided)missing.push('須確認已提供英語成績');
  }
 } else if(r.english?.status!=='not_required')missing.push('英語要求待核');
 if(r.other_eligibility)missing.push('學歷、身份、文件及其他資格須獨立核實');
 const close=route.application_close?Date.parse(route.application_close):NaN;
 const open=route.application_open?Date.parse(route.application_open):NaN;
 const applicationState=Number.isFinite(close)&&now.getTime()>close?'closed':Number.isFinite(open)&&now.getTime()<open?'not_yet_open':Number.isFinite(open)&&Number.isFinite(close)?'open':'unknown';
 // Never report a guarantee or "eligible"; at best only verified score conditions matched.
 return {...base,status:gaps.length?'condition_not_met':missing.length?'additional_review':'score_conditions_matched',applicationState,gaps,missing,guidance};
}
export function ejuHistoricalEvidence(route,rows){
 // Return exact same programme and selection cohort only; do not combine separate minima.
 return rows.filter(e=>sourceOK(e)&&e.institution_id===route.institution_id&&e.faculty===route.faculty&&e.department===route.department&&e.selection_type===route.selection_type&&e.round===route.round&&e.cohort_end<route.intake_year)
 .map(e=>({statistic:e.statistic,cohortStart:e.cohort_start,cohortEnd:e.cohort_end,scores:e.scores,calculation:e.calculation,scope:e.scope,applicants:e.applicants,admitted:e.admitted,officialUrl:e.official_url,note:'歷年實績，非當年度出願門檻或錄取保證；各最低分不一定來自同一人。'}));
}
