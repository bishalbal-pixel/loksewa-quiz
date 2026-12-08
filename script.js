// =====================================================
// LOKSEWA QUIZ - LOGIC FILE
// The questions and study notes are in data.js.
// This file has:
//   Part 1: variables that remember what is happening
//   Part 2: moving between screens
//   Part 3: study notes
//   Part 4: the quiz
//   Part 5: best scores
//   Part 6: links and resources
// =====================================================


// ---------- PART 1: VARIABLES ----------

const TIME_PER_QUESTION = 20;     // seconds for each question
const QUESTIONS_PER_ROUND = 10;   // how many questions in one quiz

let currentSubject = "";          // which subject is open
let currentQuestions = [];        // the questions of this round
let questionNumber = 0;           // which question we are on (0 = first)
let score = 0;                    // how many correct answers so far
let wrongAnswers = [];            // questions the user got wrong
let timeLeft = 0;                 // seconds left for this question
let timerId = null;               // lets us stop the timer


// ---------- PART 2: MOVING BETWEEN SCREENS ----------

// Shows one screen and hides the others.
function showScreen(name) {
  clearInterval(timerId);   // stop the timer if a quiz was running

  document.getElementById("home").classList.add("hidden");
  document.getElementById("study").classList.add("hidden");
  document.getElementById("quiz").classList.add("hidden");
  document.getElementById("result").classList.add("hidden");
  document.getElementById("guide").classList.add("hidden");
  document.getElementById("resources").classList.add("hidden");

  document.getElementById(name).classList.remove("hidden");
  window.scrollTo(0, 0);   // go to the top of the page

  // Highlight the right button in the top menu.
  document.getElementById("nav-home").classList.remove("active");
  document.getElementById("nav-guide").classList.remove("active");
  document.getElementById("nav-resources").classList.remove("active");

  if (name === "guide") {
    document.getElementById("nav-guide").classList.add("active");
  } else if (name === "resources") {
    document.getElementById("nav-resources").classList.add("active");
  } else {
    document.getElementById("nav-home").classList.add("active");
  }
}

// Goes back to the home screen.
function goHome() {
  showBestScores();
  showScreen("home");
}


// ---------- PART 3: STUDY NOTES ----------

// Runs when the user clicks "Study notes" on a subject.
function showStudy(subject) {
  // The mixed quiz has no notes of its own, so go back to the subjects.
  if (subject === "mixed") {
    goHome();
    return;
  }

  currentSubject = subject;
  document.getElementById("study-title").textContent = subjectNames[subject];

  const contentBox = document.getElementById("study-content");
  contentBox.innerHTML = "";

  const topics = studyNotes[subject];

  // Make one box for every topic.
  for (let i = 0; i < topics.length; i++) {
    const box = document.createElement("div");
    box.className = "topic";

    const heading = document.createElement("h3");
    heading.textContent = topics[i].topic;
    box.appendChild(heading);

    // Make one bullet point for every point of the topic.
    const list = document.createElement("ul");
    for (let j = 0; j < topics[i].points.length; j++) {
      const item = document.createElement("li");
      item.textContent = topics[i].points[j];
      list.appendChild(item);
    }
    box.appendChild(list);

    contentBox.appendChild(box);
  }

  // Add the "Read more" links of this subject under the notes.
  contentBox.appendChild(makeLinkBox("Read more", links[subject]));

  showScreen("study");
}


// ---------- PART 4: THE QUIZ ----------

// Runs when the user clicks "Start quiz".
function startQuiz(subject) {
  currentSubject = subject;

  // Copy the questions of the subject.
  // "mixed" means: put the questions of all four subjects together (60 questions).
  if (subject === "mixed") {
    currentQuestions = [
      ...questions.constitution,
      ...questions.geography,
      ...questions.history,
      ...questions.gk
    ];
  } else {
    currentQuestions = [...questions[subject]];
  }

  // Mix them up and keep only the first 10.
  currentQuestions.sort(function () {
    return Math.random() - 0.5;
  });
  currentQuestions = currentQuestions.slice(0, QUESTIONS_PER_ROUND);

  questionNumber = 0;
  score = 0;
  wrongAnswers = [];

  document.getElementById("quiz-subject").textContent = subjectNames[subject];
  showScreen("quiz");
  showQuestion();
}

// Puts the current question and its four options on the page.
function showQuestion() {
  const question = currentQuestions[questionNumber];
  const total = currentQuestions.length;

  document.getElementById("progress").textContent =
    "Question " + (questionNumber + 1) + " of " + total;
  document.getElementById("question-text").textContent = question.q;
  document.getElementById("next-btn").classList.add("hidden");

  // Make the progress bar longer. Example: question 3 of 10 = 30% wide.
  const percent = ((questionNumber + 1) / total) * 100;
  document.getElementById("bar-fill").style.width = percent + "%";

  // Remove the old option buttons, then make four new ones.
  const optionsBox = document.getElementById("options");
  optionsBox.innerHTML = "";

  for (let i = 0; i < question.options.length; i++) {
    const button = document.createElement("button");
    button.className = "option";
    button.textContent = question.options[i];
    button.onclick = function () {
      checkAnswer(i);
    };
    optionsBox.appendChild(button);
  }

  startTimer();
}

