const lessons = [
  { id: 'greetings', title: 'سلام و احوال‌پرسی', description: 'سلام‌کردن و شروع یک گفت‌وگو', icon: '01', words: [
    ['Guten Morgen', 'صبح بخیر'], ['Guten Tag', 'روز بخیر'], ['Guten Abend', 'عصر بخیر'], ['Hallo', 'سلام'], ['Auf Wiedersehen', 'خداحافظ'], ['Tschüss', 'بای'], ['Wie geht es Ihnen?', 'حال شما چطور است؟'], ['Gut, danke.', 'خوبم، ممنون.'], ['Und Ihnen?', 'و شما؟'], ['Bis bald!', 'به‌زودی می‌بینمت!']
  ]},
  { id: 'introductions', title: 'معرفی خود', description: 'اسم، کشور و زبان‌هایی که بلدی', icon: '02', words: [
    ['Ich heiße ...', 'اسم من ... است.'], ['Wie heißen Sie?', 'اسم شما چیست؟'], ['Ich komme aus dem Iran.', 'من اهل ایران هستم.'], ['Woher kommen Sie?', 'اهل کجا هستید؟'], ['Ich wohne in ...', 'من در ... زندگی می‌کنم.'], ['Ich spreche Persisch.', 'من فارسی صحبت می‌کنم.'], ['Ich lerne Deutsch.', 'من آلمانی یاد می‌گیرم.'], ['Freut mich.', 'از آشنایی خوشوقتم.'], ['die Sprache', 'زبان'], ['der Name', 'اسم']
  ]},
  { id: 'everyday', title: 'عبارت‌های روزمره', description: 'لطفاً، تشکر و پرسیدن سؤال', icon: '03', words: [
    ['Bitte', 'لطفاً / خواهش می‌کنم'], ['Danke schön', 'خیلی ممنون'], ['Entschuldigung', 'ببخشید'], ['Ja', 'بله'], ['Nein', 'نه'], ['Ich verstehe nicht.', 'متوجه نمی‌شوم.'], ['Sprechen Sie Englisch?', 'انگلیسی صحبت می‌کنید؟'], ['Können Sie mir helfen?', 'می‌توانید به من کمک کنید؟'], ['Wie viel kostet das?', 'این چقدر قیمت دارد؟'], ['Wo ist die Toilette?', 'دستشویی کجاست؟']
  ]},
  { id: 'numbers', title: 'اعداد ۱ تا ۱۰', description: 'عددهای پایه برای خرید و گفت‌وگو', icon: '04', words: [
    ['eins', 'یک'], ['zwei', 'دو'], ['drei', 'سه'], ['vier', 'چهار'], ['fünf', 'پنج'], ['sechs', 'شش'], ['sieben', 'هفت'], ['acht', 'هشت'], ['neun', 'نه'], ['zehn', 'ده']
  ]}
].map((lesson) => ({ ...lesson, words: lesson.words.map(([de, fa], index) => ({ id: `${lesson.id}-${index}`, de, fa, lessonId: lesson.id })) }));
const allWords = lessons.flatMap((lesson) => lesson.words);
const STORAGE_KEY = 'almaniyar-progress-v1';
const state = { learned: new Set(), correct: 0, questionNumber: 1, currentQuestion: null, answered: false, toastTimer: null };
let deferredInstallPrompt = null;

