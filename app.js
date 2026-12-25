const C = window.COURSE;
const STORAGE_KEY = 'deutschPWA.progress.v1';

const defaultProgress = () => ({
  grammarBest: {},
  readingBest: {},
  flashcards: {},
  writingDrafts: {},
  activeDays: []
});

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultProgress();
    const parsed = JSON.parse(raw);
    return { ...defaultProgress(), ...parsed };
  } catch (e) {
    return defaultProgress();
  }
}

let progress = loadProgress();
let quiz = { answers: {}, submitted: false };
let flash = { queue: [], index: 0, showing: false, finished: false };
let currentWritingId = null;
let currentDraft = '';

const app = document.getElementById('app');
const tabbar = document.getElementById('tabbar');

function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch]));
}

function saveProgress() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

function todayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}

function touchActiveDay() {
  const key = todayKey();
  if (!progress.activeDays.includes(key)) {
    progress.activeDays.push(key);
    saveProgress();
  }
}

function percent(score, total) {
  if (!total) return 0;
  return Math.round((score / total) * 100);
}

function recordGrammar(id, score, total) {
  const value = percent(score, total);
  progress.grammarBest[id] = Math.max(progress.grammarBest[id] || 0, value);
  touchActiveDay();
  saveProgress();
}

function recordReading(id, score, total) {
  const value = percent(score, total);
  progress.readingBest[id] = Math.max(progress.readingBest[id] || 0, value);
  touchActiveDay();
  saveProgress();
}

function wordCount(text) {
  return text.trim() ? text.trim().split(/\s+/).length : 0;
}

