function getJoke() {
  fetch("https://official-joke-api.appspot.com/random_joke")
    .then(res => res.json())
    .then(data => {
      document.getElementById("joke-setup").textContent = data.setup;
      document.getElementById("joke-punchline").textContent = data.punchline;
    })
    .catch(err => {
      document.getElementById("joke-setup").textContent = "Failed to fetch joke.";
      document.getElementById("joke-punchline").textContent = "";
      console.error(err);
    });
}
const quizData = [
  {
    question: "What does CSS stand for?",
    options: ["Computer Style Sheets", "Cascading Style Sheets", "Creative Style Sheets", "Colorful Style Sheets"],
    answer: "Cascading Style Sheets"
  },
  {
    question: "Which of the following can be used to call a JavaScript Code Snippet?",
    options: ["Function/Method", "Preprocessor", "Triggering Event", "RMI"],
    answer: "Function/Method"
  },
  {
    question: "What does DOM stand for?",
    options: ["Document Object Model", "Display Object Management", "Digital Ordinance Model", "Desktop Object Management"],
    answer: "Document Object Model"
  }
];

let currentQuestion = 0;
let score = 0;
let timer;
let timeLeft = 15;

function startTimer() {
  timeLeft = 15;
  document.getElementById("timer").textContent = `Time left: ${timeLeft}s`;

  timer = setInterval(() => {
    timeLeft--;
    document.getElementById("timer").textContent = `Time left: ${timeLeft}s`;

    if (timeLeft <= 0) {
      clearInterval(timer);
      alert("Time's up!");
      submitAnswer(true);
    }
  }, 1000);
}

function loadQuestion() {
  const q = quizData[currentQuestion];
  document.getElementById("question").textContent = q.question;

  const optionsEl = document.getElementById("options");
  optionsEl.innerHTML = "";
  q.options.forEach(opt => {
    const li = document.createElement("li");
    li.innerHTML = `<label><input type="radio" name="option" value="${opt}"> ${opt}</label>`;
    optionsEl.appendChild(li);
  });

  document.getElementById("result").textContent = "";
  document.getElementById("restart-btn").style.display = "none";

  clearInterval(timer);
  startTimer();
}

function submitAnswer(auto = false) {
  const selected = document.querySelector('input[name="option"]:checked');
  const correct = quizData[currentQuestion].answer;

  if (!selected && !auto) {
    alert("Select an answer!");
    return;
  }

  clearInterval(timer);

  const answer = selected ? selected.value : "";
  if (answer === correct) score++;

  currentQuestion++;

  if (currentQuestion < quizData.length) {
    loadQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  document.getElementById("question").textContent = "Quiz Completed!";
  document.getElementById("options").innerHTML = "";
  document.getElementById("timer").textContent = "";
  document.getElementById("result").textContent = `Your score: ${score} / ${quizData.length}`;
  document.getElementById("restart-btn").style.display = "inline-block";

  localStorage.setItem("quizScore", score);
}

function restartQuiz() {
  currentQuestion = 0;
  score = 0;
  loadQuestion();
}

window.onload = () => {
  loadQuestion();
};


