/* ─────────────────────────────────────────────────────
   LinguaQuiz – Enhanced App
   Improvements: ripple clicks, confetti, floating particles,
   animated feedback text, timer urgency class, staggered
   progression, debounced guard, score-ring animation.
   ───────────────────────────────────────────────────── */

// ── Utility: ripple on any clickable element ──────────────
function addRipple(element, event) {
  const rect = element.getBoundingClientRect();
  const x = (event.clientX ?? rect.left + rect.width / 2) - rect.left;
  const y = (event.clientY ?? rect.top + rect.height / 2) - rect.top;
  const size = Math.max(rect.width, rect.height) * 1.6;
  const wave = document.createElement('span');
  wave.className = 'ripple-wave';
  wave.style.cssText = `width:${size}px;height:${size}px;left:${x - size/2}px;top:${y - size/2}px`;
  element.appendChild(wave);
  wave.addEventListener('animationend', () => wave.remove(), { once: true });
}

// ── Utility: confetti burst ───────────────────────────────
function launchConfetti() {
  const colors = ['#3b7dff','#80bcff','#ffce47','#ff7db3','#5cdd8b','#ff8c47'];
  const count = 60;
  for (let i = 0; i < count; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    const color = colors[Math.floor(Math.random() * colors.length)];
    const left = Math.random() * 100;
    const delay = Math.random() * 800;
    const duration = 1200 + Math.random() * 1000;
    const size = 7 + Math.random() * 8;
    piece.style.cssText = `
      left:${left}vw;
      top:0;
      width:${size}px;
      height:${size}px;
      background:${color};
      border-radius:${Math.random() > 0.5 ? '50%' : '3px'};
      animation-duration:${duration}ms;
      animation-delay:${delay}ms;
    `;
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), delay + duration + 100);
  }
}

// ── Utility: animate feedback text ───────────────────────
function setFeedback(el, text) {
  el.classList.add('updating');
  setTimeout(() => {
    el.textContent = text;
    el.classList.remove('updating');
  }, 160);
}

// ── Utility: floating home particles ──────────────────────
function spawnParticles(container) {
  const colors = ['rgba(59,125,255,0.35)', 'rgba(130,185,255,0.28)', 'rgba(200,225,255,0.4)'];
  for (let i = 0; i < 10; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = 6 + Math.random() * 14;
    const left = Math.random() * 100;
    const delay = Math.random() * 5;
    const duration = 5 + Math.random() * 6;
    const color = colors[Math.floor(Math.random() * colors.length)];
    p.style.cssText = `
      width:${size}px;height:${size}px;
      left:${left}%;bottom:${Math.random() * 40}%;
      background:${color};
      animation-duration:${duration}s;
      animation-delay:${delay}s;
    `;
    container.appendChild(p);
  }
}

// ─────────────────────────────────────────────────────────
class LanguageLearningApp {
  constructor() {
    this.timePerQuestion = 20;
    this._actionLocked = false; // guard against double-taps

    this.state = {
      learnerName: 'Aarav',
      selectedLanguageId: 'english',
      selectedLessonId: 'basics',
      currentQuestionIndex: 0,
      selectedOption: null,
      score: 0,
      correctAnswers: 0,
      incorrectAnswers: 0,
      timeLeft: this.timePerQuestion,
      timerId: null,
      previousScreen: 'home'
    };

    this.languages = this.createLanguageData();
    this.weeklyActivity = [48, 72, 54, 92, 68, 84, 61];
    this.elements = this.getElements();
    this.bindEvents();
    this.renderHome();
    this.renderProgress();

    // Spawn ambient particles on the home screen
    const homeScreen = document.getElementById('home-screen');
    if (homeScreen) spawnParticles(homeScreen);
  }

