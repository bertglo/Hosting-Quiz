// Basic state
let currentQuestion = 0;
const answers = {};
const scores = { shared: 0, managedWP: 0, vps: 0 };

// DOM Elements
const startBtn = document.getElementById("start-btn");
const quizContainer = document.getElementById("quiz-container");
const intro = document.getElementById("intro");
const questionText = document.getElementById("question-text");
const answerButtons = document.getElementById("answer-buttons");
const progress = document.getElementById("progress");
const backBtn = document.getElementById("back-btn");
const resultsContainer = document.getElementById("results-container");
const hostingTypeEl = document.getElementById("hosting-type");
const hostingExplanationEl = document.getElementById("hosting-explanation");
const hostingProvidersEl = document.getElementById("hosting-providers");
const hostingTipsEl = document.getElementById("hosting-tips");

// Start Quiz
startBtn.addEventListener("click", () => {
  intro.classList.add("hidden");
  quizContainer.classList.remove("hidden");
  showQuestion();
});

// Show Question
function showQuestion() {
  const q = quiz[currentQuestion];
  questionText.innerText = q.text;
  answerButtons.innerHTML = "";
  q.options.forEach(option => {
    const btn = document.createElement("button");
    btn.innerText = option;
    btn.addEventListener("click", () => selectAnswer(q.id, option));
    answerButtons.appendChild(btn);
  });
  progress.innerText = `Question ${currentQuestion + 1} of ${quiz.length}`;
  backBtn.classList.toggle("hidden", currentQuestion === 0);
}

// Capture Answer
function selectAnswer(qid, answer) {
  answers[qid] = answer;
  if (currentQuestion < quiz.length - 1) {
    currentQuestion++;
    showQuestion();
  } else {
    calculateScore();
    showResults();
  }
}

// Back Button
backBtn.addEventListener("click", () => {
  if (currentQuestion > 0) {
    currentQuestion--;
    showQuestion();
  }
});

// Calculate Score
function calculateScore() {
  // Reset scores
  scores.shared = scores.managedWP = scores.vps = 0;

  // Q1
  if (answers.siteType === "Blog or Personal" || answers.siteType === "Portfolio") scores.shared += 2;
  else if (answers.siteType === "Business") scores.shared += 1;
  else if (answers.siteType === "Online store") scores.vps += 2;

  // Q2
  if (answers.traffic === "Just starting out") scores.shared += 2;
  else if (answers.traffic === "Hundreds per month") scores.shared += 1;
  else if (answers.traffic === "Thousands per month") scores.vps += 2;

  // Q3
  if (answers.technical === "Beginner") scores.shared += 2;
  else if (answers.technical === "Some experience") scores.managedWP += 2;
  else if (answers.technical === "Technical") scores.vps += 2;

  // Q4
  if (answers.wordpress === "Yes") scores.managedWP += 2;
  else scores.shared += 1;

  // Q5
  if (answers.support === "Very important") scores.managedWP += 2;
  else if (answers.support === "Nice to have") scores.shared += 1;
  else if (answers.support === "Not important") scores.vps += 1;

  // Q6
  if (answers.priority === "Cost") scores.shared += 2;
  else if (answers.priority === "Ease of use") scores.managedWP += 2;
  else if (answers.priority === "Performance") scores.vps += 2;
}

// Show Results
function showResults() {
  quizContainer.classList.add("hidden");
  resultsContainer.classList.remove("hidden");

  // Pick highest score
  const maxScore = Math.max(scores.shared, scores.managedWP, scores.vps);
  let hostingType = "Shared Hosting"; // default
  if (scores.managedWP === maxScore) hostingType = "Managed WordPress Hosting";
  if (scores.vps === maxScore) hostingType = "VPS / Cloud Hosting";

  hostingTypeEl.innerText = hostingType;
  hostingExplanationEl.innerText = explanations[hostingType];
  hostingProvidersEl.innerText = `Example Providers: ${providers[hostingType].join(", ")}`;
  hostingTipsEl.innerText = "Remember to check support, pricing, SSL, and plan for growth.";
}

