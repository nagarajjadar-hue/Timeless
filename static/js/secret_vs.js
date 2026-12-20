document.addEventListener("DOMContentLoaded", () => {

    const prankEmoji = document.getElementById("prankEmoji");
    const prankTitle = document.getElementById("prankTitle");
    const prankText = document.getElementById("prankText");
    const prankResult = document.getElementById("prankResult");
    const prankCounter = document.getElementById("prankCounter");
    const prankButton = document.getElementById("prankButton");
    const particles = document.getElementById("particles");

    const pranks = [

        {
            emoji: "📱",
            title: "Phone Checking...",
            message: "Deepu, nimma phone alli ondu important secret sigide...",
            loading: "Checking your phone... 99%...",
            result: "SECRET FOUND! Nimma phone-ge neene boss. Phone just employee! 😂"
        },

        {
            emoji: "🧠",
            title: "Brain Loading...",
            message: "Deepu, nimma brain speed test madona?",
            loading: "Loading brain power...",
            result: "ERROR 404! Brain swalpa tea break-ge hogide! ☕🤣"
        },

        {
            emoji: "⚠️",
            title: "Tiny Warning!",
            message: "Deepu, ondu serious warning ide. Nodbekaa?",
            loading: "Scanning attitude levels...",
            result: "WARNING! Attitude level normal limit cross agide! 😎"
        },

        {
            emoji: "🏆",
            title: "Congratulations!",
            message: "Deepu, nimge special award sigide!",
            loading: "Preparing your grand award...",
            result: "Congratulations! You've won one invisible chocolate. Enjoy madri! 🍫😂"
        },

        {
            emoji: "🔍",
            title: "Personality Scan",
            message: "Nimma personality check madona Deepu?",
            loading: "Analysing your personality...",
            result: "RESULT: 50% innocent, 50% troublemaker, 100% drama! 🤣"
        },

        {
            emoji: "🤫",
            title: "Secret Message!",
            message: "Deepu, nimagagi ondu secret message ide...",
            loading: "Decrypting secret message...",
            result: "MESSAGE DECRYPTED: Swalpa nagi madam. Serious face suit agalla! 😜"
        },

        {
            emoji: "🎁",
            title: "Mystery Gift!",
            message: "Deepu, nimagagi special gift ready ide!",
            loading: "Unwrapping your gift...",
            result: "SURPRISE! Nimge ondu virtual hug mattu unlimited comedy sigide! 🤗"
        },

        {
            emoji: "😴",
            title: "Sleep Detector",
            message: "Deepu, nimma energy level check madona?",
            loading: "Measuring energy...",
            result: "ENERGY LEVEL: 2% before food, 200% after food! 🍕😂"
        },

        {
            emoji: "👑",
            title: "Royal Status Check",
            message: "Deepu, nimma royal status verify madbeku!",
            loading: "Checking royal records...",
            result: "VERIFIED! Self-declared queen. Kingdom matra innoo search nalli ide! 👑🤣"
        },

        {
            emoji: "😂",
            title: "Final Mini Prank",
            message: "Deepu, last one. Idanna miss madkobeda!",
            loading: "Calculating your comedy score...",
            result: "RESULT: Comedy score 100/100. Reason: Ninna reactions nodode entertainment! 😂"
        }

    ];

    let currentPrank = null;
    let previousIndex = -1;
    let prankCount = 0;
    let isRunning = false;

    function randomPrank() {

        let index;

        do {
            index = Math.floor(Math.random() * pranks.length);
        } while (index === previousIndex && pranks.length > 1);

        previousIndex = index;

        return pranks[index];
    }

    function showPrank() {

        if (isRunning) return;

        isRunning = true;

        currentPrank = randomPrank();
        prankCount++;

        prankResult.classList.remove("show");
        prankResult.textContent = "";

        prankEmoji.textContent = currentPrank.emoji;
        prankTitle.textContent = currentPrank.title;
        prankText.textContent = currentPrank.message;

        prankCounter.textContent =
            "PRANK #" + String(prankCount).padStart(2, "0");

        prankButton.disabled = true;
        prankButton.textContent = "WAIT... 😂";

        createEmojiBurst();

        setTimeout(() => {

            prankText.textContent = currentPrank.loading;

        }, 500);

        setTimeout(() => {

            prankResult.textContent = currentPrank.result;
            prankResult.classList.add("show");

            prankText.textContent = "Ayyo Deepu! Just kidding! 😂";

            prankButton.disabled = false;
            prankButton.textContent = "ANOTHER PRANK 😜";

            isRunning = false;

            createEmojiBurst();

        }, 1800);
    }

    function createEmojiBurst() {

        const emojiList = [
            "😂", "🤣", "😜", "🤭", "🙈", "✨", "🎉"
        ];

        for (let i = 0; i < 10; i++) {

            const particle = document.createElement("span");

            particle.className = "particle";

            particle.textContent =
                emojiList[Math.floor(Math.random() * emojiList.length)];

            particle.style.left = Math.random() * 100 + "%";

            particle.style.animationDuration =
                (4 + Math.random() * 3) + "s";

            particles.appendChild(particle);

            setTimeout(() => {
                particle.remove();
            }, 7500);
        }
    }

    function backgroundEmojis() {

        const emojiList = ["😂", "🤭", "✨", "😜"];

        setInterval(() => {

            const particle = document.createElement("span");

            particle.className = "particle";

            particle.textContent =
                emojiList[Math.floor(Math.random() * emojiList.length)];

            particle.style.left = Math.random() * 100 + "%";

            particle.style.animationDuration =
                (5 + Math.random() * 3) + "s";

            particles.appendChild(particle);

            setTimeout(() => {
                particle.remove();
            }, 9000);

        }, 1400);
    }

    prankButton.addEventListener("click", showPrank);

    backgroundEmojis();

});