class LanguageLearningApp {
  constructor() {
    this.timePerQuestion = 20;
    this.state = {
      learnerName: "Aarav",
      selectedLanguageId: "english",
      selectedLessonId: "basics",
      currentQuestionIndex: 0,
      selectedOption: null,
      score: 0,
      correctAnswers: 0,
      incorrectAnswers: 0,
      timeLeft: this.timePerQuestion,
      timerId: null,
      previousScreen: "home"
    };

    this.languages = this.createLanguageData();
    this.weeklyActivity = [48, 72, 54, 92, 68, 84, 61];
    this.elements = this.getElements();
    this.bindEvents();
    this.renderHome();
    this.renderProgress();
  }

  createLanguageData() {
    return [
      {
        id: "english",
        name: "English",
        level: "Intermediate",
        progress: 72,
        accent: "Speaking Focus",
        lessons: [
          {
            id: "basics",
            title: "Basics",
            subtitle: "Greetings and everyday phrases",
            progress: 100,
            status: "done",
            questions: [
              this.createQuestion("What is the best translation for 'Hola' in English?", ["Goodbye", "Hello", "Please", "Thanks"], "Hello"),
              this.createQuestion("Choose the correct response to 'How are you?'", ["Blue", "I am fine", "Tomorrow", "Book"], "I am fine"),
              this.createQuestion("Which word is a polite greeting?", ["Hello", "Table", "Run", "Quickly"], "Hello"),
              this.createQuestion("Which phrase is used to thank someone?", ["Good night", "See you", "Thank you", "Welcome"], "Thank you"),
              this.createQuestion("Pick the correct word for a morning greeting.", ["Good morning", "Good evening", "Goodbye", "Excuse me"], "Good morning")
            ]
          },
          {
            id: "grammar",
            title: "Grammar",
            subtitle: "Sentence structure and verb forms",
            progress: 68,
            status: "open",
            questions: [
              this.createQuestion("Choose the correct sentence.", ["She go to school", "She goes to school", "She going school", "She gone to school"], "She goes to school"),
              this.createQuestion("Which word completes the sentence: 'They ___ happy.'", ["is", "am", "are", "be"], "are"),
              this.createQuestion("What is the past tense of 'walk'?", ["walks", "walked", "walking", "walker"], "walked"),
              this.createQuestion("Which sentence uses the article correctly?", ["I saw an dog", "I saw a dog", "I saw the apple", "I saw a umbrella"], "I saw a dog"),
              this.createQuestion("Choose the correct pronoun: '___ is my friend.'", ["He", "Him", "Her", "Them"], "He")
            ]
          },
          {
            id: "vocabulary",
            title: "Vocabulary",
            subtitle: "Daily words and context clues",
            progress: 0,
            status: "locked",
            questions: [
              this.createQuestion("Which word means 'large'?", ["Tiny", "Huge", "Short", "Weak"], "Huge"),
              this.createQuestion("Which word is the opposite of 'fast'?", ["Quick", "Slow", "Bright", "Happy"], "Slow"),
              this.createQuestion("Which word names a place to buy food?", ["Library", "Market", "Bridge", "Garden"], "Market"),
              this.createQuestion("Pick the word related to weather.", ["Rain", "Chair", "Window", "Clock"], "Rain"),
              this.createQuestion("Which word means 'begin'?", ["Start", "Sleep", "Forget", "Hide"], "Start")
            ]
          }
        ]
      },
      {
        id: "french",
        name: "French",
        level: "Beginner",
        progress: 54,
        accent: "Travel Essentials",
        lessons: [
          {
            id: "basics",
            title: "Basics",
            subtitle: "Core phrases and introductions",
            progress: 82,
            status: "open",
            questions: [
              this.createQuestion("What does 'Bonjour' mean?", ["Good night", "Hello", "Thank you", "See you"], "Hello"),
              this.createQuestion("Choose the French word for 'yes'.", ["Non", "Oui", "Merci", "Salut"], "Oui"),
              this.createQuestion("Which phrase means 'Thank you'?", ["Bonsoir", "Pardon", "Merci", "Oui"], "Merci"),
              this.createQuestion("What does 'Au revoir' mean?", ["Goodbye", "Please", "Welcome", "Morning"], "Goodbye"),
              this.createQuestion("Pick the French greeting used casually.", ["Salut", "Livre", "Rouge", "Fenetre"], "Salut")
            ]
          },
          {
            id: "grammar",
            title: "Grammar",
            subtitle: "Articles and gender basics",
            progress: 35,
            status: "open",
            questions: [
              this.createQuestion("Which article is masculine singular in French?", ["la", "le", "les", "une"], "le"),
              this.createQuestion("Choose the correct pronoun for 'I'.", ["Tu", "Il", "Je", "Nous"], "Je"),
              this.createQuestion("Which word means 'is' in 'Il ___ ici'?", ["sont", "es", "est", "etes"], "est"),
              this.createQuestion("What is the plural article for 'the'?", ["un", "la", "les", "du"], "les"),
              this.createQuestion("Which phrase means 'I am'?", ["Tu es", "Je suis", "Il est", "Nous sommes"], "Je suis")
            ]
          },
          {
            id: "vocabulary",
            title: "Vocabulary",
            subtitle: "Food, colors, and everyday objects",
            progress: 0,
            status: "locked",
            questions: [
              this.createQuestion("What does 'bleu' mean?", ["Blue", "Bread", "Book", "Black"], "Blue"),
              this.createQuestion("Which French word means 'bread'?", ["fromage", "pain", "lait", "eau"], "pain"),
              this.createQuestion("What does 'livre' mean?", ["Door", "Book", "Light", "Chair"], "Book"),
              this.createQuestion("Choose the word for 'water'.", ["eau", "jus", "sel", "riz"], "eau"),
              this.createQuestion("Which word means 'apple'?", ["pomme", "poire", "banane", "orange"], "pomme")
            ]
          }
        ]
      },
      {
        id: "spanish",
        name: "Spanish",
        level: "Starter",
        progress: 31,
        accent: "Quiz Sprint",
        lessons: [
          {
            id: "basics",
            title: "Basics",
            subtitle: "Introductions and common phrases",
            progress: 46,
            status: "open",
            questions: [
              this.createQuestion("What does 'Gracias' mean?", ["Please", "Thanks", "Morning", "Friend"], "Thanks"),
              this.createQuestion("Choose the Spanish word for 'good morning'.", ["Buenas noches", "Buenos dias", "Hasta luego", "Buenas tardes"], "Buenos dias"),
              this.createQuestion("What does 'Adios' mean?", ["Hello", "Goodbye", "Water", "Book"], "Goodbye"),
              this.createQuestion("Which phrase means 'Please'?", ["Por favor", "De nada", "Perdon", "Si"], "Por favor"),
              this.createQuestion("What does 'Amigo' mean?", ["Teacher", "Friend", "Home", "Street"], "Friend")
            ]
          },
          {
            id: "grammar",
            title: "Grammar",
            subtitle: "Pronouns and simple conjugation",
            progress: 0,
            status: "locked",
            questions: [
              this.createQuestion("Which pronoun means 'we'?", ["Yo", "Tu", "Nosotros", "Ellos"], "Nosotros"),
              this.createQuestion("Choose the correct form of 'to be' for 'Yo'.", ["eres", "soy", "es", "somos"], "soy"),
              this.createQuestion("What is the article for masculine singular nouns?", ["la", "el", "las", "una"], "el"),
              this.createQuestion("Which word means 'you' informal singular?", ["Tu", "Nosotros", "Ellas", "Usted"], "Tu"),
              this.createQuestion("Pick the correct phrase for 'I am a student.'", ["Soy estudiante", "Es estudiante", "Somos estudiante", "Eres estudiante"], "Soy estudiante")
            ]
          },
          {
            id: "vocabulary",
            title: "Vocabulary",
            subtitle: "Places, food, and family words",
            progress: 0,
            status: "locked",
            questions: [
              this.createQuestion("What does 'casa' mean?", ["Car", "House", "School", "Food"], "House"),
              this.createQuestion("Which word means 'family'?", ["ciudad", "comida", "familia", "noche"], "familia"),
              this.createQuestion("What does 'escuela' mean?", ["School", "Street", "Table", "Market"], "School"),
              this.createQuestion("Choose the Spanish word for 'city'.", ["ciudad", "campo", "puerta", "mesa"], "ciudad"),
              this.createQuestion("What does 'leche' mean?", ["Juice", "Milk", "Rice", "Soup"], "Milk")
            ]
          }
        ]
      }
    ];
  }

