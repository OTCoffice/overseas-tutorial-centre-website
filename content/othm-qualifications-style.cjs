const P='html:root body:is(body,#otc-compact-layout) .cd';
const colors={3:'#526780',4:'#2f6b6b',5:'#ae9340',6:'#74333a',7:'#1b263d',8:'#5b4b6e'};
module.exports=`<style id="othm-course-cards">
${Object.entries(colors).map(([l,c])=>`${P} .ap-v.lv${l}{background:${c}!important}${P} .cd-card:has(.lv${l}){border-top-color:${c}!important}`).join('')}
${P} .cd-card{min-width:0;overflow-wrap:anywhere}
${P} .cd-card h3{min-height:64px!important;line-height:1.45!important}
${P} .ap-en{display:block!important;margin:4px 0 0!important;font-size:13px!important;line-height:1.45!important}
${P} .ap-head{min-height:38px;align-items:flex-start!important}
${P} .ap-v{font-size:10px!important;white-space:normal!important;text-align:center;max-width:51%;line-height:1.5}
${P} .ap-uni{font-size:12px!important}${P} .ap-uni i{font-size:10.5px!important}
${P} .ap-tags{min-height:42px;align-content:flex-start;margin-top:0!important}
${P} .ap-tags span{font-size:10.5px!important;line-height:1.5}
${P} .ap-g{padding:8px!important;margin:7px 0 0!important;min-height:155px;box-sizing:border-box}
${P} .ap-g:nth-of-type(2){min-height:150px}${P} .ap-g:nth-of-type(3){min-height:175px}
${P} .ap-g dl{grid-template-columns:62px minmax(0,1fr)!important;gap:4px 7px!important;font-size:11.5px!important;line-height:1.6!important}
${P} .ap-g dt{white-space:normal!important}${P} .ap-g dd{overflow-wrap:anywhere}
${P} .ap-g dd span[lang=en]{font-family:Georgia,serif;font-size:10.5px;color:#5b6472}
${P} .cd-othm-units{font-size:11px!important;line-height:1.6!important;margin:8px 0!important;min-height:76px}
${P} .cd-othm-units b{color:#ae9340}${P} .cd-othm-units span{font-family:Georgia,serif;color:#68717d}
${P} .ap-hl{font-size:11.5px!important;line-height:1.6!important;min-height:58px;margin:8px 0 0!important}
${P} .cd-btns{margin-top:auto!important}
${P} .cd-othm-guide[hidden],${P} .cd-grid[hidden],${P} .cd-grouphead[hidden],${P} input[hidden]{display:none!important}
${P} .cd-othm-guide>section{padding:15px 0;border-bottom:1px solid #e4dcc8;scroll-margin-top:110px;line-height:1.8}
${P} .cd-othm-guide h3{font-size:15px;color:#1b263d;margin:0 0 7px}
${P} .cd-othm-guide p{font-size:13px;line-height:1.8;margin:0 0 8px}
${P} .cd-othm-faq{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
${P} .cd-othm-faq details{padding:10px;background:#f7f5ef;border:1px solid #e4dcc8;border-radius:5px}
${P} .cd-othm-faq summary{font-size:12px;font-weight:600;cursor:pointer}
${P}.cd-othm-intro{padding-bottom:4px}${P}.cd-othm-intro>section{padding:14px 0;border-bottom:1px solid #e4dcc8}
${P}.cd-othm-intro h2{font-size:16px!important;margin:0 0 12px!important;color:#1b263d}
${P}.cd-othm-intro nav{font-size:11px;color:#68717d;padding:5px 0}
${P} .cd-othm-compare{display:grid;grid-template-columns:1fr 1fr;gap:12px}
${P} .cd-othm-compare>section{border-left:2px solid #ae9340;background:#f9f6ee;padding:10px 12px}
${P} .cd-othm-compare>section+section{border-color:#74333a}${P} .cd-othm-compare h3{font-size:13px;margin:0 0 4px}
${P} .cd-othm-compare p{font-size:12px;line-height:1.7;margin:0}
${P} #levels .cd-othm-table{overflow-x:auto}${P} #levels .cd-othm-table table{width:100%;table-layout:auto!important;font-size:12px;border-collapse:collapse}
${P} #levels .cd-othm-table.cd-othm-table table col:first-child{width:52px!important}
${P} #levels .cd-othm-table.cd-othm-table table col:not(:first-child){width:auto!important}
${P} #levels .cd-othm-table caption{text-align:left;font-size:11px;color:#68717d;padding:0 0 8px}
${P} #levels .cd-othm-table th,${P} #levels .cd-othm-table td{border:1px solid #e4dcc8;padding:7px 9px;text-align:left}
${P} #levels .cd-othm-table th{background:#f9f6ee;white-space:nowrap}
${P} #levels .cd-othm-table tr>:first-child{width:1%!important;min-width:52px!important;white-space:nowrap!important;word-break:normal!important;overflow-wrap:normal!important;padding:7px 9px!important}
${P} #levels .cd-othm-table tr>:nth-child(2),${P} #levels .cd-othm-table tr>:nth-child(3){width:auto!important;min-width:0!important}
${P} .cd-othm-reset{font-size:11px!important;padding:4px 8px!important}
@media(max-width:600px){${P} .cd-othm-compare,${P} .cd-othm-faq{grid-template-columns:1fr}${P} .cd-card h3,${P} .ap-head,${P} .ap-tags,${P} .ap-g,${P} .ap-g:nth-of-type(2),${P} .ap-g:nth-of-type(3),${P} .cd-othm-units,${P} .ap-hl{min-height:0!important}${P} .ap-head{margin-bottom:4px}${P} .ap-g dl{font-size:12px!important}}
html body.othm-page .cdx-c{display:none!important}
</style>`;
