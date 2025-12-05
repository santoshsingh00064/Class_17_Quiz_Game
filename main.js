
//Perp.....
const progressBar = document.getElementById("progress");
const timerElement = document.getElementById("timer");
const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let score = 0;
let timer;
let timeLeft = 15;
let currentQuestionIndex = 0;

const questions = [
    {
        question: "What is React?",
        answer: [
            { text: "React is Backend", correct: false },
            { text: "React is database", correct: false },
            { text: "React is javascript library", correct: true },
            { text: "None of the above", correct: false },
        ]
    },
    {
        question: "What is CSS?",
        answer: [
            { text: "CSS is Styling lang", correct: true },
            { text: "css is database", correct: false },
            { text: "css is javascript library", correct: false },
            { text: "None of the above", correct: false },
        ]
    }
];

function startQuiz() {
    score = 0;
    currentQuestionIndex = 0;
    timeLeft = 15;
    showQuestion();
    updateProgress();
    startTimer();
}

function showQuestion() {
    const currentQuestion = questions[currentQuestionIndex]; // Fixed: questions array
    questionElement.textContent = currentQuestion.question;
    
    // Clear previous buttons
    answerButtons.innerHTML = "";
    
    currentQuestion.answer.forEach((answer, index) => { // Fixed: answer property
        const button = document.createElement("button");
        button.textContent = answer.text;
        button.className = "answer-btn";
        button.addEventListener("click", () => selectAnswer(answer.correct, index));
        answerButtons.appendChild(button);
    });
}

function selectAnswer(isCorrect, index) {
    clearInterval(timer);
    const buttons = document.querySelectorAll(".answer-btn");
    buttons.forEach((btn, i) => {
        btn.disabled = true;
        if (i === index) btn.style.backgroundColor = isCorrect ? "green" : "red";
    });
    
    if (isCorrect) {
        score++;
    }
    
    nextButton.style.display = "block";
}

function updateProgress() {
    const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
    if (progressBar) progressBar.style.width = progress + "%";
}

function startTimer() {
    timer = setInterval(() => {
        timeLeft--;
        if (timerElement) timerElement.textContent = timeLeft;
        if (timeLeft <= 0) {
            selectAnswer(false, -1); // Time up
        }
    }, 1000);
}

nextButton.addEventListener("click", () => {
    clearInterval(timer);
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        timeLeft = 15;
        showQuestion();
        updateProgress();
        nextButton.style.display = "none";
        startTimer();
    } else {
        alert(`Quiz finished! Score: ${score}/${questions.length}`);
    }
});

startQuiz();
