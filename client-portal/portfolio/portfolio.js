const API = '/api/client-portfolio/';
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const when = d => d ? new Date(d).toLocaleString('zh-Hant', { dateStyle: 'medium', timeStyle: 'short' }) : '';
let data = null, tab = 'topics', busy = false, images = [], queue = null;
// 草稿只留在本頁記憶體，切換頁籤不會丟失。
const draft = { field: '', level: '未定', language: '繁體中文', schools: '', interests: '', skills: '', tried: '', title: '', notes: '', concern: '', deadline: '', consent: false };

const notify = t => { $('notice').textContent = t; };
async function call(body, query = '') {
  const r = await fetch(API + query, { method: body ? 'POST' : 'GET', cache: 'no-store', headers: body ? { 'Content-Type': 'application/json' } : {}, body: body ? JSON.stringify(body) : undefined });
  let d = {}; try { d = await r.json(); } catch {}
  if (!r.ok) throw Object.assign(new Error(d.error || (r.status === 413 ? '圖片總大小超出上限，請減少張數。' : '服務暫時未能完成，請稍後再試。')), { status: r.status });
  return d;
}

const options = (list, v) => list.map(o => `<option ${o === v ? 'selected' : ''}>${esc(o)}</option>`).join('');
const area = (k, label, rows, max, ph = '') => `<label>${label}<textarea rows="${rows}" maxlength="${max}" data-k="${k}" placeholder="${esc(ph)}">${esc(draft[k])}</textarea></label>`;
const basics = () => `<div class="row"><label>作品方向<select data-k="field">${options(data.fields, draft.field)}</select></label>
  <label>申請階段<select data-k="level">${options(data.levels, draft.level)}</select></label>
  <label>回覆文字<select data-k="language">${options(['繁體中文', '簡體中文'], draft.language)}</select></label></div>
  <label>目標院校（選填）<input data-k="schools" maxlength="300" value="${esc(draft.schools)}"></label>`;
const consent = extra => `<label class="check"><input type="checkbox" data-k="consent" ${draft.consent ? 'checked' : ''}><span>我同意把以上內容${extra}交給 OpenAI 的接口分析，並由 OTC 保存供老師查看。請勿填寫證件號碼或他人私隱。記錄可隨時刪除。</span></label>`;
const ul = (a, t = 'ul') => a?.length ? `<${t}>${a.map(x => `<li>${esc(x)}</li>`).join('')}</${t}>` : '<p class="muted">未列出</p>';

const topicsHtml = r => `${r.topics.map((t, i) => `<article class="topic"><h3>${i + 1}. ${esc(t.title)}</h3><p class="q">${esc(t.question)}</p>
  <dl class="facts"><dt>跟你的關係</dt><dd>${esc(t.why)}</dd><dt>先查甚麼</dt><dd>${ul(t.research)}</dd><dt>第一天做</dt><dd>${esc(t.firstStep)}</dd><dt>適合媒材</dt><dd>${esc(t.media)}</dd><dt>小心</dt><dd>${esc(t.risk)}</dd></dl></article>`).join('')}<p class="note">${esc(r.choose)}</p>`;
const reviewHtml = r => `<h3>整體</h3><p>${esc(r.overview)}</p><h3>做得好的地方</h3>${ul(r.strengths)}
  <h3>先改這些</h3><ol>${r.issues.map(i => `<li><b>${esc(i.where)}</b>：${esc(i.problem)}<br>改法：${esc(i.action)}</li>`).join('')}</ol>
  <h3>排序取捨</h3><p>${esc(r.order)}</p><h3>還缺的過程</h3>${ul(r.missing)}<h3>接下來三步</h3>${ul(r.nextSteps, 'ol')}<h3>面試可能會問</h3>${ul(r.interviewQuestions)}`;
const thumbs = r => r.imageCount ? `<div class="thumbs">${Array.from({ length: r.imageCount }, (_, n) => { const u = `${API}?image=${encodeURIComponent(r.id)}&n=${n}`; return `<figure><a href="${u}" target="_blank" rel="noopener"><img loading="lazy" src="${u}" alt="作品圖 ${n + 1}"></a>${n + 1}</figure>`; }).join('')}</div>` : '';
const states = { processing: ['分析中', ''], ready: ['等老師覆核', ''], published: ['已發布', 'ok'], failed: ['未完成', 'bad'] };
const badge = r => r.kind === 'topics' && r.status === 'published' ? '' : `<span class="badge ${states[r.status]?.[1] || ''}">${states[r.status]?.[0] || esc(r.status)}</span>`;

