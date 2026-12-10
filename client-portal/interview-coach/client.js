const $ = id => document.getElementById(id);
const start = $('start'), finish = $('finish'), stop = $('stop');
const status = $('status'), consent = $('consent'), audio = $('audio');
const endpoint = '/api/interview-coach';
let attempt, pending = false, eligible = false, accessRequest = 0;

function controls() {
  start.disabled = !eligible || pending || !!attempt || !consent.checked || window.otcReview?.busy() || (window.otcPlan && !window.otcPlan.allowed());
  finish.disabled = !attempt?.started || attempt.feedbackRequested || attempt.responding;
  stop.disabled = !attempt;
  consent.disabled = pending || !!attempt;
  $('language').disabled = pending || !!attempt;
  if($('save-review'))$('save-review').disabled=pending||!!attempt;
}

async function refresh(preserveStatus = false) {
  const request = ++accessRequest;
  try {
    const authResponse = await fetch('/api/client-auth/?path=get-session', {cache:'no-store'});
    const auth = await authResponse.json();
    if (request !== accessRequest) return;
    const signedIn = authResponse.ok && !!auth.user?.id;
    if ($('sign-in-prompt')) $('sign-in-prompt').hidden = signedIn;
    if ($('account-status')) $('account-status').textContent = signedIn
      ? '已登入：'+auth.user.email+'，無需再次登入。' : '尚未登入，請使用客戶中心帳戶登入。';
    if (!signedIn) throw Error('請先登入客戶中心。');
    if (!auth.user.emailVerified) throw Error('請先完成電郵驗證，無需重新註冊。');
    await window.otcPlan?.refresh();
    const response = await fetch(endpoint, {cache: 'no-store'});
    const data = await response.json();
    if (request !== accessRequest) return;
    if (!response.ok) throw Error(response.status===403 ? '面試次數尚未分配，請等待 OTC 按註冊電郵開通。老師可直接使用下方的覆核清單。' : data.error || 'Access unavailable.');
    eligible = data.remaining > 0 && data.voiceConfigured;
    $('credits').textContent = data.remaining + ' practice credit(s) available';
    if (!preserveStatus && !attempt) status.textContent = data.voiceConfigured
      ? (data.remaining ? 'Ready to practise.' : 'No practice credits remain.') : 'Voice is not configured.';
  } catch (error) {
    if (request !== accessRequest) return;
    eligible = false;
    if (!preserveStatus && !attempt) status.textContent = error.message;
  }
  controls();
}

function send(session, event) {
  if (attempt === session && session.dc?.readyState === 'open') session.dc.send(JSON.stringify(event));
}

function cleanup(session, message, refreshAccess = true) {
  const active = attempt === session;
  if (active) attempt = undefined;
  session.cancelled = true;
  session.abort.abort();
  window.otcReview?.end(session);
  window.otcPlan?.end(session);
  clearInterval(session.timer);
  clearTimeout(session.feedbackTimeout);
  session.stream?.getTracks().forEach(track => track.stop());
  session.dc?.close();
  session.pc?.close();
  if (!active) return;
  audio.srcObject = null;
  status.textContent = message;
  controls();
  if (refreshAccess) refresh(true);
}

function requestFeedback() {
  const session = attempt;
  if (!session?.started || session.feedbackRequested || session.responding) return;
  session.feedbackRequested = true;
  session.stream.getAudioTracks().forEach(track => { track.enabled = false; });
  status.textContent = 'Requesting final feedback…';
  controls();
  send(session, {type: 'conversation.item.create', item: {type: 'message', role: 'user', content: [
    {type: 'input_text', text: 'End the mock interview now. Give qualitative feedback only, with one observed strength and two preparation priorities. Do not give any scores or assess unanswered follow-ups.'}
  ]}});
  send(session, {type: 'response.create'});
  session.feedbackTimeout = setTimeout(() => cleanup(session, 'Feedback time complete. Session disconnected.'), 120000);
}

function tick(session) {
  const seconds = Math.max(0, Math.ceil((session.deadline - Date.now()) / 1000));
  $('clock').textContent = String(Math.floor(seconds / 60)).padStart(2, '0') + ':' + String(seconds % 60).padStart(2, '0');
  if(session.sessionId&&seconds<=120&&!session.feedbackRequested)requestFeedback();
  if(!seconds&&session.sessionId){cleanup(session,'預約時段已結束，正在保存復盤。');return;}
  if (!seconds) {
    session.timeComplete = true;
    clearInterval(session.timer);
    requestFeedback();
  }
}

