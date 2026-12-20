document.addEventListener("DOMContentLoaded", () => {

const introSection = document.getElementById("introSection");
const gameSection = document.getElementById("gameSection");
const resultSection = document.getElementById("resultSection");

const startButton = document.getElementById("startButton");
const submitButton = document.getElementById("submitButton");
const nextButton = document.getElementById("nextButton");
const restartButton = document.getElementById("restartButton");

const roundNumber = document.getElementById("roundNumber");
const scoreDisplay = document.getElementById("scoreDisplay");
const progressFill = document.getElementById("progressFill");

const mysteryAvatar = document.getElementById("mysteryAvatar");
const clueList = document.getElementById("clueList");
const answerInput = document.getElementById("answerInput");
const feedback = document.getElementById("feedback");

const finalScore = document.getElementById("finalScore");
const resultMessage = document.getElementById("resultMessage");
const resultDescription = document.getElementById("resultDescription");
const resultIcon = document.getElementById("resultIcon");

const TOTAL_ROUNDS = 10;

let currentRound = 0;
let score = 0;
let answered = false;

// MYSTERY CHALLENGES

const challenges = [
    {
        answer: "Sherlock Holmes",
        aliases: ["sherlock", "holmes"],
        icon: "🔎",
        clues: [
            "I am a famous fictional detective.",
            "I am known for solving mysterious crimes.",
            "My close companion is Dr. Watson."
        ]
    },
    {
        answer: "Harry Potter",
        aliases: ["harry", "potter"],
        icon: "⚡",
        clues: [
            "I am a young wizard.",
            "I study at Hogwarts School.",
            "I have a lightning-shaped scar."
        ]
    },
    {
        answer: "Spider-Man",
        aliases: ["spiderman", "spider man", "peter parker"],
        icon: "🕷️",
        clues: [
            "I am a superhero.",
            "I can climb walls and shoot webs.",
            "My real name is Peter Parker."
        ]
    },
    {
        answer: "Mickey Mouse",
        aliases: ["mickey"],
        icon: "🐭",
        clues: [
            "I am a famous cartoon character.",
            "I wear red shorts and yellow shoes.",
            "I am one of Disney's most recognisable characters."
        ]
    },
    {
        answer: "Iron Man",
        aliases: ["tony stark", "tony"],
        icon: "🤖",
        clues: [
            "I am a Marvel superhero.",
            "I am a brilliant inventor and billionaire.",
            "My real name is Tony Stark."
        ]
    },
    {
        answer: "Elsa",
        aliases: ["queen elsa"],
        icon: "❄️",
        clues: [
            "I am a Disney princess.",
            "I have magical ice powers.",
            "My sister's name is Anna."
        ]
    },
    {
        answer: "Batman",
        aliases: ["bruce wayne"],
        icon: "🦇",
        clues: [
            "I protect Gotham City.",
            "I wear a dark costume and a cape.",
            "My real identity is Bruce Wayne."
        ]
    },
    {
        answer: "Doraemon",
        aliases: ["doraemon robot"],
        icon: "🔵",
        clues: [
            "I am a blue robotic cat.",
            "I have a magical pocket.",
            "I help a boy named Nobita."
        ]
    },
    {
        answer: "Superman",
        aliases: ["clark kent"],
        icon: "🦸",
        clues: [
            "I come from the planet Krypton.",
            "I can fly and have super strength.",
            "My famous symbol is an S."
        ]
    },
    {
        answer: "Charlie Chaplin",
        aliases: ["chaplin", "charlie"],
        icon: "🎩",
        clues: [
            "I was a legendary silent-film comedian.",
            "I was famous for my bowler hat and moustache.",
            "My iconic character was known as The Tramp."
        ]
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
    particle.style.animationDelay = Math.random() * 3 + "s";

    particlesContainer.appendChild(particle);

    setTimeout(() => {
        particle.remove();
    }, 15000);
}

for (let i = 0; i < 25; i++) {
    createParticle();
}

setInterval(createParticle, 700);

// NORMALIZE ANSWERS

function normalizeAnswer(value) {
    return value
        .toLowerCase()
        .replace(/[^a-z0-9]/g, "");
}

// START GAME

function startGame() {
    currentRound = 0;
    score = 0;
    answered = false;

    introSection.classList.add("hidden");
    resultSection.classList.add("hidden");
    gameSection.classList.remove("hidden");

    showChallenge();
}

// DISPLAY CHALLENGE

function showChallenge() {
    answered = false;

    const challenge = challenges[currentRound];

    roundNumber.textContent =
        `ROUND ${currentRound + 1} / ${TOTAL_ROUNDS}`;

    scoreDisplay.textContent = `SCORE: ${score}`;

    progressFill.style.width =
        `${((currentRound + 1) / TOTAL_ROUNDS) * 100}%`;

    mysteryAvatar.textContent = challenge.icon;

    clueList.innerHTML = "";

    challenge.clues.forEach((clue, index) => {
        const clueElement = document.createElement("div");

        clueElement.className = "clue-item";

        const number = document.createElement("span");
        number.textContent = `CLUE ${index + 1}`;

        const clueText = document.createElement("div");
        clueText.textContent = clue;

        clueElement.appendChild(number);
        clueElement.appendChild(clueText);

        clueList.appendChild(clueElement);
    });

    answerInput.value = "";
    answerInput.disabled = false;
    answerInput.placeholder = "Enter your guess...";

    submitButton.disabled = false;
    submitButton.classList.remove("hidden");

    feedback.textContent = "";

    nextButton.classList.add("hidden");

    answerInput.focus();
}

// CHECK ANSWER

function checkAnswer() {
    if (answered) return;

    const userAnswer = normalizeAnswer(answerInput.value);

    if (!userAnswer) {
        feedback.textContent = "💡 Enter your guess first!";
        return;
    }

    answered = true;

    const challenge = challenges[currentRound];

    const acceptedAnswers = [
        challenge.answer,
        ...challenge.aliases
    ].map(normalizeAnswer);

    const isCorrect = acceptedAnswers.includes(userAnswer);

    if (isCorrect) {
        score += 10;

        mysteryAvatar.textContent = "🎉";

        feedback.textContent =
            "✨ Brilliant! You guessed it correctly! +10 points";
    } else {
        feedback.textContent =
            `💫 Nice try! The correct answer was ${challenge.answer}.`;
    }

    answerInput.disabled = true;
    submitButton.disabled = true;

    scoreDisplay.textContent = `SCORE: ${score}`;

    nextButton.textContent =
        currentRound === TOTAL_ROUNDS - 1
            ? "VIEW FINAL RESULT →"
            : "NEXT CHALLENGE →";

    nextButton.classList.remove("hidden");
}

// NEXT ROUND

function nextChallenge() {
    if (!answered) return;

    currentRound++;

    if (currentRound < TOTAL_ROUNDS) {
        showChallenge();
    } else {
        showResults();
    }
}

// FINAL RESULTS

function showResults() {
    gameSection.classList.add("hidden");
    resultSection.classList.remove("hidden");

    finalScore.textContent = `${score} / 100`;

    if (score === 100) {
        resultIcon.textContent = "👑";
        resultMessage.textContent = "MASTER DETECTIVE!";
        resultDescription.textContent =
            "Perfect score! You solved every mystery!";
    } else if (score >= 70) {
        resultIcon.textContent = "🏆";
        resultMessage.textContent = "SUPER DETECTIVE!";
        resultDescription.textContent =
            "Amazing work! Your guessing skills are impressive.";
    } else if (score >= 40) {
        resultIcon.textContent = "🌟";
        resultMessage.textContent = "GOOD DETECTIVE!";
        resultDescription.textContent =
            "Well played! You solved some interesting mysteries.";
    } else {
        resultIcon.textContent = "💜";
        resultMessage.textContent = "KEEP INVESTIGATING!";
        resultDescription.textContent =
            "Every mystery is a new opportunity to learn.";
    }
}

// BUTTON EVENTS

startButton.addEventListener("click", startGame);

submitButton.addEventListener("click", checkAnswer);

nextButton.addEventListener("click", nextChallenge);

restartButton.addEventListener("click", startGame);

answerInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && !answered) {
        checkAnswer();
    }
});

});