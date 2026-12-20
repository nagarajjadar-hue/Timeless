const messages = [
    {
        icon: "🌻",
        title: "YOU DESERVE GOOD THINGS",
        text: "Never feel guilty for wanting a beautiful life. You deserve peaceful mornings, genuine people, exciting opportunities and countless reasons to smile."
    },
    {
        icon: "😂",
        title: "OFFICIAL SMILE REMINDER",
        text: "Important announcement, Deepu! Your smile is needed today. So please pause whatever you are doing and give the world one of those lovely smiles."
    },
    {
        icon: "🦋",
        title: "GROW AT YOUR OWN PACE",
        text: "A butterfly never rushes its transformation. Give yourself time, trust your journey and remember that beautiful things take their own time."
    },
    {
        icon: "🎯",
        title: "BIG DREAMS, SMALL STEPS",
        text: "You don't have to achieve everything today. One little step towards something you want is still progress. Keep moving forward!"
    },
    {
        icon: "💜",
        title: "A FRIENDSHIP REMINDER",
        text: "Some friendships make ordinary days a little brighter. May you always have people around you who respect you, support you and genuinely wish you well."
    },
    {
        icon: "👑",
        title: "YOUR STORY, YOUR RULES",
        text: "You don't need to follow somebody else's timeline. Your journey is yours. Make choices that make you proud, not choices that simply impress others."
    },
    {
        icon: "🍫",
        title: "A VERY IMPORTANT LIFE TIP",
        text: "Drink some water, eat something delicious, take a little break and stop worrying about everything for five minutes. Consider this your official permission!"
    },
    {
        icon: "🌈",
        title: "RAINBOWS AFTER RAIN",
        text: "A difficult chapter doesn't mean a difficult life. Better days can arrive unexpectedly. Keep a little hope in your heart for the beautiful things ahead."
    },
    {
        icon: "✨",
        title: "NEVER UNDERESTIMATE YOURSELF",
        text: "You may not notice every little improvement you make, but every experience teaches you something. Give yourself credit for how far you have come."
    },
    {
        icon: "🎁",
        title: "TODAY'S UNWRITTEN GIFT",
        text: "Some of life's best gifts are not wrapped in boxes. A peaceful evening, a genuine laugh, a kind message or a moment when everything feels right."
    },
    {
        icon: "🚀",
        title: "A LITTLE PUSH FORWARD",
        text: "That thing you have been thinking about starting? Maybe today is a good day to begin. You don't need perfect conditions to take your first step."
    },
    {
        icon: "☀️",
        title: "BE YOUR OWN SUNSHINE",
        text: "Don't wait for everyone else to make your day special. Create your own happiness through little adventures, favourite things and moments that belong only to you."
    },
    {
        icon: "🧁",
        title: "SWEETNESS ALERT",
        text: "Life is already full of responsibilities. Please remember to save a little time for silly jokes, favourite snacks, spontaneous plans and doing absolutely nothing!"
    },
    {
        icon: "🌷",
        title: "KINDNESS NEVER GOES OUT OF STYLE",
        text: "A small act of kindness can stay in someone's memory for years. Keep being thoughtful, but remember that you deserve the same kindness too."
    },
    {
        icon: "📸",
        title: "COLLECT MOMENTS, NOT PRESSURE",
        text: "Take pictures, laugh loudly, explore new places and enjoy the unexpected. One day, today's ordinary moments might become your favourite memories."
    },
    {
        icon: "💎",
        title: "YOU ARE NOT REPLACEABLE",
        text: "There is only one version of you in this entire world. Your perspective, your choices and your individuality make your story wonderfully yours."
    },
    {
        icon: "🌙",
        title: "REST IS PRODUCTIVE TOO",
        text: "You are allowed to slow down. You are allowed to take a break. You don't have to be strong and productive every single moment of every single day."
    },
    {
        icon: "🎨",
        title: "MAKE LIFE COLOURFUL",
        text: "Try something new, learn something unexpected, visit somewhere different or discover a new favourite song. Let curiosity add colour to your days."
    },
    {
        icon: "🏆",
        title: "CELEBRATE THE LITTLE WINS",
        text: "Finished a difficult task? Overcame a nervous moment? Got through a challenging day? That deserves recognition. Every little victory counts!"
    },
    {
        icon: "🌟",
        title: "YOUR FUTURE IS FULL OF POSSIBILITIES",
        text: "There are places you haven't visited, people you haven't met, skills you haven't discovered and wonderful experiences still waiting for you."
    },
    {
        icon: "🎉",
        title: "ONE LAST THING, DEEPU!",
        text: "Whatever today looks like, don't forget to enjoy being yourself. The world has enough copies already. Keep your individuality, keep your laughter and keep shining!"
    }
];

const messageIcon = document.getElementById("messageIcon");
const messageTitle = document.getElementById("messageTitle");
const messageText = document.getElementById("messageText");
const messageNumber = document.getElementById("messageNumber");
const surpriseButton = document.getElementById("surpriseButton");
const messageCard = document.getElementById("messageCard");
const discoveredCount = document.getElementById("discoveredCount");

let availableMessages = [...messages];
let discovered = 0;
let previousMessage = null;

function getNextMessage() {
    if (availableMessages.length === 0) {
        availableMessages = messages.filter(
            (_, index) => index !== previousMessage
        );
    }

    const randomIndex = Math.floor(
        Math.random() * availableMessages.length
    );

    const selectedMessage = availableMessages.splice(randomIndex, 1)[0];

    previousMessage = messages.indexOf(selectedMessage);

    return selectedMessage;
}

function showSurprise() {
    const message = getNextMessage();

    discovered++;

    messageCard.classList.remove("show-message");

    void messageCard.offsetWidth;

    messageIcon.textContent = message.icon;
    messageTitle.textContent = message.title;
    messageText.textContent = message.text;

    const messageIndex = messages.indexOf(message) + 1;

    messageNumber.textContent =
        `SURPRISE ${String(messageIndex).padStart(2, "0")} / 20`;

    discoveredCount.textContent = discovered;

    messageCard.classList.add("show-message");

    surpriseButton.textContent =
        availableMessages.length === 0
            ? "🎁 START A NEW ROUND"
            : "✨ GIVE ME ANOTHER SURPRISE";
}

surpriseButton.addEventListener("click", showSurprise);


// FLOATING PARTICLES

const particlesContainer = document.getElementById("particles");

function createParticle() {
    const particle = document.createElement("span");

    particle.className = "particle";
    particle.textContent = Math.random() > 0.5 ? "✦" : "✧";

    particle.style.left = Math.random() * 100 + "%";
    particle.style.fontSize = (10 + Math.random() * 13) + "px";
    particle.style.animationDuration = (7 + Math.random() * 9) + "s";
    particle.style.animationDelay = Math.random() * 4 + "s";

    particlesContainer.appendChild(particle);

    setTimeout(() => {
        particle.remove();
    }, 18000);
}

for (let i = 0; i < 18; i++) {
    setTimeout(createParticle, i * 250);
}

setInterval(createParticle, 700);