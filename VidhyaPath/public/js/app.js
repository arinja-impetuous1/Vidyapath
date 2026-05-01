// VidhyaPath — app.js
// All frontend logic: navigation, language, quiz, AI tools

// ── STATE ─────────────────────────────────────────────────────
const state = {
  lang: 'en',
  category: '',
  stream: '',
  chapter: '',
  quiz: [],
  answers: [],
  currentQ: 0,
  score: 0,
  userName: 'Student',
  imageData: null,
};

// ── API BASE (change if deploying elsewhere) ──────────────────
const API_BASE = 'http://localhost:3000';

// ── TRANSLATIONS ──────────────────────────────────────────────
// All UI strings that need language switching
const T = {
  en: {
    welcome_badge: '🌸 Multilingual Learning Platform',
    welcome_title_1: 'Learn Without',
    welcome_title_em: 'Language',
    welcome_title_2: 'Barriers',
    welcome_sub: 'Personalised quizzes, AI-powered study plans, and full Hindi/English support — built for every Indian student.',
    start_btn: 'Start Learning →',

    auth_title: 'Welcome!',
    auth_sub: 'Sign in or create an account to begin your journey.',
    tab_login: 'Login',
    tab_signup: 'Sign Up',
    login_btn: 'Login →',
    signup_btn: 'Create Account →',

    lang_title: 'Choose Your Language',
    lang_sub: 'All content, quizzes, and AI responses will use your chosen language.',
    lang_en_label: 'English',
    lang_en_sub: 'All content in English',
    lang_hi_label: 'हिन्दी',
    lang_hi_sub: 'सभी सामग्री हिंदी में',

    cat_title: 'What describes you?',
    cat_sub: 'Choose your current education level to get personalised content.',
    cat_ug: 'Undergraduate',
    cat_hs: 'Higher Secondary',
    cat_10: 'Class 10',
    sel_branch: 'Select your B.Tech branch:',
    sel_course: 'Choose a course:',
    sel_class: 'Select Class:',
    sel_subject: 'Subject:',
    sel_chapter: 'Chapter:',
    sel_subarea: 'Choose subject area:',
    start_quiz_btn: 'Start Quiz →',

    quiz_loading: 'Loading quiz...',
    q_of: 'Question',
    of: 'of',
    prev: '← Prev',
    next: 'Next →',
    submit: 'Submit Quiz →',

    result_title_excellent: '🌟 Excellent!',
    result_title_good: '👍 Good Job!',
    result_title_keep: '📖 Keep Going!',
    result_title_start: "💪 Let's Start!",
    result_tag_excellent: 'You have a strong foundation!',
    result_tag_good: 'You are on the right track.',
    result_tag_keep: 'A bit more practice needed.',
    result_tag_start: "Let's build your foundation.",

    plan_label: 'AI-Generated Study Plan',
    plan_assessment: 'Assessment',
    plan_starting: 'Starting Point',
    plan_3day: '3-Day Plan',
    plan_resources: 'Resources',

    tools_title: 'AI Learning Assistant',
    tools_sub: 'Speak, upload, or ask — in Hindi or English.',
    tool_voice: 'Voice Input',
    tool_voice_sub: 'Speak in Hindi or English',
    tool_image: 'Upload Image',
    tool_image_sub: 'Ask questions about images',
    tool_yt: 'YouTube Link',
    tool_yt_sub: 'Get simplified explanation',
    tool_text: 'Paste Text / Ask',
    tool_text_sub: 'AI answers any question',
    mic_tap: 'Tap the mic to speak',
    mic_recognised: 'Recognised! Getting AI answer...',
    img_choose: '📷 Choose Image',
    img_placeholder: 'Ask a question about this image...',
    img_ask: 'Ask AI →',
    yt_label: 'Paste YouTube URL:',
    yt_btn: 'Explain in my language →',
    text_label: 'Your question:',
    text_placeholder: 'Type or paste text, then ask anything...',
    text_btn: 'Get AI Answer →',

    back_btn: '← Back',
    continue_btn: 'Continue →',
    try_again: 'Try Again',
    ai_tools: 'AI Tools 🎤',
    home: 'Home',
    results_back: '← Results',

    toast_choose_lang: 'Please choose a language',
    toast_complete: 'Please complete all selections',
    toast_select_answer: 'Please select an answer',
    toast_upload_image: 'Please upload an image first',
    toast_type_q: 'Please type your question',
    toast_yt_url: 'Please enter a YouTube URL',
    toast_no_mic: 'Speech recognition not supported in this browser',
    err_response: 'Sorry, could not get a response. Please try again.',
  },
  hi: {
    welcome_badge: '🌸 बहुभाषी शिक्षण मंच',
    welcome_title_1: 'सीखें बिना',
    welcome_title_em: 'भाषा',
    welcome_title_2: 'की बाधा के',
    welcome_sub: 'व्यक्तिगत क्विज़, AI-संचालित अध्ययन योजनाएं, और पूर्ण हिंदी/अंग्रेज़ी समर्थन — हर भारतीय छात्र के लिए।',
    start_btn: 'सीखना शुरू करें →',

    auth_title: 'स्वागत है!',
    auth_sub: 'शुरू करने के लिए साइन इन करें या अकाउंट बनाएं।',
    tab_login: 'लॉगिन',
    tab_signup: 'साइन अप',
    login_btn: 'लॉगिन →',
    signup_btn: 'अकाउंट बनाएं →',

    lang_title: 'भाषा चुनें',
    lang_sub: 'सभी सामग्री, क्विज़ और AI उत्तर आपकी चुनी भाषा में होंगे।',
    lang_en_label: 'English',
    lang_en_sub: 'All content in English',
    lang_hi_label: 'हिन्दी',
    lang_hi_sub: 'सभी सामग्री हिंदी में',

    cat_title: 'आप क्या हैं?',
    cat_sub: 'व्यक्तिगत सामग्री पाने के लिए अपना स्तर चुनें।',
    cat_ug: 'स्नातक (Undergraduate)',
    cat_hs: 'उच्च माध्यमिक (Higher Secondary)',
    cat_10: 'कक्षा 10',
    sel_branch: 'B.Tech शाखा चुनें:',
    sel_course: 'कोर्स चुनें:',
    sel_class: 'कक्षा चुनें:',
    sel_subject: 'विषय:',
    sel_chapter: 'अध्याय:',
    sel_subarea: 'विषय क्षेत्र चुनें:',
    start_quiz_btn: 'क्विज़ शुरू करें →',

    quiz_loading: 'क्विज़ लोड हो रही है...',
    q_of: 'प्रश्न',
    of: 'में से',
    prev: '← पिछला',
    next: 'अगला →',
    submit: 'क्विज़ जमा करें →',

    result_title_excellent: '🌟 शानदार!',
    result_title_good: '👍 बढ़िया!',
    result_title_keep: '📖 जारी रखें!',
    result_title_start: "💪 शुरुआत करते हैं!",
    result_tag_excellent: 'आप बहुत अच्छे हैं!',
    result_tag_good: 'आप सही रास्ते पर हैं।',
    result_tag_keep: 'थोड़ा और अभ्यास करें।',
    result_tag_start: 'नींव मज़बूत करें।',

    plan_label: 'AI द्वारा तैयार अध्ययन योजना',
    plan_assessment: 'मूल्यांकन',
    plan_starting: 'शुरुआत करें',
    plan_3day: '3 दिन की योजना',
    plan_resources: 'संसाधन',

    tools_title: 'AI शिक्षण सहायक',
    tools_sub: 'बोलें, अपलोड करें, या पूछें — हिंदी या अंग्रेज़ी में।',
    tool_voice: 'आवाज़ इनपुट',
    tool_voice_sub: 'हिंदी या अंग्रेज़ी में बोलें',
    tool_image: 'छवि अपलोड',
    tool_image_sub: 'छवियों के बारे में पूछें',
    tool_yt: 'YouTube Link',
    tool_yt_sub: 'सरल हिंदी में व्याख्या पाएं',
    tool_text: 'टेक्स्ट पेस्ट / पूछें',
    tool_text_sub: 'AI किसी भी सवाल का जवाब देगा',
    mic_tap: 'बोलने के लिए माइक दबाएं',
    mic_recognised: 'पहचाना गया! AI उत्तर दे रहा है...',
    img_choose: '📷 छवि चुनें',
    img_placeholder: 'इस छवि के बारे में कोई प्रश्न पूछें...',
    img_ask: 'AI से पूछें →',
    yt_label: 'YouTube URL पेस्ट करें:',
    yt_btn: 'मेरी भाषा में समझाएं →',
    text_label: 'आपका प्रश्न:',
    text_placeholder: 'टेक्स्ट टाइप या पेस्ट करें, फिर कुछ भी पूछें...',
    text_btn: 'AI उत्तर पाएं →',

    back_btn: '← वापस',
    continue_btn: 'जारी रखें →',
    try_again: 'दोबारा प्रयास',
    ai_tools: 'AI Tools 🎤',
    home: 'होम',
    results_back: '← परिणाम',

    toast_choose_lang: 'कृपया एक भाषा चुनें',
    toast_complete: 'कृपया सभी चयन पूरे करें',
    toast_select_answer: 'कृपया एक उत्तर चुनें',
    toast_upload_image: 'कृपया पहले एक छवि अपलोड करें',
    toast_type_q: 'कृपया अपना प्रश्न टाइप करें',
    toast_yt_url: 'कृपया YouTube URL दर्ज करें',
    toast_no_mic: 'इस browser में voice input उपलब्ध नहीं है',
    err_response: 'माफ़ करें, उत्तर नहीं मिल सका। कृपया दोबारा प्रयास करें।',
  }
};

