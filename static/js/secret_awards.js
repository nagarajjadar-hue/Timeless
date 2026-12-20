const awards = [
    {
        icon: "👑",
        title: "Queen of Overacting",
        description: "Small matter na blockbuster movie madodu ninna special talent kano!"
    },
    {
        icon: "📱",
        title: "Phone Checking Champion",
        description: "Phone silent idru every 2 minutes ge check madodu compulsory alva? 😂"
    },
    {
        icon: "🐢",
        title: "Reply Late Legend",
        description: "Message nodidru reply yavaga barutte anta NASA kooda predict madakke agalla!"
    },
    {
        icon: "🤫",
        title: "Professional Secret Keeper",
        description: "Secret helbeda andre first question: 'Yaarigu helalla alva?' 😜"
    },
    {
        icon: "🍕",
        title: "Food Lover of the Year",
        description: "Food topic bandaga ninna attention level suddenly 100%!"
    },
    {
        icon: "🎭",
        title: "Drama Department Head",
        description: "Ninna daily life ge background music mattu interval card beku!"
    },
    {
        icon: "🏆",
        title: "Lifetime Trouble Maker",
        description: "Trouble create madodu easy... innocent face maintain madodu real talent!"
    },
    {
        icon: "😴",
        title: "Sleep Management Expert",
        description: "Five minutes rest anta start madi full afternoon disappear agodu!"
    },
    {
        icon: "🦋",
        title: "Mood Change Specialist",
        description: "One minute happy, next minute serious... weather forecast kooda confuse!"
    },
    {
        icon: "😂",
        title: "Comedy Without Warning",
        description: "Yavaga yen heltiya anta ninage gottilla... bere avrige hege gottagutte?"
    }
];

const awardNumber = document.getElementById("awardNumber");
const awardIcon = document.getElementById("awardIcon");
const awardTitle = document.getElementById("awardTitle");
const awardDescription = document.getElementById("awardDescription");
const awardCount = document.getElementById("awardCount");
const awardCard = document.querySelector(".award-card");
const nextAwardButton = document.getElementById("nextAwardButton");
const particles = document.getElementById("particles");

let revealedCount = 0;
let previousAwardIndex = -1;
let isRevealing = false;

function getRandomAward() {
    let index;

    do {
        index = Math.floor(Math.random() * awards.length);
    } while (index === previousAwardIndex && awards.length > 1);

    previousAwardIndex = index;

    return awards[index];
}

function createParticles() {
    const symbols = ["✨", "⭐", "🏆", "💫", "🎉"];

    for (let i = 0; i < 15; i++) {
        const particle = document.createElement("span");

        particle.className = "particle";
        particle.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        particle.style.left = Math.random() * 100 + "%";
        particle.style.animationDelay = Math.random() * 1.5 + "s";

        particles.appendChild(particle);

        setTimeout(() => {
            particle.remove();
        }, 5000);
    }
}

function revealNextAward() {
    if (isRevealing) return;

    isRevealing = true;
    nextAwardButton.disabled = true;

    nextAwardButton.textContent = "PREPARING YOUR AWARD... ✨";

    const award = getRandomAward();

    setTimeout(() => {
        revealedCount++;

        awardNumber.textContent =
            "AWARD #" + String(revealedCount).padStart(2, "0");

        awardIcon.textContent = award.icon;
        awardTitle.textContent = award.title;
        awardDescription.textContent = award.description;

        awardCount.textContent = revealedCount;

        awardCard.classList.remove("reveal");

        void awardCard.offsetWidth;

        awardCard.classList.add("reveal");

        createParticles();

        if (revealedCount >= awards.length) {
            nextAwardButton.textContent = "REVEAL MORE AWARDS 🏆";
        } else {
            nextAwardButton.textContent = "REVEAL NEXT AWARD 🎁";
        }

        nextAwardButton.disabled = false;
        isRevealing = false;

    }, 900);
}

nextAwardButton.addEventListener("click", revealNextAward);