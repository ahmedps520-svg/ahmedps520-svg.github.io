(function () {
  const S = window.SUBJECTS;
  const order = ['algebra', 'geometry', 'number'];
  S.sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
  const ALL = [];
  S.forEach(s => s.lessons.forEach(l => { l.subject = s; ALL.push(l); }));
  const byId = Object.fromEntries(ALL.map(l => [l.id, l]));
  const subj = id => S.find(s => s.id === id);
  const MARK = { algebra: ['x²', '2'], geometry: ['∠', '3·9'], number: ['½', '7'] };

  /* ---------- storage ---------- */
  const KEY = 'g8maths-v1';
  const store = (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } })();
  store.done = store.done || {}; store.best = store.best || {}; store.cards = store.cards || {};
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {} };

  /* ---------- helpers ---------- */
  const $ = (sel, el = document) => el.querySelector(sel);
  const app = $('#app');
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const scopeLessons = scope => !scope || scope === 'all' ? ALL : subj(scope) ? subj(scope).lessons : byId[scope] ? [byId[scope]] : ALL;
  const scopeName = scope => !scope || scope === 'all' ? 'All lessons' : subj(scope) ? subj(scope).name : byId[scope] ? `${byId[scope].code} ${byId[scope].title}` : 'All lessons';
  const scopeColor = scope => subj(scope) ? subj(scope).color : byId[scope] ? byId[scope].subject.color : 'all';
  function setTheme(c) { document.body.dataset.theme = c || 'all'; }
  function nav(active) { document.querySelectorAll('.tabbar a').forEach(a => a.classList.toggle('on', a.dataset.k === active)); }
  const pct = (a, b) => b ? Math.round((100 * a) / b) : 0;
  const pad = n => String(n).padStart(2, '0');
  const mt = window.mt; // turns $...$ into typeset maths
  const NTS = ['irr', 'rect', 'frame', 'reg'];
  const fig = (spec, cap) => {
    if (!spec) return '';
    const [n, ...args] = spec.split(':');
    const c = cap || (NTS.includes(n) ? 'Not to scale' : '');
    return `<figure class="diagram f-${n}">${window.FIGS[n](...args)}${c ? `<figcaption>${mt(c)}</figcaption>` : ''}</figure>`;
  };
  const conBox = id => `<div class="con" data-con="${id}"><div class="con-fig"></div><p class="con-step" aria-live="polite"></p><div class="con-nav"><button class="btn line cb" aria-label="Previous step">Back</button><span class="con-n"></span><button class="btn cn">Next step</button></div></div>`;
  const withFigs = html => html.replace(/\{\{fig:([^|}]+)\|?([^}]*)\}\}/g, (m, a, c) => fig(a, c)).replace(/\{\{con:(\w+)\}\}/g, (m, id) => conBox(id));
  /* step-by-step constructions */
  function mountCons(el) {
    el.querySelectorAll('.con').forEach(box => {
      const c = window.GEO.CON[box.dataset.con](), n = c.steps.length; let i = 1;
      const draw = () => {
        $('.con-fig', box).innerHTML = window.GEO.conSvg(c, i);
        $('.con-step', box).innerHTML = c.steps[i - 1].t;
        $('.con-n', box).textContent = `Step ${i} of ${n}`;
        $('.cb', box).disabled = i === 1;
        $('.cn', box).textContent = i === n ? 'Start again' : 'Next step';
      };
      $('.cb', box).onclick = () => { if (i > 1) i--; draw(); };
      $('.cn', box).onclick = () => { i = i === n ? 1 : i + 1; draw(); };
      draw();
    });
  }
  const tile = (s, size = '') => `<span class="tile ${s.color} ${size}"><small>${MARK[s.id][1]}</small><b>${MARK[s.id][0]}</b></span>`;
  const arrowR = '<span class="go" aria-hidden="true">→</span>';
  const packTag = '<span class="flag">Revision pack</span>';
  const NOTICE_LONG = `<aside class="notice"><p class="notice-h">Study aid only</p><p>Don't rely on this site alone. Use it as an extra resource alongside your Learner's Book, booklet, revision pack and your teacher's notes on Teams, which are what the exam is based on.</p></aside>`;
  const NOTICE_SHORT = `<p class="notice-s"><b>Study aid only.</b> Use it alongside your Learner's Book, booklet and teacher's notes, not on its own.</p>`;

  /* ---------- countdown ---------- */
  const EXAM = Date.UTC(2026, 11, 27, 5, 0, 0); // Sun 27 Dec 2026, 08:00 Riyadh (UTC+3)
  function countdown() {
    const ms = EXAM - Date.now();
    if (ms <= 0) return ms > -90 * 60000 ? `<span class="cd-num">Now</span><span class="cd-cap">The exam is on. Good luck.</span>` : `<span class="cd-num">Done</span><span class="cd-cap">The maths exam is over. Well done.</span>`;
    const h = Math.floor(ms / 3600000), m = Math.floor((ms % 3600000) / 60000);
    return `<span class="cd-num">${h}<i>h</i> ${pad(m)}<i>m</i></span><span class="cd-cap">until the exam · Sunday 27 December, 8:00–9:30</span>`;
  }

  /* ---------- views ---------- */
  function home() {
    setTheme('all'); nav('home');
    const doneN = ALL.filter(l => store.done[l.id]).length;
    app.innerHTML = `
      <header class="mast">
        <p class="eyebrow">AGS · Grade 8 · End of Term 1</p>
        <h1 class="display">Maths<br><em>revision</em></h1>
        <div class="countdown" id="count">${countdown()}</div>
        <div class="ticks" aria-label="${doneN} of ${ALL.length} lessons revised">${ALL.map(l => `<span class="${l.subject.color} ${store.done[l.id] ? 'on' : ''}"></span>`).join('')}</div>
        <p class="meta"><b>${pad(doneN)}</b> / ${ALL.length} lessons marked as revised</p>
      </header>
      ${NOTICE_LONG}
      ${S.map(s => `
        <section class="sec ${s.color}">
          <a class="sec-head" href="#/s/${s.id}">${tile(s)}<span class="grow"><b>${s.name}</b><small>${s.units}</small></span>${arrowR}</a>
          <ol class="lessons">
            ${s.lessons.map(l => `<li><a href="#/l/${l.id}"><span class="code">${l.code}</span><span class="t">${esc(l.title)}</span><span class="st">${store.done[l.id] ? '✓' : ''}</span></a></li>`).join('')}
          </ol>
        </section>`).join('')}
      <section class="sec">
        <h2 class="label">Practice</h2>
        ${practiceList()}
      </section>
      <p class="foot">Topics from the school's exam notice, by lesson number. Use alongside your Learner's Book, booklet and revision pack.</p>`;
  }

  function practiceList() {
    const rows = [
      ...(window.PACK && window.PACK.length ? [['#/pack/algebra/mcq', 'School revision pack', 'Every question from the pack, with worked-out answers']] : []),
      ['#/paper/all', 'Mixed written questions', 'From every lesson, with marks and a mark scheme'],
      ['#/quiz/all', 'Mixed quiz', '15 multiple-choice questions from every lesson'],
      ['#/cards/all', 'Flashcards', 'Rules, facts and key words'],
      ['#/skills', 'How to answer', 'Command words and how marks are given']
    ];
    return `<ul class="links">${rows.map(([h, t, d]) => `<li><a href="${h}"><span class="grow"><b>${t}</b><small>${d}</small></span>${arrowR}</a></li>`).join('')}</ul>`;
  }

  function subjectView(id) {
    const s = subj(id); if (!s) return home();
    setTheme(s.color); nav(id);
    app.innerHTML = `
      <a class="back" href="#/">← All subjects</a>
      <header class="phead">${tile(s, 'big')}<div><p class="eyebrow">${s.units}</p><h1 class="display sm">${s.name}</h1></div></header>
      <ol class="lessons big">
        ${s.lessons.map(l => `
          <li><a href="#/l/${l.id}">
            <span class="code">${l.code}</span>
            <span class="t">${esc(l.title)}<small>${esc(l.intro)}</small></span>
            <span class="st">${store.done[l.id] ? '✓' : ''}${store.best[l.id] != null ? `<em>${store.best[l.id]}%</em>` : ''}</span>
          </a></li>`).join('')}
      </ol>
      <h2 class="label">Practise ${s.name.toLowerCase()}</h2>
      <ul class="links">
        <li><a href="#/quiz/${s.id}"><span class="grow"><b>Quiz</b><small>15 multiple-choice questions</small></span>${arrowR}</a></li>
        <li><a href="#/cards/${s.id}"><span class="grow"><b>Flashcards</b><small>Rules and key words</small></span>${arrowR}</a></li>
        <li><a href="#/pack/${s.id}/mcq"><span class="grow"><b>Revision pack</b><small>The school's ${s.name.toLowerCase()} questions</small></span>${arrowR}</a></li>
        <li><a href="#/paper/${s.id}"><span class="grow"><b>Exam questions</b><small>Written, with marks and mark scheme</small></span>${arrowR}</a></li>
      </ul>`;
    window.scrollTo(0, 0);
  }

  function lessonView(id, tab) {
    const l = byId[id]; if (!l) return home();
    const s = l.subject; setTheme(s.color); nav(s.id);
    tab = tab || 'notes';
    const i = s.lessons.indexOf(l);
    const prev = s.lessons[i - 1], next = s.lessons[i + 1];
    const tabs = [['notes', 'Notes'], ['terms', 'Key words'], ['quiz', 'Quiz'], ['cards', 'Cards'], ['exam', 'Exam Qs']];
    app.innerHTML = `
      <a class="back" href="#/s/${s.id}">← ${s.name}</a>
      <header class="lhead">
        <p class="eyebrow"><span class="code">${l.code}</span> · ${esc(l.unit)}</p>
        <h1 class="display sm">${esc(l.title)}</h1>
        <p class="lede">${esc(l.intro)}</p>
      </header>
      <nav class="tabs">${tabs.map(([k, n]) => `<a href="#/l/${l.id}/${k}" class="${k === tab ? 'on' : ''}">${n}</a>`).join('')}</nav>
      <div id="pane"></div>
      <div class="lfoot">
        <label class="check"><input type="checkbox" id="done" ${store.done[l.id] ? 'checked' : ''}><span>I've revised this lesson</span></label>
        <div class="pn">${prev ? `<a href="#/l/${prev.id}">← ${prev.code} ${esc(prev.title)}</a>` : '<span></span>'}${next ? `<a class="r" href="#/l/${next.id}">${next.code} ${esc(next.title)} →</a>` : `<a class="r" href="#/s/${s.id}">Back to ${s.name} →</a>`}</div>
      </div>`;
    $('#done').onchange = e => { store.done[l.id] = e.target.checked; save(); };
    const pane = $('#pane');
    if (tab === 'notes') {
      pane.innerHTML = `<article class="notes">${withFigs(mt(l.notes))}</article>`;
      mountCons(pane);
    } else if (tab === 'terms') {
      pane.innerHTML = `<dl class="terms">${l.terms.map(([a, b]) => `<div><dt>${mt(a)}</dt><dd>${mt(b)}</dd></div>`).join('')}</dl>`;
    } else if (tab === 'quiz') runQuiz(pane, l.id);
    else if (tab === 'cards') runCards(pane, l.id);
    else if (tab === 'exam') runPaper(pane, l.id);
    window.scrollTo(0, 0);
  }

  /* ---------- multiple-choice quiz ---------- */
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
        el.innerHTML = `<div class="result">
          <p class="eyebrow">Your score</p>
          <p class="score">${score}<span>/${qs.length}</span></p>
          <p>${p >= 80 ? 'Excellent. You know this well.' : p >= 60 ? 'Good. Look back at the ones you missed.' : 'Keep going. Read the notes again, then try once more.'}</p>
          <button class="btn" id="again">Try again</button></div>`;
        $('#again', el).onclick = () => runQuiz(el, scope, list);
        return;
      }
      const { l, q } = qs[i];
      const [text, opts, ans, why] = q;
      const ord = shuffle(opts.map((o, k) => k));
      el.innerHTML = `<div class="quiz">
        <div class="qmeta"><span>Question ${i + 1} of ${qs.length}</span><span>${q[4] === 'pack' ? packTag : ''}<span class="code ${l.subject.color}">${l.code}</span></span></div>
        <div class="prog"><span style="width:${pct(i, qs.length)}%"></span></div>
        <p class="q">${mt(text)}</p>
        <div class="opts">${ord.map((k, n) => `<button class="opt" data-k="${k}"><span class="ok">${'ABCD'[n] || n + 1}</span><span>${mt(opts[k])}</span></button>`).join('')}</div>
        <div class="why" hidden></div>
        <button class="btn next" hidden>${i + 1 < qs.length ? 'Next question' : 'See my score'}</button></div>`;
      el.querySelectorAll('.opt').forEach(b => b.onclick = () => {
        const k = +b.dataset.k;
        el.querySelectorAll('.opt').forEach(x => { x.disabled = true; if (+x.dataset.k === ans) x.classList.add('right'); });
        if (k === ans) score++; else b.classList.add('wrong');
        const w = $('.why', el); w.hidden = false; w.innerHTML = `<b>${k === ans ? 'Correct.' : 'Not quite.'}</b> ${mt(why)}`;
        const n = $('.next', el); n.hidden = false; n.onclick = () => { i++; show(); window.scrollTo(0, el.offsetTop - 70); };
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
        el.innerHTML = `<div class="result"><p class="eyebrow">Cards you knew</p><p class="score">${known}<span>/${deck.length}</span></p>
          ${again.length ? `<button class="btn" id="redo">Practise the ${again.length} I missed</button>` : '<p>You knew every card.</p>'}
          <button class="btn line" id="restart">Shuffle all again</button></div>`;
        if (again.length) $('#redo', el).onclick = () => { deck = shuffle(again); again = []; i = 0; known = 0; show(); };
        $('#restart', el).onclick = () => runCards(el, scope);
        return;
      }
      const c = deck[i];
      el.innerHTML = `<div class="flash-wrap">
        <div class="qmeta"><span>Card ${i + 1} of ${deck.length}</span><span class="code ${c.l.subject.color}">${c.l.code}</span></div>
        <button class="flash" aria-label="Flip card"><div class="face front"><span>${mt(c.f)}</span><small>Tap to turn over</small></div><div class="face back"><span>${mt(c.b)}</span></div></button>
        <div class="pair fbtns" hidden><button class="btn line" id="no">Not yet</button><button class="btn" id="yes">I knew it</button></div></div>`;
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
      const per = scope === 'all' ? 3 : 4;
      qs = [];
      scopeLessons(scope).forEach(l => shuffle(l.exam).slice(0, per).forEach(q => qs.push({ l, q })));
    }
    const total = qs.reduce((a, x) => a + x.q.marks, 0);
    el.innerHTML = `
      ${NOTICE_SHORT}
      <div class="howto">
        <p>Work on paper, or type your answer. Then tap <b>Mark it</b> and tick each point you got. A correct final answer gets full marks, unless the question says “show”, “explain” or “construct”.</p>
        ${single ? '' : `<p class="meta">${qs.length} questions · ${total} marks · about ${Math.round(total * 1.2)} minutes</p>`}
      </div>
      <ol class="paper">
      ${qs.map(({ l, q }, k) => `
        <li class="eq" data-k="${k}">
          <div class="qn">${k + 1}</div>
          <div class="qb">
            <div class="qmeta"><span class="cmd">${q.cmd}</span><span>${q.pack ? packTag : ''}<span class="code ${l.subject.color}">${l.code}</span></span></div>
            <p class="q">${mt(q.q)} <span class="marks">[${q.marks}]</span></p>${fig(q.fig)}
            <textarea rows="${Math.min(2 + q.marks, 6)}" placeholder="Your working and answer"></textarea>
            <button class="btn line reveal">Mark it</button>
            <div class="ms" hidden>
              <p class="ms-h">Mark scheme <span>1 mark per point${q.max ? `, max ${q.max}` : ''}</span></p>
              ${fig(q.msfig)}
              ${q.ms.map((m, j) => `<label class="mp"><input type="checkbox" data-j="${j}"><span>${mt(m)}</span></label>`).join('')}
              ${q.tip ? `<p class="tipline"><b>Examiner tip</b> ${mt(q.tip)}</p>` : ''}
              <p class="got">You got <b>0</b> / ${q.marks}</p>
            </div>
          </div>
        </li>`).join('')}
      </ol>
      <div class="total"><p>Total <b id="tot">0</b> / ${total}</p>${single ? '' : '<button class="btn" id="newp">New paper</button>'}</div>`;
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
    const titles = { quiz: 'Quiz', cards: 'Flashcards', paper: 'Exam questions' };
    const back = subj(scope) ? `#/s/${scope}` : byId[scope] ? `#/l/${scope}` : '#/exam';
    const first = kind === 'paper' ? 'All lessons' : 'All';
    app.innerHTML = `<a class="back" href="${back}">← Back</a>
      <header class="lhead"><p class="eyebrow">${esc(scopeName(scope))}</p><h1 class="display sm">${titles[kind]}</h1></header>
      <nav class="tabs">${['all', ...order].map(x => `<a href="#/${kind}/${x}" class="${x === (scope || 'all') ? 'on' : ''}">${x === 'all' ? first : subj(x).name}</a>`).join('')}</nav>
      <div id="pane"></div>`;
    const pane = $('#pane');
    if (kind === 'quiz') runQuiz(pane, scope); else if (kind === 'cards') runCards(pane, scope); else runPaper(pane, scope);
    window.scrollTo(0, 0);
  }

  function packView(sid, mode) {
    sid = subj(sid) ? sid : 'algebra'; mode = mode === 'written' ? 'written' : 'mcq';
    const s = subj(sid); setTheme(s.color); nav('exam');
    const items = window.PACK.filter(p => p.s === sid && p.type === (mode === 'mcq' ? 'mcq' : 'written'));
    app.innerHTML = `<a class="back" href="#/exam">← Exam practice</a>
      <header class="lhead"><p class="eyebrow">AGS Mathematics Department</p><h1 class="display sm">Revision pack</h1><p class="lede">The school's own questions, with every answer worked out and checked. The exam uses this pack a lot. The marks here are a guide, because the pack doesn't print any.</p></header>
      <nav class="tabs">${order.map(x => `<a href="#/pack/${x}/${mode}" class="${x === sid ? 'on' : ''}">${subj(x).name}</a>`).join('')}</nav>
      <nav class="seg">${[['mcq', 'Part A · Multiple choice'], ['written', 'Parts B and C · Written']].map(([k, n]) => `<a href="#/pack/${sid}/${k}" class="${k === mode ? 'on' : ''}">${n}</a>`).join('')}</nav>
      ${mode === 'mcq' ? NOTICE_SHORT : ''}
      <div id="pane"></div>`;
    const pane = $('#pane');
    if (mode === 'mcq') runQuiz(pane, sid, items.map(p => ({ l: byId[p.l], q: [p.q, p.o, p.a, p.why, 'pack'] })));
    else runPaper(pane, sid, items.map(p => ({ l: byId[p.l], q: Object.assign({ pack: true }, p) })));
    window.scrollTo(0, 0);
  }

  function examHub() {
    setTheme('all'); nav('exam');
    app.innerHTML = `
      <header class="lhead"><p class="eyebrow">Sunday 27 December · 8:00–9:30</p><h1 class="display sm">Exam practice</h1><p class="lede">The school's revision pack, and new questions in the same style.</p></header>
      <h2 class="label">What is in the exam</h2>
      <table class="tbl"><tr><th>Section</th><th>Questions</th><th>Marks</th></tr>
        <tr><td>A</td><td><b>Multiple choice.</b> Questions 1 to 10. Circle the letter.</td><td>10</td></tr>
        <tr><td>B</td><td><b>Core skills.</b> Questions 11 to 15: indices, algebraic fractions, two brackets, recurring decimals, polygons.</td><td>18</td></tr>
        <tr><td>C</td><td><b>Reasoning.</b> Questions 16 to 18: constructing angles, explaining mistakes, reasoning with polygons.</td><td>12</td></tr>
        <tr><td>D</td><td><b>Bonus.</b> Questions 19 and 20.</td><td>+3</td></tr></table>
      <p class="meta">From page 3 of the school's revision pack. 40 marks in 1 hour 30 minutes, and a calculator is allowed.</p>
      <h2 class="label">Practice</h2>
      ${practiceList()}
      <div style="height:18px"></div>${NOTICE_SHORT}`;
    window.scrollTo(0, 0);
  }

  function skillsView() {
    setTheme('all'); nav('exam');
    app.innerHTML = `<a class="back" href="#/exam">← Exam practice</a>
      <header class="lhead"><p class="eyebrow">Exam technique</p><h1 class="display sm">How to answer</h1><p class="lede">How Cambridge (British) maths exams are marked.</p></header>
      <h2 class="label">Command words</h2>
      <p class="meta">The first word of a question tells you what kind of answer the examiner wants. Tap one to see how to answer it.</p>
      <div class="cw">${window.COMMAND_WORDS.map(([w, d, how, eg]) => `
        <details><summary><b>${w}</b><span>${mt(d)}</span></summary><p>${mt(how)}</p><p class="eg">e.g. ${mt(eg)}</p></details>`).join('')}</div>
      <h2 class="label">How marks work</h2>
      <dl class="terms">${window.EXAM_TIPS.map(([a, b]) => `<div><dt>${a}</dt><dd>${mt(b)}</dd></div>`).join('')}</dl>
      <h2 class="label">What full working looks like</h2>
      <div class="notes">
        <p>Each interior angle of a regular polygon is 150°. Find the number of sides. <span class="marks">[2]</span></p>
        <div class="eg">${mt('Exterior angle $=180-150=30\\deg$')} <span class="marks">1 mark</span><br>${mt('$360\\div 30=12$ sides')} <span class="marks">1 mark</span></div>
      </div>`;
    window.scrollTo(0, 0);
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
    else { home(); window.scrollTo(0, 0); }
  }
  window.addEventListener('hashchange', route);
  route();
  setInterval(() => { const c = $('#count'); if (c) c.innerHTML = countdown(); }, 30000);
})();
