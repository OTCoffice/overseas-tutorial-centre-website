// Preview-only voice and authenticated private review. Never return API credentials.
module.exports=async function handler(req,res){
 const {identity,assertSameOrigin,fail}=await import('../lib/client-auth.mjs');
 const {sql}=await import('../lib/client-portal.mjs');
 if(req.query?.german==='1'){const {germanVoiceHandler}=await import('../lib/german-voice.mjs');return germanVoiceHandler({identity,assertSameOrigin,fail,sql})(req,res);}
 if(req.query?.deviceTest==='1'){const {deviceTestHandler}=await import('../lib/interview-device-test.mjs');return deviceTestHandler({identity,assertSameOrigin,fail,sql})(req,res);}
 if(req.query?.translate==='1'){
  const {translationHandler}=await import('../lib/interview-translate.mjs');return translationHandler({identity,assertSameOrigin,fail,sql})(req,res);
 }
 if(req.query?.writing==='1'){
  const {writingHandler}=await import('../lib/interview-writing.mjs');return writingHandler({identity,assertSameOrigin,fail,sql})(req,res);
 }
 if(req.query?.plans==='1'){
  const {planHandler}=await import('../lib/interview-plans.mjs');return planHandler({identity,assertSameOrigin,fail,sql})(req,res);
 }
 if(req.query?.lifecycle==='1'){
  const {lifecycleHandler}=await import('../lib/interview-lifecycle.mjs');return lifecycleHandler({identity,assertSameOrigin,fail,sql})(req,res);
 }
 if(req.query?.credits==='1'){
  const {creditHandler}=await import('../lib/interview-credits.mjs');
  return creditHandler({identity,assertSameOrigin,fail,sql})(req,res);
 }
 if(req.query?.review==='1'){
  const {reviewHandler,reviewTeacher}=await import('../lib/interview-review.mjs');
  return reviewHandler({identity,assertSameOrigin,fail,sql,role:reviewTeacher})(req,res);
 }
 const {interviewHandler}=await import('../lib/interview-coach.mjs');
 return interviewHandler({identity,assertSameOrigin,fail,sql})(req,res);
};