function t(key) {
  return (T[state.lang] && T[state.lang][key]) ? T[state.lang][key] : (T['en'][key] || key);
}

// ── APPLY LANGUAGE TO ALL UI ──────────────────────────────────
function applyLang() {
  const l = state.lang;

  // navbar
  document.querySelectorAll('.lang-btn').forEach((b, i) => {
    b.classList.toggle('active', (i === 0 && l === 'en') || (i === 1 && l === 'hi'));
  });

  // welcome screen
  setTxt('hero-badge', t('welcome_badge'));
  const heroTitle = document.getElementById('hero-title-text');
  if (heroTitle) heroTitle.innerHTML = `${t('welcome_title_1')} <em>${t('welcome_title_em')}</em> ${t('welcome_title_2')}`;
  setTxt('hero-sub-text', t('welcome_sub'));
  setTxt('cta-btn-text', t('start_btn'));

  // auth screen
  setTxt('auth-title', t('auth_title'));
  setTxt('auth-sub', t('auth_sub'));
  setTxt('tab-login', t('tab_login'));
  setTxt('tab-signup', t('tab_signup'));
  setTxt('login-btn-text', t('login_btn'));
  setTxt('signup-btn-text', t('signup_btn'));

  // language screen
  setTxt('lang-title', t('lang_title'));
  setTxt('lang-sub', t('lang_sub'));

  // category screen
  setTxt('cat-title', t('cat_title'));
  setTxt('cat-sub', t('cat_sub'));
  setTxt('cat-ug-label', t('cat_ug'));
  setTxt('cat-hs-label', t('cat_hs'));
  setTxt('cat-10-label', t('cat_10'));
  setTxt('sel-branch-label', t('sel_branch'));
  setTxt('sel-course-label', t('sel_course'));
  setTxt('sel-class-label', t('sel_class'));
  setTxt('sel-subject-label', t('sel_subject'));
  setTxt('sel-chapter-label', t('sel_chapter'));
  setTxt('sel-subarea-label', t('sel_subarea'));
  setTxt('start-quiz-btn', t('start_quiz_btn'));

  // tools screen
  setTxt('tools-title', t('tools_title'));
  setTxt('tools-sub', t('tools_sub'));
  setTxt('tool-voice-name', t('tool_voice'));
  setTxt('tool-voice-desc', t('tool_voice_sub'));
  setTxt('tool-image-name', t('tool_image'));
  setTxt('tool-image-desc', t('tool_image_sub'));
  setTxt('tool-yt-name', t('tool_yt'));
  setTxt('tool-yt-desc', t('tool_yt_sub'));
  setTxt('tool-text-name', t('tool_text'));
  setTxt('tool-text-desc', t('tool_text_sub'));
  setTxt('voice-status', t('mic_tap'));
  setTxt('img-choose-btn', t('img_choose'));
  setTxt('img-ask-btn', t('img_ask'));
  setTxt('yt-label', t('yt_label'));
  setTxt('yt-btn-text', t('yt_btn'));
  setTxt('text-label', t('text_label'));
  setTxt('text-btn-text', t('text_btn'));

  // dynamic placeholders
  const textQ = document.getElementById('text-q');
  if (textQ) textQ.placeholder = t('text_placeholder');
  const imgQ = document.getElementById('img-question');
  if (imgQ) imgQ.placeholder = t('img_placeholder');

  // plan label
  setTxt('plan-label', t('plan_label'));

  // buttons
  document.querySelectorAll('.btn-back').forEach(b => b.textContent = t('back_btn'));
  document.querySelectorAll('.btn-continue').forEach(b => b.textContent = t('continue_btn'));
  setTxt('try-again-btn', t('try_again'));
  setTxt('ai-tools-btn', t('ai_tools'));
  setTxtAll('.btn-home', t('home'));
  setTxt('results-back-btn', t('results_back'));
  setTxt('start-quiz-btn', t('start_quiz_btn'));
}