function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    state.learned = new Set(Array.isArray(saved.learned) ? saved.learned.filter((id) => allWords.some((word) => word.id === id)) : []);
    state.correct = Number.isInteger(saved.correct) && saved.correct >= 0 ? saved.correct : 0;
  } catch (error) {
    console.error('Could not load saved learning progress:', error);
    showToast('خواندن پیشرفت ذخیره‌شده ممکن نشد.');
  }
}
function saveProgress() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ learned: [...state.learned], correct: state.correct }));
  } catch (error) {
    console.error('Could not save learning progress:', error);
    showToast('ذخیره‌سازی در این مرورگر در دسترس نیست.');
  }
}
function faNumber(value) { return new Intl.NumberFormat('fa-IR').format(value); }
function showToast(message) {
  const toast = document.querySelector('#toast');
  toast.textContent = message;
  toast.classList.add('visible');
  clearTimeout(state.toastTimer);
  state.toastTimer = setTimeout(() => toast.classList.remove('visible'), 2400);
}
function renderStats() {
  document.querySelector('#learned-count').textContent = faNumber(state.learned.size);
  document.querySelector('#streak-count').textContent = faNumber(state.correct);
}
function renderLessons() {
  const markup = lessons.map((lesson) => {
    const learned = lesson.words.filter((word) => state.learned.has(word.id)).length;
    const percent = Math.round((learned / lesson.words.length) * 100);
    return `<button class="lesson-card" type="button" data-lesson="${lesson.id}"><span class="lesson-number">${lesson.icon}</span><h3>${lesson.title}</h3><p>${lesson.description}</p><span class="lesson-meta"><span>${faNumber(lesson.words.length)} واژه</span><span>${faNumber(percent)}٪</span></span><span class="lesson-progress"><span style="width:${percent}%"></span></span></button>`;
  }).join('');
  document.querySelector('#home-lessons').innerHTML = markup;
  document.querySelectorAll('#category-filter option:not(:first-child)').forEach((option) => option.remove());
  lessons.forEach((lesson) => {
    const option = document.createElement('option');
    option.value = lesson.id;
    option.textContent = lesson.title;
    document.querySelector('#category-filter').append(option);
  });
  document.querySelectorAll('[data-lesson]').forEach((button) => button.addEventListener('click', () => {
    document.querySelector('#category-filter').value = button.dataset.lesson;
    navigate('learn');
    renderWords();
  }));
}
function renderWords() {
  const search = document.querySelector('#search-input').value.trim().toLocaleLowerCase();
  const category = document.querySelector('#category-filter').value;
  const visible = allWords.filter((word) => (category === 'all' || word.lessonId === category) && `${word.de} ${word.fa}`.toLocaleLowerCase().includes(search));
  document.querySelector('#word-list').innerHTML = visible.map((word, index) => `<article class="word-card"><span class="word-number">${faNumber(index + 1)}</span><div class="word-details"><h3 lang="de">${word.de}</h3><p>${word.fa}</p></div><div class="word-actions"><button class="icon-button" type="button" data-speak="${word.id}" aria-label="شنیدن ${word.de}">🔊</button><button class="icon-button ${state.learned.has(word.id) ? 'learned' : ''}" type="button" data-learn="${word.id}" aria-label="${state.learned.has(word.id) ? 'حذف از' : 'علامت‌گذاری به‌عنوان'} یادگرفته‌شده">${state.learned.has(word.id) ? '✓' : '＋'}</button></div></article>`).join('');
  document.querySelector('#empty-state').hidden = visible.length > 0;
  document.querySelectorAll('[data-speak]').forEach((button) => button.addEventListener('click', () => speak(allWords.find((word) => word.id === button.dataset.speak)?.de)));
  document.querySelectorAll('[data-learn]').forEach((button) => button.addEventListener('click', () => {
    const id = button.dataset.learn;
    if (state.learned.has(id)) state.learned.delete(id); else state.learned.add(id);
    saveProgress();
    renderStats();
    renderLessons();
    renderWords();
  }));
}
function speak(text) {
  if (!text) return;
  if (!('speechSynthesis' in window)) { showToast('پخش گفتار در این مرورگر پشتیبانی نمی‌شود.'); return; }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'de-DE';
  utterance.rate = 0.82;
  window.speechSynthesis.speak(utterance);
}
function shuffle(items) {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const other = Math.floor(Math.random() * (index + 1));
    [result[index], result[other]] = [result[other], result[index]];
  }
  return result;
}
function newQuestion() {
  const word = allWords[Math.floor(Math.random() * allWords.length)];
  const distractors = shuffle(allWords.filter((item) => item.id !== word.id)).slice(0, 3).map((item) => item.fa);
  state.currentQuestion = { word, options: shuffle([word.fa, ...distractors]) };
  state.answered = false;
  document.querySelector('#quiz-round').textContent = `سؤال ${faNumber(state.questionNumber)}`;
  document.querySelector('#quiz-word').textContent = word.de;
  document.querySelector('#quiz-feedback').textContent = '';
  document.querySelector('#quiz-feedback').classList.remove('incorrect');
  document.querySelector('#quiz-options').innerHTML = state.currentQuestion.options.map((option) => `<button class="option-button" type="button" data-answer="${encodeURIComponent(option)}">${option}</button>`).join('');
  document.querySelectorAll('[data-answer]').forEach((button) => button.addEventListener('click', () => answerQuestion(decodeURIComponent(button.dataset.answer))));
}
function answerQuestion(answer) {
  if (state.answered || !state.currentQuestion) return;
  state.answered = true;
  const correct = answer === state.currentQuestion.word.fa;
  const feedback = document.querySelector('#quiz-feedback');
  document.querySelectorAll('[data-answer]').forEach((button) => {
    const value = decodeURIComponent(button.dataset.answer);
    button.disabled = true;
    if (value === state.currentQuestion.word.fa) button.classList.add('correct');
    else if (value === answer) button.classList.add('wrong');
  });
  if (correct) {
    state.correct += 1;
    state.learned.add(state.currentQuestion.word.id);
    feedback.textContent = 'آفرین! پاسخ درست است.';
  } else {
    feedback.textContent = `پاسخ درست: ${state.currentQuestion.word.fa}`;
    feedback.classList.add('incorrect');
  }
  saveProgress();
  renderStats();
  renderLessons();
}
function navigate(viewName) {
  document.querySelectorAll('.view').forEach((view) => { view.hidden = view.id !== `${viewName}-view`; });
  document.querySelectorAll('.nav-item').forEach((button) => button.classList.toggle('active', button.dataset.view === viewName));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
document.querySelectorAll('[data-view]').forEach((button) => button.addEventListener('click', () => navigate(button.dataset.view)));
document.querySelectorAll('[data-go]').forEach((button) => button.addEventListener('click', () => navigate(button.dataset.go)));
document.querySelector('#search-input').addEventListener('input', renderWords);
document.querySelector('#category-filter').addEventListener('change', renderWords);
document.querySelector('#speak-quiz').addEventListener('click', () => speak(state.currentQuestion?.word.de));
document.querySelector('#next-question').addEventListener('click', () => { state.questionNumber += 1; newQuestion(); });
document.querySelector('#install-button').addEventListener('click', async () => {
  if (!deferredInstallPrompt) { showToast('در Safari: اشتراک‌گذاری ← افزودن به صفحه‌ی اصلی'); return; }
  deferredInstallPrompt.prompt();
  await deferredInstallPrompt.userChoice;
  deferredInstallPrompt = null;
  document.querySelector('#install-button').hidden = true;
});
window.addEventListener('beforeinstallprompt', (event) => {
  event.preventDefault();
  deferredInstallPrompt = event;
  document.querySelector('#install-button').hidden = false;
});

loadProgress();
renderStats();
renderLessons();
renderWords();
newQuestion();
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  window.addEventListener('load', () => navigator.serviceWorker.register(new URL('./sw.js', document.baseURI)).catch((error) => {
    console.error('Service worker registration failed:', error);
  }));
}
