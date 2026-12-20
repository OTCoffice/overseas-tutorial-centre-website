// Scoped to the French business school and Australian study directories.
module.exports = `<style id="choice-cards">
html body #directory .cd-card:is([data-tab="預算與兼職"],[data-tab="七月迎新"]){scroll-margin-top:96px;border:1px solid #d9d6cb;border-radius:6px;background:#fffefa;padding:14px;gap:7px}
html body #directory .cd-card:is([data-tab="預算與兼職"],[data-tab="七月迎新"]) h3{font:700 16px/1.45 "Noto Serif TC","Noto Serif CJK TC",serif;color:#183651}
html body #directory .cd-card:is([data-tab="預算與兼職"],[data-tab="七月迎新"]) .cd-region{font-weight:600;color:#7e3635}
html body #directory .cd-card:is([data-tab="預算與兼職"],[data-tab="七月迎新"]) .cd-desc p+p{margin-top:7px}
html body #directory .cd-card:is([data-tab="預算與兼職"],[data-tab="七月迎新"]) .cd-chips span{white-space:normal}
html body #directory .cd-desc p,html:root:root:root body:is(body,#otc-compact-layout) .services-hero:is(.services-hero,[data-hero-refined]) :is(.eyebrow,h2,p,.hero-sub,.actions a,#hero-facts a,#hero-facts a *){font:400 12px/1.65 Arial,"PingFang TC","Microsoft JhengHei",sans-serif!important;letter-spacing:normal!important}
html:root:root:root body:is(body,#otc-compact-layout) .services-hero.services-hero h1{font-family:"Noto Serif TC","Noto Serif CJK TC",serif!important;font-size:26px!important;font-weight:700!important;line-height:1.35!important}
html body .services-hero a:focus-visible{outline:2px solid #ffc954!important;outline-offset:2px}
@media(max-width:760px){
html:root:root:root body:is(body,#otc-compact-layout) .services-hero #hero-facts#hero-facts.hf-compact>a::before{top:calc(50% - 5.5px)!important;left:0!important;width:2px!important;height:11px!important;transform:none!important}
html:root:root:root body:is(body,#otc-compact-layout) .services-hero #hero-facts#hero-facts.hf-compact>a{padding-left:5px!important;background-color:rgba(11,30,48,.65)!important}
html body #directory :is(#student-budget,#july-friends){scroll-margin-top:174px!important}
html:root:root:root body:is(body,#otc-compact-layout) .services-hero.services-hero h1{font-size:22px!important}
html:root:root:root body:is(body,#otc-compact-layout) .services-hero.services-hero :is(.actions,#hero-facts#hero-facts.hf-compact){display:flex!important;flex-flow:row wrap!important;gap:4px!important;justify-content:flex-start!important;height:auto!important}
html:root:root:root body:is(body,#otc-compact-layout) .services-hero.services-hero :is(.actions a.btn,#hero-facts#hero-facts.hf-compact>a){display:inline-flex!important;align-items:center!important;justify-content:center!important;flex-flow:row nowrap!important;flex:0 0 auto!important;gap:0!important;min-width:0!important;width:max-content!important;max-width:100%!important;box-sizing:border-box!important;height:22px!important;min-height:22px!important;max-height:22px!important;margin:0!important;padding:0 4px!important;white-space:nowrap!important}
html:root:root:root body:is(body,#otc-compact-layout) .services-hero #hero-facts#hero-facts a :is(.hf-label,.hf-more,.hf-note){display:none!important}
html:root:root:root body:is(body,#otc-compact-layout) .services-hero #hero-facts#hero-facts a :is(.hf-value,.hf-count){display:inline!important;margin:0!important;padding:0!important;white-space:nowrap!important}
}
</style>`;