  // ── Data ──────────────────────────────────────────────
  createLanguageData() {
    return [
      {
        id: 'english', name: 'English', level: 'Intermediate',
        progress: 72, accent: 'Speaking Focus',
        lessons: [
          {
            id: 'basics', title: 'Basics', subtitle: 'Greetings and everyday phrases',
            progress: 100, status: 'done',
            questions: [
              this.q("What is the best translation for 'Hola' in English?", ['Goodbye','Hello','Please','Thanks'], 'Hello'),
              this.q("Choose the correct response to 'How are you?'", ['Blue','I am fine','Tomorrow','Book'], 'I am fine'),
              this.q('Which word is a polite greeting?', ['Hello','Table','Run','Quickly'], 'Hello'),
              this.q('Which phrase is used to thank someone?', ['Good night','See you','Thank you','Welcome'], 'Thank you'),
              this.q('Pick the correct word for a morning greeting.', ['Good morning','Good evening','Goodbye','Excuse me'], 'Good morning')
            ]
          },
          {
            id: 'grammar', title: 'Grammar', subtitle: 'Sentence structure and verb forms',
            progress: 68, status: 'open',
            questions: [
              this.q('Choose the correct sentence.', ['She go to school','She goes to school','She going school','She gone to school'], 'She goes to school'),
              this.q("Which word completes: 'They ___ happy.'", ['is','am','are','be'], 'are'),
              this.q("What is the past tense of 'walk'?", ['walks','walked','walking','walker'], 'walked'),
              this.q('Which sentence uses the article correctly?', ['I saw an dog','I saw a dog','I saw the apple','I saw a umbrella'], 'I saw a dog'),
              this.q("Choose the correct pronoun: '___ is my friend.'", ['He','Him','Her','Them'], 'He')
            ]
          },
          {
            id: 'vocabulary', title: 'Vocabulary', subtitle: 'Daily words and context clues',
            progress: 0, status: 'locked',
            questions: [
              this.q("Which word means 'large'?", ['Tiny','Huge','Short','Weak'], 'Huge'),
              this.q("Which word is the opposite of 'fast'?", ['Quick','Slow','Bright','Happy'], 'Slow'),
              this.q('Which word names a place to buy food?', ['Library','Market','Bridge','Garden'], 'Market'),
              this.q('Pick the word related to weather.', ['Rain','Chair','Window','Clock'], 'Rain'),
              this.q("Which word means 'begin'?", ['Start','Sleep','Forget','Hide'], 'Start')
            ]
          }
        ]
      },
      {
        id: 'french', name: 'French', level: 'Beginner',
        progress: 54, accent: 'Travel Essentials',
        lessons: [
          {
            id: 'basics', title: 'Basics', subtitle: 'Core phrases and introductions',
            progress: 82, status: 'open',
            questions: [
              this.q("What does 'Bonjour' mean?", ['Good night','Hello','Thank you','See you'], 'Hello'),
              this.q("Choose the French word for 'yes'.", ['Non','Oui','Merci','Salut'], 'Oui'),
              this.q("Which phrase means 'Thank you'?", ['Bonsoir','Pardon','Merci','Oui'], 'Merci'),
              this.q("What does 'Au revoir' mean?", ['Goodbye','Please','Welcome','Morning'], 'Goodbye'),
              this.q('Pick the French greeting used casually.', ['Salut','Livre','Rouge','Fenetre'], 'Salut')
            ]
          },
          {
            id: 'grammar', title: 'Grammar', subtitle: 'Articles and gender basics',
            progress: 35, status: 'open',
            questions: [
              this.q('Which article is masculine singular in French?', ['la','le','les','une'], 'le'),
              this.q("Choose the correct pronoun for 'I'.", ['Tu','Il','Je','Nous'], 'Je'),
              this.q("Which word means 'is' in 'Il ___ ici'?", ['sont','es','est','etes'], 'est'),
              this.q("What is the plural article for 'the'?", ['un','la','les','du'], 'les'),
              this.q("Which phrase means 'I am'?", ['Tu es','Je suis','Il est','Nous sommes'], 'Je suis')
            ]
          },
          {
            id: 'vocabulary', title: 'Vocabulary', subtitle: 'Food, colors, and everyday objects',
            progress: 0, status: 'locked',
            questions: [
              this.q("What does 'bleu' mean?", ['Blue','Bread','Book','Black'], 'Blue'),
              this.q("Which French word means 'bread'?", ['fromage','pain','lait','eau'], 'pain'),
              this.q("What does 'livre' mean?", ['Door','Book','Light','Chair'], 'Book'),
              this.q("Choose the word for 'water'.", ['eau','jus','sel','riz'], 'eau'),
              this.q("Which word means 'apple'?", ['pomme','poire','banane','orange'], 'pomme')
            ]
          }
        ]
      },
      {
        id: 'spanish', name: 'Spanish', level: 'Starter',
        progress: 31, accent: 'Quiz Sprint',
        lessons: [
          {
            id: 'basics', title: 'Basics', subtitle: 'Introductions and common phrases',
            progress: 46, status: 'open',
            questions: [
              this.q("What does 'Gracias' mean?", ['Please','Thanks','Morning','Friend'], 'Thanks'),
              this.q("Choose the Spanish word for 'good morning'.", ['Buenas noches','Buenos dias','Hasta luego','Buenas tardes'], 'Buenos dias'),
              this.q("What does 'Adios' mean?", ['Hello','Goodbye','Water','Book'], 'Goodbye'),
              this.q("Which phrase means 'Please'?", ['Por favor','De nada','Perdon','Si'], 'Por favor'),
              this.q("What does 'Amigo' mean?", ['Teacher','Friend','Home','Street'], 'Friend')
            ]
          },
          {
            id: 'grammar', title: 'Grammar', subtitle: 'Pronouns and simple conjugation',
            progress: 0, status: 'locked',
            questions: [
              this.q("Which pronoun means 'we'?", ['Yo','Tu','Nosotros','Ellos'], 'Nosotros'),
              this.q("Choose the correct form of 'to be' for 'Yo'.", ['eres','soy','es','somos'], 'soy'),
              this.q('What is the article for masculine singular nouns?', ['la','el','las','una'], 'el'),
              this.q("Which word means 'you' informal singular?", ['Tu','Nosotros','Ellas','Usted'], 'Tu'),
              this.q("Pick the correct phrase for 'I am a student.'", ['Soy estudiante','Es estudiante','Somos estudiante','Eres estudiante'], 'Soy estudiante')
            ]
          },
          {
            id: 'vocabulary', title: 'Vocabulary', subtitle: 'Places, food, and family words',
            progress: 0, status: 'locked',
            questions: [
              this.q("What does 'casa' mean?", ['Car','House','School','Food'], 'House'),
              this.q("Which word means 'family'?", ['ciudad','comida','familia','noche'], 'familia'),
              this.q("What does 'escuela' mean?", ['School','Street','Table','Market'], 'School'),
              this.q("Choose the Spanish word for 'city'.", ['ciudad','campo','puerta','mesa'], 'ciudad'),
              this.q("What does 'leche' mean?", ['Juice','Milk','Rice','Soup'], 'Milk')
            ]
          }
        ]
      }
    ];
  }

