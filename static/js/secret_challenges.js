/* ==========================================
   TIMELESS - CRAZY CHALLENGES
   Interactive Funny Challenge Experience
========================================== */

const challengeNumber = document.getElementById("challengeNumber");
const challengeIcon = document.getElementById("challengeIcon");
const challengeTitle = document.getElementById("challengeTitle");
const challengeDescription = document.getElementById("challengeDescription");
const challengeInstruction = document.getElementById("challengeInstruction");
const challengeResult = document.getElementById("challengeResult");
const challengeButton = document.getElementById("challengeButton");
const completedCount = document.getElementById("completedCount");
const particles = document.getElementById("particles");

let completed = 0;
let currentChallenge = null;
let previousChallenge = -1;
let countdownTimer = null;
let isBusy = false;

const challenges = [
    {
        icon: "😂",
        title: "DON'T LAUGH CHALLENGE",
        description: "Deepu, serious face maintain madbeku!",
        instruction: "10 seconds nagade irakke try maadu. Nagu bandre challenge failed! 😂",
        result: "Ayyo Deepu! Serious face maintain madakke aaglilla ansutte! 🤣"
    },
    {
        icon: "👅",
        title: "TONGUE TWISTER",
        description: "Idu swalpa difficult kano!",
        instruction: "Say this 3 times fast: 'Red lorry, yellow lorry, red lorry, yellow lorry!'",
        result: "Tongue twist aayta? English teacher shock aagthare! 😂"
    },
    {
        icon: "🧠",
        title: "QUICK THINKING",
        description: "Brain swalpa activate maadu madam!",
        instruction: "5 seconds olage 5 animals hesaru helu!",
        result: "Brain loading complete! Deepu's thinking speed tested! 🧠"
    },
    {
        icon: "🎭",
        title: "FUNNY ACTING",
        description: "Acting department head ready na?",
        instruction: "Olle shock aada tara 5 seconds acting maadu!",
        result: "Oscar award ready madbeku ansutte! 😂"
    },
    {
        icon: "🙈",
        title: "FUNNY DARE",
        description: "Swalpa dhairya torisu Deepu!",
        instruction: "Mirror nodi ninge neenu 'Hello Superstar!' anta helu!",
        result: "Superstar entry kodaytu! Autograph beka? 😎"
    },
    {
        icon: "⚡",
        title: "5 SECOND CHALLENGE",
        description: "Time tumba kammi ide!",
        instruction: "5 seconds olage 5 fruits hesaru helu!",
        result: "Fruit shop open madbahudu Deepu! 🍎"
    },
    {
        icon: "😜",
        title: "MOOD CHALLENGE",
        description: "Ninna current mood yenu?",
        instruction: "Happy, sleepy, hungry, angry, excited — ivugalalli ondu funny face maadu!",
        result: "Mood detector says: Full-time entertainer! 🤣"
    },
    {
        icon: "👑",
        title: "ULTIMATE CHALLENGE",
        description: "Last challenge! No excuses!",
        instruction: "10 seconds ninna best dance move maadu. Audience imaginary aadru parvagilla!",
        result: "Congratulations Deepu! Officially certified comedy queen! 👑"
    }
];

function wait(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function createParticles() {
    const symbols = ["✨", "😂", "💜", "⭐", "🎉"];

    for (let i = 0; i < 12; i++) {
        const particle = document.createElement("span");

        particle.className = "particle";
        particle.textContent = symbols[
            Math.floor(Math.random() * symbols.length)
        ];

        particle.style.left = Math.random() * 100 + "%";
        particle.style.fontSize = (12 + Math.random() * 15) + "px";
        particle.style.animationDuration = (4 + Math.random() * 4) + "s";

        particles.appendChild(particle);

        setTimeout(() => particle.remove(), 8500);
    }
}

function getRandomChallenge() {
    let index;

    do {
        index = Math.floor(Math.random() * challenges.length);
    } while (index === previousChallenge && challenges.length > 1);

    previousChallenge = index;

    return {
        ...challenges[index],
        number: index + 1
    };
}

function clearCountdown() {
    if (countdownTimer) {
        clearInterval(countdownTimer);
        countdownTimer = null;
    }
}

function startCountdown(seconds) {
    return new Promise(resolve => {
        let remaining = seconds;

        challengeInstruction.textContent =
            `Ready Deepu? ${remaining} seconds!`;

        countdownTimer = setInterval(() => {
            remaining--;

            if (remaining > 0) {
                challengeInstruction.textContent =
                    `⏳ ${remaining} seconds remaining!`;
            } else {
                clearCountdown();
                challengeInstruction.textContent = "TIME'S UP! 😂";
                resolve();
            }
        }, 1000);
    });
}

async function startChallenge() {
    if (isBusy) return;

    isBusy = true;
    challengeButton.disabled = true;

    clearCountdown();

    currentChallenge = getRandomChallenge();

    challengeResult.textContent = "";

    challengeNumber.textContent =
        `CHALLENGE #${String(currentChallenge.number).padStart(2, "0")}`;

    challengeIcon.textContent = "🎲";
    challengeTitle.textContent = "SELECTING YOUR CHALLENGE...";
    challengeDescription.textContent =
        "Deepu, ready aagu! Something funny is coming!";

    challengeInstruction.textContent = "Loading madness...";

    challengeButton.textContent = "GETTING READY...";

    await wait(1200);

    challengeIcon.textContent = currentChallenge.icon;
    challengeTitle.textContent = currentChallenge.title;
    challengeDescription.textContent = currentChallenge.description;

    challengeInstruction.textContent =
        currentChallenge.instruction;

    challengeResult.textContent = "";

    createParticles();

    challengeButton.textContent = "START CHALLENGE ⚡";
    challengeButton.disabled = false;

    challengeButton.onclick = beginChallenge;

    isBusy = false;
}

async function beginChallenge() {
    if (isBusy || !currentChallenge) return;

    isBusy = true;
    challengeButton.disabled = true;

    const timedChallenges = [0, 2, 3, 5, 6, 7];

    if (timedChallenges.includes(currentChallenge.number - 1)) {
        await startCountdown(
            currentChallenge.number === 8 ? 10 : 5
        );
    } else {
        challengeInstruction.textContent =
            "Challenge complete maadu Deepu! 😂";

        await wait(2500);
    }

    challengeResult.textContent = currentChallenge.result;

    completed++;
    completedCount.textContent = completed;

    createParticles();

    challengeButton.textContent = "NEXT CHALLENGE 🤪";
    challengeButton.disabled = false;

    challengeButton.onclick = startChallenge;

    isBusy = false;
}

// Initial state

completedCount.textContent = "0";

challengeButton.addEventListener("click", startChallenge);

challengeButton.onclick = startChallenge;

createParticles();

setInterval(createParticles, 6000);