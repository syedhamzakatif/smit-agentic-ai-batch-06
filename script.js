const QUESTIONS = [
  {
    category: "Core concepts",
    question: "What best distinguishes an \"agentic\" AI system from a standard chatbot?",
    options: [
      "It can pursue a goal by planning, taking actions, and adapting based on results",
      "It uses a larger language model than a chatbot",
      "It only answers questions using a fixed script",
      "It requires no human oversight under any circumstances"
    ],
    answer: 0,
    explanation: "Agentic systems are goal-directed: they can plan steps, use tools or take actions, observe outcomes, and adjust their approach. Model size alone does not make a system agentic."
  },
  {
    category: "Core concepts",
    question: "In an agent loop, what typically happens after the agent takes an action?",
    options: [
      "The agent stops permanently",
      "The agent observes the result and decides what to do next",
      "The model is retrained on the new data immediately",
      "The user must manually rewrite the system prompt"
    ],
    answer: 1,
    explanation: "A common agent pattern is a loop: reason/plan, act, observe the outcome, then decide the next step until the goal is met or a limit is reached."
  },
  {
    category: "Tools & actions",
    question: "Why are tools (like search, code execution, or APIs) important for AI agents?",
    options: [
      "They let the agent affect or learn from the world beyond its text predictions",
      "They replace the need for a language model",
      "They guarantee the agent will never make mistakes",
      "They are only used to make responses longer"
    ],
    answer: 0,
    explanation: "Tools give agents capabilities such as retrieving fresh information, running code, or performing actions. This grounds the agent in real results, though it does not eliminate errors."
  },
  {
    category: "Planning",
    question: "What is \"task decomposition\" in the context of agentic AI?",
    options: [
      "Compressing a model to run on smaller devices",
      "Breaking a complex goal into smaller, manageable steps",
      "Deleting completed tasks from memory",
      "Translating a task into another language"
    ],
    answer: 1,
    explanation: "Task decomposition means splitting a high-level objective into smaller subtasks the agent can tackle and verify one at a time."
  },
  {
    category: "Memory",
    question: "What is the main purpose of memory in an agentic system?",
    options: [
      "To increase the model's training dataset size",
      "To retain relevant context across steps or sessions so the agent can act consistently",
      "To prevent the agent from using external tools",
      "To make every response identical"
    ],
    answer: 1,
    explanation: "Memory helps an agent keep track of goals, prior actions, user preferences, and intermediate results so it can make coherent decisions over time."
  },
  {
    category: "Design patterns",
    question: "Which scenario is a good fit for a multi-agent design?",
    options: [
      "A simple one-line factual question",
      "A complex workflow where specialized roles (like researcher, coder, reviewer) can work in parallel or hand off work",
      "Any task, because more agents always perform better",
      "Storing files on disk"
    ],
    answer: 1,
    explanation: "Multi-agent setups can help when tasks benefit from specialization or parallelism. They add coordination overhead, so they are not the best choice for every simple task."
  },
  {
    category: "Reliability",
    question: "What is a \"human-in-the-loop\" checkpoint?",
    options: [
      "A point where a person reviews or approves an agent's action before it proceeds",
      "A method for training humans to write prompts",
      "A hardware switch that turns off the internet",
      "A way to remove humans from every decision"
    ],
    answer: 0,
    explanation: "Human-in-the-loop checkpoints let people review high-impact or uncertain actions, balancing autonomy with safety and accountability."
  },
  {
    category: "Reliability",
    question: "An agent is stuck repeating the same failing action. Which safeguard most directly addresses this?",
    options: [
      "Giving the agent more personality",
      "Setting step/time limits and detecting repeated failures",
      "Removing all error messages from the logs",
      "Increasing the font size of the output"
    ],
    answer: 1,
    explanation: "Limits (max steps, timeouts, budgets) and loop/failure detection prevent runaway behavior and give the system a chance to recover or escalate."
  },
  {
    category: "Safety & control",
    question: "Why is least-privilege access recommended for AI agents?",
    options: [
      "It makes the agent respond faster in every case",
      "It limits the damage possible if the agent makes a mistake or is manipulated",
      "It prevents the agent from completing any useful work",
      "It is only required for open-source models"
    ],
    answer: 1,
    explanation: "Granting only the permissions an agent needs reduces the blast radius of errors, prompt injection, or unintended actions."
  },
  {
    category: "Evaluation",
    question: "What is the most reliable way to judge whether an agent is performing well?",
    options: [
      "Checking that its answers sound confident",
      "Measuring task success with clear tests and real-world evaluations",
      "Counting how many words it produces",
      "Assuming it works if the demo looked good once"
    ],
    answer: 1,
    explanation: "Agent quality should be measured against defined success criteria using repeatable tests, benchmarks, or real task outcomes—not confidence or verbosity."
  }
];

const state = {
  current: 0,
  score: 0,
  answered: false
};