function setTxt(id, val) {
  const el = document.getElementById(id);
  if (el) el.textContent = val;
}
function setTxtAll(sel, val) {
  document.querySelectorAll(sel).forEach(el => el.textContent = val);
}

// ── NAVIGATION ────────────────────────────────────────────────
function goTo(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const target = document.getElementById(id);
  if (target) { target.classList.add('active'); }
  window.scrollTo(0, 0);
  applyLang();
}

// ── LANG TOGGLE (navbar buttons) ──────────────────────────────
function setLang(lang, btn) {
  state.lang = lang;
  document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  applyLang();
  // If we're currently on the quiz screen, re-render the question
  if (document.getElementById('screen-quiz').classList.contains('active')) {
    renderQuiz();
  }
}

function confirmLang() {
  const sel = document.querySelector('input[name="lang"]:checked');
  if (!sel) { showToast(t('toast_choose_lang')); return; }
  state.lang = sel.value;
  applyLang();
  goTo('screen-category');
}

// ── AUTH ──────────────────────────────────────────────────────
function switchTab(tab) {
  document.querySelectorAll('.auth-tab').forEach((el, i) =>
    el.classList.toggle('active', (i === 0 && tab === 'login') || (i === 1 && tab === 'signup'))
  );
  document.getElementById('login-form').style.display = tab === 'login' ? 'block' : 'none';
  document.getElementById('signup-form').style.display = tab === 'signup' ? 'block' : 'none';
}