function parseRoute() {
  const raw = location.hash.replace(/^#\/?/, '');
  const parts = raw.split('/').filter(Boolean);
  if (!parts.length) return { name: 'home' };
  if (parts[0] === 'lessons') {
    return parts[1] ? { name: 'lesson', id: parts[1] } : { name: 'lessons' };
  }
  if (parts[0] === 'practice') {
    const sub = parts[1] || 'vocab';
    if (sub === 'reading') {
      return parts[2] ? { name: 'reading', id: parts[2] } : { name: 'readings' };
    }
    if (sub === 'writing') {
      return parts[2] ? { name: 'writing', id: parts[2] } : { name: 'writings' };
    }
    return { name: 'vocab' };
  }
  if (parts[0] === 'progress') return { name: 'progress' };
  if (parts[0] === 'settings') return { name: 'settings' };
  return { name: 'home' };
}

function getQuizQuestions(key) {
  if (key.startsWith('grammar:')) {
    const lesson = C.lessons.find(l => l.id === key.slice(8));
    return lesson ? lesson.quiz : [];
  }
  if (key.startsWith('reading:')) {
    const text = C.readings.find(r => r.id === key.slice(8));
    return text ? text.questions : [];
  }
  return [];
}

function quizView(questions, key) {
  const score = questions.reduce((sum, q, i) => sum + (quiz.answers[i] === q.correct ? 1 : 0), 0);
  const answered = Object.keys(quiz.answers).length;
  return `
    <section class="card quiz" data-key="${esc(key)}">
      <h2>تست</h2>
      ${questions.map((q, qi) => `
        <div class="question">
          <p class="qtext">${qi + 1}. ${esc(q.q)}</p>
          <div class="options">
            ${q.options.map((opt, oi) => {
              const selected = quiz.answers[qi] === oi;
              let cls = 'quiz-option';
              if (quiz.submitted) {
                if (oi === q.correct) cls += ' correct';
                else if (selected) cls += ' wrong';
              } else if (selected) {
                cls += ' selected';
              }
              return `<button class="${cls}" data-action="quiz-answer" data-q="${qi}" data-o="${oi}" ${quiz.submitted ? 'disabled' : ''}>${esc(opt)}</button>`;
            }).join('')}
          </div>
          ${quiz.submitted ? `<p class="explanation">${esc(q.explanation)}</p>` : ''}
        </div>
      `).join('')}
      ${quiz.submitted ? `
        <p class="score">نتیجه: ${score} از ${questions.length}</p>
        <button class="btn btn-secondary" data-action="quiz-retry">تلاش دوباره</button>
      ` : `
        <button class="btn btn-primary" data-action="quiz-submit" data-key="${esc(key)}" ${answered < questions.length ? 'disabled' : ''}>ثبت و دیدن نتیجه</button>
      `}
    </section>
  `;
}

const weekTitles = {
  1: 'پایه‌ها · A1',
  2: 'روال‌ها و Perfekt · A1/A2',
  3: 'گرامر A2',
  4: 'جمع‌بندی و آزمون'
};

function weekCards() {
  return [1, 2, 3, 4].map(week => {
    const lessons = C.lessons.filter(l => l.week === week);
    const done = lessons.filter(l => progress.grammarBest[l.id] !== undefined).length;
    const next = lessons.find(l => progress.grammarBest[l.id] === undefined) || lessons[0];
    const pct = Math.round((done / lessons.length) * 100);
    return `
      <a class="card week-card" href="#/lesson/${next.id}">
        <div class="row-between">
          <strong>هفتهٔ ${week}: ${weekTitles[week]}</strong>
          <span class="badge">${done}/${lessons.length}</span>
        </div>
        <div class="progress"><div style="width:${pct}%"></div></div>
        <small>${done} درس تکمیل شده</small>
      </a>
    `;
  }).join('');
}

function homeView() {
  const completed = Object.keys(progress.grammarBest).length;
  const total = C.lessons.length;
  const pct = Math.round((completed / total) * 100);
  const next = C.lessons.find(l => progress.grammarBest[l.id] === undefined) || C.lessons[0];
  return `
    <section class="hero card">
      <span class="badge">دورهٔ ۴ هفته‌ای A1/A2</span>
      <h1>DeutschTrainer</h1>
      <p>آلمانی را آفلاین، رایگان و با رابط فارسی تمرین کنید.</p>
      <div class="progress"><div style="width:${pct}%"></div></div>
      <p>${completed} از ${total} درس تکمیل شده</p>
      <a class="btn btn-primary" href="#/lesson/${next.id}">${completed ? 'ادامهٔ درس بعدی' : 'شروع دوره'}</a>
    </section>

    <div class="stats">
      <div class="stat"><strong>${completed}</strong><span>درس گرامر</span></div>
      <div class="stat"><strong>${Object.keys(progress.readingBest).length}</strong><span>متن خواندن</span></div>
      <div class="stat"><strong>${progress.activeDays.length}</strong><span>روز فعالیت</span></div>
    </div>

    <h2>برنامهٔ یک‌ماهه</h2>
    ${weekCards()}

    <section class="card">
      <h2>تمرین سریع</h2>
      <a class="row" href="#/practice/vocab"><span>واژگان و فلش‌کارت</span><span>←</span></a>
      <a class="row" href="#/practice/reading"><span>خواندن با سؤال</span><span>←</span></a>
      <a class="row" href="#/practice/writing"><span>نوشتن با پاسخ نمونه</span><span>←</span></a>
    </section>

    <div class="notice">برای نصب روی آیفون: در Safari روی Share بزنید و Add to Home Screen را انتخاب کنید.</div>
  `;
}

function lessonsView() {
  return `
    <h1>درس‌ها</h1>
    ${[1, 2, 3, 4].map(week => {
      const lessons = C.lessons.filter(l => l.week === week);
      return `
        <section class="card">
          <h2>هفتهٔ ${week}: ${weekTitles[week]}</h2>
          ${lessons.map(l => `
            <a class="row" href="#/lesson/${l.id}">
              <span>${l.day}. ${esc(l.title)}</span>
              <span class="badge">${progress.grammarBest[l.id] !== undefined ? progress.grammarBest[l.id] + '%' : 'شروع'}</span>
            </a>
          `).join('')}
        </section>
      `;
    }).join('')}
  `;
}

function lessonView(id) {
  const lesson = C.lessons.find(l => l.id === id);
  if (!lesson) return notFoundView();
  return `
    <a class="back" href="#/lessons">→ بازگشت به درس‌ها</a>
    <section class="card">
      <span class="badge">هفتهٔ ${lesson.week} · روز ${lesson.day}</span>
      <h1>${esc(lesson.title)}</h1>
      <h3>${esc(lesson.topic)}</h3>
      <p>${esc(lesson.explanation)}</p>
      ${lesson.examples.map(e => `
        <div class="example">
          <div class="de" dir="ltr" lang="de">${esc(e.de)}</div>
          <div>${esc(e.fa)}</div>
        </div>
      `).join('')}
    </section>
    ${quizView(lesson.quiz, `grammar:${lesson.id}`)}
  `;
}

function practiceHeader(active) {
  return `
    <div class="segmented">
      <a class="${active === 'vocab' ? 'active' : ''}" href="#/practice/vocab">واژگان</a>
      <a class="${active === 'reading' ? 'active' : ''}" href="#/practice/reading">خواندن</a>
      <a class="${active === 'writing' ? 'active' : ''}" href="#/practice/writing">نوشتن</a>
    </div>
  `;
}

function currentFlashWord() {
  if (flash.index >= flash.queue.length) return null;
  const id = flash.queue[flash.index];
  return C.vocabulary.find(w => w.id === id) || null;
}

function startFlash(all) {
  const words = all ? C.vocabulary : C.vocabulary.filter(w => {
    const state = progress.flashcards[w.id];
    return !state || state.due <= Date.now();
  });
  flash.queue = words.map(w => w.id);
  flash.index = 0;
  flash.showing = false;
  flash.finished = false;
}

function ensureFlashQueue() {
  if (flash.queue.length || flash.finished) return;
  const due = C.vocabulary.filter(w => {
    const state = progress.flashcards[w.id];
    return !state || state.due <= Date.now();
  });
  if (due.length) {
    flash.queue = due.map(w => w.id);
    flash.index = 0;
    flash.showing = false;
  } else {
    flash.finished = true;
  }
}

function advanceFlash() {
  flash.index += 1;
  flash.showing = false;
  if (flash.index >= flash.queue.length) {
    flash.queue = [];
    flash.index = 0;
    flash.finished = true;
  }
}

function flashcardView() {
  ensureFlashQueue();
  const word = currentFlashWord();
  if (!word) {
    return `
      <section class="card center">
        <div class="big-icon">✓</div>
        <h2>برای امروز همهٔ کارت‌های سررسید مرور شدند</h2>
        <button class="btn btn-primary" data-action="flash-start-all">مرور همهٔ واژه‌ها</button>
        <button class="btn btn-secondary" data-action="flash-start-due">مرور سررسیدها</button>
      </section>
      ${wordListView()}
    `;
  }
  return `
    <section class="card flashcard" data-action="flash-show">
      <div class="row-between">
        <span class="badge">کارت ${flash.index + 1} از ${flash.queue.length}</span>
        <span class="muted">برای دیدن معنی بزنید</span>
      </div>
      <h1 class="de" dir="ltr" lang="de">${esc(word.word)}</h1>
      ${flash.showing ? `
        <p class="translation">${esc(word.fa)}</p>
        <div class="example">
          <div class="de" dir="ltr" lang="de">${esc(word.example)}</div>
          <div>${esc(word.exampleFa)}</div>
        </div>
      ` : `<p class="muted">برای دیدن معنی و مثال ضربه بزنید.</p>`}
    </section>
    <div class="button-row">
      <button class="btn btn-secondary" data-action="flash-again" ${flash.showing ? '' : 'disabled'}>دوباره</button>
      <button class="btn btn-primary" data-action="flash-got" ${flash.showing ? '' : 'disabled'}>یاد گرفتم</button>
    </div>
    ${wordListView()}
  `;
}

function wordListView() {
  return `
    <details class="card">
      <summary>فهرست همهٔ واژه‌ها (${C.vocabulary.length})</summary>
      <div class="word-list">
        ${C.vocabulary.map(w => `
          <div class="word-row">
            <div>
              <strong class="de" dir="ltr" lang="de">${esc(w.word)}</strong>
              <span class="muted"> — ${esc(w.fa)}</span>
            </div>
            <div class="de small" dir="ltr" lang="de">${esc(w.example)}</div>
            <div class="small muted">${esc(w.exampleFa)}</div>
          </div>
        `).join('')}
      </div>
    </details>
  `;
}

function readingsView() {
  return `
    <h1>خواندن</h1>
    ${C.readings.map(r => `
      <a class="card row" href="#/practice/reading/${r.id}">
        <div>
          <span class="badge">${r.level}</span>
          <strong>${esc(r.title)}</strong>
          <div class="muted">${r.questions.length} سؤال</div>
        </div>
        <span>${progress.readingBest[r.id] !== undefined ? progress.readingBest[r.id] + '%' : '←'}</span>
      </a>
    `).join('')}
  `;
}

function readingView(id) {
  const text = C.readings.find(r => r.id === id);
  if (!text) return notFoundView();
  return `
    <a class="back" href="#/practice/reading">→ بازگشت به خواندن</a>
    <section class="card">
      <span class="badge">${text.level}</span>
      <h1>${esc(text.title)}</h1>
      <p class="de" dir="ltr" lang="de">${esc(text.body)}</p>
    </section>
    ${quizView(text.questions, `reading:${text.id}`)}
  `;
}

function writingsView() {
  return `
    <h1>نوشتن</h1>
    ${C.writing.map(w => `
      <a class="card row" href="#/practice/writing/${w.id}">
        <div>
          <span class="badge">${w.level}</span>
          <strong>${esc(w.title)}</strong>
          <div class="muted">${esc(w.task)}</div>
        </div>
        <span>←</span>
      </a>
    `).join('')}
  `;
}

function writingView(id) {
  const prompt = C.writing.find(w => w.id === id);
  if (!prompt) return notFoundView();
  if (currentWritingId !== prompt.id) {
    currentWritingId = prompt.id;
    currentDraft = progress.writingDrafts[prompt.id] || '';
  }
  return `
    <a class="back" href="#/practice/writing">→ بازگشت به نوشتن</a>
    <section class="card">
      <span class="badge">${prompt.level}</span>
      <h1>${esc(prompt.title)}</h1>
      <p>${esc(prompt.task)}</p>
      <h3>الزامات</h3>
      <ul>${prompt.requirements.map(r => `<li>${esc(r)}</li>`).join('')}</ul>
      <label for="draft">پیش‌نویس شما</label>
      <textarea id="draft" class="textarea" rows="8" placeholder="متن آلمانی خود را اینجا بنویسید...">${esc(currentDraft)}</textarea>
      <div class="row-between">
        <span id="wordcount" class="muted">${wordCount(currentDraft)} کلمه</span>
        <button class="btn btn-primary" data-action="save-draft" data-id="${prompt.id}">ذخیرهٔ پیش‌نویس</button>
      </div>
      <details class="model-answer">
        <summary>دیدن پاسخ نمونه</summary>
        <div class="de" dir="ltr" lang="de">${esc(prompt.modelAnswer)}</div>
        <p>${esc(prompt.modelAnswerFa)}</p>
      </details>
    </section>
  `;
}

function progressView() {
  return `
    <h1>پیشرفت</h1>
    <div class="stats">
      <div class="stat"><strong>${Object.keys(progress.grammarBest).length}</strong><span>درس گرامر</span></div>
      <div class="stat"><strong>${Object.keys(progress.readingBest).length}</strong><span>متن خواندن</span></div>
      <div class="stat"><strong>${progress.activeDays.length}</strong><span>روز فعالیت</span></div>
    </div>
    <section class="card">
      <h2>بهترین نتایج گرامر</h2>
      ${C.lessons.map(l => `
        <div class="row">
          <span>${l.day}. ${esc(l.title)}</span>
          <span class="badge">${progress.grammarBest[l.id] !== undefined ? progress.grammarBest[l.id] + '%' : '—'}</span>
        </div>
      `).join('')}
    </section>
    <section class="card">
      <h2>بهترین نتایج خواندن</h2>
      ${C.readings.map(r => `
        <div class="row">
          <span>${esc(r.title)}</span>
          <span class="badge">${progress.readingBest[r.id] !== undefined ? progress.readingBest[r.id] + '%' : '—'}</span>
        </div>
      `).join('')}
    </section>
    <section class="card">
      <h2>نوشتن</h2>
      <p>${Object.keys(progress.writingDrafts).length} پیش‌نویس ذخیره شده</p>
    </section>
  `;
}

function settingsView() {
  return `
    <h1>تنظیمات</h1>
    <section class="card">
      <h2>نصب روی آیفون</h2>
      <ol>
        <li>این صفحه را در Safari باز کنید.</li>
        <li>روی Share بزنید.</li>
        <li>Add to Home Screen را انتخاب کنید.</li>
        <li>Open as Web App را روشن کنید و Add را بزنید.</li>
      </ol>
      <p class="muted">برای کار آفلاین، ابتدا یک بار با اینترنت صفحه را باز کنید تا فایل‌ها کش شوند.</p>
    </section>
    <section class="card">
      <h2>درباره</h2>
      <p>DeutschTrainer نسخهٔ ۱٫۰ — دورهٔ آفلاین و رایگان A1/A2 با رابط فارسی.</p>
      <p>هیچ حساب کاربری، تبلیغ یا اشتراکی وجود ندارد. اطلاعات فقط در حافظهٔ همین مرورگر ذخیره می‌شود.</p>
    </section>
    <section class="card">
      <button class="btn btn-danger" data-action="reset-progress">ریست پیشرفت</button>
    </section>
  `;
}

function notFoundView() {
  return `<section class="card center"><h1>یافت نشد</h1><a class="btn btn-primary" href="#/">بازگشت به خانه</a></section>`;
}

function renderTabbar(route) {
  const practiceActive = ['vocab', 'readings', 'reading', 'writings', 'writing'].includes(route.name);
  const tabs = [
    { hash: '#/', label: 'خانه', icon: '🏠', active: route.name === 'home' },
    { hash: '#/lessons', label: 'درس‌ها', icon: '📚', active: route.name === 'lessons' || route.name === 'lesson' },
    { hash: '#/practice', label: 'تمرین', icon: '✏️', active: practiceActive },
    { hash: '#/progress', label: 'پیشرفت', icon: '📊', active: route.name === 'progress' },
    { hash: '#/settings', label: 'تنظیمات', icon: '⚙️', active: route.name === 'settings' }
  ];
  tabbar.innerHTML = tabs.map(t => `
    <a class="tab ${t.active ? 'active' : ''}" href="${t.hash}">
      <span class="tab-icon">${t.icon}</span>
      <span>${t.label}</span>
    </a>
  `).join('');
}

function render() {
  const route = parseRoute();
  const y = window.scrollY;
  let content = '';
  if (route.name === 'home') content = homeView();
  else if (route.name === 'lessons') content = lessonsView();
  else if (route.name === 'lesson') content = lessonView(route.id);
  else if (route.name === 'vocab') content = practiceHeader('vocab') + flashcardView();
  else if (route.name === 'readings') content = practiceHeader('reading') + readingsView();
  else if (route.name === 'reading') content = practiceHeader('reading') + readingView(route.id);
  else if (route.name === 'writings') content = practiceHeader('writing') + writingsView();
  else if (route.name === 'writing') content = practiceHeader('writing') + writingView(route.id);
  else if (route.name === 'progress') content = progressView();
  else if (route.name === 'settings') content = settingsView();
  else content = notFoundView();
  app.innerHTML = `<main class="container">${content}</main>`;
  renderTabbar(route);
  window.scrollTo(0, y);
}

function onRouteChange() {
  if (currentWritingId) {
    progress.writingDrafts[currentWritingId] = currentDraft;
    touchActiveDay();
    saveProgress();
  }
  quiz = { answers: {}, submitted: false };
  flash = { queue: [], index: 0, showing: false, finished: false };
  currentWritingId = null;
  currentDraft = '';
  render();
  window.scrollTo(0, 0);
}

function showToast(message) {
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 2200);
}

