const surprises = [
    {
        icon: "😂",
        title: "SURPRISE! YOU GOT TROLLED!",
        message: "Deepu, gift expect madidya? Ayyo... ninna face imagine madkond nagta idini! 😂"
    },
    {
        icon: "👑",
        title: "ROYAL CERTIFICATE!",
        message: "Officially certified Queen of Attitude! Crown adjust madko madam! 👑"
    },
    {
        icon: "🍫",
        title: "INVISIBLE CHOCOLATE!",
        message: "Special chocolate for you! Nodakke agalla, tinnakke agalla... imagination use maadu! 😭"
    },
    {
        icon: "📢",
        title: "IMPORTANT ANNOUNCEMENT!",
        message: "Deepika avara attention please! Nimma overacting department ge award pending ide!"
    },
    {
        icon: "🧠",
        title: "BRAIN SCAN RESULT!",
        message: "Scanning complete... 50% common sense, 50% confusion, 100% entertainment! 🤣"
    },
    {
        icon: "🏆",
        title: "ULTIMATE WINNER!",
        message: "Congratulations! You have won absolutely nothing. Aadru celebration maadko! 🎉"
    },
    {
        icon: "🐢",
        title: "SPEED BREAKER AWARD!",
        message: "Ninna reply speed nodi tortoise kooda proud feel madutte! 🐢"
    },
    {
        icon: "🔮",
        title: "FUTURE PREDICTION!",
        message: "Tomorrow kooda neenu ivattina tara yeno funny mistake madtiya. Prediction confirmed! 😂"
    },
    {
        icon: "🎭",
        title: "SECRET IDENTITY FOUND!",
        message: "Outside innocent face... inside full-time comedy factory! Investigation successful!"
    },
    {
        icon: "💎",
        title: "SPECIAL TREASURE!",
        message: "You found the rarest treasure: One extra day of unlimited nakhra! Use carefully! 😜"
    }
];

const boxes = document.querySelectorAll(".mystery-box");
const resultCard = document.getElementById("resultCard");
const resultIcon = document.getElementById("resultIcon");
const resultTitle = document.getElementById("resultTitle");
const resultMessage = document.getElementById("resultMessage");
const boxCount = document.getElementById("boxCount");
const closeResult = document.getElementById("closeResult");
const particles = document.getElementById("particles");

let openedBoxes = 0;
let usedSurprises = [];

function getRandomSurprise() {
    if (usedSurprises.length === surprises.length) {
        usedSurprises = [];
    }

    const available = surprises
        .map((surprise, index) => index)
        .filter(index => !usedSurprises.includes(index));

    const randomIndex = Math.floor(Math.random() * available.length);
    const selectedIndex = available[randomIndex];

    usedSurprises.push(selectedIndex);

    return surprises[selectedIndex];
}

function createParticles() {
    const symbols = ["✨", "💫", "🎉", "⭐", "🎁"];

    for (let i = 0; i < 18; i++) {
        const particle = document.createElement("span");

        particle.className = "particle";
        particle.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        particle.style.left = Math.random() * 100 + "%";
        particle.style.animationDelay = Math.random() * 1.5 + "s";

        particles.appendChild(particle);

        setTimeout(() => particle.remove(), 5000);
    }
}

function openBox(box) {
    if (box.disabled) return;

    box.disabled = true;
    box.classList.add("opened");

    const icon = box.querySelector(".box-icon");
    const label = box.querySelector(".box-label");

    icon.textContent = "📦";
    label.textContent = "OPENED";

    openedBoxes++;
    boxCount.textContent = openedBoxes;

    const surprise = getRandomSurprise();

    resultIcon.textContent = surprise.icon;
    resultTitle.textContent = surprise.title;
    resultMessage.textContent = surprise.message;

    resultCard.classList.remove("show");

    void resultCard.offsetWidth;

    resultCard.classList.add("show");

    createParticles();

    if (openedBoxes === boxes.length) {
        resultTitle.textContent = "🎊 ALL BOXES COMPLETED!";
        resultIcon.textContent = "🏆";
        resultMessage.textContent =
            "Deepu, ella 6 boxes open maadidya! Mystery champion neene! Innu complaint beda! 😂";
    }
}

boxes.forEach(box => {
    box.addEventListener("click", () => openBox(box));
});

closeResult.addEventListener("click", () => {
    resultCard.classList.remove("show");
});