function doAuth() {
  if (document.getElementById('signup-form').style.display !== 'none') {
    const name = document.getElementById('signup-name').value.trim();
    if (name) state.userName = name;
  }
  goTo('screen-language');
}

// ── OPTION CARDS ──────────────────────────────────────────────
function selectOption(el, name, val) {
  document.querySelectorAll(`input[name="${name}"]`).forEach(i =>
    i.closest('.option-card').classList.remove('selected')
  );
  el.classList.add('selected');
  if (name === 'category') state.category = val;
  if (name === 'lang') { state.lang = val; applyLang(); }
}

// ── CATEGORY SUBS ─────────────────────────────────────────────
function showSubCat(cat) {
  ['sub-ug', 'sub-hs', 'sub-10'].forEach(id =>
    document.getElementById(id).style.display = 'none'
  );
  if (cat === 'ug') { document.getElementById('sub-ug').style.display = 'block'; watchUGSel(); }
  if (cat === 'hs') document.getElementById('sub-hs').style.display = 'block';
  if (cat === '10') document.getElementById('sub-10').style.display = 'block';
}

function watchUGSel() {
  const ugSel = document.getElementById('sel-ug');
  ugSel.onchange = function () {
    state.stream = this.value;
    const courseDiv = document.getElementById('sub-ug-course');
    const sel = document.getElementById('sel-ug-course');
    if (!this.value) { courseDiv.style.display = 'none'; return; }
    sel.innerHTML = state.lang === 'hi'
      ? '<option value="">-- चुनें --</option>'
      : '<option value="">-- Choose --</option>';
    const courses = this.value === 'cse-aiml'
      ? [{ v: 'ml', l: 'Machine Learning' }, { v: 'dsa', l: 'DSA' }]
      : [{ v: 'networking', l: 'Networking & Security' }, { v: 'pentest', l: 'Penetration Testing' }];
    courses.forEach(c => sel.innerHTML += `<option value="${c.v}">${c.l}</option>`);
    courseDiv.style.display = 'block';
    sel.onchange = () => { state.chapter = sel.value; };
  };
}

