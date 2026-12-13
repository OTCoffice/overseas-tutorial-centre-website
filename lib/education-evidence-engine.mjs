// Independent numeric comparisons; never substitute for the programme admission decision.
export function evaluateEvidence(profile, evidence, today=new Date()) {
 const fresh=d=>{const age=today.getTime()-Date.parse(d);return Number.isFinite(age)&&age>=0&&age<=365*86400000};
 const validBand=n=>typeof n==='number'&&Number.isFinite(n)&&n>=0&&n<=9&&Number.isInteger(n*2);
 const results=[];
 for(const e of evidence){
  if(e.review_status!=='approved'||e.intake_year!==profile.intakeYear||!fresh(e.checked_on)||(e.qualification_country!=null&&e.qualification_country!==profile.qualificationCountry))continue;
  const f=e.facts;
  if(!f||typeof f!=='object')continue;
  const base={criterion:e.criterion,source:e.official_url,checkedOn:e.checked_on,scope:e.qualification_country};
  if(e.criterion==='academic'&&e.qualification_country===profile.qualificationCountry&&typeof f.minimum==='number'&&Number.isFinite(f.minimum)&&f.grade_scale){
   const comparable=typeof profile.grade==='number'&&Number.isFinite(profile.grade)&&profile.gradeScale===f.grade_scale;
   results.push({...base,metric:'published grade threshold',required:f.minimum,gradeScale:f.grade_scale,status:!comparable?'review_required':profile.grade>=f.minimum?'numeric_threshold_met':'below_numeric_threshold',note:'僅比對公布分數；院校資格、學歷等值及額外條件仍須核實。'});
  }
  if(e.criterion!=='language'||f.test!=='IELTS Academic'||!validBand(f.overall))continue;
  const min=f.all_components_min??f.minimum_component;
  const atLeast=f.components_at_least_7;
  if((min!=null&&!validBand(min))||(atLeast!=null&&(!Number.isInteger(atLeast)||atLeast<0||atLeast>4)))continue;
  if(atLeast==null&&f.maximum_components_below_7!=null)continue;
  const required={overall:f.overall,minimumComponent:min??null,componentsAtLeast7:atLeast??null};
  let status='review_required';const gaps=[],missing=[];
  if(profile.englishTest!==f.test||!validBand(profile.englishScore)){
   missing.push('須提供同一考試制度的有效總分');
  }else{
   if(profile.englishScore<f.overall)gaps.push('總分低於門檻');
   const bands=profile.englishComponents;
   const hasBands=Array.isArray(bands)&&bands.length===4&&bands.every(validBand);
   const componentMin=hasBands?Math.min(...bands):profile.englishComponentMin;
   if(min!=null){
    if(!validBand(componentMin))missing.push('單項最低分待核實');
    else if(componentMin<min)gaps.push('單項低於門檻');
   }
   if(atLeast!=null){
    if(hasBands){if(bands.filter(v=>v>=7).length<atLeast)gaps.push('達7分的單項數不足');}
    else if(!validBand(componentMin)||componentMin<7)missing.push('須提供四項分數以核對組合要求');
   }
   status=gaps.length?'below_numeric_threshold':missing.length?'review_required':'numeric_threshold_met';
  }
  results.push({...base,metric:'IELTS Academic',required,status,gaps,missing,note:'僅核對數值；考試日期、同次考試、認可考試形式及豁免等須另行核實。'});
 }
 return results;
}
