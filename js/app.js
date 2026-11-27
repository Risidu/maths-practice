import { topics } from './topics/index.js';
import { generate, fromId, LEVELS } from './lib/engine.js';

const app = document.getElementById('app');
const ROUND = 10;

// ---------- storage (safe) ----------
const KEY = 'mp-progress-v1';
let store = { topics: {}, streak: 0, best: 0, theme: null };
try { Object.assign(store, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch { /* private mode */ }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch { /* ignore */ } };
const stat = (id) => store.topics[id] || (store.topics[id] = { n: 0, ok: 0 });

// ---------- rendering helpers ----------
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
function rich(s) {
  let h = esc(s);
  for (let i = 0; i < 4; i++) h = h.replace(/⟦([^⟦⟧|]*)\|([^⟦⟧|]*)⟧/g, '<span class="frac"><span>$1</span><span>$2</span></span>');
  return h;
}
const el = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstChild; };
const byId = (id) => topics.find((t) => t.id === id);
const pct = (t) => { const s = store.topics[t.id]; return s && s.n ? Math.round((100 * s.ok) / s.n) : 0; };

function setStreak() {
  const s = document.getElementById('streak');
  s.textContent = store.streak >= 3 ? `🔥 ${store.streak} in a row` : '';
}

// theme
const root = document.documentElement;
if (store.theme) root.dataset.theme = store.theme;
document.getElementById('theme').onclick = () => {
  const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme:dark)').matches;
  store.theme = dark ? 'light' : 'dark'; root.dataset.theme = store.theme; save();
};

// ---------- views ----------
let grade = Number(sessionStorage.getItem?.('mp-grade')) || 10;
let query = '';

function home() {
  document.title = 'Maths Practice · Grade 10 & 11';
  const list = topics.filter((t) => t.grade === grade && (!query || t.title.toLowerCase().includes(query)));
  app.innerHTML = `
    <h1>Maths practice for Grade 10 &amp; 11</h1>
    <p class="sub">Pick a lesson from your textbook. Every question is new, and every answer comes with the working.</p>
    <div class="tabs" role="tablist">
      ${[10, 11].map((g) => `<button class="tab" role="tab" data-g="${g}" aria-selected="${g === grade}">Grade ${g}</button>`).join('')}
    </div>
    <div class="mixed"><div><b>Mixed test · Grade ${grade}</b><div class="meta">${ROUND} questions from random lessons</div></div><a class="btn" href="#/mixed/${grade}">Start</a></div>
    <input class="search" type="search" placeholder="Search lessons…" aria-label="Search lessons" value="${esc(query)}">
    <div class="grid">${list.map(card).join('') || '<p class="empty">No lessons match.</p>'}</div>`;
  app.querySelectorAll('.tab').forEach((b) => (b.onclick = () => { grade = Number(b.dataset.g); try { sessionStorage.setItem('mp-grade', grade); } catch {} home(); }));
  const inp = app.querySelector('.search');
  inp.oninput = () => { query = inp.value.trim().toLowerCase(); const pos = inp.selectionStart; home(); const n = app.querySelector('.search'); n.focus(); n.setSelectionRange(pos, pos); };
}
function card(t) {
  const s = store.topics[t.id]; const p = pct(t);
  return `<a class="card" href="#/t/${t.id}"><div class="n">Lesson ${t.unit}</div><h3>${esc(t.title)}</h3><p>${esc(t.blurb || '')}</p>
    <div class="bar"><i style="width:${s ? p : 0}%"></i></div><div class="meta">${s && s.n ? `${s.ok}/${s.n} correct (${p}%)` : 'Not started'}</div></a>`;
}

function topicPage(id) {
  const t = byId(id); if (!t) return home();
  document.title = `${t.title} · Maths Practice`;
  let level = 0;
  const draw = () => {
    app.innerHTML = `<div class="crumbs"><a href="#/">← All lessons</a></div>
      <h1>${esc(t.title)}</h1><p class="sub">Grade ${t.grade} · Lesson ${t.unit}. ${esc(t.blurb || '')}</p>
      <div class="levels" role="group" aria-label="Difficulty">
        ${[[0, 'All levels'], [1, 'Easy'], [2, 'Medium'], [3, 'Hard']].map(([v, n]) => `<button class="chip" data-l="${v}" aria-pressed="${v === level}">${n}</button>`).join('')}
      </div>
      <button class="btn" id="go">Start ${ROUND} questions</button>`;
    app.querySelectorAll('.chip').forEach((b) => (b.onclick = () => { level = Number(b.dataset.l); draw(); }));
    document.getElementById('go').onclick = () => session({ title: t.title, back: '#/', next: () => generate(t, { level }), topicLevel: level, again: draw });
  };
  draw();
}