function loadHSSubject(cls) {
  state.stream = cls;
  document.getElementById('sub-hs-sub').style.display = cls ? 'block' : 'none';
  document.getElementById('sub-hs-ch').style.display = 'none';
  document.getElementById('sel-hs-sub').value = '';
}

function loadHSChapter(sub) {
  const chMap = {
    '11-physics': [{ v: 'units-measurements', l: 'Units & Measurements / मात्रक और मापन' }, { v: 'laws-of-motion', l: 'Laws of Motion / गति के नियम' }],
    '11-biology': [{ v: 'cell', l: 'Cell: The Unit of Life / कोशिका' }, { v: 'plant-kingdom', l: 'Plant Kingdom / पादप जगत' }],
    '12-physics': [{ v: 'electrostatics', l: 'Electrostatics / स्थिर विद्युत' }, { v: 'ray-optics', l: 'Ray Optics / किरण प्रकाशिकी' }],
    '12-biology': [{ v: 'inheritance', l: 'Inheritance / आनुवंशिकता' }, { v: 'human-reproduction', l: 'Human Reproduction / मानव जनन' }],
  };
  const cls = document.getElementById('sel-hs-class').value;
  const key = `${cls}-${sub}`;
  const chs = chMap[key] || [];
  const sel = document.getElementById('sel-hs-ch');
  const ph = state.lang === 'hi' ? '-- अध्याय चुनें --' : '-- Choose chapter --';
  sel.innerHTML = `<option value="">${ph}</option>`;
  chs.forEach(c => sel.innerHTML += `<option value="${c.v}">${c.l}</option>`);
  document.getElementById('sub-hs-ch').style.display = chs.length ? 'block' : 'none';
  sel.onchange = () => { state.chapter = sel.value; };
}

