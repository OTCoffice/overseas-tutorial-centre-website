(function(root,factory){if(typeof module==="object"&&module.exports)module.exports=factory();else root.OTCRelocationEligibility=factory();})(typeof globalThis==="undefined"?this:globalThis,function(){
"use strict";
const date=x=>typeof x==="string"?x.slice(0,10):"";
function check(r,answer,asOf){
let v=r.verified_value;if(typeof v==="string")v=JSON.parse(v);
const at=date(asOf),checked=date(r.checked_on),from=date(r.effective_from),to=date(r.effective_to);
if(!at||!checked||at<checked||(from&&at<from)||(to&&at>to)||(!to&&Date.parse(at)-Date.parse(checked)>90*86400000))return {state:"stale",label:"日期待核",reason:"不在已核實適用期間或需重新確認"};
if(v.kind==="closed")return {state:"closed",label:"不接受新申請",reason:v.note};
if(v.kind==="info")return {state:"info",label:"官方資訊",reason:v.note};
if(v.kind==="manual")return {state:"review",label:"分支／例外須人工核對",reason:v.note};
if(v.kind==="boolean"){if(answer==="yes")return {state:"met",label:"自填條件符合",reason:v.note};if(answer==="no")return {state:"unmet",label:"自填條件未符合",reason:v.note};}
if(v.kind==="min"||v.kind==="max"){
const numeric=x=>(typeof x==="number"||(typeof x==="string"&&x.trim()!==""))&&Number.isFinite(Number(x))&&Number(x)>=0;
if(numeric(answer)&&numeric(v.threshold)){const n=Number(answer),limit=Number(v.threshold),met=v.kind==="min"?n>=limit:n<=limit;return {state:met?"met":"unmet",label:met?"自填條件符合":"自填條件未符合",reason:v.note};}
}
return {state:"unknown",label:"資料未填",reason:v.note};
}
function summarize(results){if(!results.length)return "尚未有 OTC 官方核對規則";if(results.some(x=>x.state==="closed"))return "該新申請路線已關閉";if(results.some(x=>x.state==="unmet"))return "至少一項已核條件未符合（限定適用分支）";if(results.some(x=>["unknown","review","stale"].includes(x.state)))return "有已核條件，仍需補資料／人工核對";return "已填的已核條件符合；未涵蓋規則仍要核查，不代表資格核准";}
return {check,summarize};
});