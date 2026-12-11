import { listening, reading, speaking, writing, wordCount } from '/apps/english-four-skills-check/content.js';

const API = '/api/client-diagnostic';
const AUDIO = '/apps/english-four-skills-check/audio/';
const KEY = 'otc-portal-english-check-v1';
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const names = ['開始', '聽力', '閱讀', '口語', '寫作', '提交'];
const fresh = () => ({ step: 0, listening: {}, reading: {}, writing: ['', ''], notes: '' });
let state = fresh();
try { const s = JSON.parse(localStorage.getItem(KEY) || 'null'); if (s && s.listening && s.reading) state = { ...fresh(), ...s }; } catch {}
const recordings = [null, null];
let recorder = null, stream = null, active = -1, tick = null, remaining = 2;

function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {} }
function notify(t) { $('notice').textContent = t; }
async function call(method, body, query = '') {
  const r = await fetch(API + query, { method, cache: 'no-store', headers: body ? { 'Content-Type': 'application/json' } : {}, body: body ? JSON.stringify(body) : undefined });
  let d = {}; try { d = await r.json(); } catch {}
  if (!r.ok) throw Object.assign(new Error(d.error || '服務暫時未能完成，請稍後再試。'), { status: r.status });
  return d;
}

function go(n) {
  if (active !== -1) { notify('請先停止錄音。'); return; }
  state.step = n; save(); render(); window.scrollTo(0, 0);
}
const nav = n => `<div class="actions">${n > 0 ? `<button type="button" data-go="${n - 1}">← 上一步</button>` : ''}${n < 5 ? `<button type="button" class="primary" data-go="${n + 1}">下一步 →</button>` : ''}</div>`;

function quiz(groups, skill) {
  return groups.map((g, i) => `<section><h2>${i + 1}. ${esc(g.title)}</h2>${skill === 'listening'
    ? `<audio controls preload="none" src="${AUDIO}listening-${i + 1}.mp3"></audio><p class="muted">先完整聽一遍再作答，可重播。</p>`
    : `<div class="passage" lang="en">${esc(g.text)}</div>`}
    ${g.questions.map((q, j) => `<fieldset><legend lang="en">${i * 4 + j + 1}. ${esc(q[0])}</legend>${q[1].map((o, k) => `<label><input type="radio" name="${skill}-${i}-${j}" data-skill="${skill}" data-q="${i}-${j}" value="${k}" ${state[skill][`${i}-${j}`] === k ? 'checked' : ''}><span lang="en">${esc(o)}</span></label>`).join('')}</fieldset>`).join('')}</section>`).join('');
}

function render() {
  $('steps').innerHTML = names.map((n, i) => `<button type="button" data-go="${i}" ${i === state.step ? 'aria-current="page"' : ''}>${i + 1}. ${n}</button>`).join('');
  let h = '';
  if (state.step === 0) h = `<section><h2>開始前</h2>
    <ul><li><b>聽力</b>：3 段錄音，12 題，約 8 分鐘</li><li><b>閱讀</b>：3 篇短文，12 題，約 8 分鐘</li><li><b>口語</b>：2 題，直接在網頁錄音，各 1.5–2 分鐘</li><li><b>寫作</b>：短電郵 + 意見段落，約 15 分鐘</li></ul>
    <p>請獨立完成，不查字典、不用翻譯或 AI；不會的可以留空。作答會自動保存在這個瀏覽器，可以分幾次做完。</p>
    <p class="muted">口語錄音只保存在目前這個頁面，錄完請接着把整份提交，不要重新整理。用電腦或手機都可以，需要允許麥克風。</p>
    <p class="muted">提交後系統會先做初步分析，老師看過後才發布報告給你，一般 1–2 個工作天。</p>
    <p class="muted">你還可以提交 ${remaining} 次。</p>
    <div class="actions"><button type="button" class="primary" data-go="1">開始 / 繼續</button></div></section>`;
  if (state.step === 1) h = `<p>12 題。聽完選答案，不會的留空。</p>${quiz(listening, 'listening')}${nav(1)}`;
  if (state.step === 2) h = `<p>12 題，不要查字典。</p>${quiz(reading, 'reading')}${nav(2)}`;
  if (state.step === 3) h = speaking.map((s, i) => `<section><h2>口語 ${i + 1}：${esc(s.title)}</h2><p lang="en">${esc(s.prompt)}</p><p class="muted">${esc(s.help)} 先準備 30 秒，再用英文回答約 ${s.seconds} 秒。</p>
    <div class="actions"><button type="button" data-rec="${i}">${recordings[i] ? '重新錄音' : '開始錄音'}</button><button type="button" data-stop="${i}" ${active === i ? '' : 'disabled'}>停止</button><label class="muted">或上傳手機錄音<input type="file" accept="audio/*" data-file="${i}"></label></div>
    <p class="rec" id="rec-${i}">${active === i ? '錄音中…' : recordings[i] ? '已錄好 ✓' : '未錄音'}</p>${recordings[i] ? `<audio controls src="${recordings[i].url}"></audio>` : ''}</section>`).join('') + nav(3);
  if (state.step === 4) h = writing.map((w, i) => `<section><h2>寫作 ${i + 1}：${esc(w.title)}</h2><p lang="en">${esc(w.prompt)}</p><p class="muted">${esc(w.help)} 建議 ${w.min}–${w.max} 字，約 ${w.minutes} 分鐘。</p>
    <textarea rows="${i ? 12 : 7}" lang="en" spellcheck="false" data-w="${i}">${esc(state.writing[i])}</textarea><p class="count" id="wc-${i}">${wordCount(state.writing[i])} 字</p></section>`).join('') + nav(4);
  if (state.step === 5) {
    const done = k => Object.keys(state[k]).length;
    h = `<section><h2>檢查並提交</h2><ul>
      <li>聽力：已答 ${done('listening')} / 12</li><li>閱讀：已答 ${done('reading')} / 12</li>
      <li>口語：${recordings.filter(Boolean).length} / 2 段錄音${recordings.some(r => !r) ? '（未錄的不會分析口語）' : ''}</li>
      <li>寫作：${state.writing.map(t => wordCount(t) + ' 字').join('、')}</li></ul>
      <label>想讓老師知道的情況（選填）：考雅思的目的、目標分數、以前的成績等<textarea rows="3" id="notes">${esc(state.notes)}</textarea></label>
      <div class="actions"><button type="button" data-go="4">← 上一步</button><button type="button" class="primary" id="submit" ${remaining ? '' : 'disabled'}>提交摸底</button></div>
      <p class="muted">提交後分析約需 1–3 分鐘，請不要關閉頁面。</p></section>`;
  }
  $('stage').innerHTML = h;
}