function mixedPage(g) {
  const pool = topics.filter((t) => t.grade === Number(g));
  document.title = `Mixed test · Grade ${g}`;
  session({ title: `Mixed test · Grade ${g}`, back: '#/', next: () => generate(pool[Math.floor(Math.random() * pool.length)], { level: 0 }), again: () => mixedPage(g) });
}

// ---------- practice session ----------
function session({ title, back, next, again }) {
  const wrong = []; let i = 0, ok = 0; let q;
  const show = () => {
    if (i >= ROUND) return finish();
    q = next();
    const t = byId(q.topicId);
    app.innerHTML = `<div class="crumbs"><a href="${back}">← Back</a></div>
      <div class="qcard"><div class="qhead"><span>${esc(title)} · Question ${i + 1} of ${ROUND}</span><span>${t.grade === 10 || t.grade === 11 ? esc(t.title) : ''} · ${LEVELS[q.level]}</span></div>
        <div class="qtext">${rich(q.q)}</div>${q.figure ? `<div class="fig">${q.figure}</div>` : ''}
        <div class="choices">${q.choices.map((c, k) => `<button class="choice" data-k="${k}"><b>${k + 1}</b><span>${rich(c)}</span></button>`).join('')}</div>
        <div id="fb"></div><div class="actions"></div></div>`;
    app.querySelectorAll('.choice').forEach((b) => (b.onclick = () => answer(Number(b.dataset.k))));
    app.focus({ preventScroll: true }); window.scrollTo(0, 0);
  };
  let locked = false;
  const answer = (k) => {
    if (locked) return; locked = true;
    const good = k === q.correct; const s = stat(q.topicId);
    s.n++; if (good) { s.ok++; ok++; store.streak++; store.best = Math.max(store.best, store.streak); } else { store.streak = 0; wrong.push(q.id); }
    save(); setStreak();
    app.querySelectorAll('.choice').forEach((b, j) => { b.disabled = true; if (j === q.correct) b.classList.add('right'); else if (j === k) b.classList.add('wrong'); });
    document.getElementById('fb').innerHTML = `<div class="fb ${good ? 'ok' : 'no'}"><h4>${good ? '✓ Correct!' : '✗ Not quite. The answer is ' + rich(q.answer)}</h4><b>Working</b><ol>${q.steps.map((x) => `<li>${rich(x)}</li>`).join('')}</ol></div>`;
    const a = app.querySelector('.actions'); a.innerHTML = `<button class="btn" id="nx">${i + 1 >= ROUND ? 'See results' : 'Next question →'}</button>`;
    const nx = document.getElementById('nx'); nx.onclick = () => { i++; locked = false; show(); }; nx.focus();
  };
  const finish = () => {
    const msg = ok === ROUND ? 'Perfect score! 🎉' : ok >= 7 ? 'Great work!' : ok >= 4 ? 'Good effort. Keep practising.' : 'Keep going. Read the working and try again.';
    app.innerHTML = `<div class="qcard score"><div class="big">${ok}/${ROUND}</div><p>${msg}</p>
      <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap"><button class="btn" id="again">Practise again</button><a class="btn ghost" href="${back}">All lessons</a></div></div>
      ${wrong.length ? `<h2>Review your mistakes</h2><div class="review">${wrong.map((id) => { const r = fromId(topics, id); return `<div class="qcard"><div class="qtext" style="font-size:17px">${rich(r.q)}</div>${r.figure ? `<div class="fig">${r.figure}</div>` : ''}<div class="fb ok"><h4>Answer: ${rich(r.answer)}</h4><ol>${r.steps.map((x) => `<li>${rich(x)}</li>`).join('')}</ol></div></div>`; }).join('')}</div>` : ''}`;
    document.getElementById('again').onclick = again; window.scrollTo(0, 0);
  };
  show();
  // keyboard: 1-4 to answer
  keyHandler = (e) => { if (e.key >= '1' && e.key <= '4' && !locked && app.querySelector('.choice')) answer(Number(e.key) - 1); };
}
let keyHandler = null;
addEventListener('keydown', (e) => keyHandler && keyHandler(e));

// ---------- router ----------
function route() {
  keyHandler = null;
  const [, a, b] = location.hash.split('/');
  if (a === 't' && b) topicPage(b); else if (a === 'mixed') mixedPage(b || 10); else home();
  window.scrollTo(0, 0);
}
addEventListener('hashchange', route);
setStreak(); route();
