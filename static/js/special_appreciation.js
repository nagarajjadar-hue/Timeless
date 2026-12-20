/* ==========================================
   TIMELESS - FRIENDSHIP APPRECIATION
   INTERACTIVE EXPERIENCE
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    const cards = document.querySelectorAll(".appreciation-card");

    const progressFill = document.getElementById("progressFill");
    const progressCount = document.getElementById("progressCount");

    const finalMessage = document.getElementById("finalMessage");

    const beginButton = document.getElementById("beginButton");
    const replayButton = document.getElementById("replayButton");

    const appreciationSection = document.getElementById("appreciationSection");

    const particlesContainer = document.getElementById("particles");

    let revealedCount = 0;


    /* APPRECIATION MESSAGES */

    const messages = [

        {
            title: "THE VALUE OF FRIENDSHIP",
            message: "A genuine friendship is a beautiful part of life. It reminds us that kindness, respect and understanding matter more than perfection."
        },

        {
            title: "SMALL MOMENTS",
            message: "Sometimes the smallest conversations, simple jokes and ordinary days become the moments we remember with a smile."
        },

        {
            title: "MUTUAL RESPECT",
            message: "Every meaningful friendship deserves honesty, respect and the freedom to be yourself without pretending."
        },

        {
            title: "BEING YOURSELF",
            message: "You never need to change who you are just to fit in. The right people appreciate your individuality."
        },

        {
            title: "GROWING TOGETHER",
            message: "Life keeps changing, and so do we. A good friendship leaves room for learning, growing and becoming better."
        },

        {
            title: "A GENUINE FRIEND",
            message: "Thank you for being a part of this friendship. May your journey always bring you happiness, confidence and wonderful memories, Deepika."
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

        progressCount.textContent = revealedCount + " / 6";

        const percentage = (revealedCount / messages.length) * 100;

        progressFill.style.width = percentage + "%";

    }


    /* REVEAL CARD */

    function revealCard(card) {

        if (card.classList.contains("revealed")) return;

        const index = Number(card.dataset.index);

        const item = messages[index];

        if (!item) return;

        card.classList.add("revealed");

        const title = card.querySelector(".card-title");
        const message = card.querySelector(".card-message");
        const icon = card.querySelector(".card-icon");

        title.textContent = item.title;

        message.textContent = item.message;

        icon.textContent = "✦";

        card.setAttribute(
            "aria-label",
            item.title + ". " + item.message
        );

        revealedCount++;

        updateProgress();

        if (revealedCount === messages.length) {

            setTimeout(showFinalMessage, 700);

        }

    }


    /* FINAL MESSAGE */

    function showFinalMessage() {

        finalMessage.classList.add("visible");

        setTimeout(() => {

            finalMessage.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

        }, 300);

    }


    /* RESET EXPERIENCE */

    function resetExperience() {

        revealedCount = 0;

        const originalIcons = [
            "🌷",
            "✨",
            "💫",
            "🦋",
            "🌙",
            "👑"
        ];

        const originalTitles = [
            "THE VALUE OF FRIENDSHIP",
            "SMALL MOMENTS",
            "MUTUAL RESPECT",
            "BEING YOURSELF",
            "GROWING TOGETHER",
            "A GENUINE FRIEND"
        ];

        cards.forEach((card, index) => {

            card.classList.remove("revealed");

            card.querySelector(".card-title").textContent =
                originalTitles[index];

            card.querySelector(".card-message").textContent =
                "TAP TO REVEAL ✦";

            card.querySelector(".card-icon").textContent =
                originalIcons[index];

            card.setAttribute(
                "aria-label",
                "Reveal appreciation message " + (index + 1)
            );

        });

        finalMessage.classList.remove("visible");

        updateProgress();

        appreciationSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }


    /* CARD CLICK EVENTS */

    cards.forEach(card => {

        card.addEventListener("click", () => {

            revealCard(card);

        });

    });


    /* BEGIN BUTTON */

    if (beginButton) {

        beginButton.addEventListener("click", () => {

            appreciationSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        });

    }


    /* REPLAY BUTTON */

    if (replayButton) {

        replayButton.addEventListener("click", resetExperience);

    }


    /* INITIALIZE */

    updateProgress();

    createParticles();

});