document.addEventListener('click', e => {
  const t = e.target.closest('button'); if (!t) return;
  if (t.dataset.go) go(Number(t.dataset.go));
  if (t.dataset.rec) startRec(Number(t.dataset.rec));
  if (t.dataset.stop) recorder?.state === 'recording' && recorder.stop();
  if (t.id === 'submit') submit();
  if (t.dataset.publish) publish(t.dataset.publish);
  if (t.id === 'reload-queue') loadQueue();
});
document.addEventListener('change', e => {
  const t = e.target;
  if (t.dataset.skill) { state[t.dataset.skill][t.dataset.q] = Number(t.value); save(); }
  if (t.dataset.file && t.files[0]) {
    const f = t.files[0], i = Number(t.dataset.file);
    if (f.size > 1.5 * 1024 * 1024) { notify('檔案太大（上限約 1.5 MB），請錄短一點或直接在網頁錄音。'); return; }
    const ext = (f.name.match(/\.(mp3|mp4|m4a|wav|webm|ogg)$/i) || [, 'm4a'])[1];
    setRec(i, f, ext);
  }
});
document.addEventListener('input', e => {
  const t = e.target;
  if (t.dataset.w) { state.writing[t.dataset.w] = t.value; $('wc-' + t.dataset.w).textContent = wordCount(t.value) + ' 字'; save(); }
  if (t.id === 'notes') { state.notes = t.value; save(); }
});

function setRec(i, blob, ext) {
  if (recordings[i]) URL.revokeObjectURL(recordings[i].url);
  recordings[i] = { blob, ext, url: URL.createObjectURL(blob) };
  render();
}
async function startRec(i) {
  if (active !== -1) return;
  if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) { notify('這個瀏覽器不能錄音，請改用上傳手機錄音。'); return; }
  try {
    stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
    const type = ['audio/webm;codecs=opus', 'audio/ogg;codecs=opus', 'audio/mp4'].find(m => MediaRecorder.isTypeSupported?.(m)) || '';
    recorder = new MediaRecorder(stream, type ? { mimeType: type, audioBitsPerSecond: 32000 } : { audioBitsPerSecond: 32000 });
    const chunks = [], limit = speaking[i].seconds + 60; let sec = 0;
    recorder.ondataavailable = ev => ev.data.size && chunks.push(ev.data);
    recorder.onstop = () => {
      clearInterval(tick); stream.getTracks().forEach(x => x.stop()); active = -1;
      const mime = recorder.mimeType || type || 'audio/webm';
      setRec(i, new Blob(chunks, { type: mime }), mime.includes('ogg') ? 'ogg' : mime.includes('mp4') ? 'm4a' : 'webm');
    };
    recorder.start(); active = i; notify(''); render();
    tick = setInterval(() => { sec++; const el = $('rec-' + i); if (el) el.textContent = `錄音中… ${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`; if (sec >= limit) recorder.stop(); }, 1000);
  } catch { active = -1; notify('無法使用麥克風，請在瀏覽器允許麥克風，或改用上傳手機錄音。'); render(); }
}
const toBase64 = blob => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(String(r.result).split(',')[1] || ''); r.onerror = no; r.readAsDataURL(blob); });