  createQuestion(text, options, answer) {
    return { text, options, answer };
  }

  getElements() {
    return {
      screens: document.querySelectorAll(".screen"),
      homeUsername: document.getElementById("home-username"),
      languageList: document.getElementById("language-list"),
      openProgressBtn: document.getElementById("open-progress-btn"),
      backHomeBtn: document.getElementById("back-home-btn"),
      lessonProgressBtn: document.getElementById("lesson-progress-btn"),
      lessonLanguageLabel: document.getElementById("lesson-language-label"),
      lessonScreenTitle: document.getElementById("lesson-screen-title"),
      lessonLanguageName: document.getElementById("lesson-language-name"),
      lessonProgressText: document.getElementById("lesson-progress-text"),
      lessonProgressFill: document.getElementById("lesson-progress-fill"),
      lessonList: document.getElementById("lesson-list"),
      backLessonsBtn: document.getElementById("back-lessons-btn"),
      quizLessonTag: document.getElementById("quiz-lesson-tag"),
      quizCounter: document.getElementById("quiz-counter"),
      timerValue: document.getElementById("timer-value"),
      quizProgressFill: document.getElementById("quiz-progress-fill"),
      feedbackText: document.getElementById("feedback-text"),
      questionText: document.getElementById("question-text"),
      optionList: document.getElementById("option-list"),
      nextBtn: document.getElementById("next-btn"),
      resultBackLessonsBtn: document.getElementById("result-back-lessons-btn"),
      finalScore: document.getElementById("final-score"),
      resultTitle: document.getElementById("result-title"),
      resultSummary: document.getElementById("result-summary"),
      correctCount: document.getElementById("correct-count"),
      incorrectCount: document.getElementById("incorrect-count"),
      accuracyText: document.getElementById("accuracy-text"),
      resultLanguageLine: document.getElementById("result-language-line"),
      resultProgressFill: document.getElementById("result-progress-fill"),
      resultProgressText: document.getElementById("result-progress-text"),
      retryBtn: document.getElementById("retry-btn"),
      nextLessonBtn: document.getElementById("next-lesson-btn"),
      progressBackBtn: document.getElementById("progress-back-btn"),
      overallProgressValue: document.getElementById("overall-progress-value"),
      overallProgressFill: document.getElementById("overall-progress-fill"),
      progressLanguageList: document.getElementById("progress-language-list"),
      chartBars: document.getElementById("chart-bars"),
      scoreRing: document.querySelector(".score-ring")
    };
  }

