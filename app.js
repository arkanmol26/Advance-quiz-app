const questions = [
  {
    question: "Which language runs in a web browser?",
    options: ["Java", "C", "Python", "JavaScript"],
    answer: 3
  },
  {
    question: "What does CSS stand for?",
    options: [
      "Computer Style Sheets",
      "Creative Style Sheets",
      "Cascading Style Sheets",
      "Colorful Style Sheets"
    ],
    answer: 2
  },
  {
    question: "Which HTML tag is used for JavaScript?",
    options: ["<js>", "<javascript>", "<script>", "<code>"],
    answer: 2
  },
  {
    question: "Which company developed Java?",
    options: ["Microsoft", "Sun Microsystems", "Google", "Apple"],
    answer: 1
  }
];

let currentIndex = 0;
let score = 0;
let time = 15;
let timer;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const timeEl = document.getElementById("time");
const progressBar = document.getElementById("progressBar");
const resultEl = document.getElementById("result");

// start quiz on page load
startQuiz();

function startQuiz() {
  loadQuestion();
  startTimer();
}

// load current question and options
function loadQuestion() {
  resetState();

  const q = questions[currentIndex];
  questionEl.innerText = q.question;

  q.options.forEach((opt, index) => {
    const btn = document.createElement("button");
    btn.innerText = opt;
    btn.addEventListener("click", () => selectAnswer(btn, index));
    optionsEl.appendChild(btn);
  });

  progressBar.style.width =
    (currentIndex / questions.length) * 100 + "%";
}

// handle answer click
function selectAnswer(button, index) {
  clearInterval(timer);

  const correctIndex = questions[currentIndex].answer;
  const buttons = optionsEl.children;

  for (let btn of buttons) {
    btn.disabled = true;
  }

  if (index === correctIndex) {
    button.classList.add("correct");
    score++;
  } else {
    button.classList.add("wrong");
    buttons[correctIndex].classList.add("correct");
  }

  nextBtn.style.display = "block";
}

// start countdown timer
function startTimer() {
  timer = setInterval(() => {
    time--;
    timeEl.innerText = time;

    if (time === 0) {
      timeUp();
    }
  }, 1000);
}

// when time is over
function timeUp() {
  clearInterval(timer);

  const correctIndex = questions[currentIndex].answer;
  const buttons = optionsEl.children;

  for (let btn of buttons) {
    btn.disabled = true;
  }

  buttons[correctIndex].classList.add("correct");
  nextBtn.style.display = "block";
}

// reset ui for next question
function resetState() {
  optionsEl.innerHTML = "";
  nextBtn.style.display = "none";
  time = 15;
  timeEl.innerText = time;
}

// move to next question
nextBtn.addEventListener("click", () => {
  currentIndex++;

  if (currentIndex < questions.length) {
    loadQuestion();
    startTimer();
  } else {
    showResult();
  }
});

// show final score
function showResult() {
  clearInterval(timer);

  questionEl.classList.add("hidden");
  optionsEl.classList.add("hidden");
  nextBtn.classList.add("hidden");
  timeEl.parentElement.classList.add("hidden");

  progressBar.style.width = "100%";

  const bestScore = localStorage.getItem("bestScore") || 0;
  if (score > bestScore) {
    localStorage.setItem("bestScore", score);
  }

  resultEl.innerHTML = `
    Quiz Completed <br><br>
    Score: <b>${score}/${questions.length}</b><br>
    Best Score: <b>${localStorage.getItem("bestScore")}</b><br><br>
    <button onclick="location.reload()">Restart Quiz</button>
  `;

  resultEl.classList.remove("hidden");
}