function load10Chapter(sub) {
  const chMap = {
    physics: [{ v: 'reflection-refraction', l: 'Reflection & Refraction / परावर्तन और अपवर्तन' }, { v: 'human-eye', l: 'Human Eye / मानव नेत्र' }],
    biology: [{ v: 'life-processes', l: 'Life Processes / जीवन प्रक्रियाएं' }, { v: 'control-coordination', l: 'Control & Coordination / नियंत्रण' }],
  };
  const chs = chMap[sub] || [];
  const sel = document.getElementById('sel-10-ch');
  const ph = state.lang === 'hi' ? '-- अध्याय चुनें --' : '-- Choose chapter --';
  sel.innerHTML = `<option value="">${ph}</option>`;
  chs.forEach(c => sel.innerHTML += `<option value="${c.v}">${c.l}</option>`);
  document.getElementById('sub-10-ch').style.display = chs.length ? 'block' : 'none';
  sel.onchange = () => { state.chapter = sel.value; };
}

// ── QUIZ ──────────────────────────────────────────────────────
function goToQuiz() {
  if (!state.chapter) { showToast(t('toast_complete')); return; }
  state.quiz = getQuiz(state.lang, state.chapter);
  state.answers = new Array(state.quiz.length).fill(null);
  state.currentQ = 0;
  renderQuiz();
  goTo('screen-quiz');
}

function renderQuiz() {
  const q = state.quiz[state.currentQ];
  const total = state.quiz.length;

  // dots
  document.getElementById('quiz-dots').innerHTML = state.quiz.map((_, i) => {
    const cls = i < state.currentQ ? 'done' : (i === state.currentQ ? 'current' : '');
    return `<div class="quiz-dot ${cls}"></div>`;
  }).join('');

  document.getElementById('quiz-step-label').textContent =
    `${t('q_of')} ${state.currentQ + 1} ${t('of')} ${total}`;

  const prevBtn = document.getElementById('quiz-prev-btn');
  const nextBtn = document.getElementById('quiz-next-btn');
  if (prevBtn) prevBtn.style.display = state.currentQ > 0 ? 'inline-flex' : 'none';
  if (prevBtn) prevBtn.textContent = t('prev');
  if (nextBtn) nextBtn.textContent = state.currentQ < total - 1 ? t('next') : t('submit');

  const letters = ['A', 'B', 'C', 'D'];
  document.getElementById('quiz-body').innerHTML = `
    <div class="question-text">${state.currentQ + 1}. ${q.q}</div>
    <div class="options-list">
      ${q.opts.map((opt, i) => `
        <button class="quiz-option ${state.answers[state.currentQ] === i ? 'selected' : ''}"
          onclick="selectAnswer(${i})">
          <span class="opt-letter">${letters[i]}</span>${opt}
        </button>
      `).join('')}
    </div>
  `;
}

function selectAnswer(idx) {
  state.answers[state.currentQ] = idx;
  document.querySelectorAll('.quiz-option').forEach((b, i) => {
    b.classList.toggle('selected', i === idx);
    const letter = b.querySelector('.opt-letter');
    if (letter) letter.style.background = i === idx ? 'var(--olive)' : '';
    if (letter) letter.style.color = i === idx ? 'var(--white)' : '';
  });
}

function quizNext() {
  if (state.answers[state.currentQ] === null) { showToast(t('toast_select_answer')); return; }
  if (state.currentQ < state.quiz.length - 1) {
    state.currentQ++;
    renderQuiz();
  } else {
    submitQuiz();
  }
}

function quizPrev() {
  if (state.currentQ > 0) { state.currentQ--; renderQuiz(); }
}

function submitQuiz() {
  state.score = state.answers.reduce((s, a, i) => s + (a === state.quiz[i].ans ? 1 : 0), 0);
  showResult();
}