  bindEvents() {
    this.elements.languageList.addEventListener("click", (event) => {
      const button = event.target.closest("[data-language-id]");
      if (!button) {
        return;
      }

      this.state.selectedLanguageId = button.dataset.languageId;
      this.renderLessons();
      this.switchScreen("lesson", "home");
    });

    this.elements.lessonList.addEventListener("click", (event) => {
      const button = event.target.closest("[data-lesson-id]");
      if (!button) {
        return;
      }

      const lesson = this.getSelectedLanguage().lessons.find((item) => item.id === button.dataset.lessonId);
      if (!lesson || lesson.status === "locked") {
        return;
      }

      this.state.selectedLessonId = lesson.id;
      this.startLesson();
    });

    this.elements.openProgressBtn.addEventListener("click", () => this.switchScreen("progress", "home"));
    this.elements.lessonProgressBtn.addEventListener("click", () => this.switchScreen("progress", "lesson"));
    this.elements.backHomeBtn.addEventListener("click", () => this.switchScreen("home", "lesson"));
    this.elements.backLessonsBtn.addEventListener("click", () => {
      this.stopTimer();
      this.switchScreen("lesson", "quiz");
    });
    this.elements.resultBackLessonsBtn.addEventListener("click", () => this.switchScreen("lesson", "result"));
    this.elements.progressBackBtn.addEventListener("click", () => this.switchScreen(this.state.previousScreen, "progress"));
    this.elements.nextBtn.addEventListener("click", () => this.goToNextQuestion());
    this.elements.retryBtn.addEventListener("click", () => this.startLesson(true));
    this.elements.nextLessonBtn.addEventListener("click", () => this.advanceToNextLesson());
  }

