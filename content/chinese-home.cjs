const {pageShell}=require('../site');
module.exports=()=>pageShell({title:'海外督導｜雙語世界',path:'/',alternatePath:'/en/',current:'home',locale:'zh',lang:'zh-Hant',description:'海外督導 OTC 中文官網。查閱留學規劃與申請、移民與簽證、課程教學、求職與實習，以及翻譯、出版和機構合作，了解服務流程與費用。',body:`
<style>.otc-home{--ink:#173447;--muted:#53686e;color:var(--ink)}.otc-home .home-wrap{width:min(1120px,calc(100% - 40px));margin:auto}.otc-home .home-intro{background:#163347;color:#fff;padding:54px 0 42px}.otc-home h1{font-size:44px;line-height:1.25;margin:10px 0 18px;letter-spacing:.03em}.otc-home .home-intro p{max-width:650px;line-height:1.9;color:#e6eeeb}.otc-home .home-kicker{font-size:14px;letter-spacing:.08em}.otc-home .home-actions{display:flex;flex-wrap:wrap;gap:12px;margin-top:25px}.otc-home .home-actions a{padding:11px 18px;background:#eff3ec;color:#173447;text-decoration:none;border-radius:2px}.otc-home .home-actions a+ a{background:transparent;border:1px solid #9cb2b9;color:#fff}.otc-home .home-section{padding:36px 0}.otc-home h2{font-size:26px;margin:0 0 18px}.otc-home h3{font-size:21px;margin:0 0 10px}.otc-home p{line-height:1.85}.otc-home .home-groups{display:grid;grid-template-columns:1fr 1fr;gap:0 34px}.otc-home .home-group{border-top:1px solid #bac8c8;padding:25px 0}.otc-home .home-group p{color:var(--muted);margin:0 0 12px}.otc-home .home-links{display:flex;flex-wrap:wrap;gap:8px 20px}.otc-home a{color:var(--ink);text-underline-offset:4px}.otc-home .home-feature{background:#eaf0ed;padding:28px;border-left:4px solid #557e75}.otc-home .home-category{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin:20px 0}.otc-home .home-category a{padding:12px 0;border-bottom:1px solid #b9cac5}.otc-home .home-country{display:flex;flex-wrap:wrap;gap:12px 24px}.otc-home .home-contacts{border-top:1px solid #bac8c8;padding:30px 0;display:grid;grid-template-columns:1.4fr 1fr;gap:24px}.otc-home .home-institutional{font-size:14px;color:var(--muted);padding:18px 0;border-top:1px solid #d3dcda}.otc-home .home-institutional a{margin-right:20px}.site-header .nav .brand small{letter-spacing:.05em}.site-header .nav-links .language-link{font-size:12px;font-weight:400;opacity:.8}.site-header .nav{max-width:1200px}.site-header .nav-links{flex-wrap:wrap}@media(max-width:680px){.otc-home h1{font-size:34px}.otc-home .home-intro{padding:32px 0}.otc-home .home-groups,.otc-home .home-contacts{grid-template-columns:1fr}.otc-home .home-category{grid-template-columns:1fr 1fr}.otc-home .home-feature{padding:20px}.otc-home .home-wrap{width:calc(100% - 32px)}}

/* Preserve the approved original bilingual-world masthead. */
.otc-home .home-masthead{background:radial-gradient(circle at 82% 16%,rgba(245,194,107,.24),transparent 22%),linear-gradient(135deg,#061a2f 0%,#082846 54%,#123c57 100%);color:#fff;border-bottom:6px solid #d7ad55;padding:30px 0 24px}
.otc-home .home-masthead .home-kicker{color:#b88a3b;font-size:11px;font-weight:700;letter-spacing:.18em}
.otc-home .home-brand-title{border-left:4px solid #b88a3b;padding-left:14px;margin:22px 0 20px}
.otc-home .home-brand-title h1{font-family:"Noto Serif TC","Songti TC",serif!important;font-size:clamp(34px,4.5vw,48px);font-weight:900;letter-spacing:.06em;line-height:1.2;margin:0;color:#fff}
.otc-home .home-brand-title h2{font-family:Georgia,"Noto Serif TC",serif!important;font-size:20px;font-weight:700;margin:4px 0 0;color:#fff}
.otc-home .home-masthead p{color:#dce5ed;font-size:15px;margin:0 0 24px;line-height:1.8}
.otc-home .home-masthead-nav{display:flex;flex-wrap:wrap;align-items:center;gap:8px}.otc-home .home-masthead-nav a{background:#fff;color:#061a2f;padding:12px 17px;border-radius:7px;font-size:13px;font-weight:700;text-decoration:none;min-height:43px;display:inline-flex;align-items:center}.otc-home .home-masthead-nav a:first-child{background:#b88a20}.otc-home .home-masthead-nav a:last-child{margin-left:auto}.otc-home .home-masthead-nav a:hover{box-shadow:0 0 0 2px #d7ad55}
.otc-home .home-intro{background:#fbf8f0;color:#173447;padding:28px 0;border-bottom:1px solid #ded3c4}.otc-home .home-intro h2{font-size:26px;margin:0 0 12px}.otc-home .home-intro p{color:#53686e;margin:0;max-width:760px}.otc-home .home-actions{margin-top:18px}.otc-home .home-actions a{background:#b7892c;color:#fff;border:1px solid #b7892c}.otc-home .home-actions a+a{background:#eef7f4;border:1px solid #5b9a88;color:#245c51}
@media(max-width:680px){.otc-home .home-masthead{padding:24px 0}.otc-home .home-brand-title h1{font-size:clamp(27px,6.8vw,34px);letter-spacing:0}.otc-home .home-brand-title h2{font-size:15px;line-height:1.5}.otc-home .home-masthead .home-kicker{font-size:10px;letter-spacing:.08em}.otc-home .home-masthead-nav a{padding:10px 13px}.otc-home .home-masthead-nav a:last-child{margin-left:0}.otc-home .home-intro h2{font-size:24px}}

.otc-home .home-book-table{overflow-x:auto}.otc-home table{width:100%;border-collapse:collapse;font-size:14px}.otc-home th,.otc-home td{padding:12px;text-align:left;border-bottom:1px solid #d6c6ab}.otc-home th{background:#eae4d7}.otc-home .home-group:nth-child(4n+1){border-top-color:#b7892c}.otc-home .home-group:nth-child(4n+2){border-top-color:#526f96}.otc-home .home-group:nth-child(4n+3){border-top-color:#438d80}.otc-home .home-group:nth-child(4n+4){border-top-color:#b64d37}

/* Restrained summer-alliance palette: navy headings, quiet paper backgrounds. */
.otc-home .home-primary-grid{gap:24px;grid-auto-rows:1fr}
.otc-home .home-primary-grid .home-group{--card-accent:#d7ad55;--card-soft:#fbf8f0;border:1px solid #d8cdb8;border-radius:7px;padding:0 24px 24px;display:flex;flex-direction:column;overflow:hidden;background:linear-gradient(145deg,var(--card-soft),#fff 72%);box-shadow:0 9px 24px #0f23410e}
.otc-home .home-card-heading{display:flex;align-items:center;gap:14px;margin:0 -24px 22px;padding:19px 24px;background:#0f2341;border-bottom:2px solid var(--card-accent)}
.otc-home .home-card-heading h3{margin:0;font-size:23px;color:#fff}.otc-home .home-card-heading h3{border-left:3px solid #d7ad55;padding-left:14px}
.otc-home .home-primary-grid .home-links{margin-top:auto;padding-top:17px;border-top:1px solid #d7dce0}.otc-home .home-primary-grid .home-links a{font-size:14px;font-weight:600}
.otc-home .home-section{padding:40px 0}.otc-home .home-section>.home-wrap>h2{display:flex;align-items:center;gap:16px;margin-bottom:24px}.otc-home .home-section>.home-wrap>h2::before{content:"";width:5px;height:25px;background:#b7892c;flex-shrink:0}.otc-home .home-section>.home-wrap>h2::after{content:"";flex:1;height:1px;background:#d7d1c5}
.otc-home .home-secondary{background:#efede6;border-top:1px solid #e0dbcf;border-bottom:1px solid #e0dbcf}.otc-home .home-secondary .home-groups{gap:18px 24px}.otc-home .home-secondary .home-group{padding:22px 24px;border:1px solid #dcd7cc;border-left:3px solid #536980;background:#faf9f5}.otc-home .home-secondary .home-group:nth-child(2){border-left-color:#8b6e44}.otc-home .home-secondary .home-group:nth-child(3){border-left-color:#48746c}.otc-home .home-secondary .home-group:nth-child(4){border-left-color:#865a50}.otc-home .home-secondary h3{font-size:20px}
.otc-home .home-contacts{display:block;padding:32px 0}.otc-home .home-contact-heading{display:flex;align-items:baseline;gap:24px;margin-bottom:22px}.otc-home .home-contact-heading h2{margin:0;flex-shrink:0}.otc-home .home-contact-heading p{margin:0;color:var(--muted);font-size:14px}
.otc-home .home-contact-grid{display:grid;grid-template-columns:1fr 1.2fr .8fr 1.4fr;gap:20px}.otc-home .home-contact-item{border-left:3px solid #b7892c;padding:4px 0 4px 14px;min-width:0}.otc-home .home-contact-item:nth-child(2){border-color:#526f96}.otc-home .home-contact-item:nth-child(3){border-color:#438d80}.otc-home .home-contact-item:nth-child(4){border-color:#b64d37}.otc-home .home-contact-item strong{display:block;font-size:13px;color:var(--muted);margin-bottom:10px}.otc-home .home-contact-item p{margin:0;font-size:14px;line-height:1.65;overflow-wrap:anywhere}.otc-home a:focus-visible{outline:3px solid #a64b27;outline-offset:4px}
@media(max-width:900px){.otc-home .home-contact-grid{grid-template-columns:1fr 1fr}.otc-home .home-contact-heading{display:block}.otc-home .home-contact-heading p{margin-top:12px}}
@media(max-width:680px){.otc-home .home-primary-grid{grid-auto-rows:auto;gap:16px}.otc-home .home-primary-grid .home-group{padding:0 20px 20px}.otc-home .home-card-heading{margin:0 -20px 18px;padding:17px 20px}.otc-home .home-card-heading h3{font-size:21px}.otc-home .home-contact-grid{gap:24px 12px}.otc-home .home-contact-item{padding-left:10px}.otc-home .home-contact-item p{font-size:13px}}

/* Compact homepage panels: small type and thin navy title bands. */
.otc-home .home-section{padding:24px 0}
.otc-home .home-section>.home-wrap>h2{font-size:20px;gap:10px;margin-bottom:14px}
.otc-home .home-section>.home-wrap>h2::before{width:3px;height:18px}
.otc-home .home-group{padding:16px 0}
.otc-home .home-group h3{font-size:17px;line-height:1.4}
.otc-home .home-group p{font-size:14px;line-height:1.65;margin-bottom:12px}
.otc-home .home-group a{font-size:13px;line-height:1.5}
.otc-home .home-primary-grid{gap:14px;grid-auto-rows:auto}
.otc-home .home-primary-grid .home-group{padding:0 16px 14px;border-radius:4px;box-shadow:none}
.otc-home .home-card-heading{gap:8px;margin:0 -16px 12px;padding:7px 16px;border-bottom-width:1px}
.otc-home .home-card-heading h3{font-size:16px;line-height:1.4;border-left-width:2px;padding-left:9px}
.otc-home .home-primary-grid .home-links{padding-top:9px;gap:6px 16px}
.otc-home .home-primary-grid .home-links a{font-size:13px;font-weight:500}
.otc-home .home-secondary .home-groups{gap:12px 18px}
.otc-home .home-secondary .home-group{padding:14px 16px}
.otc-home .home-intro{padding:20px 0}
.otc-home .home-intro h2{font-size:20px;line-height:1.45}
.otc-home .home-intro p{font-size:14px;line-height:1.65}
@media(max-width:680px){
.otc-home .home-section{padding:20px 0}
.otc-home .home-section>.home-wrap>h2{font-size:18px}
.otc-home .home-primary-grid{gap:12px}
.otc-home .home-intro h2{font-size:18px}
}

/* 2026-11-19: calm, legible masthead and aligned compact contact area */
.otc-home .home-masthead{padding:34px 0 30px}
.otc-home .home-brand-title{margin:17px 0 17px}
.otc-home .home-brand-title h1{font-size:clamp(46px,5.5vw,68px)!important;line-height:1.2;letter-spacing:.035em}
.otc-home .home-masthead-nav{gap:7px 10px;max-width:760px}
.otc-home .home-masthead-nav a{font-size:12px;padding:7px 11px;min-height:0;border-radius:3px;font-weight:600;line-height:1.3}
.otc-home .home-masthead-nav a:last-child{margin-left:0}
.otc-home .home-contacts{padding:17px 0}
.otc-home .home-contact-heading{margin-bottom:12px;gap:12px}
.otc-home .home-contact-heading h2{font-size:18px}
.otc-home .home-contact-heading p{font-size:12px}
.otc-home .home-contact-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px 28px}
.otc-home .home-contact-item{display:grid;grid-template-columns:76px minmax(0,1fr);gap:8px;align-items:start;padding:4px 0 4px 10px;border-left-width:2px}
.otc-home .home-contact-item strong{font-size:12px;margin:0}
.otc-home .home-contact-item p{font-size:13px;line-height:1.45}
@media(max-width:680px){.otc-home .home-masthead{padding:26px 0 23px}.otc-home .home-brand-title h1{font-size:clamp(35px,8.3vw,48px)!important;letter-spacing:0}.otc-home .home-masthead-nav{gap:6px}.otc-home .home-masthead-nav a{font-size:11px;padding:6px 9px}.otc-home .home-contact-grid{grid-template-columns:minmax(0,1fr);gap:5px}.otc-home .home-contact-item{grid-template-columns:66px minmax(0,1fr)}.otc-home .home-contact-heading{display:block;margin-bottom:10px}.otc-home .home-contact-heading p{margin-top:4px}}

/* 2026-11-19: centred bilingual title and four compact colour-coded entries */
.otc-home .home-masthead .home-kicker{text-align:center}
.otc-home .home-brand-title{border-left:0;padding-left:0;text-align:center;margin:20px auto 18px}
.otc-home .home-brand-title h1{text-align:center;font-size:clamp(45px,5.7vw,72px)!important;line-height:1.18}
.otc-home .home-brand-title h2{text-align:center;font-family:Georgia,serif!important;font-size:clamp(17px,2vw,22px);font-weight:500;letter-spacing:.045em;margin-top:10px}
.otc-home .home-masthead> .home-wrap > p{text-align:center;margin-left:auto;margin-right:auto}
.otc-home .home-masthead-nav{justify-content:center;max-width:none;gap:9px}
.otc-home .home-masthead-nav a{font-size:12px;padding:6px 12px;min-height:0;border:1px solid transparent;border-radius:3px;font-weight:650;line-height:1.35;flex:0 0 auto;white-space:nowrap}
.otc-home .home-masthead-nav a:nth-child(1){background:#c7a052;color:#10283a}
.otc-home .home-masthead-nav a:nth-child(2){background:#7896aa;color:#fff}
.otc-home .home-masthead-nav a:nth-child(3){background:#488579;color:#fff}
.otc-home .home-masthead-nav a:nth-child(4){background:#a65a47;color:#fff}
@media(max-width:680px){.otc-home .home-brand-title h1{font-size:clamp(33px,8vw,48px)!important}.otc-home .home-brand-title h2{font-size:15px}.otc-home .home-masthead-nav{gap:6px}.otc-home .home-masthead-nav a{font-size:11px;padding:6px 9px}}

/* 2026-11-19 final masthead refinement */
.otc-home .home-masthead .home-kicker{text-align:left}
.otc-home .home-brand-title{border-left:4px solid #b88a3b;padding-left:17px;text-align:left;margin:18px 0 18px}
.otc-home .home-brand-title h1{text-align:left;font-size:clamp(62px,7.6vw,108px)!important;line-height:1.13;letter-spacing:.015em}
.otc-home .home-brand-title h2{text-align:left;font-family:Georgia,serif!important;font-size:clamp(16px,1.65vw,20px);font-weight:400;letter-spacing:.035em;margin-top:12px}
.otc-home .home-masthead>.home-wrap>p{text-align:left;margin-left:0;margin-right:0}
.otc-home .home-masthead-nav{justify-content:flex-start;gap:8px;max-width:none}
.otc-home .home-masthead-nav a{font-size:12px;padding:6px 12px;min-height:0;border-radius:3px;font-weight:650;line-height:1.35}
.otc-home .home-masthead-nav a:nth-child(1),.otc-home .home-masthead-nav a:nth-child(3){background:#b88a20;color:#fff;border-color:#b88a20}
.otc-home .home-masthead-nav a:nth-child(2),.otc-home .home-masthead-nav a:nth-child(4){background:#fff;color:#061a2f;border-color:#fff}
@media(max-width:680px){.otc-home .home-brand-title h1{font-size:clamp(43px,10vw,65px)!important;letter-spacing:0}.otc-home .home-brand-title h2{font-size:14px}.otc-home .home-masthead-nav{gap:6px}.otc-home .home-masthead-nav a{font-size:11px;padding:6px 9px}}

/* Approved: no left gold stripe; retain the bottom gold rule */
.otc-home .home-brand-title{border-left:0!important;padding-left:0!important;margin:24px 0 23px!important;text-align:left!important}
.otc-home .home-brand-title h1{font-size:clamp(66px,7.8vw,112px)!important;line-height:1.12!important;letter-spacing:.01em!important;text-align:left!important}
.otc-home .home-brand-title h2{font-size:clamp(15px,1.6vw,19px)!important;font-weight:400!important;margin-top:12px!important;text-align:left!important}
@media(max-width:680px){.otc-home .home-brand-title h1{font-size:clamp(40px,9.8vw,64px)!important}}

/* Contact section: consistent top-aligned four-column layout */
.otc-home .home-contacts{padding:18px 0!important}
.otc-home .home-contact-heading{display:flex!important;align-items:baseline!important;gap:14px!important;margin-bottom:14px!important}
.otc-home .home-contact-heading h2{font-size:19px!important;white-space:nowrap}
.otc-home .home-contact-heading p{font-size:12px!important;margin:0!important}
.otc-home .home-contact-grid{display:grid!important;grid-template-columns:1.2fr 1.65fr .85fr 2.15fr!important;gap:12px!important;align-items:start!important}
.otc-home .home-contact-item{display:block!important;min-width:0!important;padding:0 0 0 11px!important;border-left:2px solid #b7892c!important}
.otc-home .home-contact-item strong{display:block!important;font-size:12px!important;line-height:1.4!important;margin:0 0 5px!important;white-space:normal}
.otc-home .home-contact-item p{font-size:12px!important;line-height:1.5!important;margin:0!important;overflow-wrap:anywhere}
@media(max-width:850px){.otc-home .home-contact-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:14px 20px!important}.otc-home .home-contact-heading{display:block!important}.otc-home .home-contact-heading p{margin-top:4px!important}}
@media(max-width:480px){.otc-home .home-contact-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:14px 12px!important}.otc-home .home-contact-item:last-child{grid-column:1/-1}.otc-home .home-contact-item p{font-size:12px!important}}

/* Homepage hero: true navy field, dominant white title, no repeated kicker */
.otc-home .home-masthead{background:#06152c!important;border-bottom:5px solid #c49a45!important;padding:52px 0 43px!important}
.otc-home .home-masthead .home-kicker{color:#d4b16b!important;letter-spacing:.16em!important;font-size:12px!important;text-align:left!important}
.otc-home .home-brand-title{margin:24px 0 19px!important;border:0!important;padding:0!important}
.otc-home .home-brand-title h1{font-size:clamp(62px,8.4vw,118px)!important;line-height:1.12!important;letter-spacing:.005em!important;color:#fff!important;font-weight:900!important}
.otc-home .home-brand-title h2{font-size:clamp(15px,1.6vw,20px)!important;color:#f3f4f7!important;font-weight:400!important;margin-top:12px!important}
.otc-home .home-masthead> .home-wrap > p{color:#d9e0ea!important}
@media(max-width:680px){.otc-home .home-masthead{padding:34px 0 29px!important}.otc-home .home-brand-title h1{font-size:clamp(43px,10.4vw,70px)!important;overflow-wrap:normal}.otc-home .home-brand-title h2{font-size:14px!important}}

/* 2026-11-19: homepage hero display headline only */
.otc-home .home-brand-title h1{font-size:clamp(112px,15vw,240px)!important;line-height:1.05!important;letter-spacing:-.035em!important;max-width:100%!important;overflow-wrap:normal!important}
@media(max-width:680px){.otc-home .home-brand-title h1{font-size:clamp(64px,15vw,105px)!important;line-height:1.1!important;letter-spacing:-.025em!important}}
.otc-home .home-masthead{position:relative;overflow:hidden}.otc-home .home-masthead::after{content:"";position:absolute;top:0;bottom:0;right:4%;width:11%;background:linear-gradient(90deg,#74333a 0 74%,#ae9340 74% 100%);pointer-events:none}.otc-home .home-masthead>.home-wrap{position:relative;z-index:1}@media(max-width:680px){.otc-home .home-masthead::after{right:0;width:8px;background:linear-gradient(180deg,#74333a 0 72%,#ae9340 72% 100%)}}</style><link rel="stylesheet" href="/assets/otc-page-hero.css?v=20261204f" id="otc-home-hero-css"><style id="home-hero-css">
.services-hero.home-hero{background:linear-gradient(90deg,#081525,#0b3153 42%,#7f1d1d 42% 49%,#c8952a 49% 51%,#081525 51%)}
html:root body:is(body,#otc-compact-layout) .home-hero #hero-facts.hf-compact.hf-compact{grid-template-columns:repeat(2,minmax(0,1fr))!important;align-self:center!important;width:100%}
html:root body:is(body,#otc-compact-layout) .home-hero .service-hero-layout{grid-template-columns:minmax(0,40%) minmax(0,47%)!important;justify-content:space-between!important}
html:root body:is(body,#otc-compact-layout) .home-hero #hero-facts.hf-compact>a:focus-visible,.home-hero .actions .btn:focus-visible{outline:2px solid #e3c97f!important;outline-offset:1px}
@media(max-width:700px){
.services-hero.home-hero{background:linear-gradient(90deg,#081525,#0b3153 calc(100% - 12px),#7f1d1d calc(100% - 12px) calc(100% - 3px),#c8952a calc(100% - 3px))}
html:root body:is(body,#otc-compact-layout) .home-hero .service-hero-layout{grid-template-columns:1fr!important}
html:root body:is(body,#otc-compact-layout) .home-hero #hero-facts.hf-compact.hf-compact,.home-hero .service-hero-layout .actions{display:flex!important;flex-wrap:wrap!important;gap:4px!important}
html:root body:is(body,#otc-compact-layout) .home-hero #hero-facts.hf-compact.hf-compact>a,html:root body:is(body,#otc-compact-layout) .home-hero .service-hero-layout .actions>a.btn{display:inline-flex!important;flex:0 0 auto!important;box-sizing:border-box!important;width:auto!important;height:22px!important;min-height:22px!important;justify-content:center!important;padding:0 6px 0 8px!important;font-size:12px!important;line-height:1.3!important;white-space:nowrap}
html:root body:is(body,#otc-compact-layout) .home-hero #hero-facts.hf-compact.hf-compact>a::before{top:5px!important}
html:root body:is(body,#otc-compact-layout) .home-hero #hero-facts.hf-compact.hf-compact .hf-note{display:none!important}
html:root body:is(body,#otc-compact-layout) .home-hero #hero-facts.hf-compact.hf-compact .hf-value{font-size:12px!important;font-weight:400!important}
}</style><section class="page-hero services-hero home-hero" aria-label="海外督導 OTC"><div class="band"><div class="service-hero-layout"><div><div class="eyebrow">OTC · Overseas Tutorial Centre</div><h1 id="home-title">海外督導</h1><h2>留學・潤學・求職・辦事・學習</h2><p class="hero-sub">倫敦註冊教育機構，提供選校申請、簽證居留協調、課程輔導、海外求職與實習，以及生活與監護支援。</p><div class="actions"><a class="btn btn-primary" href="https://wa.me/447947991572" target="_blank" rel="noopener">立即諮詢</a><a class="btn btn-secondary" href="/zh/services/">服務總台</a><a class="btn btn-secondary" href="/zh/site-directory/">全站目錄</a></div></div><aside class="service-hero-panel hf-compact" aria-label="重點數字"></aside></div></div></section><main class="otc-home">

<section class="home-section" data-home-tab="g0"><div class="home-wrap"><h2>我要留學</h2><div class="home-groups">
<section class="home-group" id="services"><h3>留學申請</h3><p>按留學國家、學歷階段和學科選擇院校，準備申請材料並跟進錄取。涵蓋中小學、大學、研究生及短期留學。</p><div class="home-links"><a href="/zh/study-planning/">留學規劃</a><a href="/zh/countries/">留學國家</a><a href="/zh/subject-planning/">學科選擇</a><a href="/zh/services/#study">申請服務</a></div></section>
<section class="home-group"><h3>短期遊學</h3><p>語言學校、寒暑校與遊學交流：按年齡、地點和預算選課程，代辦報名、住宿與行前安排。</p><div class="home-links"><a href="/zh/language-school-alliance/">語校聯盟</a><a href="/zh/summer-school-alliance/">寒暑校</a></div></section>
<section class="home-group" id="curriculum"><h3>課程教學</h3><p>按科目選擇國際課程輔導、語言考試、學術寫作或 OTHM 課程。</p><div class="home-links"><a href="/zh/services/categories/learning/">課程教學</a><a href="/zh/othm-qualifications/">OTHM課程</a><a href="/zh/teaching/">國際課程輔導</a></div></section>
<section class="home-group"><h3>生活監護</h3><p>住宿接送、抵埗安排、學校與家長聯絡，以及海外房產管理。按家庭需要協調學業跟進和監護服務。</p><div class="home-links"><a href="/zh/services/#living">監護服務</a><a href="/zh/cross-border-property-management/">房產管理</a></div></section>
</div></div></section>
<section class="home-section" data-home-tab="g1"><div class="home-wrap"><h2>我要潤學</h2><div class="home-groups">
<section class="home-group"><h3>潤學合集</h3><p>按背景找出國路線：職業培訓、技工移民、移民渠道、平價留學、語言助教、打工度假、人才簽證、學歷轉身，每條路線一個專頁。</p><div class="home-links"><a href="/zh/services/runxue/">潤學合集</a><a href="/zh/immigration-alliance/">移民聯盟</a></div></section>
<section class="home-group"><h3>打工度假</h3><p>各國打工度假簽證：名額、年齡、資金和申請時間，到了當地怎麼找工作。</p><div class="home-links"><a href="/zh/work-travel-alliance/">打工度假</a></div></section>
<section class="home-group"><h3>助教合集</h3><p>各國政府語言助教項目：西班牙、英國、法國、德國、日本、韓國、美國，按護照看能報哪些。</p><div class="home-links"><a href="/zh/services/language-assistant-programmes/">助教合集</a></div></section>
<section class="home-group"><h3>平價留學</h3><p>學費低、生活費可控的國家和學校：法國公立、歐洲小國、英國平價中小學。</p><div class="home-links"><a href="/zh/services/affordable-study-abroad/">平價留學</a></div></section>
</div></div></section>
<section class="home-section" data-home-tab="careers"><div class="home-wrap"><h2>求職與實習</h2><div class="home-groups">
<section class="home-group" id="careers"><h3>按需求選服務</h3><p>找實習、改履歷、準備面試，或確認工作所需的專業資格。</p><div class="home-links"><a href="/zh/services/categories/careers/">求職與實習</a><a href="/zh/services/categories/careers/#internships">海外實習</a><a href="/zh/services/categories/careers/#coaching">求職輔導</a><a href="/zh/services/categories/careers/#qualifications">職業資格</a></div></section>
<section class="home-group"><h3>海外求職</h3><p>按目的地查招聘網站、工作權與就業機會。</p><div class="home-links"><a href="/zh/services/categories/careers/jobs/">按國家找工作</a><a href="/zh/australia-job-search-coaching/">澳洲求職</a><a href="/zh/services/categories/careers/jobs/#asia">亞洲</a><a href="/zh/services/categories/careers/jobs/#europe">歐洲</a><a href="/zh/services/categories/careers/jobs/#americas">美洲</a><a href="/zh/services/categories/careers/jobs/#oceania">大洋洲</a><a href="/zh/services/categories/careers/jobs/#africa">非洲</a></div></section>
</div></div></section>
<section class="home-section" data-home-tab="g2"><div class="home-wrap"><h2>我要辦事</h2><div class="home-groups">
<section class="home-group"><h3>簽證居留</h3><p>各國簽證、學簽資金、求職簽證與工簽：文件清單、準備時間表和進度跟進。具體移民建議及受規管申請由相應合資格人士處理。</p><div class="home-links"><a href="/zh/services/categories/visa/">簽證服務</a><a href="/immigration/diy-visa/">簽證指南</a><a href="/zh/immigration-info/">移民資訊</a><a href="/zh/services/graduate-job-search-visas/">求職簽證</a></div></section>
<section class="home-group"><h3>政務代辦</h3><p>全球文件代辦 93 項：英國、港澳、台灣、大陸、美加、澳紐、新加坡、愛爾蘭、歐洲的良民證、出生證、海牙認證、換駕照，評估報價，官方規費另付。</p><div class="home-links"><a href="/zh/services/government-paperwork/">政務代辦</a></div></section>
<section class="home-group" id="translation"><h3>中英翻譯</h3><p>中英文件翻譯、英文電郵、海外公司聯絡、詢價跟進與雙語資料整理。</p><div class="home-links"><a href="/zh/services/language-context-studio/">中英翻譯</a></div></section>
<section class="home-group"><h3>AI小舖</h3><p>ChatGPT、Claude 訂閱操作協助、入門教學與個別輔導。</p><div class="home-links"><a href="/zh/services/ai-tool-shop/">預約服務</a></div></section>
<section class="home-group" id="publishing-programme"><h3>編輯出版</h3><p>書稿編輯、雙語排版、出版準備及數字出版。</p><div class="home-links"><a href="/zh/services/categories/publishing/">出版服務</a></div></section>
<section class="home-group" id="institutional-services"><h3>機構合作</h3><p>招生合作、院校訪問、教育展、培訓及項目合作。</p><div class="home-links"><a href="/zh/education-partners/">合作查詢</a></div></section>
</div></div></section>
<section class="home-section" data-home-tab="g3"><div class="home-wrap"><h2>學習資源</h2><div class="home-groups">
<section class="home-group"><h3>留學導報</h3><p>院校、申請、留學生活及政策資訊。<span class="cd-links">海外書局出品</span></p><div class="home-links"><a href="/zh/insights/">閱讀導報</a></div></section>
<section class="home-group"><h3>出國指南</h3><p>各國留學、工作與生活的基本資訊，出發前先查一遍。</p><div class="home-links"><a href="/zh/global-guide/">出國指南</a></div></section>
<section class="home-group" id="learning-tools"><h3>學習工具</h3><p>英語練習、口語模擬、詞彙及學習記錄，免費使用。</p><div class="home-links"><a href="/zh/site-directory/#tools">學習工具</a><a href="/learning-platform/">學習平台</a></div></section>
</div></div></section>
</main>`});

// 首頁分類與題頭使用相同的頁籤識別碼。
const shell = module.exports;
const { homeDirectory } = require('./hub-cards.cjs');
const { heroFacts } = require('./hero-facts.cjs');
module.exports = () => {
  const home = shell();
  const { start, end, dir } = homeDirectory(home);
  const page = home.slice(0, start) + dir + home.slice(end);
  const facts = require('./hero-facts.json')['/'].map(f =>
    f.href === '#publishing-house' && !page.includes('id="publishing-house"') ? { ...f, href: '/zh/publishing/' } : f
  );
  const counts = {};
  for (const [, tab] of dir.matchAll(/<article class="cd-card[^"]*" data-tab="([^"]+)"/g)) counts[tab] = (counts[tab] || 0) + 1;
  return heroFacts(page, facts, counts);
};