// ── RESULTS ───────────────────────────────────────────────────
function showResult() {
  goTo('screen-result');
  const total = state.quiz.length;
  const pct = Math.round((state.score / total) * 100);

  document.getElementById('score-display').textContent = `${state.score}/${total}`;

  const deg = Math.round((state.score / total) * 360);
  document.getElementById('result-circle').style.background =
    `conic-gradient(var(--olive) ${deg}deg, var(--peach) ${deg}deg)`;

  const levels = [
    { min: 80, titleKey: 'result_title_excellent', tagKey: 'result_tag_excellent' },
    { min: 60, titleKey: 'result_title_good',      tagKey: 'result_tag_good' },
    { min: 40, titleKey: 'result_title_keep',      tagKey: 'result_tag_keep' },
    { min: 0,  titleKey: 'result_title_start',     tagKey: 'result_tag_start' },
  ];
  const level = levels.find(l => pct >= l.min);
  document.getElementById('result-title').textContent = t(level.titleKey);
  document.getElementById('result-tagline').textContent = t(level.tagKey);

  generateStudyPlan(pct);
}

async function generateStudyPlan(pct) {
  document.getElementById('plan-loading').style.display = 'flex';
  document.getElementById('plan-content').style.display = 'none';

  try {
    const res = await fetch(`${API_BASE}/api/study-plan`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        score: state.score,
        total: state.quiz.length,
        chapter: state.chapter,
        lang: state.lang
      })
    });
    const data = await res.json();
    if (data.plan) renderPlan(data.plan);
    else renderPlanFallback(pct);
  } catch (e) {
    renderPlanFallback(pct);
  }
}

function renderPlan(plan) {
  document.getElementById('plan-loading').style.display = 'none';
  const pc = document.getElementById('plan-content');
  pc.style.display = 'block';
  pc.innerHTML = `
    <div class="plan-section">
      <h4>📊 ${t('plan_assessment')}</h4>
      <p>${plan.assessment || ''}</p>
    </div>
    <div class="plan-section">
      <h4>🚀 ${t('plan_starting')}</h4>
      <p>${plan.startingPoint || ''}</p>
    </div>
    <div class="plan-section">
      <h4>📅 ${t('plan_3day')}</h4>
      ${(plan.weekPlan || []).map(d => `<p>• ${d}</p>`).join('')}
    </div>
    <div class="plan-section">
      <h4>📚 ${t('plan_resources')}</h4>
      <div class="tag-list">${(plan.resources || []).map(r => `<span class="tag">${r}</span>`).join('')}</div>
    </div>
    <div class="ai-bubble" style="margin-top:16px;">💫 ${plan.encouragement || ''}</div>
  `;
}

function renderPlanFallback(pct) {
  document.getElementById('plan-loading').style.display = 'none';
  const pc = document.getElementById('plan-content');
  pc.style.display = 'block';
  const hi = state.lang === 'hi';
  pc.innerHTML = `
    <div class="plan-section">
      <h4>📊 ${t('plan_assessment')}</h4>
      <p>${pct >= 60
        ? (hi ? 'आपको विषय की अच्छी समझ है।' : 'You have a good understanding of this topic.')
        : (hi ? 'आपको अधिक अभ्यास की आवश्यकता है।' : 'You need more practice on this topic.')
      }</p>
    </div>
    <div class="plan-section">
      <h4>📅 ${t('plan_3day')}</h4>
      <p>• ${hi ? 'दिन 1: बुनियादी अवधारणाओं की समीक्षा करें' : 'Day 1: Review basic concepts'}</p>
      <p>• ${hi ? 'दिन 2: अभ्यास प्रश्न हल करें' : 'Day 2: Solve practice questions'}</p>
      <p>• ${hi ? 'दिन 3: पिछले वर्ष के प्रश्न' : 'Day 3: Previous year questions'}</p>
    </div>
    <div class="ai-bubble">${hi
      ? '🌸 हर दिन थोड़ा-थोड़ा पढ़ें — सफलता ज़रूर मिलेगी!'
      : '🌸 Small consistent steps lead to big success!'
    }</div>
  `;
}

// ── TOOLS ─────────────────────────────────────────────────────
function activateTool(tool) {
  ['voice', 'image', 'youtube', 'text'].forEach(t => {
    document.getElementById(`tool-${t}`).style.display = t === tool ? 'block' : 'none';
  });
  // highlight active card
  document.querySelectorAll('.tool-card').forEach((c, i) => {
    const tools = ['voice', 'image', 'youtube', 'text'];
    c.classList.toggle('active-tool', tools[i] === tool);
  });
  document.getElementById('ai-response-area').innerHTML = '';
}