  getSelectedLanguage() {
    return this.languages.find((language) => language.id === this.state.selectedLanguageId);
  }

  getSelectedLesson() {
    return this.getSelectedLanguage().lessons.find((lesson) => lesson.id === this.state.selectedLessonId);
  }

  renderHome() {
    this.elements.homeUsername.textContent = this.state.learnerName;
    this.elements.languageList.innerHTML = this.languages
      .map((language) => {
        const actionLabel = language.progress > 0 ? "Continue" : "Start Learning";
        return `
          <article class="language-card">
            <div class="language-card-top">
              <div>
                <span class="language-badge">${language.level}</span>
                <h3>${language.name}</h3>
              </div>
              <strong>${language.progress}%</strong>
            </div>
            <div class="language-meta">
              <p class="subtitle">${language.accent}</p>
              <div class="progress-bar">
                <span style="width: ${language.progress}%"></span>
              </div>
              <button class="primary-button" type="button" data-language-id="${language.id}">${actionLabel}</button>
            </div>
          </article>
        `;
      })
      .join("");
  }

  renderLessons() {
    const language = this.getSelectedLanguage();
    this.elements.lessonLanguageLabel.textContent = `${language.name} Track`;
    this.elements.lessonScreenTitle.textContent = `Choose a ${language.name} lesson`;
    this.elements.lessonLanguageName.textContent = language.name;
    this.elements.lessonProgressText.textContent = `${language.progress}% complete`;
    this.elements.lessonProgressFill.style.width = `${language.progress}%`;

    this.elements.lessonList.innerHTML = language.lessons
      .map((lesson) => {
        const statusMap = {
          done: { label: "Completed", className: "is-done", buttonLabel: "Review lesson" },
          open: { label: "Unlocked", className: "is-open", buttonLabel: "Start lesson" },
          locked: { label: "Locked", className: "is-locked", buttonLabel: "Locked" }
        };

        const state = statusMap[lesson.status];
        return `
          <article class="lesson-card">
            <div class="lesson-card-top">
              <div>
                <h3>${lesson.title}</h3>
                <p class="subtitle">${lesson.subtitle}</p>
              </div>
              <span class="lesson-state ${state.className}">${state.label}</span>
            </div>
            <div class="lesson-meta">
              <div class="progress-bar">
                <span style="width: ${lesson.progress}%"></span>
              </div>
              <button class="${lesson.status === "locked" ? "secondary-button" : "primary-button"}" type="button" data-lesson-id="${lesson.id}" ${lesson.status === "locked" ? "disabled" : ""}>
                ${state.buttonLabel}
              </button>
            </div>
          </article>
        `;
      })
      .join("");
  }

  startLesson(isRetry = false) {
    const lesson = this.getSelectedLesson();
    this.state.currentQuestionIndex = 0;
    this.state.selectedOption = null;
    this.state.score = 0;
    this.state.correctAnswers = 0;
    this.state.incorrectAnswers = 0;
    this.state.timeLeft = this.timePerQuestion;
    this.elements.nextBtn.disabled = true;
    this.elements.feedbackText.textContent = isRetry ? "Fresh attempt started." : "Choose the best answer.";
    this.switchScreen("quiz", "lesson");
    this.renderQuestion();
    this.startTimer();

    if (lesson.status === "done" && !isRetry) {
      this.elements.feedbackText.textContent = "Review mode: replay the lesson quiz.";
    }
  }