  q(text, options, answer) { return { text, options, answer }; }

  // ── DOM cache ─────────────────────────────────────────
  getElements() {
    return {
      screens: document.querySelectorAll('.screen'),
      homeUsername: document.getElementById('home-username'),
      languageList: document.getElementById('language-list'),
      openProgressBtn: document.getElementById('open-progress-btn'),
      backHomeBtn: document.getElementById('back-home-btn'),
      lessonProgressBtn: document.getElementById('lesson-progress-btn'),
      lessonLanguageLabel: document.getElementById('lesson-language-label'),
      lessonScreenTitle: document.getElementById('lesson-screen-title'),
      lessonLanguageName: document.getElementById('lesson-language-name'),
      lessonProgressText: document.getElementById('lesson-progress-text'),
      lessonProgressFill: document.getElementById('lesson-progress-fill'),
      lessonList: document.getElementById('lesson-list'),
      backLessonsBtn: document.getElementById('back-lessons-btn'),
      quizLessonTag: document.getElementById('quiz-lesson-tag'),
      quizCounter: document.getElementById('quiz-counter'),
      timerValue: document.getElementById('timer-value'),
      timerPill: document.querySelector('.timer-pill'),
      quizProgressFill: document.getElementById('quiz-progress-fill'),
      feedbackText: document.getElementById('feedback-text'),
      questionText: document.getElementById('question-text'),
      optionList: document.getElementById('option-list'),
      nextBtn: document.getElementById('next-btn'),
      resultBackLessonsBtn: document.getElementById('result-back-lessons-btn'),
      finalScore: document.getElementById('final-score'),
      resultTitle: document.getElementById('result-title'),
      resultSummary: document.getElementById('result-summary'),
      correctCount: document.getElementById('correct-count'),
      incorrectCount: document.getElementById('incorrect-count'),
      accuracyText: document.getElementById('accuracy-text'),
      resultLanguageLine: document.getElementById('result-language-line'),
      resultProgressFill: document.getElementById('result-progress-fill'),
      resultProgressText: document.getElementById('result-progress-text'),
      retryBtn: document.getElementById('retry-btn'),
      nextLessonBtn: document.getElementById('next-lesson-btn'),
      progressBackBtn: document.getElementById('progress-back-btn'),
      overallProgressValue: document.getElementById('overall-progress-value'),
      overallProgressFill: document.getElementById('overall-progress-fill'),
      progressLanguageList: document.getElementById('progress-language-list'),
      chartBars: document.getElementById('chart-bars'),
      scoreRing: document.querySelector('.score-ring')
    };
  }

