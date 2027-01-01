// Explicit opt-in: adding a provider key alone must never activate voice.
export const INTERVIEW_VOICE_MODEL='gpt-realtime-2.1-mini';
export const INTERVIEW_MAX_MS=30*60*1000;
export const voiceReady=env=>env.OTC_INTERVIEW_VOICE_ENABLED==='enabled'&&!!env.OTC_INTERVIEW_OPENAI_KEY;
export function boundedDeadline(value,startedAt=Date.now()){
 const end=new Date(value).getTime();
 if(!Number.isFinite(end)||end<=startedAt)throw Object.assign(Error('面試限時資料無效，未啟動語音。'),{status:503});
 return new Date(Math.min(end,startedAt+INTERVIEW_MAX_MS)).toISOString();
}