async function submit() {
  const btn = $('submit'); btn.disabled = true; notify('正在提交和分析，約 1–3 分鐘，請不要關閉頁面…');
  try {
    const audio = await Promise.all(recordings.map(async (r, i) => r ? { name: `speaking-${i + 1}.${r.ext}`, data: await toBase64(r.blob) } : null));
    await call('POST', { action: 'submit', listening: state.listening, reading: state.reading, writing: state.writing, notes: state.notes, audio });
    localStorage.removeItem(KEY); state = fresh(); recordings.fill(null);
    notify('已提交。老師看過後會發布報告，屆時在本頁上方「我的摸底」查看，我們也會電郵通知你。');
    await loadMine(); render();
  } catch (e) { notify(e.message); btn.disabled = false; }
}

const statusText = { processing: ['分析中', ''], ready: ['等老師覆核', ''], published: ['報告已發布', 'ok'], failed: ['分析未完成', 'bad'] };
const badge = s => `<span class="badge ${statusText[s]?.[1] || ''}">${statusText[s]?.[0] || s}</span>`;
const when = d => d ? new Date(d).toLocaleString('zh-Hant', { dateStyle: 'medium', timeStyle: 'short' }) : '';
function frame(html) { const f = document.createElement('iframe'); f.className = 'report'; f.title = '診斷報告'; f.srcdoc = html; return f; }

async function loadMine() {
  const d = await call('GET');
  remaining = d.remaining ?? remaining;
  $('history').hidden = !d.items.length;
  const box = $('history-list'); box.innerHTML = '';
  for (const r of d.items) {
    const el = document.createElement('div'); el.className = 'item';
    el.innerHTML = `<b>${when(r.createdAt)}</b>${badge(r.status)}${r.teacherNote ? `<p class="note">${esc(r.teacherNote)}</p>` : ''}`;
    if (r.reportHtml) { const det = document.createElement('details'); det.innerHTML = '<summary>查看診斷報告</summary>'; det.append(frame(r.reportHtml)); el.append(det); }
    box.append(el);
  }
  return d;
}

async function loadQueue() {
  const q = $('queue'); q.textContent = '載入中…';
  try {
    const d = await call('GET', null, '?queue=1'); q.innerHTML = '';
    if (!d.items.length) q.textContent = '暫時沒有摸底記錄。';
    for (const r of d.items) {
      const e = r.estimate, el = document.createElement('div'); el.className = 'item';
      el.innerHTML = `<b>${esc(r.name || '未填姓名')}</b> · ${esc(r.email)} · ${when(r.createdAt)}${badge(r.status)}
        ${r.scores ? `<p class="muted">聽力 ${r.scores.listening.correct}/12（答 ${r.scores.listening.answered}）· 閱讀 ${r.scores.reading.correct}/12（答 ${r.scores.reading.answered}）</p>` : ''}
        ${r.error ? `<p class="notice-line">${esc(r.error)}</p>` : ''}
        ${e ? `<div class="est"><b>內部估分（只給老師看，可信度：${esc(e.confidence)}）</b><dl><div><dt>總分</dt><dd>${esc(e.overall)}</dd></div><div><dt>聽力</dt><dd>${esc(e.listening)}</dd></div><div><dt>閱讀</dt><dd>${esc(e.reading)}</dd></div><div><dt>寫作</dt><dd>${esc(e.writing)}</dd></div><div><dt>口語</dt><dd>${esc(e.speaking)}</dd></div></dl><p>${esc(e.rationale)}</p><p><b>建議起點：</b>${esc(e.track)}</p>${e.caveats.length ? `<p class="muted">${e.caveats.map(esc).join('；')}</p>` : ''}</div>` : ''}`;
      if (r.reportHtml) {
        const det = document.createElement('details'); det.innerHTML = '<summary>查看系統診斷報告（客戶會看到這份）</summary>'; det.append(frame(r.reportHtml)); el.append(det);
        const form = document.createElement('div');
        form.innerHTML = `<label>給客戶的話（發布後客戶會看到，例如分班、每天課表、報價）<textarea rows="4" id="note-${r.id}">${esc(r.teacherNote)}</textarea></label><div class="actions"><button type="button" class="primary" data-publish="${r.id}">${r.status === 'published' ? '更新並重新發布' : '發布給客戶'}</button></div>`;
        el.append(form);
      }
      q.append(el);
    }
  } catch (err) { q.textContent = err.message; }
}
async function publish(id) {
  try { await call('POST', { action: 'publish', id, note: $('note-' + id).value }); await loadQueue(); }
  catch (e) { alertBox(e.message); }
}
function alertBox(t) { $('queue').insertAdjacentHTML('afterbegin', `<p class="notice-line">${esc(t)}</p>`); }

window.addEventListener('beforeunload', e => { if (active !== -1 || recordings.some(Boolean)) { e.preventDefault(); e.returnValue = ''; } });

try {
  const d = await loadMine();
  $('access').hidden = true; $('workspace').hidden = false; render();
  if (d.admin) { $('teacher').hidden = false; loadQueue(); }
} catch (e) {
  $('access').innerHTML = [401, 403].includes(e.status)
    ? '請先<a href="/client-portal/">登入 OTC 客戶中心</a>（新用戶先註冊並完成電郵驗證），再回到本頁。'
    : esc(e.message);
}
