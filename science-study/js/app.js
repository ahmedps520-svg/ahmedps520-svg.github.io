(function () {
  const S = window.SUBJECTS;
  const order = ['biology', 'chemistry', 'physics'];
  S.sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
  const ALL = [];
  S.forEach(s => s.lessons.forEach(l => { l.subject = s; ALL.push(l); }));
  const byId = Object.fromEntries(ALL.map(l => [l.id, l]));
  const subj = id => S.find(s => s.id === id);

  /* ---------- storage ---------- */
  const KEY = 'g8sci-v1';
  const store = (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } })();
  store.done = store.done || {}; store.best = store.best || {}; store.cards = store.cards || {};
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {} };

  /* ---------- helpers ---------- */
  const $ = (sel, el = document) => el.querySelector(sel);
  const app = $('#app');
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const scopeLessons = scope => !scope || scope === 'all' ? ALL : subj(scope) ? subj(scope).lessons : byId[scope] ? [byId[scope]] : ALL;
  const scopeName = scope => !scope || scope === 'all' ? 'All topics' : subj(scope) ? subj(scope).name : byId[scope] ? `${byId[scope].code} ${byId[scope].title}` : 'All topics';
  const scopeColor = scope => subj(scope) ? subj(scope).color : byId[scope] ? byId[scope].subject.color : 'all';
  function setTheme(c) { document.body.dataset.theme = c || 'all'; }
  function nav(active) {
    document.querySelectorAll('.tabbar a').forEach(a => a.classList.toggle('on', a.dataset.k === active));
  }
  const pct = (a, b) => b ? Math.round((100 * a) / b) : 0;
  const fig = spec => { if (!spec) return ''; const [n, ...args] = spec.split(':'); const f = window.FIGS && window.FIGS[n]; return f ? f(...args) : ''; };
  const withDiagrams = html => html.replace(/\{\{dg:(\w+)\}\}/g, (m, n) => window.DIAGRAMS[n] ? window.DIAGRAMS[n]() : window.FIGS && window.FIGS[n] ? window.FIGS[n]() : '');

  /* ---------- countdown ---------- */
  const EXAM = Date.UTC(2026, 11, 20, 5, 0, 0); // Sun 20 Dec 2026, 08:00 Riyadh (UTC+3)
  function countdown() {
    const ms = EXAM - Date.now();
    if (ms <= 0) return ms > -90 * 60000 ? 'Exam in progress. Good luck! 🍀' : 'Exam done. Well done! 🎉';
    const h = Math.floor(ms / 3600000), m = Math.floor((ms % 3600000) / 60000);
    return `Science exam in <b>${h}h ${m}m</b> · Sun 20 Dec, 8:00–9:30`;
  }

  /* ---------- views ---------- */
  function home() {
    setTheme('all'); nav('home');
    const doneN = ALL.filter(l => store.done[l.id]).length;
    app.innerHTML = `
      <header class="hero">
        <p class="kicker">AGS · Grade 8 · End of Term 1</p>
        <h1>Science revision</h1>
        <p class="count" id="count">${countdown()}</p>
        <div class="bar"><span style="width:${pct(doneN, ALL.length)}%"></span></div>
        <p class="muted small">${doneN} of ${ALL.length} lessons marked as revised</p>
      </header>
      ${S.map(s => `
        <section class="subj ${s.color}">
          <a class="subj-head" href="#/s/${s.id}">
            <span class="emoji">${s.emoji}</span>
            <span><b>${s.name}</b><small>${s.units}</small></span>
            <span class="chev">›</span>
          </a>
          <div class="lesson-chips">
            ${s.lessons.map(l => `<a href="#/l/${l.id}" class="chip ${store.done[l.id] ? 'done' : ''}">${l.code} ${esc(l.title)}</a>`).join('')}
          </div>
        </section>`).join('')}
      <section class="card">
        <h2>Practise everything</h2>
        <div class="grid2">
          <a class="btn wide" href="#/pack/biology/mcq">📘 School revision pack questions</a>
          <a class="btn" href="#/quiz/all">🎯 Mixed quiz</a>
          <a class="btn" href="#/cards/all">🃏 Flashcards</a>
          <a class="btn" href="#/paper/all">📝 Mock exam paper</a>
          <a class="btn" href="#/skills">💡 How to answer</a>
        </div>
      </section>
      <p class="muted small center">Topics from the school's exam notice: Cambridge Lower Secondary Complete Biology, Chemistry &amp; Physics. Use alongside your Student book, Workbook and PowerPoint notes.</p>`;
  }

  function subjectView(id) {
    const s = subj(id); if (!s) return home();
    setTheme(s.color); nav(id);
    app.innerHTML = `
      <header class="phead"><span class="emoji big">${s.emoji}</span><div><h1>${s.name}</h1><p class="muted">${s.units}</p></div></header>
      <div class="list">
        ${s.lessons.map(l => `
          <a class="row" href="#/l/${l.id}">
            <span class="code">${l.code}</span>
            <span class="grow"><b>${esc(l.title)}</b><small>${esc(l.intro)}</small></span>
            <span class="tick">${store.done[l.id] ? '✅' : ''}${store.best[l.id] != null ? `<em>${store.best[l.id]}%</em>` : ''}</span>
          </a>`).join('')}
      </div>
      <div class="grid3">
        <a class="btn" href="#/quiz/${s.id}">🎯 Quiz</a>
        <a class="btn" href="#/cards/${s.id}">🃏 Cards</a>
        <a class="btn" href="#/paper/${s.id}">📝 Exam Qs</a>
      </div>`;
  }

  function lessonView(id, tab) {
    const l = byId[id]; if (!l) return home();
    const s = l.subject; setTheme(s.color); nav(s.id);
    tab = tab || 'notes';
    const i = s.lessons.indexOf(l);
    const prev = s.lessons[i - 1], next = s.lessons[i + 1];
    const tabs = [['notes', 'Notes'], ['terms', 'Key words'], ['quiz', 'Quiz'], ['cards', 'Cards'], ['exam', 'Exam Qs']];
    app.innerHTML = `
      <a class="back" href="#/s/${s.id}">‹ ${s.name}</a>
      <header class="lhead"><span class="code big">${l.code}</span><div><h1>${esc(l.title)}</h1><p class="muted">${esc(l.unit)}</p></div></header>
      <nav class="seg">${tabs.map(([k, n]) => `<a href="#/l/${l.id}/${k}" class="${k === tab ? 'on' : ''}">${n}</a>`).join('')}</nav>
      <div id="pane"></div>
      <div class="lfoot">
        <label class="check"><input type="checkbox" id="done" ${store.done[l.id] ? 'checked' : ''}> I've revised this lesson</label>
        <div class="pn">${prev ? `<a class="btn ghost" href="#/l/${prev.id}">‹ ${prev.code}</a>` : '<span></span>'}${next ? `<a class="btn ghost" href="#/l/${next.id}">${next.code} ›</a>` : `<a class="btn ghost" href="#/s/${s.id}">Done ›</a>`}</div>
      </div>`;
    $('#done').onchange = e => { store.done[l.id] = e.target.checked; save(); };
    const pane = $('#pane');
    if (tab === 'notes') {
      const dg = l.diagram && window.DIAGRAMS[l.diagram] ? window.DIAGRAMS[l.diagram]() : '';
      pane.innerHTML = `<div class="card notes"><p class="lead">${esc(l.intro)}</p>${dg}${withDiagrams(l.notes)}</div>`;
    } else if (tab === 'terms') {
      pane.innerHTML = `<div class="card"><dl class="terms">${l.terms.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl></div>`;
    } else if (tab === 'quiz') { runQuiz(pane, l.id); }
    else if (tab === 'cards') { runCards(pane, l.id); }
    else if (tab === 'exam') { runPaper(pane, l.id); }
    window.scrollTo(0, 0);
  }

  /* ---------- MCQ quiz ---------- */
  function buildQs(scope, n) {
    let qs = [];
    scopeLessons(scope).forEach(l => l.mcq.forEach(q => qs.push({ l, q })));
    qs = shuffle(qs);
    return n ? qs.slice(0, n) : qs;
  }
  function runQuiz(el, scope, list) {
    const single = !!byId[scope] && !list;
    const qs = list ? list.slice() : buildQs(scope, single ? 0 : 15);
    let i = 0, score = 0;
    const show = () => {
      if (i >= qs.length) {
        const p = pct(score, qs.length);
        if (single) { store.best[scope] = Math.max(store.best[scope] || 0, p); save(); }
        el.innerHTML = `<div class="card center result">
          <p class="big-score">${score}/${qs.length}</p><p>${p >= 80 ? 'Excellent! 🔥' : p >= 60 ? 'Good work. Review the ones you missed. 👍' : 'Keep going. Read the notes again, then retry. 💪'}</p>
          <button class="btn" id="again">Try again</button></div>`;
        $('#again', el).onclick = () => runQuiz(el, scope, list);
        return;
      }
      const { l, q } = qs[i];
      const [text, opts, ans, why] = q;
      const order = shuffle(opts.map((o, k) => k));
      el.innerHTML = `<div class="card quiz">
        <div class="qmeta"><span>Question ${i + 1} of ${qs.length}</span><span>${q[4] === 'pack' ? '<span class="tag pack">Revision pack</span> ' : ''}<span class="tag ${l.subject.color}">${l.code}</span></span></div>
        <div class="bar thin"><span style="width:${pct(i, qs.length)}%"></span></div>
        <p class="q">${esc(text)}</p>
        <div class="opts">${order.map(k => `<button class="opt" data-k="${k}">${esc(opts[k])}</button>`).join('')}</div>
        <div class="why" hidden></div>
        <button class="btn next" hidden>${i + 1 < qs.length ? 'Next ›' : 'See score'}</button></div>`;
      el.querySelectorAll('.opt').forEach(b => b.onclick = () => {
        const k = +b.dataset.k;
        el.querySelectorAll('.opt').forEach(x => { x.disabled = true; if (+x.dataset.k === ans) x.classList.add('right'); });
        if (k === ans) score++; else b.classList.add('wrong');
        const w = $('.why', el); w.hidden = false; w.innerHTML = `${k === ans ? '✅ Correct.' : '❌ Not quite.'} ${esc(why)}`;
        const n = $('.next', el); n.hidden = false; n.onclick = () => { i++; show(); window.scrollTo(0, el.offsetTop - 60); };
      });
    };
    show();
  }

  /* ---------- flashcards ---------- */
  function runCards(el, scope) {
    let deck = [];
    scopeLessons(scope).forEach(l => {
      l.cards.forEach(c => deck.push({ l, f: c[0], b: c[1] }));
      l.terms.forEach(c => deck.push({ l, f: c[0], b: c[1] }));
    });
    deck = shuffle(deck);
    let i = 0, known = 0, again = [];
    const show = () => {
      if (i >= deck.length) {
        el.innerHTML = `<div class="card center result"><p class="big-score">${known}/${deck.length}</p><p>cards you knew</p>
          ${again.length ? `<button class="btn" id="redo">Practise the ${again.length} I missed</button>` : '<p>You knew them all! 🎉</p>'}
          <button class="btn ghost" id="restart">Shuffle all again</button></div>`;
        if (again.length) $('#redo', el).onclick = () => { deck = shuffle(again); again = []; i = 0; known = 0; show(); };
        $('#restart', el).onclick = () => runCards(el, scope);
        return;
      }
      const c = deck[i];
      el.innerHTML = `<div class="flash-wrap">
        <div class="qmeta"><span>Card ${i + 1} of ${deck.length}</span><span class="tag ${c.l.subject.color}">${c.l.code}</span></div>
        <button class="flash" aria-label="Flip card"><div class="face front">${esc(c.f)}<small>Tap to flip</small></div><div class="face back">${esc(c.b)}</div></button>
        <div class="grid2 fbtns" hidden><button class="btn ghost" id="no">🔁 Again</button><button class="btn" id="yes">✅ I knew it</button></div></div>`;
      const f = $('.flash', el);
      f.onclick = () => { f.classList.toggle('flipped'); $('.fbtns', el).hidden = false; };
      $('#no', el).onclick = () => { again.push(c); i++; show(); };
      $('#yes', el).onclick = () => { known++; i++; show(); };
    };
    show();
  }

  /* ---------- exam-style written questions with mark scheme ---------- */
  function runPaper(el, scope, list) {
    const single = !!byId[scope] || !!list;
    let qs = [];
    if (list) qs = list.slice(); else scopeLessons(scope).forEach(l => l.exam.forEach(q => qs.push({ l, q })));
    if (!single) {
      // a balanced paper: pick questions from every lesson, keep lesson order like a real paper
      const per = scope === 'all' ? 2 : 3;
      qs = [];
      scopeLessons(scope).forEach(l => shuffle(l.exam).slice(0, per).forEach(q => qs.push({ l, q })));
    }
    const total = qs.reduce((a, x) => a + x.q.marks, 0);
    el.innerHTML = `
      <div class="card info">
        <p><b>How this works:</b> write or say your answer, then tap <b>Mark it</b>. Tick each mark-scheme point you got. The number in [brackets] is how many marks the question is worth.</p>
        ${single ? '' : `<p class="muted small">${qs.length} questions · ${total} marks · suggested time ${Math.round(total * 1.2)} minutes. Tap “New paper” for different questions.</p>`}
      </div>
      ${qs.map(({ l, q }, k) => `
        <div class="card eq" data-k="${k}">
          <div class="qmeta"><span class="cmd">${q.cmd}</span><span>${q.pack ? '<span class="tag pack">Revision pack</span> ' : ''}<span class="tag ${l.subject.color}">${l.code}</span></span></div>
          <p class="q"><b>${k + 1}.</b> ${esc(q.q)} <span class="marks">[${q.marks}]</span></p>${fig(q.fig)}
          <textarea rows="${Math.min(2 + q.marks, 6)}" placeholder="Your answer…"></textarea>
          <button class="btn ghost reveal">Mark it</button>
          <div class="ms" hidden>
            ${fig(q.msfig)}<p class="small muted">Mark scheme: 1 mark for each point${q.max ? `, max ${q.max}` : ''}</p>
            ${q.ms.map((m, j) => `<label class="mp"><input type="checkbox" data-j="${j}"> ${esc(m)}</label>`).join('')}
            ${q.tip ? `<p class="tipline">💡 ${esc(q.tip)}</p>` : ''}
            <p class="got">You got <b>0</b>/${q.marks}</p>
          </div>
        </div>`).join('')}
      <div class="card center sticky-total"><p>Total: <b id="tot">0</b> / ${total}</p>${single ? '' : '<button class="btn" id="newp">New paper</button>'}</div>`;
    const marks = qs.map(() => 0);
    const upd = () => { $('#tot', el).textContent = marks.reduce((a, b) => a + b, 0); };
    el.querySelectorAll('.eq').forEach(card => {
      const k = +card.dataset.k, q = qs[k].q;
      $('.reveal', card).onclick = e => { $('.ms', card).hidden = false; e.target.hidden = true; };
      card.querySelectorAll('.mp input').forEach(cb => cb.onchange = () => {
        const n = card.querySelectorAll('.mp input:checked').length;
        marks[k] = Math.min(n, q.max || q.marks, q.marks);
        $('.got b', card).textContent = marks[k]; upd();
      });
    });
    const np = $('#newp', el); if (np) np.onclick = () => { runPaper(el, scope, list); window.scrollTo(0, 0); };
  }

  function practiceView(kind, scope) {
    setTheme(scopeColor(scope)); nav(subj(scope) ? scope : 'exam');
    const titles = { quiz: '🎯 Quiz', cards: '🃏 Flashcards', paper: '📝 Exam-style questions' };
    const back = subj(scope) ? `#/s/${scope}` : byId[scope] ? `#/l/${scope}` : '#/exam';
    app.innerHTML = `<a class="back" href="${back}">‹ Back</a>
      <header class="phead"><div><h1>${titles[kind]}</h1><p class="muted">${esc(scopeName(scope))}</p></div></header>
      ${kind !== 'paper' ? `<nav class="seg">${['all', ...order].map(s => `<a href="#/${kind}/${s}" class="${s === (scope || 'all') ? 'on' : ''}">${s === 'all' ? 'All' : subj(s).name}</a>`).join('')}</nav>` : `<nav class="seg">${['all', ...order].map(s => `<a href="#/paper/${s}" class="${s === (scope || 'all') ? 'on' : ''}">${s === 'all' ? 'Full paper' : subj(s).name}</a>`).join('')}</nav>`}
      <div id="pane"></div>`;
    const pane = $('#pane');
    if (kind === 'quiz') runQuiz(pane, scope); else if (kind === 'cards') runCards(pane, scope); else runPaper(pane, scope);
    window.scrollTo(0, 0);
  }

  function packView(sid, mode) {
    sid = subj(sid) ? sid : 'biology'; mode = mode === 'written' ? 'written' : 'mcq';
    const s = subj(sid); setTheme(s.color); nav('exam');
    const items = window.PACK.filter(p => p.s === sid && p.type === (mode === 'mcq' ? 'mcq' : 'written'));
    app.innerHTML = `<a class="back" href="#/exam">‹ Exam practice</a>
      <header class="phead"><span class="emoji big">📘</span><div><h1>School revision pack</h1><p class="muted">${s.name}: the pack's own questions, with checked answers</p></div></header>
      <nav class="seg">${order.map(x => `<a href="#/pack/${x}/${mode}" class="${x === sid ? 'on' : ''}">${subj(x).name}</a>`).join('')}</nav>
      <nav class="seg">${[['mcq', 'Section 1: Multiple choice'], ['written', 'Section 2: Written']].map(([k, n]) => `<a href="#/pack/${sid}/${k}" class="${k === mode ? 'on' : ''}">${n}</a>`).join('')}</nav>
      <div id="pane"></div>`;
    const pane = $('#pane');
    if (mode === 'mcq') runQuiz(pane, sid, items.map(p => ({ l: byId[p.l], q: [p.q, p.o, p.a, p.why, 'pack'] })));
    else runPaper(pane, sid, items.map(p => ({ l: byId[p.l], q: Object.assign({ pack: true }, p) })));
    window.scrollTo(0, 0);
  }

  function examHub() {
    setTheme('all'); nav('exam');
    app.innerHTML = `
      <header class="phead"><div><h1>Exam practice</h1><p class="muted">Cambridge-style questions across all three sciences</p></div></header>
      <div class="list">
        <a class="row" href="#/pack/biology/mcq"><span class="emoji">📘</span><span class="grow"><b>School revision pack</b><small>Every question from your pack, with correct answers and mark schemes</small></span><span class="chev">›</span></a>
        <a class="row" href="#/paper/all"><span class="emoji">📝</span><span class="grow"><b>Mock exam paper</b><small>Written questions with marks and a mark scheme, from every lesson</small></span><span class="chev">›</span></a>
        <a class="row" href="#/quiz/all"><span class="emoji">🎯</span><span class="grow"><b>Mixed quiz</b><small>15 random multiple-choice questions</small></span><span class="chev">›</span></a>
        <a class="row" href="#/cards/all"><span class="emoji">🃏</span><span class="grow"><b>All flashcards</b><small>Key facts and definitions</small></span><span class="chev">›</span></a>
        <a class="row" href="#/skills"><span class="emoji">💡</span><span class="grow"><b>How to answer</b><small>Command words and how marks are given</small></span><span class="chev">›</span></a>
      </div>`;
  }

  function skillsView() {
    setTheme('all'); nav('exam');
    app.innerHTML = `<a class="back" href="#/exam">‹ Exam practice</a>
      <header class="phead"><div><h1>How to answer</h1><p class="muted">How Cambridge (British) science exams are marked</p></div></header>
      <div class="card"><h2>Command words</h2><p class="muted small">The first word of a question tells you what kind of answer the examiner wants. Definitions from Cambridge International's command-word list.</p>
        <div class="cw">${window.COMMAND_WORDS.map(([w, d, how, eg]) => `
          <details><summary><b>${w}</b><span>${esc(d)}</span></summary><p>${esc(how)}</p><p class="eg small">e.g. ${esc(eg)}</p></details>`).join('')}</div></div>
      <div class="card"><h2>How marks work</h2><dl class="terms">${window.EXAM_TIPS.map(([a, b]) => `<dt>${a}</dt><dd>${esc(b)}</dd>`).join('')}</dl></div>
      <div class="card"><h2>Describe vs explain</h2>
        <p><b>Describe</b> (what): “As temperature increases, the rate of transpiration increases.”</p>
        <p><b>Explain</b> (why): “…because water evaporates faster from the leaf, so more water vapour diffuses out of the stomata.”</p></div>`;
  }

  /* ---------- router ---------- */
  function route() {
    const p = (location.hash.replace(/^#\/?/, '') || '').split('/');
    if (p[0] === 's') subjectView(p[1]);
    else if (p[0] === 'l') lessonView(p[1], p[2]);
    else if (['quiz', 'cards', 'paper'].includes(p[0])) practiceView(p[0], p[1] || 'all');
    else if (p[0] === 'exam') examHub();
    else if (p[0] === 'pack') packView(p[1], p[2]);
    else if (p[0] === 'skills') skillsView();
    else home();
  }
  window.addEventListener('hashchange', route);
  route();
  setInterval(() => { const c = $('#count'); if (c) c.innerHTML = countdown(); }, 30000);
})();