function mine(kind) {
  const rows = data.items.filter(r => r.kind === kind);
  if (!rows.length) return '';
  return `<section><h2>${kind === 'topics' ? '我的選題' : '我的點評'}</h2>${rows.map((r, i) => `<div class="item"><b>${esc(r.input?.title || r.input?.field)}</b> · ${when(r.createdAt)}${badge(r)}
    ${r.teacherNote ? `<p class="note">${esc(r.teacherNote)}</p>` : ''}
    ${r.status === 'ready' ? '<p class="muted">老師看過後會在這裡發布意見。</p>' : ''}
    ${r.result || r.imageCount ? `<details ${i === 0 && kind === 'topics' ? 'open' : ''}><summary>查看內容</summary>${thumbs(r)}${r.result ? (kind === 'topics' ? topicsHtml(r.result) : '<p class="muted">以下為系統初評，已由老師看過。</p>' + reviewHtml(r.result)) : ''}</details>` : ''}
    ${r.status === 'processing' ? '' : `<div class="actions"><button type="button" data-del="${esc(r.id)}">刪除</button></div>`}</div>`).join('')}</section>`;
}

function render() {
  const tabs = [['topics', '選題助手'], ['review', '作品點評'], ...(data.admin ? [['teacher', '老師後台']] : [])];
  $('tabs').innerHTML = tabs.map(([k, n]) => `<button type="button" data-tab="${k}" ${k === tab ? 'aria-current="page"' : ''}>${n}</button>`).join('');
  const left = data.remaining;
  if (tab === 'topics') $('stage').innerHTML = `<section><h2>選題助手</h2><p>不用想得很深刻。寫最近讓你煩、讓你好奇、常跟朋友吐槽的事，會得到 5 個可以動手的方向。</p>${basics()}
    ${area('interests', '最近在意的事、經歷或興趣', 5, 2000, '例如：兼職整理展覽作品，發現觀眾只看標籤不看畫……')}
    ${area('skills', '會用的媒材或軟件（選填）', 2, 500)}${area('tried', '想過但放棄的題目（選填）', 2, 800)}${consent('')}
    <div class="actions"><button type="button" class="primary" data-send="topics" ${busy || !left.topics ? 'disabled' : ''}>給我選題</button></div><p class="muted">今天還可以用 ${left.topics} 次。</p></section>${mine('topics')}`;
  if (tab === 'review') $('stage').innerHTML = `<section><h2>作品點評</h2><p>一次提交一個項目，最多 ${data.maxImages} 張圖，草圖和過程頁也可以。系統先做初評，老師看過後才發布給你。</p>${basics()}
    <div class="row"><label>項目名稱<input data-k="title" maxlength="100" value="${esc(draft.title)}"></label><label>最近截止日（選填）<input type="date" data-k="deadline" value="${esc(draft.deadline)}"></label></div>
    ${area('notes', '這個項目想講甚麼、你做了哪些步驟', 5, 3000)}${area('concern', '最想老師看哪裡（選填）', 2, 800)}
    <label>作品圖片<input type="file" id="files" accept="image/*" multiple></label>
    <div class="thumbs">${images.map((m, i) => `<figure><img src="${m.url}" alt="作品圖 ${i + 1}">${i + 1}<br><button type="button" data-drop="${i}" aria-label="移除作品圖 ${i + 1}">移除</button></figure>`).join('')}</div>${consent('和圖片')}
    <div class="actions"><button type="button" class="primary" data-send="review" ${busy || !left.reviews ? 'disabled' : ''}>提交點評</button></div><p class="muted">還可以提交 ${left.reviews} 次。</p></section>${mine('review')}`;
  if (tab === 'teacher') teacher();
}

function teacher() {
  if (!queue) { $('stage').innerHTML = '<section><p>載入中…</p></section>'; return; }
  $('stage').innerHTML = `<section><h2>老師後台</h2><p class="muted">點評要按「發布給客戶」後客戶才看得到。選題結果客戶即時可見。</p><button type="button" id="reload">重新載入</button>
    ${queue.map(r => `<div class="item"><b>${esc(r.name || '未填姓名')}</b> · ${esc(r.email)} · ${r.kind === 'topics' ? '選題' : '點評'} · ${when(r.createdAt)}${badge(r)}
      <dl class="facts"><dt>方向</dt><dd>${esc(r.input?.field)} · ${esc(r.input?.level)}</dd>${[['schools', '目標院校'], ['title', '項目'], ['deadline', '截止日'], ['notes', '說明'], ['concern', '想問'], ['interests', '經歷興趣'], ['skills', '媒材'], ['tried', '放棄題目']].filter(([k]) => r.input?.[k]).map(([k, n]) => `<dt>${n}</dt><dd>${esc(r.input[k])}</dd>`).join('')}</dl>
      ${thumbs(r)}${r.error ? `<p class="notice-line">${esc(r.error)}</p>` : ''}
      ${r.result ? `<details><summary>${r.kind === 'topics' ? '查看選題' : '查看系統初評'}</summary>${r.kind === 'topics' ? topicsHtml(r.result) : reviewHtml(r.result)}</details>` : ''}
      ${r.kind === 'review' && r.status !== 'processing' ? `<label>老師意見<textarea rows="4" maxlength="4000" id="note-${esc(r.id)}">${esc(r.teacherNote)}</textarea></label>
        ${r.result ? `<label class="check"><input type="checkbox" id="share-${esc(r.id)}" ${r.shareAi ? 'checked' : ''}><span>連同系統初評一起發布</span></label>` : ''}
        <div class="actions"><button type="button" class="primary" data-publish="${esc(r.id)}">${r.status === 'published' ? '更新並重新發布' : '發布給客戶'}</button></div>` : ''}</div>`).join('') || '<p>暫時沒有記錄。</p>'}</section>`;
}
async function loadQueue() { queue = null; teacher(); try { queue = (await call(null, '?queue=1')).items; if (tab === 'teacher') teacher(); } catch (e) { notify(e.message); } }

