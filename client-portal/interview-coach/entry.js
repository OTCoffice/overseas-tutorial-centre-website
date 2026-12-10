const test=new URLSearchParams(location.search).get('device-test')==='1';
if(test){
 document.title='OTC 設備短測';document.body.dataset.deviceTest='true';
 document.querySelector('h1').textContent='設備短測';document.querySelector('.badge').textContent='OTC · 隨時短測';
 document.getElementById('device-entry').innerHTML='<h2>開始前先檢查</h2><p>不用預約，不受面試時段限制，不扣正式五次。每次最多 3 分鐘，每個已驗證帳戶每日可連線 3 次（UTC 午夜重設）；連線失敗也計入短測次數。正式面試權限不受影響。</p><p>1 戴好耳機、允許麥克風 → 2 回答兩條簡短問題 → 3 結束並保存 → 4 點「重新載入」及「載入錄音」回聽。要測試保存及回放，請先勾選錄音與復盤。</p><p>請自行確認能聽到考官和自己的聲音。系統不會僅因連線成功便判定所有設備正常；若沒有錄音，先檢查錄音同意及瀏覽器支援。請勿在正式通話進行時另開短測。</p><a href="/client-portal/interview-coach/">返回正式面試</a>';
 document.getElementById('writing-workspace').hidden=true;document.getElementById('student-plan').hidden=true;
 const language=document.getElementById('language');language.options[0].textContent='English';language.options[1].textContent='English / Cantonese';language.options[2].textContent='廣東話';language.value='mixed';
 document.getElementById('clock').textContent='03:00';document.getElementById('start').textContent='開始語音短測';document.getElementById('finish').textContent='檢查收音與結束提示';document.getElementById('stop').textContent='結束並保存短測';
 const hint=document.getElementById('clock').nextElementSibling;hint.textContent='本次最多 3 分鐘；到時自動斷線，不扣正式面試次數。';
 const style=document.createElement('style');style.textContent='body[data-device-test] #credit-management,body[data-device-test] #plan-management,body[data-device-test] #credit-panel,body[data-device-test] #plan-panel{display:none!important}';document.head.append(style);
}
await import('./languages.js');await import('./review.js');
if(!test){await import('./credits.js');await import('./plans.js');await import('./writing.js');}
await import('./client.js');
