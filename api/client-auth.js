const paths=new Set(['get-session','sign-in/email','sign-up/email','sign-out','email-otp/send-verification-otp','email-otp/verify-email','email-otp/reset-password','request-password-reset','reset-password']);
module.exports=async function handler(req,res){
if(req.query?.path==='account')return require('../lib/client-account-handler.cjs')(req,res);
const {assertSameOrigin,authResponse,sendAuthResponse,fail}=await import('../lib/client-auth.mjs');

  try{
    assertSameOrigin(req);
    const requestedPath=String(req.query.path||'').replace(/\/+$/,'');
    // Older portal bundles used the SDK's retired passcode route.
    const path=requestedPath==='email-otp/passcode'?'email-otp/reset-password':requestedPath;
    if(!paths.has(path)||!['GET','POST'].includes(req.method))return res.status(404).json({error:'找不到此操作。'});
    if((path==='get-session')!==(req.method==='GET'))return res.status(405).end();
    if(JSON.stringify(req.body||{}).length>12000)return res.status(413).end();
    const password=path==='reset-password'?req.body?.newPassword:req.body?.password;
    if(['sign-up/email','email-otp/reset-password','reset-password'].includes(path)&&
       (typeof password!=='string'||password.length<12||password.length>128))return res.status(400).json({error:'密碼須為 12 至 128 個字元。'});
    const response=await authResponse(req,path);
    if(response.ok&&(path==='email-otp/verify-email'||path==='sign-in/email')){
      try{const {registrationVerified}=await import('../lib/client-registration-trigger.mjs');await registrationVerified(req.body?.email,{existingOnly:path!=='email-otp/verify-email'});}catch{console.error('OTC registration notification pending; verification retained.');}
    }
    return sendAuthResponse(res,response);
  }catch(e){fail(res,e)}
}