async function connect() {
  if (!eligible || pending || attempt || !consent.checked || window.otcReview?.busy() || (window.otcPlan && !window.otcPlan.allowed())) return;
  const session = {abort: new AbortController(), cancelled: false, started: false, responding: false, feedbackRequested: false};
  attempt = session;
  pending = true;
  ++accessRequest;
  controls();
  $('feedback').textContent = $('captions').textContent = '';
  status.textContent = 'Requesting microphone…';
  try {
    if (!navigator.mediaDevices?.getUserMedia) throw Error('A secure browser with microphone access is required.');
    session.stream = await navigator.mediaDevices.getUserMedia({audio: {echoCancellation: true, noiseSuppression: true}});
    if (session.cancelled) { session.stream.getTracks().forEach(track => track.stop()); return; }
    window.otcReview?.prepare(session);
    const pc = session.pc = new RTCPeerConnection();
    for (const track of session.stream.getAudioTracks()) pc.addTrack(track, session.stream);
    pc.ontrack = event => {
      if (attempt !== session) return;
      audio.srcObject = event.streams[0] || new MediaStream([event.track]);
      window.otcReview?.remote(session,audio.srcObject);
      audio.play().catch(() => { status.textContent = 'Press play on the audio control to hear the interviewer.'; });
    };
    pc.onconnectionstatechange = () => {
      if (attempt === session && ['failed', 'closed'].includes(pc.connectionState)) cleanup(session, 'Voice connection ended.');
    };
    const dc = session.dc = pc.createDataChannel('oai-events');
    dc.onopen = () => {
      if (attempt !== session || session.cancelled) return;
      session.started = true;
      window.otcReview?.start(session);
      session.responding = true;
      session.deadline ||= Date.now() + 30 * 60000;
      session.timer = setInterval(() => tick(session), 1000);
      tick(session);
      status.textContent = 'Interview connected. Speak when the examiner asks a question.';
      controls();
      send(session, {type: 'response.create'});
    };
    dc.onclose = () => { if (attempt === session) cleanup(session, 'Voice connection ended.'); };
    dc.onmessage = event => {
      if (attempt !== session) return;
      try {
        const message = JSON.parse(event.data);
        window.otcReview?.event(session,message);
        if (message.type === 'response.created') session.responding = true;
        if (message.type === 'response.done') {
          session.responding = false;
          if (session.feedbackRequested) status.textContent = message.response?.status === 'completed'
            ? 'Feedback ready. End & disconnect when you have copied your notes.'
            : 'Feedback was cut short. Copy available notes or contact OTC.';
          if (session.timeComplete && !session.feedbackRequested) requestFeedback();
        }
        if (message.type === 'response.output_audio_transcript.done' && message.transcript) {
          $('captions').textContent += message.transcript + '\n';
          if (session.feedbackRequested) $('feedback').textContent += message.transcript + '\n';
        }
        if (message.type === 'error') status.textContent = 'Voice service reported an error. You can disconnect.';
        controls();
      } catch { /* Ignore malformed service events without interrupting cleanup. */ }
    };
    const offer = await pc.createOffer();
    if (session.cancelled) return;
    await pc.setLocalDescription(offer);
    if (session.cancelled) return;
    const response = await fetch(endpoint, {method: 'POST', headers: {'Content-Type': 'application/json'}, signal: session.abort.signal,
      body: JSON.stringify({sdp: offer.sdp, mode: $('language').value, consent: true,...(window.otcReview?.options()||{}),...(window.otcPlan?.options()||{})})});
    const data = await response.json();
    if (session.cancelled) return;
    if (!response.ok) throw Error(data.error || 'Connection failed.');
    session.reviewId=data.reviewId;session.sessionId=data.sessionId;
    if(data.deadline&&data.serverNow)session.deadline=Date.now()+Math.max(0,new Date(data.deadline)-new Date(data.serverNow));
    await pc.setRemoteDescription({type: 'answer', sdp: data.sdp});
    if (!session.cancelled) $('credits').textContent = data.remaining + ' practice credit(s) remaining';
  } catch (error) {
    if (!session.cancelled) cleanup(session, error.message || 'Unable to connect.');
  } finally {
    pending = false;
    controls();
  }
}

window.addEventListener('review-statechange',controls);
consent.onchange = controls;
start.onclick = connect;
finish.onclick = requestFeedback;
stop.onclick = () => { if (attempt) cleanup(attempt, 'Session ended.'); };
window.addEventListener('pagehide', () => { if (attempt) cleanup(attempt, 'Session ended.', false); });
refresh();
