const hiddenMessages = [
    {
        icon: "😄",
        title: "OPEN WHEN YOU SMILE",
        text: "Hey Deepu! Keep that smile alive. Life doesn't need to be perfect to be beautiful. Sometimes the funniest little moments become the stories we laugh about for years. Never lose your playful side!"
    },
    {
        icon: "💜",
        title: "A FRIENDSHIP NOTE",
        text: "Friendship isn't about talking every minute or meeting every day. It's about mutual respect, genuine care and knowing that someone wishes good things for you. That's something truly worth keeping."
    },
    {
        icon: "🌻",
        title: "A LITTLE REMINDER",
        text: "You are allowed to make mistakes, change your mind, take breaks and begin again. Don't let one difficult day make you forget all the possibilities waiting ahead."
    },
    {
        icon: "🎁",
        title: "UNEXPECTED SURPRISE",
        text: "Plot twist, Deepu! You have officially received permission to do something fun today. Eat your favourite snack, watch something hilarious or make a completely random plan. No serious reason required!"
    },
    {
        icon: "🌙",
        title: "READ ON A QUIET DAY",
        text: "If today feels a little heavy, take a breath. You don't have to solve every problem tonight. Some answers arrive with time, some worries become smaller and tomorrow gives you another chance."
    },
    {
        icon: "✨",
        title: "ONE LAST SECRET",
        text: "Here's a little secret worth remembering: the best people are not perfect people. They are genuine people who respect others, learn from life and keep choosing kindness. May you always find such people around you!"
    }
];

const envelopeCards = document.querySelectorAll(".envelope-card");
const messageOverlay = document.getElementById("messageOverlay");

const popupIcon = document.getElementById("popupIcon");
const popupTitle = document.getElementById("popupTitle");
const popupText = document.getElementById("popupText");
const popupNumber = document.getElementById("popupNumber");

const closeButton = document.getElementById("closeButton");
const closeMessageButton = document.getElementById("closeMessageButton");

const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");

const closingMessage = document.getElementById("closingMessage");
const replayButton = document.getElementById("replayButton");

let discoveredMessages = new Set();

function openEnvelope(index) {
    if (discoveredMessages.has(index)) {
        return;
    }

    const message = hiddenMessages[index];

    if (!message) {
        return;
    }

    discoveredMessages.add(index);

    popupIcon.textContent = message.icon;
    popupTitle.textContent = message.title;
    popupText.textContent = message.text;

    popupNumber.textContent =
        `HIDDEN MESSAGE ${String(index + 1).padStart(2, "0")} / 06`;

    envelopeCards[index].classList.add("opened");

    const action = envelopeCards[index].querySelector(".envelope-action");
    action.textContent = "✓ DISCOVERED";

    updateProgress();

    messageOverlay.classList.add("active");
    document.body.style.overflow = "hidden";
}

function closeMessage() {
    messageOverlay.classList.remove("active");
    document.body.style.overflow = "";

    if (discoveredMessages.size === hiddenMessages.length) {
        closingMessage.classList.add("show");

        setTimeout(() => {
            closingMessage.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });
        }, 400);
    }
}

function updateProgress() {
    const total = hiddenMessages.length;
    const discovered = discoveredMessages.size;

    const percentage = (discovered / total) * 100;

    progressFill.style.width = percentage + "%";

    progressText.textContent =
        `${discovered} / ${total} DISCOVERED`;
}

function resetExperience() {
    discoveredMessages.clear();

    envelopeCards.forEach((card) => {
        card.classList.remove("opened");

        const action = card.querySelector(".envelope-action");
        action.textContent = "TAP TO DISCOVER";
    });

    closingMessage.classList.remove("show");

    updateProgress();

    document.querySelector(".envelope-section").scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}

envelopeCards.forEach((card) => {
    card.addEventListener("click", () => {
        const index = Number(card.dataset.index);
        openEnvelope(index);
    });
});

closeButton.addEventListener("click", closeMessage);

closeMessageButton.addEventListener("click", closeMessage);

messageOverlay.addEventListener("click", (event) => {
    if (event.target === messageOverlay) {
        closeMessage();
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && messageOverlay.classList.contains("active")) {
        closeMessage();
    }
});

replayButton.addEventListener("click", resetExperience);


// FLOATING PARTICLES

const particlesContainer = document.getElementById("particles");

function createParticle() {
    const particle = document.createElement("span");

    particle.className = "particle";
    particle.textContent = Math.random() > 0.5 ? "✦" : "✧";

    particle.style.left = Math.random() * 100 + "%";
    particle.style.fontSize = (10 + Math.random() * 12) + "px";
    particle.style.animationDuration = (7 + Math.random() * 9) + "s";
    particle.style.animationDelay = Math.random() * 3 + "s";

    particlesContainer.appendChild(particle);

    setTimeout(() => {
        particle.remove();
    }, 18000);
}

for (let i = 0; i < 18; i++) {
    setTimeout(createParticle, i * 250);
}

setInterval(createParticle, 750);