// Voice
let recognition;
function toggleVoice() {
  const btn = document.getElementById('voiceBtn');
  const status = document.getElementById('voice-status');
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRec) { showToast(t('toast_no_mic')); return; }

  if (!recognition) {
    recognition = new SpeechRec();
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onresult = e => {
      const transcript = e.results[0][0].transcript;
      document.getElementById('voice-result').innerHTML =
        `<div class="ai-bubble" style="margin-top:8px;">🎤 "${transcript}"</div>`;
      btn.classList.remove('listening');
      status.textContent = t('mic_recognised');
      getAIAnswer(transcript);
    };
    recognition.onerror = () => {
      btn.classList.remove('listening');
      status.textContent = t('mic_tap');
    };
    recognition.onend = () => btn.classList.remove('listening');
  }

  recognition.lang = state.lang === 'hi' ? 'hi-IN' : 'en-IN';
  btn.classList.add('listening');
  status.textContent = state.lang === 'hi' ? '🔴 सुन रहे हैं... बोलें' : '🔴 Listening... speak now';
  recognition.start();
}

// Image upload
function handleImageUpload(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = r => {
    state.imageData = r.result.split(',')[1];
    document.getElementById('img-preview').innerHTML =
      `<img src="${r.result}" style="max-width:100%;border-radius:12px;border:2px solid var(--peach);margin-bottom:12px;"/>`;
  };
  reader.readAsDataURL(file);
}

async function askAboutImage() {
  const question = document.getElementById('img-question').value.trim();
  if (!state.imageData) { showToast(t('toast_upload_image')); return; }
  if (!question) { showToast(t('toast_type_q')); return; }
  showAILoading();

  try {
    const res = await fetch(`${API_BASE}/api/ask-image`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ imageBase64: state.imageData, question, lang: state.lang })
    });
    const data = await res.json();
    showAIResponse(data.answer || t('err_response'));
  } catch (e) {
    showAIResponse(t('err_response'));
  }
}

async function analyzeYT() {
  const url = document.getElementById('yt-url').value.trim();
  if (!url) { showToast(t('toast_yt_url')); return; }
  const prompt = state.lang === 'hi'
    ? `मुझे यह YouTube video समझाएं: ${url}. URL के आधार पर बताएं यह किस topic के बारे में है और एक सरल शैक्षिक व्याख्या दें।`
    : `I shared a YouTube video: ${url}. Based on the URL, explain what this video is likely about and provide a simplified educational explanation that a student can understand.`;
  showAILoading();
  await getAIAnswer(prompt);
}

async function askText() {
  const q = document.getElementById('text-q').value.trim();
  if (!q) { showToast(t('toast_type_q')); return; }
  showAILoading();
  await getAIAnswer(q);
}

async function getAIAnswer(prompt) {
  showAILoading();
  try {
    const res = await fetch(`${API_BASE}/api/ask`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt, lang: state.lang })
    });
    const data = await res.json();
    showAIResponse(data.answer || t('err_response'));
  } catch (e) {
    showAIResponse(t('err_response'));
  }
}

function showAILoading() {
  document.getElementById('ai-response-area').innerHTML =
    `<div class="loading-dots" style="margin-top:20px;"><span></span><span></span><span></span></div>`;
}

function showAIResponse(text) {
  document.getElementById('ai-response-area').innerHTML =
    `<div class="ai-bubble">${text.replace(/\n/g, '<br/>')}</div>`;
}

// ── TOAST ─────────────────────────────────────────────────────
function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.style.display = 'block';
  setTimeout(() => el.style.display = 'none', 2800);
}

// ── INIT ──────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  applyLang();
});
