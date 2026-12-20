// ==========================================
// TIMELESS - DEEPU'S ULTIMATE COMEDY TEST
// SIX CRAZY ROUNDS
// ==========================================

const rounds = [
    {
        label: "ROUND 01 • RAPID FIRE",
        icon: "⚡",
        title: "Rapid Fire Comedy",
        description: "Deepu, quick quick answer kodbeku kano!",
        instruction: "Question: If you become invisible for one day, first en madtiya? Think fast! 😂"
    },
    {
        label: "ROUND 02 • BRAIN VS BRAIN",
        icon: "🧠",
        title: "Brain vs Brain",
        description: "Let's test your legendary brain power!",
        instruction: "Riddle: What has keys but cannot open locks? Answer: A piano! 🎹"
    },
    {
        label: "ROUND 03 • ACTING CHALLENGE",
        icon: "🎭",
        title: "Oscar Level Acting",
        description: "Deepu, ivaga ninna acting talent torisu!",
        instruction: "Act like someone who saw their exam results and forgot how to breathe! 😭"
    },
    {
        label: "ROUND 04 • DON'T LAUGH",
        icon: "🤣",
        title: "Don't Laugh Test",
        description: "Serious face maintain madbeku!",
        instruction: "Imagine a cockroach chasing you and you shouting: 'Security! Security! Nanna life danger alli ide!' 😂"
    },
    {
        label: "ROUND 05 • 5 SECOND CHALLENGE",
        icon: "⏱️",
        title: "Five Second Challenge",
        description: "Time tumba kammi ide Deepu!",
        instruction: "5 seconds alli 3 funny excuses helu for not doing homework. GO GO GO! ⚡"
    },
    {
        label: "ROUND 06 • FINAL BOSS",
        icon: "👑",
        title: "Ultimate Comedy Queen",
        description: "Last challenge! Idu easy alla kano!",
        instruction: "Give yourself a funny award speech. Explain why the whole world should celebrate your overacting talent! 🏆"
    }
];

let currentRound = 0;
let testStarted = false;

const roundLabel = document.getElementById("roundLabel");
const challengeIcon = document.getElementById("challengeIcon");
const challengeTitle = document.getElementById("challengeTitle");
const challengeDescription = document.getElementById("challengeDescription");
const challengeInstruction = document.getElementById("challengeInstruction");
const roundCount = document.getElementById("roundCount");
const progressFill = document.getElementById("progressFill");
const startButton = document.getElementById("startChallengeButton");
const challengeCard = document.getElementById("challengeCard");
const finalResult = document.getElementById("finalResult");
const restartButton = document.getElementById("restartButton");

function showRound(index) {

    const round = rounds[index];

    roundLabel.textContent = round.label;
    challengeIcon.textContent = round.icon;
    challengeTitle.textContent = round.title;
    challengeDescription.textContent = round.description;
    challengeInstruction.textContent = round.instruction;

    roundCount.textContent = `${index} / 6 ROUNDS`;

    progressFill.style.width = `${(index / 6) * 100}%`;

    startButton.textContent =
        index === 0 ? "START ROUND 01 🚀" : "COMPLETE THIS ROUND ➜";

    challengeCard.classList.remove("active");

    void challengeCard.offsetWidth;

    challengeCard.classList.add("active");
}

function completeRound() {

    if (!testStarted) {
        testStarted = true;
        showRound(0);
        return;
    }

    currentRound++;

    if (currentRound >= rounds.length) {
        finishTest();
        return;
    }

    showRound(currentRound);
}

function finishTest() {

    challengeCard.style.display = "none";
    finalResult.style.display = "block";

    roundCount.textContent = "6 / 6 ROUNDS";
    progressFill.style.width = "100%";

    createCelebration();
}

function restartTest() {

    currentRound = 0;
    testStarted = false;

    challengeCard.style.display = "block";
    finalResult.style.display = "none";

    roundLabel.textContent = "ULTIMATE CHALLENGE";
    challengeIcon.textContent = "🎭";
    challengeTitle.textContent = "Ready, Deepu?";
    challengeDescription.textContent =
        "Ninna comedy skills test madoke ready idiya?";

    challengeInstruction.textContent =
        "Click the button below and let the madness begin!";

    startButton.textContent = "START THE TEST 😈";

    roundCount.textContent = "0 / 6 ROUNDS";
    progressFill.style.width = "0%";
}

function createParticle() {

    const container = document.getElementById("particles");

    if (!container) return;

    const particle = document.createElement("div");

    const emojis = ["✨", "⭐", "😂", "🎉", "💜", "🏆"];

    particle.className = "particle";
    particle.textContent =
        emojis[Math.floor(Math.random() * emojis.length)];

    particle.style.left = Math.random() * 100 + "%";
    particle.style.fontSize = (12 + Math.random() * 18) + "px";
    particle.style.animationDuration = (5 + Math.random() * 6) + "s";

    container.appendChild(particle);

    setTimeout(() => {
        particle.remove();
    }, 11000);
}

function createCelebration() {

    for (let i = 0; i < 35; i++) {
        setTimeout(createParticle, i * 100);
    }
}

startButton.addEventListener("click", completeRound);

restartButton.addEventListener("click", restartTest);

// Background particles
setInterval(createParticle, 700);