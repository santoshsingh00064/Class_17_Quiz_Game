
const progressBar = document.getElementById("progress");
const timerElement = document.getElementById("timer");
const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

// init
let score = 0;
let timer;
let timeLeft = 15;
let currentQuestionIndex = 0;

// questions array
const questions = [
    {
        question: "What is React?",
        answers: [
            { text: "React is Backend", correct: false },
            { text: "React is database", correct: false },
            { text: "React is javascript library", correct: true },
            { text: "None of the above", correct: false },
        ]
    },
    {
        question: "What is CSS?",
        answers: [
            { text: "CSS is Styling language", correct: true },
            { text: "CSS is database", correct: false },
            { text: "CSS is javascript library", correct: false },
            { text: "None of the above", correct: false },
        ]
    }
];

// start quiz
function startQuiz() {
    score = 0;
    currentQuestionIndex = 0;
    showQuestion();
    updateProgress();
    startTimer();
}

// show question
function showQuestion() {
    resetState();

    const currentQuestion = questions[currentQuestionIndex];
    questionElement.textContent = currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.textContent = answer.text;
        button.classList.add("btn");

        button.addEventListener("click", () => {
            if (answer.correct) {
                score++;
                button.style.background = "green";
            } else {
                button.style.background = "red";
            }
            nextButton.style.display = "block";
            clearInterval(timer);
        });

        answerButtons.appendChild(button);
    });
}

// reset buttons
function resetState() {
    nextButton.style.display = "none";
    answerButtons.innerHTML = "";
    timeLeft = 15;
}

// next question
nextButton.addEventListener("click", () => {
    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {
        showQuestion();
        updateProgress();
        startTimer();
    } else {
        questionElement.textContent = `Quiz Finished! Score: ${score}`;
        answerButtons.innerHTML = "";
        nextButton.style.display = "none";
        progressBar.style.width = "100%";
        timerElement.textContent = "";
    }
});

// progress bar
function updateProgress() {
    const progress = ((currentQuestionIndex) / questions.length) * 100;
    progressBar.style.width = progress + "%";
}

// timer
function startTimer() {
    timerElement.textContent = timeLeft;

    timer = setInterval(() => {
        timeLeft--;
        timerElement.textContent = timeLeft;

        if (timeLeft === 0) {
            clearInterval(timer);
            nextButton.style.display = "block";
        }
    }, 1000);
}

startQuiz();