  // ── Events ────────────────────────────────────────────
  bindEvents() {
    // Ripple helper for all buttons
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('button');
      if (btn) addRipple(btn, e);
    }, true);

    this.elements.languageList.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-language-id]');
      if (!btn || this._actionLocked) return;
      this.state.selectedLanguageId = btn.dataset.languageId;
      this.renderLessons();
      this.switchScreen('lesson', 'home');
    });

    this.elements.lessonList.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-lesson-id]');
      if (!btn || this._actionLocked) return;
      const lesson = this.getSelectedLanguage().lessons.find(l => l.id === btn.dataset.lessonId);
      if (!lesson || lesson.status === 'locked') return;
      this.state.selectedLessonId = lesson.id;
      this.startLesson();
    });

    this.elements.openProgressBtn.addEventListener('click', () => this.switchScreen('progress', 'home'));
    this.elements.lessonProgressBtn.addEventListener('click', () => this.switchScreen('progress', 'lesson'));
    this.elements.backHomeBtn.addEventListener('click', () => this.switchScreen('home', 'lesson'));
    this.elements.backLessonsBtn.addEventListener('click', () => {
      this.stopTimer();
      this.switchScreen('lesson', 'quiz');
    });
    this.elements.resultBackLessonsBtn.addEventListener('click', () => this.switchScreen('lesson', 'result'));
    this.elements.progressBackBtn.addEventListener('click', () => this.switchScreen(this.state.previousScreen, 'progress'));
    this.elements.nextBtn.addEventListener('click', () => this.goToNextQuestion());
    this.elements.retryBtn.addEventListener('click', () => this.startLesson(true));
    this.elements.nextLessonBtn.addEventListener('click', () => this.advanceToNextLesson());
  }

  // ── Selectors ─────────────────────────────────────────
  getSelectedLanguage() {
    return this.languages.find(l => l.id === this.state.selectedLanguageId);
  }

  getSelectedLesson() {
    return this.getSelectedLanguage().lessons.find(l => l.id === this.state.selectedLessonId);
  }

  // ── Render: Home ──────────────────────────────────────
  renderHome() {
    this.elements.homeUsername.textContent = this.state.learnerName;
    this.elements.languageList.innerHTML = this.languages.map(lang => {
      const label = lang.progress > 0 ? 'Continue' : 'Start Learning';
      return `
        <article class="language-card">
          <div class="language-card-top">
            <div>
              <span class="language-badge">${lang.level}</span>
              <h3>${lang.name}</h3>
            </div>
            <strong>${lang.progress}%</strong>
          </div>
          <div class="language-meta">
            <p class="subtitle">${lang.accent}</p>
            <div class="progress-bar"><span style="width:${lang.progress}%"></span></div>
            <button class="primary-button" type="button" data-language-id="${lang.id}">${label}</button>
          </div>
        </article>`;
    }).join('');
  }

  // ── Render: Lessons ───────────────────────────────────
  renderLessons() {
    const lang = this.getSelectedLanguage();
    this.elements.lessonLanguageLabel.textContent = `${lang.name} Track`;
    this.elements.lessonScreenTitle.textContent = `Choose a ${lang.name} lesson`;
    this.elements.lessonLanguageName.textContent = lang.name;
    this.elements.lessonProgressText.textContent = `${lang.progress}% complete`;
    this.elements.lessonProgressFill.style.width = `${lang.progress}%`;

    const statusMap = {
      done:   { label: 'Completed', cls: 'is-done',   btnLabel: 'Review lesson' },
      open:   { label: 'Unlocked',  cls: 'is-open',   btnLabel: 'Start lesson'  },
      locked: { label: 'Locked',    cls: 'is-locked',  btnLabel: 'Locked'        }
    };

    this.elements.lessonList.innerHTML = lang.lessons.map(lesson => {
      const s = statusMap[lesson.status];
      return `
        <article class="lesson-card">
          <div class="lesson-card-top">
            <div>
              <h3>${lesson.title}</h3>
              <p class="subtitle">${lesson.subtitle}</p>
            </div>
            <span class="lesson-state ${s.cls}">${s.label}</span>
          </div>
          <div class="lesson-meta">
            <div class="progress-bar"><span style="width:${lesson.progress}%"></span></div>
            <button class="${lesson.status === 'locked' ? 'secondary-button' : 'primary-button'}"
                    type="button"
                    data-lesson-id="${lesson.id}"
                    ${lesson.status === 'locked' ? 'disabled' : ''}>
              ${s.btnLabel}
            </button>
          </div>
        </article>`;
    }).join('');
  }

  // ── Start lesson ──────────────────────────────────────
  startLesson(isRetry = false) {
    const lesson = this.getSelectedLesson();
    Object.assign(this.state, {
      currentQuestionIndex: 0,
      selectedOption: null,
      score: 0,
      correctAnswers: 0,
      incorrectAnswers: 0,
      timeLeft: this.timePerQuestion
    });
    this.elements.nextBtn.disabled = true;
    this.elements.timerPill && this.elements.timerPill.classList.remove('timer-urgent');

    const feedbackMsg = isRetry
      ? 'Fresh attempt started.'
      : (lesson.status === 'done' ? 'Review mode: replay the lesson quiz.' : 'Choose the best answer.');
    setFeedback(this.elements.feedbackText, feedbackMsg);

    this.switchScreen('quiz', 'lesson');
    this.renderQuestion();
    this.startTimer();
  }

  // ── Render question ───────────────────────────────────
  renderQuestion() {
    const lang    = this.getSelectedLanguage();
    const lesson  = this.getSelectedLesson();
    const question = lesson.questions[this.state.currentQuestionIndex];
    const num     = this.state.currentQuestionIndex + 1;
    const progress = (num / lesson.questions.length) * 100;

    this.state.selectedOption = null;
    this.state.timeLeft = this.timePerQuestion;

    this.elements.quizLessonTag.textContent = `${lang.name} • ${lesson.title}`;
    this.elements.quizCounter.textContent = `${num}/${lesson.questions.length}`;
    this.elements.timerValue.textContent = `${this.state.timeLeft}s`;
    this.elements.timerValue.style.color = '';
    this.elements.timerPill && this.elements.timerPill.classList.remove('timer-urgent');
    this.elements.quizProgressFill.style.width = `${progress}%`;
    this.elements.questionText.textContent = question.text;
    this.elements.nextBtn.disabled = true;

    // Build option buttons with stagger via CSS nth-child
    this.elements.optionList.innerHTML = '';
    question.options.forEach(opt => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option-button';
      btn.textContent = opt;
      btn.addEventListener('click', () => this.handleOptionSelect(opt));
      this.elements.optionList.appendChild(btn);
    });
  }

  // ── Handle answer ─────────────────────────────────────
  handleOptionSelect(option) {
    if (this.state.selectedOption !== null) return;
    this.state.selectedOption = option;
    this.stopTimer();
    this.elements.nextBtn.disabled = false;

    const lesson   = this.getSelectedLesson();
    const question = lesson.questions[this.state.currentQuestionIndex];
    const buttons  = this.elements.optionList.querySelectorAll('.option-button');
    const isCorrect = option === question.answer;

    buttons.forEach(btn => {
      btn.classList.add('is-locked');
      if (btn.textContent === option)          btn.classList.add('is-selected');
      if (btn.textContent === question.answer)  btn.classList.add('is-correct');
      else if (btn.textContent === option && !isCorrect) btn.classList.add('is-wrong');
    });

    if (isCorrect) {
      this.state.score += 20;
      this.state.correctAnswers += 1;
      setFeedback(this.elements.feedbackText, '✓ Correct! Nice recall.');
    } else {
      this.state.incorrectAnswers += 1;
      setFeedback(this.elements.feedbackText, 'Not quite — correct answer is highlighted.');
    }
  }

  // ── Timer ─────────────────────────────────────────────
  startTimer() {
    this.stopTimer();
    this.state.timerId = window.setInterval(() => {
      this.state.timeLeft -= 1;
      this.elements.timerValue.textContent = `${this.state.timeLeft}s`;

      if (this.state.timeLeft <= 5) {
        this.elements.timerValue.style.color = 'var(--danger)';
        this.elements.timerPill && this.elements.timerPill.classList.add('timer-urgent');
      }

      if (this.state.timeLeft <= 0) this.handleTimeout();
    }, 1000);
  }

  stopTimer() {
    if (this.state.timerId) {
      window.clearInterval(this.state.timerId);
      this.state.timerId = null;
    }
  }

  handleTimeout() {
    this.stopTimer();
    this.state.selectedOption = 'timeout';
    this.state.incorrectAnswers += 1;
    setFeedback(this.elements.feedbackText, 'Time is up — review the correct answer and continue.');
    this.elements.nextBtn.disabled = false;

    const question = this.getSelectedLesson().questions[this.state.currentQuestionIndex];
    this.elements.optionList.querySelectorAll('.option-button').forEach(btn => {
      btn.classList.add('is-locked');
      if (btn.textContent === question.answer) btn.classList.add('is-correct');
    });
  }

  // ── Navigation ────────────────────────────────────────
  goToNextQuestion() {
    const lesson = this.getSelectedLesson();
    if (this.state.currentQuestionIndex < lesson.questions.length - 1) {
      this.state.currentQuestionIndex += 1;
      this.renderQuestion();
      this.startTimer();
      return;
    }
    this.showResults();
  }

  // ── Results ───────────────────────────────────────────
  showResults() {
    this.stopTimer();
    const lang   = this.getSelectedLanguage();
    const lesson = this.getSelectedLesson();
    const total  = lesson.questions.length;
    const accuracy = Math.round((this.state.correctAnswers / total) * 100);

    lesson.progress = Math.max(lesson.progress, accuracy);
    lesson.status   = accuracy >= 80 ? 'done' : 'open';
    this.unlockNextLesson(lang, lesson.id);
    lang.progress = this.computeLanguageProgress(lang);

    // Update result DOM
    this.elements.finalScore.textContent      = `${accuracy}%`;
    this.elements.correctCount.textContent    = String(this.state.correctAnswers);
    this.elements.incorrectCount.textContent  = String(this.state.incorrectAnswers);
    this.elements.accuracyText.textContent    = `${accuracy}%`;
    this.elements.resultLanguageLine.textContent = `${lang.name} • ${lesson.title}`;
    this.elements.resultProgressFill.style.width = `${lesson.progress}%`;
    this.elements.resultProgressText.textContent = `${lesson.progress}% mastery recorded for this lesson.`;
    this.elements.resultTitle.textContent   = this.getResultTitle(accuracy);
    this.elements.resultSummary.textContent = this.getResultSummary(accuracy, lang.name);

    // Animate score ring
    const deg = Math.max(accuracy * 3.6, 14);
    this.elements.scoreRing.style.background =
      `conic-gradient(var(--primary) 0deg, #7eb3ff ${deg}deg, rgba(210,228,252,0.45) ${deg}deg)`;

    this.renderHome();
    this.renderLessons();
    this.renderProgress();
    this.switchScreen('result', 'quiz');

    // Confetti on perfect / excellent score
    if (accuracy >= 80) {
      setTimeout(() => launchConfetti(), 400);
    }
  }

  getResultTitle(accuracy) {
    if (accuracy >= 80) return '🎉 Excellent work';
    if (accuracy >= 50) return 'Solid progress';
    return 'Keep practicing';
  }

  getResultSummary(accuracy, langName) {
    if (accuracy >= 80)
      return `You are building confident ${langName} recall. This lesson is ready to move forward.`;
    if (accuracy >= 50)
      return `Your ${langName} foundation is improving. One retry could sharpen the weaker answers.`;
    return `A quick retry will help reinforce the key ${langName} phrases from this lesson.`;
  }

  // ── Lesson unlocking & progress ───────────────────────
  unlockNextLesson(lang, lessonId) {
    const idx  = lang.lessons.findIndex(l => l.id === lessonId);
    const next = lang.lessons[idx + 1];
    if (next && next.status === 'locked') next.status = 'open';
  }

  computeLanguageProgress(lang) {
    const total = lang.lessons.reduce((s, l) => s + l.progress, 0);
    return Math.round(total / lang.lessons.length);
  }

  advanceToNextLesson() {
    const lang = this.getSelectedLanguage();
    const idx  = lang.lessons.findIndex(l => l.id === this.state.selectedLessonId);
    const next = lang.lessons.slice(idx + 1).find(l => l.status !== 'locked');
    if (next) this.state.selectedLessonId = next.id;
    this.renderLessons();
    this.switchScreen('lesson', 'result');
  }

  // ── Render: Progress screen ───────────────────────────
  renderProgress() {
    const overall = Math.round(
      this.languages.reduce((s, l) => s + l.progress, 0) / this.languages.length
    );
    this.elements.overallProgressValue.textContent = `${overall}%`;
    this.elements.overallProgressFill.style.width  = `${overall}%`;

    this.elements.progressLanguageList.innerHTML = this.languages.map(lang => `
      <article class="progress-language-item">
        <div class="progress-language-top">
          <div>
            <h3>${lang.name}</h3>
            <p class="subtitle">${lang.level}</p>
          </div>
          <strong>${lang.progress}%</strong>
        </div>
        <div class="progress-bar"><span style="width:${lang.progress}%"></span></div>
      </article>`).join('');

    const days = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
    this.elements.chartBars.innerHTML = this.weeklyActivity.map((v, i) => `
      <div class="chart-bar">
        <span style="height:${v}%"></span>
        <label>${days[i]}</label>
      </div>`).join('');
  }

  // ── Screen switching ──────────────────────────────────
  switchScreen(screenName, fromScreen = this.state.previousScreen) {
    // Briefly lock actions to prevent double-navigation
    this._actionLocked = true;
    setTimeout(() => { this._actionLocked = false; }, 350);

    this.state.previousScreen = fromScreen;
    this.elements.screens.forEach(screen => {
      const active = screen.dataset.screen === screenName;
      screen.classList.toggle('screen-active', active);
      screen.setAttribute('aria-hidden', String(!active));
    });
  }
}

document.addEventListener('DOMContentLoaded', () => { new LanguageLearningApp(); });
