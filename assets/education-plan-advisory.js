/* Anonymous browser-only advisory checks; not an admissions or FX model. */
(function(root){
 const norm=x=>String(x??'').trim().toLowerCase().replace(/\s+/g,' ');
 const tags=x=>[...new Set(String(x??'').split(',').map(norm).filter(Boolean))].slice(0,25);
 const validDate=x=>typeof x==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(x)&&!Number.isNaN(Date.parse(x))&&new Date(x).toISOString().slice(0,10)===x;
 function parseMarks(input){
  const rows=[];
  for(const line of String(input??'').split(/\r?\n/)){if(!line.trim())continue;const parts=line.split(',');const label=norm(parts[0]);const score=Number(parts[1]);if(parts.length!==2||!label||label.length>60||!parts[1].trim()||!Number.isFinite(score)||score<0||score>100)throw Error('專業課格式須為「英文課程標籤,百分制分數」');rows.push({label,score});}
  return rows.slice(0,40);
 }
 function analyse(course,p,today){
  const subjects=(course.programmeSubjects||course.matchedSubjects||[]).map(norm);
  const hits=items=>items.filter(x=>subjects.includes(norm(x)));
  const major=hits(p.major||[]),work=hits(p.work||[]),portfolio=hits(p.portfolio||[]),marks=(p.marks||[]).filter(x=>subjects.includes(norm(x.label)));
  const budget=p.budget,fee=course.tuition==null?null:Number(course.tuition);
  let feeStatus='未設定學費預算';
  if(budget!=null){feeStatus=!p.currency?'預算幣種待確認':fee==null||!course.currency||!Number.isFinite(fee)||Number(course.feeYear)!==Number(p.year)?'學費／年度待核實':course.currency!==p.currency?'幣種不同，未換算':fee<=budget?'已知學費在預算內':'已知學費超出預算';}
  const evidence=course.admissionEvidence||[];
  const deadlines=[...new Set(evidence.filter(e=>e.criterion==='selection').map(e=>e.facts?.non_local_deadline).filter(validDate))].sort();
  const deadline=deadlines[0]||null;
  const policy=evidence.filter(e=>e.criterion==='submission_policy').map(e=>({description:e.facts?.description,source:e.official_url})).filter(x=>x.description);
  const timeline=[];
  if(deadline){if(deadlines.length>1)timeline.push('存在多個截止日，須核對適用輪次');if(deadline<today)timeline.push('已過公布截止日，先向校方查詢');else timeline.push('校方截止：'+deadline+'；建議提早備妥材料。');}
  else timeline.push('本年度適用截止日待核實');
  if(validDate(p.examDate))timeline.push('計劃語言考試：'+p.examDate);
  if(validDate(p.reportDate)&&validDate(p.examDate)&&p.reportDate<p.examDate)timeline.push('出分日早於考試日，請修正；不作時間可行性判斷');
  else if(validDate(p.reportDate))timeline.push('預計出分：'+p.reportDate+(deadline&&p.reportDate>deadline?'（晚於公布截止日，須先核對後補安排）':''));
  else if(validDate(p.examDate))timeline.push('出分日期未確認，不以考試日期代替出分日');
  const numeric=(course.numericComparisons||[]).filter(x=>x.metric==='IELTS Academic');
  if(numeric.some(x=>x.status==='below_numeric_threshold'))timeline.push('語言總分或單項仍需提升；未達標不代表可獲有條件錄取。');
  const excluded=(p.excluded||[]).some(s=>norm(course.institution).includes(norm(s))&&norm(s));
  return {major,work,portfolio,marks,feeStatus,deadline,timeline,policy,excluded,overlap:new Set([...major,...work,...portfolio,...marks.map(m=>m.label)]).size};
 }
 const api={tags,parseMarks,analyse,validDate};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.OTCAdvisory=api;
})(typeof globalThis!=='undefined'?globalThis:this);
