/* ==========================================
   TIMELESS - BIRTHDAY WISHES GALLERY
   INTERACTIVE WISH EXPERIENCE
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    const startButton = document.getElementById("startButton");

    const wishesSection = document.getElementById("wishesSection");

    const wishDisplay = document.querySelector(".wish-display");

    const wishNumber = document.getElementById("wishNumber");
    const wishIcon = document.getElementById("wishIcon");
    const wishTitle = document.getElementById("wishTitle");
    const wishText = document.getElementById("wishText");

    const previousButton = document.getElementById("previousButton");
    const nextButton = document.getElementById("nextButton");

    const wishDots = document.getElementById("wishDots");

    const progressFill = document.getElementById("progressFill");
    const progressText = document.getElementById("progressText");

    const closingMessage = document.getElementById("closingMessage");
    const restartButton = document.getElementById("restartButton");

    const particlesContainer = document.getElementById("particles");


    /* BIRTHDAY WISHES */

    const wishes = [

        {
            icon: "🌷",
            title: "A BEAUTIFUL BEGINNING",
            text: "May this new chapter bring you happiness, confidence and wonderful opportunities. May every new day give you another reason to smile."
        },

        {
            icon: "✨",
            title: "DREAM WITHOUT LIMITS",
            text: "May you always have the courage to dream big, the patience to keep growing and the strength to turn your dreams into reality."
        },

        {
            icon: "🌻",
            title: "A YEAR FULL OF SMILES",
            text: "May laughter find you often, beautiful moments surprise you and happiness become a familiar part of your everyday life."
        },

        {
            icon: "💎",
            title: "KNOW YOUR WORTH",
            text: "Never forget how valuable you are. May you always recognise your strengths, trust yourself and feel proud of the person you are becoming."
        },

        {
            icon: "🦋",
            title: "GROW BEAUTIFULLY",
            text: "May every experience teach you something meaningful. Keep learning, keep exploring and never stop becoming a better version of yourself."
        },

        {
            icon: "🌙",
            title: "PEACE IN YOUR HEART",
            text: "May your difficult days become easier, your worries become lighter and your heart always find reasons to feel peaceful."
        },

        {
            icon: "👑",
            title: "A WORLD OF POSSIBILITIES",
            text: "May new doors open for you, exciting opportunities come your way and every step take you closer to the life you dream of."
        },

        {
            icon: "🎀",
            title: "SURROUNDED BY GOOD PEOPLE",
            text: "May you always be surrounded by genuine people who respect you, encourage you and bring positive energy into your life."
        },

        {
            icon: "🌸",
            title: "MAKE BEAUTIFUL MEMORIES",
            text: "May this year give you countless moments worth remembering, new adventures worth experiencing and stories worth sharing."
        },

        {
            icon: "🎂",
            title: "HAPPY BIRTHDAY, DEEPIKA!",
            text: "Wishing you a wonderful birthday and an amazing year ahead. Stay happy, stay confident, keep shining and never stop being yourself, Deepu!"
        }

    ];


    let currentIndex = 0;


    /* PARTICLES */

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


    /* CREATE DOTS */

    function createDots() {

        wishDots.innerHTML = "";

        wishes.forEach((wish, index) => {

            const dot = document.createElement("button");

            dot.className = "wish-dot";

            dot.type = "button";

            dot.setAttribute(
                "aria-label",
                "Open wish " + (index + 1)
            );

            dot.addEventListener("click", () => {

                showWish(index);

            });

            wishDots.appendChild(dot);

        });

    }


    /* UPDATE PROGRESS */

    function updateProgress() {

        const current = currentIndex + 1;

        const percentage = (current / wishes.length) * 100;

        progressFill.style.width = percentage + "%";

        progressText.textContent =
            current + " OF " + wishes.length + " WISHES";

        wishNumber.textContent =
            "WISH " + String(current).padStart(2, "0") +
            " / " + String(wishes.length).padStart(2, "0");


        const dots = wishDots.querySelectorAll(".wish-dot");

        dots.forEach((dot, index) => {

            dot.classList.toggle("active", index === currentIndex);

        });


        previousButton.disabled = currentIndex === 0;

        if (currentIndex === wishes.length - 1) {

            nextButton.textContent = "FINISH ✦";

        } else {

            nextButton.textContent = "NEXT WISH →";

        }

    }


    /* SHOW WISH */

    function showWish(index) {

        if (index < 0 || index >= wishes.length) return;

        currentIndex = index;

        const wish = wishes[currentIndex];

        wishDisplay.classList.remove("changing");

        void wishDisplay.offsetWidth;

        wishIcon.textContent = wish.icon;

        wishTitle.textContent = wish.title;

        wishText.textContent = wish.text;

        wishDisplay.classList.add("changing");

        updateProgress();


        if (currentIndex === wishes.length - 1) {

            closingMessage.classList.add("visible");

        } else {

            closingMessage.classList.remove("visible");

        }

    }


    /* NEXT WISH */

    function nextWish() {

        if (currentIndex < wishes.length - 1) {

            showWish(currentIndex + 1);

        } else {

            closingMessage.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

        }

    }


    /* PREVIOUS WISH */

    function previousWish() {

        if (currentIndex > 0) {

            showWish(currentIndex - 1);

        }

    }


    /* RESTART */

    function restartExperience() {

        closingMessage.classList.remove("visible");

        showWish(0);

        wishesSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }


    /* START BUTTON */

    startButton.addEventListener("click", () => {

        wishesSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });


    /* NAVIGATION BUTTONS */

    nextButton.addEventListener("click", nextWish);

    previousButton.addEventListener("click", previousWish);


    /* RESTART BUTTON */

    restartButton.addEventListener("click", restartExperience);


    /* KEYBOARD NAVIGATION */

    document.addEventListener("keydown", (event) => {

        if (event.key === "ArrowRight") {

            nextWish();

        }

        if (event.key === "ArrowLeft") {

            previousWish();

        }

    });


    /* INITIALIZE */

    createDots();

    createParticles();

    showWish(0);

});