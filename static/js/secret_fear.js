/* ==========================================
   TIMELESS - DEEPU'S FEAR FACTORY
   Harmless Animal Surprise Experience
========================================== */

const scareIcon = document.getElementById("scareIcon");
const scareTitle = document.getElementById("scareTitle");
const scareText = document.getElementById("scareText");
const scareStage = document.getElementById("scareStage");
const scareResult = document.getElementById("scareResult");
const scareButton = document.getElementById("scareButton");
const scareCounter = document.getElementById("scareCounter");
const particles = document.getElementById("particles");

let surpriseCount = 0;
let previousScare = -1;
let isRunning = false;

const scares = [
    {
        emoji: "🪳",
        title: "COCKROACH ALERT!",
        intro: "Deepu... ninna room alli yeno odadtha ide!",
        animal: "🪳",
        result: "AYYAYYO! Cockroach nodi shock aagbitte alva? 😂",
        ending: "Don't worry kano, idu screen olagashte ide!"
    },
    {
        emoji: "🦎",
        title: "LIZARD DETECTED!",
        intro: "Deepu, wall kade swalpa nodu... something is moving!",
        animal: "🦎",
        result: "Ayyoo! Hogona andre lizard already bandbitthu! 😂",
        ending: "Relax Deepu, just a tiny digital guest!"
    },
    {
        emoji: "🐍",
        title: "SNAKE WARNING!",
        intro: "System detected something suspicious...",
        animal: "🐍",
        result: "DEEEPU! Snake alert! 😈",
        ending: "Hedarbeda kano, idu virtual snake!"
    },
    {
        emoji: "🕷️",
        title: "SPIDER ABOVE YOU!",
        intro: "Deepu... mele yeno hanging ide...",
        animal: "🕷️",
        result: "Ayyayyo! Spider surprise! 😂",
        ending: "Just an animation. No real spider here!"
    },
    {
        emoji: "🐀",
        title: "MOUSE RUNNING!",
        intro: "Something small is running around...",
        animal: "🐀",
        result: "Mouse bandide kano! 😂",
        ending: "Digital mouse only, don't worry!"
    },
    {
        emoji: "🐸",
        title: "FROG ATTACK!",
        intro: "Deepu, ready idiya? Something is jumping!",
        animal: "🐸",
        result: "Boinggg! Frog surprise! 😂",
        ending: "Idu ninna new best friend ansutte!"
    },
    {
        emoji: "👻",
        title: "GHOST DETECTED!",
        intro: "Something strange is happening...",
        animal: "👻",
        result: "BOOOO! Deepu hedarbitte alva? 😂",
        ending: "Ghost alla kano, just a funny prank!"
    }
];

function wait(milliseconds) {
    return new Promise(resolve => setTimeout(resolve, milliseconds));
}

function createParticles() {
    const symbols = ["👻", "✨", "💀", "😈", "🕷️"];

    for (let i = 0; i < 15; i++) {
        const particle = document.createElement("span");

        particle.className = "particle";
        particle.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        particle.style.left = Math.random() * 100 + "%";
        particle.style.animationDuration =
            (4 + Math.random() * 5) + "s";

        particle.style.fontSize =
            (12 + Math.random() * 15) + "px";

        particles.appendChild(particle);

        setTimeout(() => {
            particle.remove();
        }, 9000);
    }
}

function chooseScare() {
    let index;

    do {
        index = Math.floor(Math.random() * scares.length);
    } while (index === previousScare && scares.length > 1);

    previousScare = index;

    return scares[index];
}

async function startScare() {
    if (isRunning) return;

    isRunning = true;
    scareButton.disabled = true;

    const selected = chooseScare();

    scareResult.textContent = "";
    scareIcon.textContent = "😈";
    scareTitle.textContent = "INITIALIZING SURPRISE...";
    scareText.textContent = "Deepu, swalpa wait maadu kano...";
    scareStage.className = "scare-stage";
    scareStage.innerHTML = "<span>...</span>";

    scareButton.textContent = "SURPRISE LOADING...";

    await wait(1200);

    scareTitle.textContent = "WARNING!";
    scareText.textContent = "Something is approaching...";

    scareStage.innerHTML = "<span>⚠️</span>";

    await wait(1100);

    scareStage.classList.add("scary");

    scareStage.innerHTML = `
        <div class="animal-reveal">${selected.animal}</div>
    `;

    scareIcon.textContent = selected.emoji;
    scareTitle.textContent = selected.title;
    scareText.textContent = selected.intro;

    createParticles();

    scareStage.classList.add("reveal");

    await wait(1800);

    scareResult.textContent = selected.result;

    await wait(1300);

    scareText.textContent = selected.ending;

    surpriseCount++;

    scareCounter.textContent = surpriseCount;

    scareButton.textContent = "TRY ANOTHER SURPRISE 😈";
    scareButton.disabled = false;

    scareStage.classList.remove("scary");

    isRunning = false;
}

scareButton.addEventListener("click", startScare);

// Initial welcome state
scareCounter.textContent = "0";
scareButton.disabled = false;

createParticles();

setInterval(createParticles, 5000);