const progressLabel = document.getElementById("progress-label");
const scoreLabel = document.getElementById("score-label");
const progressBar = document.getElementById("progress-bar");
const progressTrack = document.querySelector(".progress-track");
const categoryEl = document.getElementById("question-category");
const questionText = document.getElementById("question-text");
const optionsEl = document.getElementById("options");
const feedbackEl = document.getElementById("feedback");
const feedbackTitle = document.getElementById("feedback-title");
const feedbackBody = document.getElementById("feedback-body");
const nextBtn = document.getElementById("next-btn");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const finalScore = document.getElementById("final-score");
const finalTotal = document.getElementById("final-total");
const resultTitle = document.getElementById("result-title");
const resultMessage = document.getElementById("result-message");
const resultBreakdown = document.getElementById("result-breakdown");
const restartBtn = document.getElementById("restart-btn");
const ringFill = document.getElementById("ring-fill");

const letters = ["A", "B", "C", "D"];

function renderQuestion() {
  const q = QUESTIONS[state.current];
  const total = QUESTIONS.length;
  const num = state.current + 1;

  progressLabel.textContent = `Question ${num} of ${total}`;
  scoreLabel.textContent = `Score: ${state.score}`;
  progressBar.style.width = `${(num / total) * 100}%`;
  progressTrack.setAttribute("aria-valuenow", String(Math.round((num / total) * 100)));

  categoryEl.textContent = q.category;
  questionText.textContent = q.question;

  optionsEl.innerHTML = "";
  q.options.forEach((option, index) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option";
    btn.dataset.index = String(index);
    btn.innerHTML = `
      <span class="option-marker" aria-hidden="true">${letters[index]}</span>
      <span class="option-text">${option}</span>
    `;
    btn.addEventListener("click", () => handleAnswer(index));
    optionsEl.appendChild(btn);
  });

  feedbackEl.className = "feedback";
  feedbackEl.classList.remove("show");
  feedbackTitle.textContent = "";
  feedbackBody.textContent = "";
  nextBtn.disabled = true;
  nextBtn.textContent = state.current === total - 1 ? "See results" : "Next question";
  state.answered = false;
}

function handleAnswer(selectedIndex) {
  if (state.answered) return;
  state.answered = true;

  const q = QUESTIONS[state.current];
  const buttons = optionsEl.querySelectorAll(".option");
  const isCorrect = selectedIndex === q.answer;

  if (isCorrect) {
    state.score += 1;
    scoreLabel.textContent = `Score: ${state.score}`;
  }

  buttons.forEach((btn, index) => {
    btn.disabled = true;
    if (index === q.answer) {
      btn.classList.add("correct");
    } else if (index === selectedIndex) {
      btn.classList.add("incorrect");
    } else {
      btn.classList.add("dimmed");
    }
  });

  feedbackEl.classList.add("show", isCorrect ? "correct" : "incorrect");
  feedbackTitle.textContent = isCorrect ? "Correct" : "Not quite";
  feedbackBody.textContent = q.explanation;
  nextBtn.disabled = false;
  nextBtn.focus({ preventScroll: true });
}

function showResults() {
  const total = QUESTIONS.length;
  const score = state.score;
  const percent = Math.round((score / total) * 100);
  const missed = total - score;

  quizScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");

  finalScore.textContent = String(score);
  finalTotal.textContent = String(total);

  let title;
  let message;
  if (percent === 100) {
    title = "Perfect score";
    message = "Excellent. You have a strong grasp of agentic AI fundamentals, from planning and tool use to safety and evaluation.";
  } else if (percent >= 80) {
    title = "Strong understanding";
    message = "You know the core ideas well. Review the explanations for any misses to sharpen your mental model of how agents work in practice.";
  } else if (percent >= 60) {
    title = "Good foundation";
    message = "You have the basics down. A bit more focus on agent loops, safeguards, and evaluation will make the concepts stick.";
  } else {
    title = "A solid starting point";
    message = "Agentic AI brings a few new ideas together. Run through the quiz again and read the explanations to build a clearer picture.";
  }

  resultTitle.textContent = title;
  resultMessage.textContent = message;

  resultBreakdown.innerHTML = `
    <div class="breakdown-item">
      <span class="breakdown-value good">${score}</span>
      <span class="breakdown-label">Correct</span>
    </div>
    <div class="breakdown-item">
      <span class="breakdown-value ${missed > 0 ? "warn" : "good"}">${missed}</span>
      <span class="breakdown-label">Missed</span>
    </div>
    <div class="breakdown-item">
      <span class="breakdown-value">${percent}%</span>
      <span class="breakdown-label">Accuracy</span>
    </div>
  `;

  const circumference = 2 * Math.PI * 52;
  ringFill.style.strokeDasharray = `${circumference}`;
  ringFill.style.strokeDashoffset = `${circumference}`;
  requestAnimationFrame(() => {
    ringFill.style.strokeDashoffset = `${circumference * (1 - score / total)}`;
  });

  progressBar.style.width = "100%";
  progressTrack.setAttribute("aria-valuenow", "100");
  progressLabel.textContent = "Complete";
}

function restart() {
  state.current = 0;
  state.score = 0;
  state.answered = false;
  resultScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");
  renderQuestion();
}

nextBtn.addEventListener("click", () => {
  if (!state.answered) return;
  if (state.current < QUESTIONS.length - 1) {
    state.current += 1;
    renderQuestion();
  } else {
    showResults();
  }
});

restartBtn.addEventListener("click", restart);

renderQuestion();
