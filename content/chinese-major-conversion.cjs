const render = require('./chinese-masters-directory.cjs');
const options = require('./chinese-major-conversion.json');

const choices = `<section id="uk-paths" aria-labelledby="uk-path-title">
  <div class="uk-path-opening">
    <img src="/assets/social/chinese-major-paths-20261221.jpg" width="1254" height="1254" alt="漢語言文學出國讀什麼？一本攤開的書，遠處是山水與英國的大學城。">
    <div>
      <h2 id="uk-path-title">漢語言文學出國讀什麼？</h2>
      <p>把《西遊記》改成兒童版，孫悟空該自稱「俺老孫」還是「我」？拿兩個版本，圈出自稱不同的地方。接下來你最想查的問題，就能幫你選碩士方向。</p>
      <p class="uk-check">英國碩士選科示例 · 2026 年 12 月 21 日核對</p>
    </div>
  </div>
  <div class="uk-fields">
    <div><h3>改了稱呼，人物的口氣怎麼變了？</h3>
    <p>比較兩個譯本怎樣寫出孫悟空的神氣，可看 UCL <a href="https://www.ucl.ac.uk/study/prospective-students/graduate/courses/comparative-literature-ma">比較文學</a>。想研究他在誰面前換了自稱，可看 <a href="https://www.ucl.ac.uk/study/prospective-students/graduate/courses/linguistics-ma">語言學</a>。兩科的雅思學術類總分都要 7.0，前者各項至少 7.0，後者至少 6.5。<a href="https://www.ucl.ac.uk/prospective-students/graduate/english-language-requirements/">查英語分級</a></p>
    <p><a href="https://www.ox.ac.uk/admissions/graduate/courses/mphil-linguistics-philology-phonetics">牛津大學語言學、語文學與語音學 MPhil</a> 要看相關學術訓練。兩份英文寫作樣本須分屬不同題目，每份最多 2,000 英文詞。</p></div>
    <div><h3>改給孩子讀，編者刪了什麼？</h3>
    <p>看<a href="https://www.educ.cam.ac.uk/courses/postgraduate/masters/themes/childrenslit/">劍橋大學兒童文學方向</a>的<a href="https://www.educ.cam.ac.uk/courses/postgraduate/masters/downloads/caclwrittentask22_23.pdf">公開寫作題</a>，選書要看作品寫給誰讀。可以挑一本專為兒童改寫的版本，分析插圖怎樣補回被刪去的情節。申請時再查當屆題目。</p>
    <h3>換了問法，孩子讀懂了嗎？</h3>
    <p>讓學生圈出一句能看出人物脾氣的話，再問從哪個字看出來。想研究這種提問怎樣影響閱讀理解，可比較 <a href="https://www.ucl.ac.uk/study/prospective-students/graduate/courses/education-ma">UCL 教育學</a>和<a href="https://www.kcl.ac.uk/study/postgraduate-taught/courses/education-ma/requirements">倫敦國王學院教育學</a>。後者重視相關學術背景，有相關學術資格但沒有工作經驗也可獲考慮。</p></div>
  </div>
  <p class="uk-experience"><strong>申請前先算工作經驗。</strong> <a href="https://www.manchester.ac.uk/study/masters/courses/list/13005/ma-international-education/">曼徹斯特大學國際教育碩士</a>要求未持教育、教學或英語相關學位者具備至少六個月相關專業經驗。中文系同學可把教學法課程、實習起訖、每週時數和實際授課內容列清楚，請校方判斷是否符合。</p>
</section>`;
const style = `<style id="chinese-uk-paths">
#course-list{scroll-margin-top:92px}
#uk-paths{scroll-margin-top:92px;border-bottom:1px solid #ded9cc;margin:10px 0 14px;padding:0 0 14px;line-height:1.7;font-size:14px;color:#213348}
#uk-paths .uk-path-opening{display:grid;grid-template-columns:124px 1fr;align-items:center;gap:20px}
#uk-paths img{display:block;width:100%;height:auto;border-radius:3px}
#uk-paths .uk-fields{display:grid;grid-template-columns:1fr 1fr;gap:24px}
#uk-paths h2,#uk-paths h3{line-height:1.45;color:#122b44;letter-spacing:.01em;margin:0}
#uk-paths h2{font-size:21px}#uk-paths h3{font-size:16px;margin:12px 0 3px}
#uk-paths p{font-size:inherit;line-height:inherit;margin:5px 0 0}
#uk-paths .uk-check{font-size:12px;color:#675d48}
#uk-paths a{color:#783837;text-decoration:underline;text-underline-offset:3px}
#uk-paths .uk-experience{border-left:3px solid #be9442;padding-left:12px;margin-top:14px}
@media(max-width:700px){
 #uk-paths{font-size:13px}#uk-paths h2{font-size:18px}#uk-paths h3{font-size:15px}
 #uk-paths .uk-path-opening{display:block}#uk-paths img{float:right;width:84px;margin:2px 0 8px 10px}
 #uk-paths .uk-fields{display:block;clear:both}
 html:root:root:root body.masters:is(body,#otc-compact-layout) .services-hero[data-hero-refined] .service-hero-layout{
  --ma-heading:22px;--ma-subtitle:12px;--ma-intro:12px;--ma-category:12px;
  & :is(.eyebrow,h2,.hero-sub,.actions a.btn,#hero-facts .hf-label,#hero-facts .hf-value){font:400 12px/1.5 system-ui,sans-serif!important}
  & :is(.actions,#hero-facts){display:flex!important;flex-wrap:wrap!important;gap:4px!important;align-items:center!important}
  & :is(.actions a.btn,#hero-facts>a){display:inline-flex!important;flex:0 0 auto!important;min-width:0!important;width:max-content!important;min-height:0!important;height:22px!important;box-sizing:border-box!important;align-items:center!important;justify-content:center!important;gap:4px!important;padding:0 5px!important;white-space:nowrap!important}
  & #hero-facts>a{flex-direction:row!important;padding-left:10px!important}
  & #hero-facts>a::before{top:4px!important;left:4px!important}
  & h1{font-size:22px!important}
 }
}
</style>`;
module.exports = () => render(options)
 .replace('</head>',style+'</head>')
 .replace('<div class="cd-head">',choices+'<div class="cd-head" id="course-list">')
 .replace("b.click();d.scrollIntoView(", "b.click();d.querySelector('.cd-head').scrollIntoView(")
 .replace("history.replaceState(null,'','#directory')", "history.replaceState(null,'','#course-list')")
 .replaceAll('href="#directory" data-cd-tab=', 'href="#course-list" data-cd-tab=')
 .replace(/(<article [^>]+id="course-4">[\s\S]*?<small>來源　倫敦大學學院 · )2026-12-13/, '$12026-12-21')
 .replace(/ +$/gm,'');