  renderQuestion() {
    const language = this.getSelectedLanguage();
    const lesson = this.getSelectedLesson();
    const question = lesson.questions[this.state.currentQuestionIndex];
    const currentNumber = this.state.currentQuestionIndex + 1;
    const progress = (currentNumber / lesson.questions.length) * 100;

    this.state.selectedOption = null;
    this.state.timeLeft = this.timePerQuestion;
    this.elements.quizLessonTag.textContent = `${language.name} • ${lesson.title}`;
    this.elements.quizCounter.textContent = `${currentNumber}/${lesson.questions.length}`;
    this.elements.timerValue.textContent = `${this.state.timeLeft}s`;
    this.elements.timerValue.style.color = "";
    this.elements.quizProgressFill.style.width = `${progress}%`;
    this.elements.questionText.textContent = question.text;
    this.elements.nextBtn.disabled = true;

    this.elements.optionList.innerHTML = "";
    question.options.forEach((option) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "option-button";
      button.textContent = option;
      button.addEventListener("click", () => this.handleOptionSelect(option));
      this.elements.optionList.appendChild(button);
    });
  }

  handleOptionSelect(option) {
    if (this.state.selectedOption !== null) {
      return;
    }

    this.state.selectedOption = option;
    this.stopTimer();
    this.elements.nextBtn.disabled = false;

    const lesson = this.getSelectedLesson();
    const question = lesson.questions[this.state.currentQuestionIndex];
    const buttons = this.elements.optionList.querySelectorAll(".option-button");
    const isCorrect = option === question.answer;

    buttons.forEach((button) => {
      button.classList.add("is-locked");

      if (button.textContent === option) {
        button.classList.add("is-selected");
      }

      if (button.textContent === question.answer) {
        button.classList.add("is-correct");
      } else if (button.textContent === option && !isCorrect) {
        button.classList.add("is-wrong");
      }
    });

    if (isCorrect) {
      this.state.score += 20;
      this.state.correctAnswers += 1;
      this.elements.feedbackText.textContent = "Correct. Nice recall.";
      return;
    }

    this.state.incorrectAnswers += 1;
    this.elements.feedbackText.textContent = "Not quite. The correct answer is highlighted.";
  }

  startTimer() {
    this.stopTimer();
    this.state.timerId = window.setInterval(() => {
      this.state.timeLeft -= 1;
      this.elements.timerValue.textContent = `${this.state.timeLeft}s`;

      if (this.state.timeLeft <= 5) {
        this.elements.timerValue.style.color = "var(--warning)";
      }

      if (this.state.timeLeft <= 0) {
        this.handleTimeout();
      }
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
    this.state.selectedOption = "timeout";
    this.state.incorrectAnswers += 1;
    this.elements.feedbackText.textContent = "Time is up. Review the correct answer and continue.";
    this.elements.nextBtn.disabled = false;

    const question = this.getSelectedLesson().questions[this.state.currentQuestionIndex];
    this.elements.optionList.querySelectorAll(".option-button").forEach((button) => {
      button.classList.add("is-locked");
      if (button.textContent === question.answer) {
        button.classList.add("is-correct");
      }
    });
  }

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

  showResults() {
    this.stopTimer();
    const language = this.getSelectedLanguage();
    const lesson = this.getSelectedLesson();
    const totalQuestions = lesson.questions.length;
    const accuracy = Math.round((this.state.correctAnswers / totalQuestions) * 100);

    lesson.progress = Math.max(lesson.progress, accuracy);
    lesson.status = accuracy >= 80 ? "done" : "open";
    this.unlockNextLesson(language, lesson.id);
    language.progress = this.computeLanguageProgress(language);

    this.elements.finalScore.textContent = `${accuracy}%`;
    this.elements.correctCount.textContent = String(this.state.correctAnswers);
    this.elements.incorrectCount.textContent = String(this.state.incorrectAnswers);
    this.elements.accuracyText.textContent = `${accuracy}%`;
    this.elements.resultLanguageLine.textContent = `${language.name} • ${lesson.title}`;
    this.elements.resultProgressFill.style.width = `${lesson.progress}%`;
    this.elements.resultProgressText.textContent = `${lesson.progress}% mastery recorded for this lesson.`;
    this.elements.resultTitle.textContent = this.getResultTitle(accuracy);
    this.elements.resultSummary.textContent = this.getResultSummary(accuracy, language.name);
    this.elements.scoreRing.style.background = `conic-gradient(var(--primary) 0deg, #7eafff ${Math.max(accuracy * 3.6, 14)}deg, rgba(213, 227, 250, 0.5) ${Math.max(accuracy * 3.6, 14)}deg)`;

    this.renderHome();
    this.renderLessons();
    this.renderProgress();
    this.switchScreen("result", "quiz");
  }

  getResultTitle(accuracy) {
    if (accuracy >= 80) {
      return "Excellent work";
    }

    if (accuracy >= 50) {
      return "Solid progress";
    }

    return "Keep practicing";
  }

  getResultSummary(accuracy, languageName) {
    if (accuracy >= 80) {
      return `You are building confident ${languageName} recall. This lesson is ready to move forward.`;
    }

    if (accuracy >= 50) {
      return `Your ${languageName} foundation is improving. One retry could sharpen the weaker answers.`;
    }

    return `A quick retry will help reinforce the key ${languageName} phrases from this lesson.`;
  }

  unlockNextLesson(language, lessonId) {
    const index = language.lessons.findIndex((lesson) => lesson.id === lessonId);
    const nextLesson = language.lessons[index + 1];
    if (nextLesson && nextLesson.status === "locked") {
      nextLesson.status = "open";
    }
  }

  computeLanguageProgress(language) {
    const total = language.lessons.reduce((sum, lesson) => sum + lesson.progress, 0);
    return Math.round(total / language.lessons.length);
  }

  advanceToNextLesson() {
    const language = this.getSelectedLanguage();
    const currentIndex = language.lessons.findIndex((lesson) => lesson.id === this.state.selectedLessonId);
    const nextOpenLesson = language.lessons.slice(currentIndex + 1).find((lesson) => lesson.status !== "locked");

    if (nextOpenLesson) {
      this.state.selectedLessonId = nextOpenLesson.id;
    }

    this.renderLessons();
    this.switchScreen("lesson", "result");
  }

  renderProgress() {
    const overall = Math.round(this.languages.reduce((sum, language) => sum + language.progress, 0) / this.languages.length);
    this.elements.overallProgressValue.textContent = `${overall}%`;
    this.elements.overallProgressFill.style.width = `${overall}%`;

    this.elements.progressLanguageList.innerHTML = this.languages
      .map((language) => `
        <article class="progress-language-item">
          <div class="progress-language-top">
            <div>
              <h3>${language.name}</h3>
              <p class="subtitle">${language.level}</p>
            </div>
            <strong>${language.progress}%</strong>
          </div>
          <div class="progress-bar">
            <span style="width: ${language.progress}%"></span>
          </div>
        </article>
      `)
      .join("");

    const dayLabels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    this.elements.chartBars.innerHTML = this.weeklyActivity
      .map((value, index) => `
        <div class="chart-bar">
          <span style="height: ${value}%"></span>
          <label>${dayLabels[index]}</label>
        </div>
      `)
      .join("");
  }

  switchScreen(screenName, fromScreen = this.state.previousScreen) {
    this.state.previousScreen = fromScreen;
    this.elements.screens.forEach((screen) => {
      const isActive = screen.dataset.screen === screenName;
      screen.classList.toggle("screen-active", isActive);
      screen.setAttribute("aria-hidden", String(!isActive));
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  new LanguageLearningApp();
});
