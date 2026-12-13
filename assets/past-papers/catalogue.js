(() => {
  const modulesSelect = document.getElementById('archive-module');
  if (!modulesSelect) return;

  const main = document.querySelector('.archive-main');
  const query = document.getElementById('archive-query');
  const institution = document.getElementById('archive-institution');
  const field = document.getElementById('archive-field');
  const sourceKind = document.getElementById('archive-kind');
  const linkCount = document.getElementById('archive-link-count');
  const topicsSelect = document.getElementById('archive-topic');
  const bilingual = document.getElementById('archive-bilingual');
  const allButton = document.getElementById('archive-all');
  const savedButton = document.getElementById('archive-saved');
  const savedCount = document.getElementById('archive-saved-count');
  const storageNote = document.getElementById('archive-storage-note');
  const status = document.getElementById('archive-status');
  const questionList = document.getElementById('archive-questions');
  const sourceList = document.getElementById('archive-sources');
  const storageKey = 'otc-study-question-bookmarks-v1';
  const difficulties = { foundation: '基礎', applied: '應用' };
  let savedOnly = false;
  let canPersist = true;
  const bookmarks = new Set();

  try {
    const data = JSON.parse(localStorage.getItem(storageKey) || '[]');
    if (Array.isArray(data)) data.filter(id => typeof id === 'string').forEach(id => bookmarks.add(id));
  } catch {
    canPersist = false;
  }

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function note(english, chinese, className = '') {
    const block = element('div', 'archive-note ' + className);
    if (english) {
      const paragraph = element('p', '', english);
      paragraph.lang = 'en';
      block.append(paragraph);
    }
    if (chinese) {
      const paragraph = element('p', '', chinese);
      paragraph.lang = 'zh-Hant';
      block.append(paragraph);
    }
    return block;
  }

  function button(text) {
    const node = element('button', '', text);
    node.type = 'button';
    return node;
  }

  function addOption(select, value, label) {
    const option = element('option', '', label);
    option.value = value;
    select.append(option);
  }

  function safeSourceLink(value) {
    try {
      const url = new URL(value);
      return url.protocol === 'https:' && !url.username && !url.password ? url.href : '';
    } catch {
      return '';
    }
  }

  function searchText(value) {
    return String(value ?? '').normalize('NFKC').toLowerCase().replaceAll('恒', '恆').trim();
  }

  function appendNoteSection(wrapper, heading, english, chinese) {
    if (!english && !chinese) return;
    wrapper.append(element('h4', '', heading), note(english, chinese));
  }

  function parsePracticeValue(raw, unit) {
    let value = raw.normalize('NFKC').trim().replaceAll('−', '-').replace(/\s+/g, '');
    const accountingNegative = /^\(.+\)$/.test(value);
    if (accountingNegative) value = value.slice(1, -1);
    if (unit === 'HK$') value = value.replace(/^([+-]?)(?:HK)?\$/i, '$1');
    if (unit === '%') value = value.replace(/%$/, '');
    if (unit === 'ways') value = value.replace(/(?:ways?|種)$/i, '');
    if (unit === 'x') value = value.replace(/[x×]$/i, '');
    if (!/^[+-]?(?:(?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d*)?|\.\d+)$/.test(value)) return NaN;
    if (accountingNegative && /^[+-]/.test(value)) return NaN;
    return Number(value.replaceAll(',', '')) * (accountingNegative ? -1 : 1);
  }

  function makePractice(practice, id) {
    if (!practice || !Number.isFinite(practice.value) || ![0, 2].includes(practice.decimals)
      || !['HK$', '%', 'x', 'ways'].includes(practice.unit)) return null;

    const form = element('form', 'archive-practice');
    const heading = element('p', 'archive-practice-heading', '學生試答');
    const label = element('label', 'archive-practice-label');
    const hint = (practice.unit === 'ways' ? 'ways（種）' : practice.unit) + ' · ' + (practice.decimals === 0 ? '整數' : '小數點後兩位');
    const unitNote = element('span', 'archive-units', hint + (practice.unit === '%' ? '（如 5% 輸入 5）' : ''));
    const input = document.createElement('input');
    input.type = 'text';
    input.inputMode = practice.value < 0 ? 'text' : 'decimal';
    input.autocomplete = 'off';
    input.maxLength = 42;
    input.id = 'archive-practice-' + id;
    label.htmlFor = input.id;
    const english = element('span', '', practice.label_en);
    english.lang = 'en';
    const chinese = element('span', '', practice.label_zh);
    chinese.lang = 'zh-Hant';
    label.append(english, chinese, unitNote);
    const submit = button('核對答案');
    submit.type = 'submit';
    const controls = element('div', 'archive-practice-controls');
    controls.append(input, submit);
    const feedback = element('p', 'archive-practice-feedback');
    feedback.id = input.id + '-status';
    feedback.setAttribute('role', 'status');
    input.setAttribute('aria-describedby', feedback.id);
    const formatter = new Intl.NumberFormat('en-HK', {
      minimumFractionDigits: practice.decimals,
      maximumFractionDigits: practice.decimals,
      useGrouping: false
    });
    const format = value => formatter.format(value).replace(/^-0(?=\.0+$|$)/, '0');

    input.addEventListener('input', () => {
      feedback.textContent = '';
      delete feedback.dataset.result;
    });
    form.addEventListener('submit', event => {
      event.preventDefault();
      const attempted = parsePracticeValue(input.value, practice.unit);
      if (!Number.isFinite(attempted)) {
        feedback.dataset.result = 'retry';
        feedback.textContent = '請按標示的單位輸入數字，可使用千位逗號。';
        input.focus();
        return;
      }
      const correct = format(attempted) === format(practice.value);
      feedback.dataset.result = correct ? 'correct' : 'retry';
      feedback.textContent = correct
        ? '正確。可展開下方步驟核對做法。'
        : '再試一次，請檢查正負號、單位及四捨五入。';
    });
    form.append(heading, label, controls, feedback);
    return form;
  }

  function makeSolution(item) {
    const details = element('details', 'archive-solution');
    details.append(element('summary', '', '查看解題步驟'));
    appendNoteSection(details, '解題方法', item.method_en, item.method_zh);

    const steps = Array.isArray(item.steps) ? item.steps : [];
    const stepList = element('ol', 'archive-step-list');
    for (const step of steps) {
      if (!step?.en && !step?.zh) continue;
      const row = element('li');
      row.hidden = true;
      row.append(note(step.en, step.zh));
      stepList.append(row);
    }

    const final = element('div', 'archive-final');
    appendNoteSection(final, '答案', item.answer_en, item.answer_zh);
    appendNoteSection(final, '常見錯誤', item.error_en, item.error_zh);
    appendNoteSection(final, '自我檢查', item.check_en, item.check_zh);
    const rows = Array.from(stepList.children);
    if (rows.length === 0) {
      details.append(final);
      return details;
    }

    const reveal = button('顯示第一步');
    let revealed = 0;
    final.hidden = true;
    reveal.addEventListener('click', () => {
      if (revealed === rows.length) {
        rows.forEach(row => { row.hidden = true; });
        revealed = 0;
        final.hidden = true;
        reveal.textContent = '顯示第一步';
        return;
      }
      rows[revealed].hidden = false;
      revealed++;
      final.hidden = revealed < rows.length;
      reveal.textContent = final.hidden
        ? '下一步（' + revealed + '/' + rows.length + '）'
        : '收起步驟與答案';
    });
    details.append(stepList, final, reveal);
    return details;
  }

  function makeQuestion(item, module, refresh) {
    const card = element('article', 'archive-question');
    const metadata = [module?.institution_zh, module?.module_code, module?.field_zh, difficulties[item.difficulty]].filter(Boolean).join(' · ');
    const head = element('div', 'archive-card-head');
    const bookmark = button('加入清單');
    bookmark.className = 'archive-bookmark';
    bookmark.setAttribute('aria-label', (item.topic_zh || item.topic_en) + '，溫習清單');
    const id = String(item.id);
    card.id = 'q-' + id;

    function updateBookmark() {
      const selected = bookmarks.has(id);
      bookmark.textContent = selected ? '已加入清單' : '加入清單';
      bookmark.setAttribute('aria-pressed', String(selected));
    }

    updateBookmark();
    bookmark.addEventListener('click', () => {
      if (bookmarks.has(id)) bookmarks.delete(id);
      else bookmarks.add(id);
      if (canPersist) {
        try {
          localStorage.setItem(storageKey, JSON.stringify([...bookmarks]));
        } catch {
          canPersist = false;
        }
      }
      updateBookmark();
      refresh();
      if (card.hidden) savedButton.focus();
    });

    head.append(element('span', 'archive-meta', metadata), bookmark);
    const title = element('h3');
    const english = element('span', 'archive-topic-en', item.topic_en);
    english.lang = 'en';
    const chinese = element('span', 'archive-topic-zh', item.topic_zh);
    chinese.lang = 'zh-Hant';
    title.append(english, chinese);
    card.append(head, title, note(item.question_en, item.question_zh, 'archive-question-text'));
    const practice = makePractice(item.practice, id);
    if (practice) card.append(practice);
    card.append(makeSolution(item));
    return card;
  }

  function sourceType(value) {
    const type = searchText(value).replace(/[- ]/g, '_');
    if (/timetable|schedule|時間表/.test(type)) return '考試時間表';
    if (/brochure|module_info|programme_info|科目資料/.test(type)) return '科目資料';
    if (/outline|syllabus|大綱/.test(type)) return '課程大綱';
    if (type === 'availability_guidance') return '舊卷查閱指引';
    if (/^(paper|past_paper|exam_paper|midterm_paper|final_paper|原卷|試卷)$/.test(type)) return '試卷';
    return '官方資料';
  }

  function sourceMetadata(source, module) {
    const year = /^\d{4}$/.test(String(source.academic_year_start))
      ? source.academic_year_start + '/' + String(Number(source.academic_year_start) + 1).slice(-2) + ' 學年'
      : '';
    const terms = { '1': '第 1 學期', '2': '第 2 學期', semester_1: '第 1 學期', semester_2: '第 2 學期', summer: '暑期' };
    const term = terms[searchText(source.term)] || source.term || '';
    const date = source.exam_date ? '考試日 ' + source.exam_date : '';
    const type = sourceType(source.document_type);
    return [module?.institution_zh, module?.module_code, type, year, term, date].filter(Boolean).join(' · ');
  }

  function sourceRow(source, module) {
    const url = safeSourceLink(source.source_url);
    if (!url) return null;
    const row = element('li');
    const title = element('a', '', source.title || sourceType(source.document_type));
    title.href = url;
    row.append(title, element('span', 'archive-source-meta', sourceMetadata(source, module)));
    return row;
  }

  function mount(data) {
    const modules = new Map(data.modules.map(item => [item.slug, item]));
    const entries = data.questions
      .filter(item => item.id !== undefined && item.topic_en && item.question_en)
      .map(item => {
        const moduleSlug = item.module_slug || item.slug;
        const module = modules.get(moduleSlug);
        const topicKey = item.topic_en;
        const searchable = [
          module?.institution_slug, module?.institution_en, module?.institution_zh,
          module?.field_en, module?.field_zh, module?.module_code, module?.name_en, module?.name_zh,
          item.topic_en, item.topic_zh, item.question_en, item.question_zh
        ].map(searchText).join(' ');
        const card = makeQuestion(item, module, renderQuestions);
        questionList.append(card);
        return { id: String(item.id), moduleSlug, topicKey, topicLabel: item.topic_zh || item.topic_en, searchable, card };
      });

    const subject = document.getElementById('archive-subject');
    const selectedYear = document.getElementById('archive-year');
    const summary = document.getElementById('archive-summary');
    const table = document.getElementById('archive-years');
    const params = new URLSearchParams(location.search);
    const key = row => String(row.academic_year_start ?? 'undated');
    const yearName = year => year === 'undated' ? '未分學年' : year + '/' + String(Number(year) + 1).slice(-2);
    const inSchool = m => !institution.value || m.institution_slug === institution.value;
    const inScope = m => inSchool(m) && (!field.value || m.field_slug === field.value);
    function optionsFor(select, blank, choices, preferred) {
      select.replaceChildren();
      addOption(select, '', blank);
      for (const [value, label] of choices) addOption(select, value, label);
      if (choices.has(preferred)) select.value = preferred;
    }
    function renderFields(preferred) {
      const choices = new Map(data.modules.filter(inSchool).map(m => [m.field_slug, m.field_zh]));
      optionsFor(field, '全部專業', choices, preferred);
    }
    function renderModules(preferred) {
      const choices = new Map(data.modules.filter(inScope).map(m => [m.slug, m.module_code + ' ' + (m.name_zh || m.name_en)]));
      optionsFor(modulesSelect, '全部科目', choices, preferred);
      optionsFor(subject, '全部科目', choices, preferred);
    }
    function renderYears(preferred) {
      const choices = new Map();
      for (const row of data.coverage) {
        if (!inScope(modules.get(row.module_slug)) || (subject.value && row.module_slug !== subject.value)) continue;
        choices.set(key(row), yearName(key(row)));
      }
      optionsFor(selectedYear, '全部學年', choices, preferred);
    }
    function renderArchive() {
      const years = new Map();
      const totals = [0,0,0,0];
      for (const row of data.coverage) {
        if (!inScope(modules.get(row.module_slug))) continue;
        if (subject.value && row.module_slug !== subject.value) continue;
        if (selectedYear.value && selectedYear.value !== key(row)) continue;
        const total = years.get(key(row)) || [0,0,0,0];
        [row.records,row.leads,row.restricted,row.papers].forEach((n,i) => {
          total[i] += n;
          totals[i] += n;
        });
        years.set(key(row), total);
      }
      const [count, leads, restricted, papers] = totals;
      const label = [institution.value && institution.selectedOptions[0].text,
        field.value && field.selectedOptions[0].text, subject.value && modules.get(subject.value).module_code]
        .filter(Boolean).join(' · ') || '全部院校';
      summary.textContent = label + (count ? ' · ' + count + ' 筆資料，其中 ' + papers + ' 份公開原卷、'
        + restricted + ' 筆校內書目、' + leads + ' 筆試卷線索。' : ' · 暫無這個學年的紀錄。');
      table.replaceChildren();
      for (const [year, numbers] of years) {
        const tr = element('tr');
        const th = element('th', '', yearName(year));
        th.scope = 'row';
        tr.append(th, ...numbers.map(n => element('td', '', String(n))));
        table.append(tr);
      }
      table.closest('table').hidden = !count;
    }
    function refreshArchive() {
      renderArchive();
      renderSources();
    }
    selectedYear.addEventListener('change', refreshArchive);
    sourceKind.addEventListener('change', renderSources);
    subject.addEventListener('change', () => {
      renderYears();
      refreshArchive();
    });
    optionsFor(institution, '全部院校', new Map(data.modules.map(m => [m.institution_slug, m.institution_zh])), params.get('institution'));
    renderFields(params.get('field'));
    renderModules(params.get('module'));
    renderYears(params.get('year'));
    if (['paper','outline','other'].includes(params.get('kind'))) sourceKind.value = params.get('kind');
    renderArchive();

    function renderTopics() {
      const current = topicsSelect.value;
      const topics = new Map();
      for (const entry of entries) {
        if (inScope(modules.get(entry.moduleSlug)) && (!modulesSelect.value || entry.moduleSlug === modulesSelect.value)) topics.set(entry.topicKey, entry.topicLabel);
      }
      topicsSelect.replaceChildren();
      addOption(topicsSelect, '', '全部主題');
      for (const [key, label] of topics) addOption(topicsSelect, key, label);
      if (topics.has(current)) topicsSelect.value = current;
    }

    function renderQuestions() {
      const terms = searchText(query.value).split(/\s+/).filter(Boolean);
      const moduleSlug = modulesSelect.value;
      const topicKey = topicsSelect.value;
      const shownSchools = new Set();
      const shownModules = new Set();
      let shown = 0;
      let saved = 0;
      for (const entry of entries) {
        const isSaved = bookmarks.has(entry.id);
        if (isSaved) saved++;
        const matches = inScope(modules.get(entry.moduleSlug)) && (!savedOnly || isSaved)
          && (!moduleSlug || entry.moduleSlug === moduleSlug)
          && (!topicKey || entry.topicKey === topicKey)
          && terms.every(term => entry.searchable.includes(term));
        entry.card.hidden = !matches;
        if (matches) {
          shown++;
          shownSchools.add(modules.get(entry.moduleSlug).institution_slug);
          shownModules.add(entry.moduleSlug);
        }
      }
      savedCount.textContent = '(' + saved + ')';
      storageNote.hidden = !savedOnly;
      storageNote.textContent = canPersist ? '溫習清單儲存在此瀏覽器。' : '溫習清單只在本次瀏覽期間保留。';
      status.textContent = shown
        ? shownSchools.size
          + ' 所院校 · ' + shownModules.size
          + ' 科 · 顯示 ' + shown + ' 題'
        : savedOnly && !saved
          ? '溫習清單還沒有習題。可在全部習題加入。'
          : '沒有符合條件的習題。';
    }

    function renderSources() {
      const moduleSlug = subject.value;
      const rows = [];
      for (const source of data.sources) {
        const module = modules.get(source.module_slug);
        if (!inScope(module) || (moduleSlug && source.module_slug !== moduleSlug)) continue;
        if (selectedYear.value && key(source) !== selectedYear.value) continue;
        const kind = ['midterm_paper','final_paper'].includes(source.document_type) ? 'paper'
          : source.document_type === 'module_outline' ? 'outline' : 'other';
        if (sourceKind.value && kind !== sourceKind.value) continue;
        const row = sourceRow(source, module);
        if (row) rows.push(row);
      }
      linkCount.textContent = sourceKind.selectedOptions[0].text + ' · ' + rows.length + ' 筆';
      sourceList.replaceChildren(...(rows.length ? rows : [element('li', 'archive-source-empty', '這個範圍暫無公開連結。可改選其他學年或類別。')]));
    }

    function setView(nextSavedOnly) {
      savedOnly = nextSavedOnly;
      allButton.setAttribute('aria-pressed', String(!savedOnly));
      savedButton.setAttribute('aria-pressed', String(savedOnly));
      renderQuestions();
    }

    function refreshScope() {
      subject.value = modulesSelect.value;
      renderYears();
      refreshArchive();
      topicsSelect.value = '';
      renderTopics();
      renderQuestions();
    }
    institution.addEventListener('change', () => {
      renderFields();
      renderModules();
      refreshScope();
    });
    field.addEventListener('change', () => {
      renderModules();
      refreshScope();
    });
    modulesSelect.addEventListener('change', refreshScope);
    topicsSelect.addEventListener('change', renderQuestions);
    query.addEventListener('input', renderQuestions);
    allButton.addEventListener('click', () => setView(false));
    savedButton.addEventListener('click', () => setView(true));
    bilingual.addEventListener('change', () => { main.dataset.bilingual = String(bilingual.checked); });
    document.getElementById('archive-filters').hidden = false;
    document.getElementById('archive-tools').hidden = false;
    renderTopics();
    renderQuestions();
    renderSources();
  }

  async function load() {
    try {
      const response = await fetch('/assets/past-papers/catalogue.json');
      if (!response.ok) throw new Error('Catalogue fetch failed');
      const data = await response.json();
      if (!Array.isArray(data.coverage) || !Array.isArray(data.modules) || !Array.isArray(data.questions) || !Array.isArray(data.sources)) {
        throw new Error('Invalid catalogue');
      }
      mount(data);
    } catch {
      status.textContent = '暫時無法讀取題庫。請重新整理頁面。';
    }
  }

  load();
})();
