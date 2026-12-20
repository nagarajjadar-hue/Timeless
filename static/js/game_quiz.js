document.addEventListener("DOMContentLoaded", () => {

const introSection = document.getElementById("introSection");
const quizSection = document.getElementById("quizSection");
const resultSection = document.getElementById("resultSection");

const startButton = document.getElementById("startButton");
const nextButton = document.getElementById("nextButton");
const restartButton = document.getElementById("restartButton");

const questionNumber = document.getElementById("questionNumber");
const scoreDisplay = document.getElementById("scoreDisplay");
const progressFill = document.getElementById("progressFill");

const photoFrame = document.getElementById("photoFrame");
const questionText = document.getElementById("questionText");
const optionsGrid = document.getElementById("optionsGrid");
const feedback = document.getElementById("feedback");

const finalScore = document.getElementById("finalScore");
const resultMessage = document.getElementById("resultMessage");
const resultDescription = document.getElementById("resultDescription");
const resultIcon = document.getElementById("resultIcon");

const TOTAL_QUESTIONS = 10;

let questions = [];
let currentQuestion = 0;
let score = 0;
let answered = false;

// SAMPLE QUESTIONS
// Replace these with photo-based questions when photos are available.

const sampleQuestions = [
    {
        question: "What makes a memory truly special?",
        options: [
            "The people in it",
            "The expensive things",
            "The location only",
            "The camera quality"
        ],
        answer: 0
    },
    {
        question: "Which is the best way to preserve memories?",
        options: [
            "Forget them",
            "Keep photographs",
            "Delete everything",
            "Ignore them"
        ],
        answer: 1
    },
    {
        question: "What makes friendship beautiful?",
        options: [
            "Competition",
            "Arguments only",
            "Care and understanding",
            "Showing off"
        ],
        answer: 2
    },
    {
        question: "What is more valuable than a photograph?",
        options: [
            "The memory behind it",
            "The phone",
            "The filter",
            "The frame"
        ],
        answer: 0
    },
    {
        question: "Which moment deserves to be remembered?",
        options: [
            "Only expensive trips",
            "Only celebrations",
            "Every meaningful moment",
            "Only special occasions"
        ],
        answer: 2
    },
    {
        question: "What makes a group memory unforgettable?",
        options: [
            "Everyone being together",
            "The number of photos",
            "The camera",
            "The location"
        ],
        answer: 0
    },
    {
        question: "What is the best part of looking at old photos?",
        options: [
            "Checking the camera",
            "Reliving memories",
            "Counting pixels",
            "Finding filters"
        ],
        answer: 1
    },
    {
        question: "What keeps a friendship strong?",
        options: [
            "Ignoring each other",
            "Constant competition",
            "Trust and care",
            "Keeping secrets"
        ],
        answer: 2
    },
    {
        question: "What can a single photograph bring back?",
        options: [
            "Only its colours",
            "A whole memory",
            "Nothing",
            "Only its date"
        ],
        answer: 1
    },
    {
        question: "What is the TIMELESS idea?",
        options: [
            "Memories fade instantly",
            "Photos are unimportant",
            "Some memories deserve to last",
            "Forget the past"
        ],
        answer: 2
    }
];

// FLOATING PARTICLES

const particlesContainer = document.getElementById("particles");

function createParticle() {
    if (!particlesContainer) return;

    const particle = document.createElement("div");
    particle.className = "particle";

    particle.style.left = Math.random() * 100 + "%";
    particle.style.animationDuration = (6 + Math.random() * 8) + "s";
    particle.style.animationDelay = Math.random() * 4 + "s";

    particlesContainer.appendChild(particle);

    setTimeout(() => particle.remove(), 15000);
}

for (let i = 0; i < 25; i++) {
    createParticle();
}

setInterval(createParticle, 700);

// START QUIZ

function startQuiz() {
    currentQuestion = 0;
    score = 0;
    answered = false;

    questions = [...sampleQuestions];

    introSection.classList.add("hidden");
    resultSection.classList.add("hidden");
    quizSection.classList.remove("hidden");

    showQuestion();
}

// DISPLAY QUESTION

function showQuestion() {
    answered = false;

    const question = questions[currentQuestion];

    questionNumber.textContent =
        `QUESTION ${currentQuestion + 1} / ${TOTAL_QUESTIONS}`;

    scoreDisplay.textContent = `SCORE: ${score}`;

    progressFill.style.width =
        `${((currentQuestion + 1) / TOTAL_QUESTIONS) * 100}%`;

    questionText.textContent = question.question;

    photoFrame.innerHTML = `
        <div class="photo-placeholder">
            <span>📷</span>
            <h3>Memory Photo Coming Soon</h3>
            <p>Personal photos can be connected here later.</p>
        </div>
    `;

    optionsGrid.innerHTML = "";
    feedback.textContent = "";

    nextButton.classList.add("hidden");

    question.options.forEach((option, index) => {
        const button = document.createElement("button");

        button.className = "option-button";
        button.textContent = option;

        button.addEventListener("click", () => {
            selectAnswer(index);
        });

        optionsGrid.appendChild(button);
    });
}

// CHECK ANSWER

function selectAnswer(selectedIndex) {
    if (answered) return;

    answered = true;

    const question = questions[currentQuestion];
    const buttons = optionsGrid.querySelectorAll(".option-button");

    buttons.forEach((button, index) => {
        button.disabled = true;

        if (index === question.answer) {
            button.classList.add("correct");
        }

        if (
            index === selectedIndex &&
            selectedIndex !== question.answer
        ) {
            button.classList.add("wrong");
        }
    });

    if (selectedIndex === question.answer) {
        score += 10;

        feedback.textContent = "✨ Excellent! That's correct!";
    } else {
        feedback.textContent =
            "💫 Good try! Keep going, the next one is waiting.";
    }

    scoreDisplay.textContent = `SCORE: ${score}`;

    nextButton.textContent =
        currentQuestion === TOTAL_QUESTIONS - 1
            ? "VIEW RESULTS →"
            : "NEXT QUESTION →";

    nextButton.classList.remove("hidden");
}

// NEXT QUESTION

function nextQuestion() {
    if (!answered) return;

    currentQuestion++;

    if (currentQuestion < TOTAL_QUESTIONS) {
        showQuestion();
    } else {
        showResults();
    }
}

// RESULTS

function showResults() {
    quizSection.classList.add("hidden");
    resultSection.classList.remove("hidden");

    finalScore.textContent = `${score} / 100`;

    if (score === 100) {
        resultIcon.textContent = "👑";
        resultMessage.textContent = "PERFECT SCORE!";
        resultDescription.textContent =
            "Absolutely brilliant! You answered every question correctly.";
    } else if (score >= 70) {
        resultIcon.textContent = "🏆";
        resultMessage.textContent = "AMAZING WORK!";
        resultDescription.textContent =
            "Fantastic effort! You have a wonderful memory.";
    } else if (score >= 40) {
        resultIcon.textContent = "🌟";
        resultMessage.textContent = "WELL DONE!";
        resultDescription.textContent =
            "Nice work! Every question was another little challenge.";
    } else {
        resultIcon.textContent = "💜";
        resultMessage.textContent = "KEEP EXPLORING!";
        resultDescription.textContent =
            "Every attempt makes the next challenge more exciting.";
    }
}

// BUTTON EVENTS

startButton.addEventListener("click", startQuiz);

nextButton.addEventListener("click", nextQuestion);

restartButton.addEventListener("click", startQuiz);

});