// Counts down from 20 to 0, once every second.
function startTimer() {
  clearInterval(timerId);   // make sure no old timer is still running
  timeLeft = TIME_PER_QUESTION;
  document.getElementById("timer").textContent = timeLeft;

  timerId = setInterval(function () {
    timeLeft = timeLeft - 1;
    document.getElementById("timer").textContent = timeLeft;

    // Time is over: count it as a wrong answer (-1 means nothing was picked).
    if (timeLeft === 0) {
      checkAnswer(-1);
    }
  }, 1000);
}

// Runs when the user clicks an option, or when the time runs out.
function checkAnswer(picked) {
  clearInterval(timerId);   // stop the timer

  const question = currentQuestions[questionNumber];
  const buttons = document.querySelectorAll(".option");

  // Switch off all buttons and colour the correct one green.
  for (let i = 0; i < buttons.length; i++) {
    buttons[i].disabled = true;
    if (i === question.answer) {
      buttons[i].classList.add("correct");
    }
  }

  if (picked === question.answer) {
    score = score + 1;
  } else {
    // Colour the wrong pick red and remember the question for the review.
    if (picked !== -1) {
      buttons[picked].classList.add("wrong");
    }
    wrongAnswers.push(question);
  }

  // Change the button text on the last question.
  const nextButton = document.getElementById("next-btn");
  if (questionNumber === currentQuestions.length - 1) {
    nextButton.textContent = "See my score";
  } else {
    nextButton.textContent = "Next question";
  }
  nextButton.classList.remove("hidden");
}

// Runs when the user clicks "Next question".
function nextQuestion() {
  questionNumber = questionNumber + 1;

  if (questionNumber < currentQuestions.length) {
    showQuestion();
  } else {
    showResult();
  }
}

// Shows the final score and the list of wrong answers.
function showResult() {
  const total = currentQuestions.length;
  const percent = Math.round((score / total) * 100);

  document.getElementById("result-subject").textContent =
    subjectNames[currentSubject] + " result";
  document.getElementById("score-text").textContent = score + " / " + total;

  let message = "";
  if (percent === 100) {
    message = "You scored 100%. Excellent work!";
  } else if (percent >= 50) {
    message = "You scored " + percent + "%. Good effort. Review the answers below and try again.";
  } else {
    message = "You scored " + percent + "%. Read the study notes and try again.";
  }
  document.getElementById("score-message").textContent = message;

  // Build the review list.
  const reviewBox = document.getElementById("review");
  reviewBox.innerHTML = "";

  if (wrongAnswers.length > 0) {
    const title = document.createElement("p");
    title.className = "review-title";
    title.textContent = "Questions to review";
    reviewBox.appendChild(title);
  }

  for (let i = 0; i < wrongAnswers.length; i++) {
    const item = document.createElement("div");
    item.className = "review-item";

    const questionLine = document.createElement("p");
    questionLine.className = "review-question";
    questionLine.textContent = wrongAnswers[i].q;

    const answerLine = document.createElement("p");
    answerLine.className = "review-answer";
    answerLine.textContent = "Correct answer: " + wrongAnswers[i].options[wrongAnswers[i].answer];

    item.appendChild(questionLine);
    item.appendChild(answerLine);
    reviewBox.appendChild(item);
  }

  saveBestScore(currentSubject, score);
  showScreen("result");
}


// ---------- PART 5: BEST SCORES ----------
// Best scores are kept in the browser with localStorage.

// Reads the best score of a subject. Returns null if there is none yet.
function getBestScore(subject) {
  try {
    return localStorage.getItem("best10-" + subject);
  } catch (error) {
    return null;   // storage is not available, so the quiz works without it
  }
}

// Saves the score only if it is higher than the old best score.
function saveBestScore(subject, newScore) {
  const oldBest = getBestScore(subject);

  if (oldBest === null || newScore > Number(oldBest)) {
    try {
      localStorage.setItem("best10-" + subject, newScore);
    } catch (error) {
      // storage is not available, nothing to do
    }
  }
}

// Writes the best score on each subject card of the home screen.
function showBestScores() {
  for (const subject in subjectNames) {
    const best = getBestScore(subject);
    const label = document.getElementById("best-" + subject);

    if (best === null) {
      label.textContent = "Not attempted yet";
    } else {
      label.textContent = "Best score: " + best + " / " + QUESTIONS_PER_ROUND;
    }
  }
}



// ---------- PART 6: LINKS AND RESOURCES ----------

// Makes one box with a heading and a list of links.
// It is used on the study notes screen and on the resources screen.
function makeLinkBox(headingText, linkList) {
  const box = document.createElement("div");
  box.className = "topic link-box";

  const heading = document.createElement("h3");
  heading.textContent = headingText;
  box.appendChild(heading);

  for (let i = 0; i < linkList.length; i++) {
    const row = document.createElement("p");
    row.className = "link-row";

    const link = document.createElement("a");
    link.href = linkList[i].url;
    link.target = "_blank";        // open in a new tab
    link.rel = "noopener";
    link.textContent = linkList[i].title;

    const about = document.createElement("span");
    about.textContent = linkList[i].about;

    row.appendChild(link);
    row.appendChild(about);
    box.appendChild(row);
  }

  return box;
}

// Fills the resources screen with one box for every group of links.
function showResources() {
  const contentBox = document.getElementById("resources-content");
  contentBox.innerHTML = "";

  for (const group in links) {
    contentBox.appendChild(makeLinkBox(linkGroupNames[group], links[group]));
  }
}


// When the page first opens, fill in the best scores and the resources.
showBestScores();
showResources();