document.addEventListener('click', event => {
  const el = event.target.closest('[data-action]');
  if (!el) return;
  const action = el.dataset.action;

  if (action === 'quiz-answer') {
    quiz.answers[el.dataset.q] = Number(el.dataset.o);
    render();
  } else if (action === 'quiz-submit') {
    const key = el.dataset.key;
    const questions = getQuizQuestions(key);
    const score = questions.reduce((sum, q, i) => sum + (quiz.answers[i] === q.correct ? 1 : 0), 0);
    if (key.startsWith('grammar:')) recordGrammar(key.slice(8), score, questions.length);
    if (key.startsWith('reading:')) recordReading(key.slice(8), score, questions.length);
    quiz.submitted = true;
    render();
  } else if (action === 'quiz-retry') {
    quiz = { answers: {}, submitted: false };
    render();
  } else if (action === 'flash-show') {
    flash.showing = true;
    render();
  } else if (action === 'flash-start-all') {
    startFlash(true);
    render();
  } else if (action === 'flash-start-due') {
    startFlash(false);
    render();
  } else if (action === 'flash-again' || action === 'flash-got') {
    const word = currentFlashWord();
    if (!word) return;
    const gotIt = action === 'flash-got';
    const old = progress.flashcards[word.id];
    if (gotIt) {
      const nextInterval = !old || old.intervalDays === 0 ? 1 : Math.min(old.intervalDays * 2, 30);
      const due = new Date();
      due.setDate(due.getDate() + nextInterval);
      progress.flashcards[word.id] = { due: due.getTime(), intervalDays: nextInterval };
    } else {
      progress.flashcards[word.id] = { due: Date.now() + 10 * 60 * 1000, intervalDays: 0 };
    }
    touchActiveDay();
    saveProgress();
    advanceFlash();
    render();
  } else if (action === 'save-draft') {
    const id = el.dataset.id;
    progress.writingDrafts[id] = currentDraft;
    touchActiveDay();
    saveProgress();
    showToast('پیش‌نویس ذخیره شد');
  } else if (action === 'reset-progress') {
    if (confirm('همهٔ امتیازها، کارت‌ها و پیش‌نویس‌ها پاک شوند؟')) {
      progress = defaultProgress();
      touchActiveDay();
      saveProgress();
      render();
      showToast('پیشرفت ریست شد');
    }
  }
});

document.addEventListener('input', event => {
  if (event.target.id === 'draft') {
    currentDraft = event.target.value;
    const counter = document.getElementById('wordcount');
    if (counter) counter.textContent = `${wordCount(currentDraft)} کلمه`;
  }
});

window.addEventListener('hashchange', onRouteChange);

onRouteChange();

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}
