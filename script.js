const quizData = [
    {
        question: "What does HTML stand for?",
        options: ["Hyper Text Markup Language", "High Text Machine Language", "Hyperlinks Text Mark Language"],
        answer: 0
    },
    {
        question: "Which language is used for styling?",
        options: ["HTML", "CSS", "Java"],
        answer: 1
    },
    {
        question: "Which is a JavaScript framework?",
        options: ["React", "Django", "Laravel"],
        answer: 0
    }
];

// Shuffle questions
quizData.sort(() => Math.random() - 0.5);

let currentIndex = 0;
let score = 0;
let timeLeft = 10;
let timer;

// Elements
const startPage = document.getElementById("startPage");
const quizPage = document.getElementById("quizPage");
const resultPage = document.getElementById("resultPage");

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const timerEl = document.getElementById("timer");
const scoreEl = document.getElementById("score");
const progressBar = document.getElementById("progress-bar");

// Start Quiz
function startQuiz() {
    startPage.style.display = "none";
    quizPage.style.display = "block";
    loadQuestion();
}

function loadQuestion() {
    clearInterval(timer);
    timeLeft = 10;
    startTimer();

    const q = quizData[currentIndex];
    questionEl.innerText = q.question;
    optionsEl.innerHTML = "";

    q.options.forEach((option, index) => {
        const btn = document.createElement("button");
        btn.innerText = option;
        btn.onclick = () => checkAnswer(index);
        optionsEl.appendChild(btn);
    });

    updateProgress();
}

function checkAnswer(selected) {
    if (selected === quizData[currentIndex].answer) {
        score++;
        scoreEl.innerText = "Score: " + score;
    }
    nextQuestion();
}

function startTimer() {
    timerEl.innerText = "Time: " + timeLeft;
    timer = setInterval(() => {
        timeLeft--;
        timerEl.innerText = "Time: " + timeLeft;
        if (timeLeft === 0) {
            nextQuestion();
        }
    }, 1000);
}

function nextQuestion() {
    clearInterval(timer);
    currentIndex++;
    if (currentIndex < quizData.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

function prevQuestion() {
    if (currentIndex > 0) {
        currentIndex--;
        loadQuestion();
    }
}

function updateProgress() {
    const percent = ((currentIndex + 1) / quizData.length) * 100;
    progressBar.style.width = percent + "%";
}

function showResult() {
    quizPage.style.display = "none";
    resultPage.style.display = "block";

    document.getElementById("final-score").innerText =
        `Your Score: ${score} / ${quizData.length}`;

    let highScore = localStorage.getItem("highScore") || 0;
    if (score > highScore) {
        localStorage.setItem("highScore", score);
        highScore = score;
    }

    document.getElementById("high-score").innerText =
        `High Score: ${highScore}`;
}

function restartQuiz() {
    location.reload();
}