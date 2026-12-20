/* ==========================================
   TIMELESS - 10 THINGS THAT MAKE YOU SPECIAL
   INTERACTIVE QUALITY REVEAL
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    const cards = document.querySelectorAll(".quality-card");

    const progressCount = document.getElementById("progressCount");
    const progressFill = document.getElementById("progressFill");

    const completionMessage = document.getElementById("completionMessage");
    const restartButton = document.getElementById("restartButton");

    const particlesContainer = document.getElementById("particles");

    let revealedCount = 0;


    /* SPECIAL QUALITIES */

    const qualities = [

        {
            title: "Your Individuality",
            message: "There is only one you. Your own personality, thoughts and way of seeing the world make you wonderfully unique."
        },

        {
            title: "Your Kindness",
            message: "Small acts of kindness can make a big difference. Never underestimate the beauty of a thoughtful heart."
        },

        {
            title: "Your Smile",
            message: "A genuine smile has a special way of making ordinary moments feel a little brighter."
        },

        {
            title: "Your Strength",
            message: "Every challenge you face is an opportunity to discover how strong and capable you really are."
        },

        {
            title: "Your Dreams",
            message: "Your dreams deserve space, courage and effort. Keep believing in the beautiful possibilities ahead."
        },

        {
            title: "Your Uniqueness",
            message: "You don't need to be like anyone else. The things that make you different are worth celebrating."
        },

        {
            title: "Your Positivity",
            message: "The ability to find hope and keep moving forward is a beautiful quality. Hold on to that light."
        },

        {
            title: "Your Potential",
            message: "You have so much room to learn, grow and achieve. Your journey is full of possibilities."
        },

        {
            title: "Your Friendship",
            message: "A genuine friend is someone who brings care, respect and happiness into the lives of others."
        },

        {
            title: "Simply Being You",
            message: "Above everything else, you are special simply because you are yourself. Never forget that, Deepu."
        }

    ];


    /* FLOATING PARTICLES */

    function createParticles() {

        if (!particlesContainer) return;

        particlesContainer.innerHTML = "";

        for (let i = 0; i < 40; i++) {

            const particle = document.createElement("span");

            particle.className = "particle";

            particle.style.left = Math.random() * 100 + "%";

            particle.style.animationDuration =
                (8 + Math.random() * 12) + "s";

            particle.style.animationDelay =
                (Math.random() * 10) + "s";

            const size = 2 + Math.random() * 4;

            particle.style.width = size + "px";
            particle.style.height = size + "px";

            particlesContainer.appendChild(particle);
        }

    }


    /* UPDATE PROGRESS */

    function updateProgress() {

        progressCount.textContent = revealedCount + " / 10";

        const percentage = (revealedCount / qualities.length) * 100;

        progressFill.style.width = percentage + "%";

    }


    /* REVEAL QUALITY */

    function revealQuality(card) {

        if (card.classList.contains("revealed")) return;

        const index = Number(card.dataset.index);

        const quality = qualities[index];

        if (!quality) return;

        card.classList.add("revealed");

        const title = card.querySelector(".card-title");
        const action = card.querySelector(".card-action");
        const icon = card.querySelector(".card-icon");

        title.textContent = quality.title;

        action.textContent = quality.message;

        icon.textContent = "✦";

        card.setAttribute("aria-label", quality.title + ": " + quality.message);

        revealedCount++;

        updateProgress();

        if (revealedCount === qualities.length) {

            showCompletion();

        }

    }


    /* COMPLETION */

    function showCompletion() {

        completionMessage.classList.add("visible");

        setTimeout(() => {

            completionMessage.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

        }, 500);

    }


    /* RESET EXPERIENCE */

    function restartExperience() {

        revealedCount = 0;

        cards.forEach((card, index) => {

            card.classList.remove("revealed");

            const title = card.querySelector(".card-title");
            const action = card.querySelector(".card-action");
            const icon = card.querySelector(".card-icon");

            title.textContent = "A LITTLE SURPRISE";

            action.textContent = "TAP TO REVEAL ✦";

            const icons = [
                "🌷",
                "✨",
                "💫",
                "🌸",
                "⭐",
                "🦋",
                "🌙",
                "💎",
                "🌻",
                "👑"
            ];

            icon.textContent = icons[index];

            card.setAttribute("aria-label", "Reveal special quality " + (index + 1));

        });

        completionMessage.classList.remove("visible");

        updateProgress();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }


    /* CARD EVENTS */

    cards.forEach(card => {

        card.addEventListener("click", () => {

            revealQuality(card);

        });

    });


    /* RESTART BUTTON */

    if (restartButton) {

        restartButton.addEventListener("click", restartExperience);

    }


    /* INITIALIZE */

    updateProgress();

    createParticles();

});