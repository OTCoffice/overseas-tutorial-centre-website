module.exports=async function(req,res){const {serveWorkflow}=await import('../lib/interview-lifecycle.mjs');return serveWorkflow(req,res);};