// 在瀏覽器先縮圖並轉成 JPEG，順帶移除拍攝位置等資料。
async function shrink(file) {
  const url = URL.createObjectURL(file), img = new Image();
  try {
    img.src = url; await img.decode();
    let side = 1400, q = .8, blob;
    for (let n = 0; n < 6; n++) {
      const k = Math.min(1, side / Math.max(img.naturalWidth, img.naturalHeight)), c = document.createElement('canvas');
      c.width = Math.max(1, Math.round(img.naturalWidth * k)); c.height = Math.max(1, Math.round(img.naturalHeight * k));
      const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(img, 0, 0, c.width, c.height);
      blob = await new Promise(ok => c.toBlob(ok, 'image/jpeg', q));
      if (blob && blob.size < 470000) break;
      side *= .85; q = Math.max(.6, q - .05);
    }
    if (!blob) throw new Error();
    return { blob, url: URL.createObjectURL(blob) };
  } finally { URL.revokeObjectURL(url); }
}
const base64 = blob => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(String(r.result).split(',')[1]); r.onerror = no; r.readAsDataURL(blob); });

async function addFiles(files) {
  const room = data.maxImages - images.length; let bad = 0;
  for (const f of files.slice(0, room)) { try { images.push(await shrink(f)); } catch { bad++; } }
  notify(bad ? `${bad} 張圖讀取不到，請改用 JPG 或 PNG。` : files.length > room ? `最多 ${data.maxImages} 張，其餘沒有加入。` : '');
  render();
}
async function send(action) {
  if (busy) return;
  if (!draft.consent) { notify('請先勾選同意，再提交。'); return; }
  if (action === 'review' && !images.length) { notify('請至少上傳一張作品圖。'); return; }
  busy = true; render(); notify(action === 'topics' ? '正在想題目，約半分鐘，請不要關閉頁面…' : '正在提交，約一分鐘，請不要關閉頁面…');
  try {
    await call({ ...draft, action, ...(action === 'review' ? { images: await Promise.all(images.map(i => base64(i.blob))) } : {}) });
    if (action === 'review') { images.forEach(i => URL.revokeObjectURL(i.url)); images = []; Object.assign(draft, { title: '', notes: '', concern: '' }); }
    data = await call(); notify(action === 'topics' ? '選題已列在下方「我的選題」。' : '已提交。老師看過後會在下方「我的點評」發布。');
  } catch (e) { notify(e.message); }
  busy = false; render();
}

document.addEventListener('input', e => { const k = e.target.dataset?.k; if (k) draft[k] = e.target.type === 'checkbox' ? e.target.checked : e.target.value; });
document.addEventListener('change', e => { if (e.target.id === 'files') addFiles([...e.target.files]); });
document.addEventListener('click', async e => {
  const t = e.target.closest('button'); if (!t) return;
  if (t.dataset.tab) { tab = t.dataset.tab; notify(''); render(); if (tab === 'teacher') loadQueue(); }
  if (t.dataset.send) send(t.dataset.send);
  if (t.dataset.drop) { URL.revokeObjectURL(images.splice(Number(t.dataset.drop), 1)[0].url); render(); }
  if (t.id === 'reload') loadQueue();
  if (t.dataset.del) {
    if (!t.dataset.sure) { t.dataset.sure = '1'; t.textContent = '確定刪除，不能恢復'; return; }
    try { await call({ action: 'delete', id: t.dataset.del }); data = await call(); notify('已刪除。'); render(); } catch (x) { notify(x.message); }
  }
  if (t.dataset.publish) {
    const id = t.dataset.publish; t.disabled = true;
    try { await call({ action: 'publish', id, note: $('note-' + id).value, shareAi: $('share-' + id)?.checked ?? false }); notify('已發布給客戶。'); await loadQueue(); data = await call(); }
    catch (x) { notify(x.message); t.disabled = false; }
  }
});

try {
  data = await call(); draft.field = data.fields[0];
  $('access').hidden = true; $('workspace').hidden = false; render();
} catch (e) {
  $('access').innerHTML = [401, 403].includes(e.status) ? '請先<a href="/client-portal/">登入 OTC 客戶中心</a>（新用戶先註冊並完成電郵驗證），再回到本頁。' : esc(e.message);
}
