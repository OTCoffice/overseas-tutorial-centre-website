'use strict';
// M49 statistical geography, checked 2026-12-20: https://unstats.un.org/unsd/methodology/m49/
// ISO 3166-1 alpha-2; TW included as an education-market code (M49 statistical 158); AQ is outside the five study-destination groups.
// Counts are a dated catalogue snapshot, NOT admissions eligibility or live counts.
(function(root){
const groups={"亞洲":{"東亞":"CN HK MO KP JP MN KR TW","東南亞":"BN KH ID LA MY MM PH SG TH TL VN","南亞":"AF BD BT IN IR MV NP PK LK","中亞":"KZ KG TJ TM UZ","西亞":"AM AZ BH CY GE IQ IL JO KW LB OM QA SA PS SY TR AE YE"},"歐洲":{"東歐":"BY BG CZ HU PL MD RO RU SK UA","北歐":"AX DK EE FO FI GG IS IE IM JE LV LT NO SJ SE GB","南歐":"AL AD BA HR GI GR VA IT MT ME MK PT SM RS SI ES","西歐":"AT BE FR DE LI LU MC NL CH"},"非洲":{"北非":"DZ EG LY MA SD TN EH","東非":"IO BI KM DJ ER ET TF KE MG MW MU YT MZ RE RW SC SO SS UG TZ ZM ZW","中非":"AO CM CF TD CG CD GQ GA ST","南部非洲":"BW SZ LS NA ZA","西非":"BJ BF CV CI GM GH GN GW LR ML MR NE NG SH SN SL TG"},"大洋洲":{"澳洲及紐西蘭":"AU CX CC HM NZ NF","美拉尼西亞":"FJ NC PG SB VU","密克羅尼西亞":"GU KI MH FM NR MP PW UM","玻里尼西亞":"AS CK PF NU PN WS TK TO TV WF"},"美洲":{"北美洲／北部":"BM CA GL PM US","北美洲／中美洲":"BZ CR SV GT HN MX NI PA","北美洲／加勒比":"AI AG AW BS BB BQ VG KY CU CW DM DO GD GP HT JM MQ MS PR BL KN LC MF VC SX TT TC VI","南美洲":"AR BO BV BR CL CO EC FK GF GY PY PE GS SR UY VE"}};
const counts={"AE":[1,0],"AO":[1,0],"AR":[4,0],"AU":[83,3600],"BE":[3,0],"BR":[5,0],"CA":[44,0],"CL":[17,0],"CN":[5,0],"CU":[1,0],"DE":[29,0],"DK":[1,0],"DZ":[1,0],"EG":[2,0],"ES":[5,0],"FR":[10,7467],"GB":[527,0],"GR":[1,0],"HK":[24,87],"HR":[1,0],"HU":[1,0],"ID":[5,0],"IN":[26,0],"IQ":[1,0],"IR":[25,0],"JP":[7,0],"LV":[1,0],"LY":[2,0],"MX":[1,0],"NG":[5,0],"NO":[1,0],"OM":[2,0],"PH":[4,0],"PK":[3,0],"PL":[1,0],"PT":[4,0],"RU":[2,0],"SA":[1,0],"SG":[2,581],"SV":[1,0],"SY":[1,0],"TR":[3,0],"TW":[12,0],"UA":[173,0],"US":[6,0],"UZ":[4,0]};
const overrides={"TW":"台灣","HK":"香港","MO":"澳門","CN":"中國內地","KR":"韓國","KP":"北韓","GB":"英國","US":"美國","AU":"澳洲","NZ":"紐西蘭","IN":"印度","TR":"土耳其","JP":"日本"};
const aliases={"TW":["臺灣","Taiwan"],"IN":["India","印度"],"GB":["UK","United Kingdom"],"US":["USA","United States"],"TR":["Turkey","Türkiye","Turkiye"],"KR":["South Korea"],"KP":["North Korea"],"RU":["Russia"],"CN":["China"],"HK":["Hong Kong"],"MO":["Macau","Macao"],"JP":["Japan"]};
function makeIndex(groups,counts,overrides,aliases){
 const zh=new Intl.DisplayNames(["zh-Hant"],{type:"region",fallback:"code"});
 const en=new Intl.DisplayNames(["en"],{type:"region",fallback:"code"});
 return Object.entries(groups).flatMap(([continent,regions])=>Object.entries(regions).flatMap(([region,list])=>list.split(" ").map(code=>({code,continent,region,label:overrides[code]||zh.of(code),english:en.of(code),aliases:aliases[code]||[],institutions:counts[code]?.[0]||0,catalogue:counts[code]?.[1]||0}))));
}
function findCountry(index,q){const s=String(q||"").trim().toLowerCase();return index.filter(x=>[x.code,x.label,x.english,...x.aliases].some(v=>v.toLowerCase().includes(s)))}
const index=makeIndex(groups,counts,overrides,aliases);
const api={version:'2026-12-20',source:'https://unstats.un.org/unsd/methodology/m49/',excluded:[{code:'AQ',reason:'南極洲：不屬五大升學業務分區'}],index,find:q=>findCountry(index,q)};
if(typeof module==='object'&&module.exports)module.exports=api;else root.OTCStudyGeography=api;
})(globalThis);
