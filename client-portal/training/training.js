import { questionSets, writingTasks, listeningSets, vetSchools, vetCategories, vetStations, starterWeeks, vetSchoolQuestions, vetExamQuestions, vetSchoolExams } from './question-bank.mjs';

const get = id => document.getElementById(id);
const fillOptions = (select, options) => {
  for (const [value, label] of options) select.add(new Option(label, value));
};
const API = '/api/client-training';
async function request(payload, signal) {
  const response = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload), signal });
  const result = await response.json();
  if (!response.ok) throw new Error(result.error || '未能完成練習。');
  return result;
}

const tabs = [...document.querySelectorAll('[data-panel]')];
const status = get('voice-status');
const voiceButtons = [get('start-speaking'), get('start-interview'), get('start-vet'), get('start-starter')];
let voice;
function stopVoice(message = '通話已結束。') {
  const active = voice;
  voice = null;
  if (active) {
    clearTimeout(active.timer);
    active.controller.abort();
    active.stream?.getTracks().forEach(track => track.stop());
    active.peer?.close();
  }
  get('examiner').srcObject = null;
  voiceButtons.forEach(button => { button.disabled = false; });
  get('end-voice').hidden = true;
  status.textContent = message;
}
async function startVoice(mode) {
  if (voice) return;
  if (recording) { status.textContent = '請先停止錄音。'; return; }
  if (!navigator.mediaDevices?.getUserMedia || !window.RTCPeerConnection) {
    status.textContent = '瀏覽器未提供麥克風或即時通話功能。';
    return;
  }
  const connection = { controller: new AbortController() };
  voice = connection;
  voiceButtons.forEach(button => { button.disabled = true; });
  get('end-voice').hidden = false;
  status.textContent = '正在連線…';
  connection.timer = setTimeout(() => { if (voice === connection) stopVoice('連線逾時，請再試一次。'); }, 45000);
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
    if (voice !== connection) { stream.getTracks().forEach(track => track.stop()); return; }
    connection.stream = stream;
    const peer = new RTCPeerConnection();
    connection.peer = peer;
    peer.ontrack = event => {
      const audio = get('examiner');
      audio.srcObject = event.streams[0];
      audio.play().catch(() => { audio.controls = true; });
    };
    peer.onconnectionstatechange = () => {
      if (voice === connection && peer.connectionState === 'failed') stopVoice('連線中斷，請重新開始。');
    };
    stream.getTracks().forEach(track => peer.addTrack(track, stream));
    const events = peer.createDataChannel('oai-events');
    events.onopen = () => {
      if (voice !== connection) return;
      events.send(JSON.stringify({ type: 'response.create' }));
      clearTimeout(connection.timer);
      connection.timer = setTimeout(() => stopVoice('本輪語音練習時間已到。'), 15 * 60 * 1000);
      status.textContent = mode === 'starter' ? '已连线。AI 老师会先开口，跟着说就行。想结束时说「我练完了」。' : '已連線。請等候第一題，想要回饋時可說「I’m finished. Please give me feedback.」。';
    };
    events.onmessage = event => {
      try {
        if (JSON.parse(event.data).type === 'error') status.textContent = '本輪遇到語音錯誤，可結束後重試。';
      } catch { /* Ignore non-JSON events. */ }
    };
    await peer.setLocalDescription(await peer.createOffer());
    const result = await request({ action:'voice', mode, set: mode === 'starter' ? starterIndex() : Number(get('topic').value), part:get('part').value, language:get('language').value, school:get('vet-school').value, cat:get('vet-cat').value, sdp:peer.localDescription.sdp }, connection.controller.signal);
    if (voice === connection) await peer.setRemoteDescription({ type:'answer', sdp:result.sdp });
  } catch (error) {
    if (voice === connection) stopVoice(error.name === 'NotAllowedError' ? '請在瀏覽器允許使用麥克風。' : error.message);
  }
}
get('start-speaking').onclick = () => startVoice('ielts');
get('start-interview').onclick = () => startVoice(get('interview-mode').value);
get('end-voice').onclick = () => stopVoice();
get('start-vet').onclick = () => startVoice('vet');
get('start-starter').onclick = () => { window.speechSynthesis?.cancel(); startVoice('starter'); };
const starterIndex = () => Number(get('starter-week').value) * 7 + Number(get('starter-day').value);
fillOptions(get('starter-week'), starterWeeks.map((week, index) => [index, week.title]));
function speakLine(text) {
  if (voice) return;
  if (!window.speechSynthesis || typeof SpeechSynthesisUtterance === 'undefined') {
    get('starter-note').textContent = '这个浏览器不能朗读，请换一个浏览器。';
    return;
  }
  speechSynthesis.cancel();
  const line = new SpeechSynthesisUtterance(text);
  line.lang = 'en-GB';
  line.rate = 0.75;
  speechSynthesis.speak(line);
}
function renderStarter() {
  const week = starterWeeks[Number(get('starter-week').value)];
  const lesson = week.days[Number(get('starter-day').value)];
  get('starter-note').textContent = lesson ? '点「听」跟读，每句读10遍，再按「开始 AI 对练」。' : '本周检查：' + week.check + '。准备好就按「开始 AI 对练」，AI 老师听完会告诉你先改哪里。';
  get('starter-lines').replaceChildren(...(lesson ? lesson.lines : []).map(([en, zh]) => {
    const item = document.createElement('li');
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = '听';
    button.setAttribute('aria-label', '听 ' + en);
    button.onclick = () => speakLine(en);
    const text = document.createElement('span');
    text.lang = 'en';
    text.textContent = en;
    const meaning = document.createElement('small');
    meaning.textContent = zh;
    item.append(button, text, meaning);
    return item;
  }));
}
function renderStarterDays() {
  const days = starterWeeks[Number(get('starter-week').value)].days;
  get('starter-day').replaceChildren();
  fillOptions(get('starter-day'), [...days.map((day, index) => [index, '第' + '一二三四五六'[index] + '课 ' + day.title]), [6, '周日检查']]);
  renderStarter();
}
get('starter-week').onchange = () => { if (voice) stopVoice(); renderStarterDays(); };
get('starter-day').onchange = () => { if (voice) stopVoice(); renderStarter(); };
renderStarterDays();
const catName = { ...Object.fromEntries(vetCategories), exam: '學前考' };
for (const region of new Set(vetSchools.map(item => item.region))) {
  const group = document.createElement('optgroup');
  group.label = region;
  for (const item of vetSchools.filter(school => school.region === region)) group.append(new Option(item.name, item.id));
  get('vet-school').append(group);
}
fillOptions(get('vet-cat'), [['exam', '本校學前考練習'], ['general', '通用重點題'], ...vetCategories]);
const esc = text => String(text).replace(/[&<>"]/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[ch]));
function vetItems(school, cat) {
  const own = vetSchoolQuestions[school.id].map(([c, q, frame]) => ({ cat: c, q, frame }));
  if (cat === 'all') return own;
  if (cat === 'exam') return vetSchoolExams[school.id].flatMap(exam => vetExamQuestions[exam]).map(([q, frame]) => ({ cat: 'exam', q, frame }));
  if (cat === 'general') return vetStations.filter(item => school.focus.includes(item.cat));
  return [...own, ...vetStations].filter(item => item.cat === cat);
}
function renderVet() {
  const school = vetSchools.find(item => item.id === get('vet-school').value) || vetSchools[0];
  get('vet-format').textContent = '面試形式：' + school.format + '｜每站約 ' + school.minutes + ' 分鐘';
  const list = vetItems(school, get('vet-cat').value);
  get('vet-list').innerHTML = list.length ? list.map(item => `<li><span class="tag">${esc(catName[item.cat])}</span><span class="q" lang="en">${esc(item.q)}</span><details><summary>${item.follow ? '作答框架與追問' : '作答提示'}</summary><p>${esc(item.frame)}</p>${item.follow ? `<ul lang="en">${item.follow.map(f => `<li>${esc(f)}</li>`).join('')}</ul>` : ''}</details></li>`).join('') : '<li>此校公開資料未列指定學前考。</li>';
}
get('vet-school').onchange = renderVet;
get('vet-cat').onchange = renderVet;
renderVet();
let vetTick;
get('vet-timer').onclick = () => {
  clearInterval(vetTick);
  const school = vetSchools.find(item => item.id === get('vet-school').value) || vetSchools[0];
  let left = school.minutes * 60;
  const show = () => { get('vet-clock').textContent = left > 0 ? `剩餘 ${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}` : '時間到。'; };
  show();
  vetTick = setInterval(() => { left -= 1; show(); if (left <= 0) clearInterval(vetTick); }, 1000);
};
get('interview-mode').onchange = () => { get('language-field').hidden = get('interview-mode').value === 'scholarship'; };
window.addEventListener('pagehide', () => { stopVoice(); window.speechSynthesis?.cancel(); });

let recording;
let recordingUrl;
const recordButton = get('record-answer');
const recordingStatus = get('record-status');
const answerPlayback = get('answer-playback');
function closeRecording(discard = false) {
  const current = recording;
  if (!current) return;
  current.discard = discard;
  if (current.recorder?.state === 'recording') current.recorder.stop();
  current.stream?.getTracks().forEach(track => track.stop());
  clearTimeout(current.timer);
  recording = null;
  recordButton.textContent = '錄音自評';
}
recordButton.onclick = async () => {
  if (recording) {
    closeRecording();
    return;
  }
  if (voice || !navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
    recordingStatus.textContent = voice ? '請先結束即時通話。' : '此瀏覽器不支援錄音。';
    return;
  }
  const current = {};
  recording = current;
  recordButton.textContent = '取消錄音';
  try {
    current.stream = await navigator.mediaDevices.getUserMedia({audio:true});
    if (recording !== current) {
      current.stream.getTracks().forEach(track => track.stop());
      return;
    }
    const parts = [];
    const recorder = new MediaRecorder(current.stream);
    current.recorder = recorder;
    recorder.ondataavailable = event => { if (event.data.size) parts.push(event.data); };
    recorder.onstop = () => {
      if (current.discard || !parts.length) return;
      if (recordingUrl) URL.revokeObjectURL(recordingUrl);
      recordingUrl = URL.createObjectURL(new Blob(parts, {type:recorder.mimeType}));
      answerPlayback.src = recordingUrl;
      answerPlayback.hidden = false;
      recordingStatus.textContent = '可回放自評。錄音只留在目前頁面。';
    };
    recorder.start();
    current.timer = setTimeout(() => { if (recording === current) closeRecording(); }, 120000);
    recordButton.textContent = '停止錄音';
    recordingStatus.textContent = '正在錄音，最長兩分鐘。';
  } catch {
    if (recording === current) {
      closeRecording(true);
      recordingStatus.textContent = '無法使用麥克風，請檢查瀏覽器權限。';
    }
  }
};
window.addEventListener('pagehide', () => {
  closeRecording(true);
  if (recordingUrl) URL.revokeObjectURL(recordingUrl);
});

const questions = get('questions');
fillOptions(get('topic'), questionSets.map((set, index) => [index, set.title]));
let clock;
function resetClock() {
  clearInterval(clock);
  get('speaking-timer').textContent = '';
}
function renderQuestions() {
  resetClock();
  const part = get('part').value;
  get('prep-timer').hidden = get('answer-timer').hidden = part === '1' || part === '3';
  questions.replaceChildren();
  for (const [stage, question] of questionSets[Number(get('topic').value)].questions) {
    if (part !== 'all' && part !== stage) continue;
    const item = document.createElement('li');
    item.textContent = 'Part ' + stage + ' · ' + question;
    questions.append(item);
  }
}
function countdown(seconds, label) {
  resetClock();
  const end = Date.now() + seconds * 1000;
  const tick = () => {
    const remaining = Math.max(0, Math.ceil((end - Date.now()) / 1000));
    get('speaking-timer').textContent = remaining ? label + ' ' + remaining + ' 秒' : label + '時間到。';
    if (!remaining) clearInterval(clock);
  };
  tick();
  clock = setInterval(tick, 250);
}
get('prep-timer').onclick = () => countdown(60, '準備');
get('answer-timer').onclick = () => countdown(120, '作答');
get('topic').onchange = get('part').onchange = renderQuestions;
renderQuestions();

fillOptions(get('listening-topic'), listeningSets.map((set,index) => [index,set.title]));
let listened = false;
let playing = false;
const listening = () => listeningSets[Number(get('listening-topic').value)];
function renderListening() {
  window.speechSynthesis?.cancel();
  listened = playing = false;
  get('play-listening').disabled = false;
  get('mark-listening').disabled = false;
  get('transcript').hidden = true;
  get('transcript').open = false;
  get('listening-result').textContent = '';
  const children = listening().items.map(([question]) => {
    const label = document.createElement('label');
    const input = document.createElement('input');
    input.maxLength = 80;
    input.autocomplete = 'off';
    label.append(question, input);
    return label;
  });
  get('listening-items').replaceChildren(...children);
}
get('listening-topic').onchange = renderListening;
get('play-listening').onclick = () => {
  if (!window.speechSynthesis || typeof SpeechSynthesisUtterance === 'undefined') {
    get('listening-result').textContent = '此瀏覽器未提供英文朗讀功能。';
    return;
  }
  const script = listening();
  const voice = new SpeechSynthesisUtterance(script.transcript);
  voice.lang = 'en-GB';
  voice.rate = 0.93;
  const localVoice = speechSynthesis.getVoices().find(item => item.lang === 'en-GB');
  if (localVoice) voice.voice = localVoice;
  playing = true;
  get('play-listening').disabled = true;
  voice.onend = () => { if (listening() === script) { playing = false; listened = true; } };
  voice.onerror = () => {
    if (listening() !== script) return;
    playing = false;
    get('play-listening').disabled = false;
    get('listening-result').textContent = '音訊播放失敗，請重試。';
  };
  speechSynthesis.speak(voice);
};
const normalize = value => value.trim().toLowerCase().replace(/[.!]$/, '').replace(/\s+/g,' ');
const equivalents = { '6':'six', '48':'forty-eight', '2':'two', second:'2nd' };
get('listening-form').onsubmit = event => {
  event.preventDefault();
  if (playing || !listened) {
    get('listening-result').textContent = '請先聽完音訊。';
    return;
  }
  const current = listening();
  const inputs = [...event.currentTarget.querySelectorAll('input')];
  let points = 0;
  const results = current.items.map(([,expected], index) => {
    const value = normalize(inputs[index].value);
    const key = normalize(expected);
    const correct = value === key || value === equivalents[key];
    if (correct) points++;
    inputs[index].readOnly = true;
    return (index + 1) + '. ' + (correct ? '正確' : '答案：' + expected);
  });
  get('listening-result').textContent = points + ' / ' + inputs.length + ' 答對。' + results.join('　');
  get('mark-listening').disabled = true;
  get('transcript').querySelector('p').textContent = current.transcript;
  get('transcript').hidden = false;
};
renderListening();

const grammar = [
  ['The number of students ___ increased since 2020.', ['has','have','is'], 0, '主語是 The number，使用單數 has。'],
  ['If I had more time, I ___ volunteer.', ['will','would','have'], 1, '假設目前情況不同，用 If + 過去式，主句用 would。'],
  ['In 2025, the proportion ___ to 35%.', ['rise','has risen','rose'], 2, '2025 年是指定的過去時間，用簡單過去式 rose。'],
  ['The study ___ by a team of volunteers.', ['conducted','was conducted','has conducting'], 1, '研究是被執行的，用被動式 was conducted。'],
  ['Equipment ___ available in the library.', ['are','is','have'], 1, 'Equipment 是不可數名詞，使用單數 is。'],
  ['I know a researcher ___ work focuses on transport.', ['who','which','whose'], 2, 'whose work 表示「這位研究員的研究工作」。'],
];
grammar.forEach(([prompt, options, answer, explanation], index) => {
  const group = document.createElement('fieldset');
  const legend = document.createElement('legend');
  legend.textContent = prompt;
  legend.lang = 'en';
  group.append(legend);
  const feedback = document.createElement('p');
  feedback.setAttribute('role','status');
  options.forEach((option, choice) => {
    const label = document.createElement('label');
    const input = document.createElement('input');
    input.type = 'radio';
    input.name = 'grammar-' + index;
    input.onchange = () => {
      feedback.textContent = (choice === answer ? '正確。' : '正確答案是 ' + options[answer] + '。') + explanation;
    };
    label.append(input, ' ' + option);
    group.append(label);
  });
  group.append(feedback);
  get('grammar-items').append(group);
});

fillOptions(get('writing-task'), writingTasks.map(item => [item.id,item.title]));
get('writing-task').onchange = () => {
  get('writing-prompt').textContent = writingTasks.find(item => item.id === get('writing-task').value).prompt;
};
get('writing-task').onchange();
get('essay').oninput = () => {
  get('word-count').textContent = get('essay').value.trim().split(/\s+/).filter(Boolean).length + ' words';
};
get('writing-form').onsubmit = async event => {
  event.preventDefault();
  const button = event.currentTarget.querySelector('button');
  button.disabled = true;
  const feedback = get('writing-feedback');
  feedback.textContent = '正在批改…';
  try {
    const result = await request({ action:'writing', task:get('writing-task').value, answer:get('essay').value });
    feedback.textContent = result.feedback;
  } catch (error) {
    feedback.textContent = error.message;
  } finally {
    button.disabled = false;
  }
};

for (const tab of tabs) tab.onclick = () => {
  if (voice) stopVoice();
  if (recording) closeRecording(true);
  if (tab.dataset.panel !== 'listening' && playing) window.speechSynthesis?.cancel();
  for (const option of tabs) {
    const active = option === tab;
    if (active) option.setAttribute('aria-current','page');
    else option.removeAttribute('aria-current');
    get(option.dataset.panel).hidden = !active;
  }
  get('voice-controls').hidden = !['starter','speaking','interview','vet'].includes(tab.dataset.panel);
};

if (new URLSearchParams(location.search).get('tab') === 'starter') tabs.find(tab => tab.dataset.panel === 'starter').click();

try {
  const response = await fetch('/api/client-account', { cache:'no-store' });
  if (response.ok) {
    get('access').hidden = true;
    get('workspace').hidden = false;
  } else {
    get('access').textContent = [401,403].includes(response.status) ? '請返回客戶中心登入並完成電郵驗證。' : '目前無法確認帳戶，請稍後再試。';
  }
} catch {
  get('access').textContent = '目前無法確認帳戶，請稍後再試。';
}
