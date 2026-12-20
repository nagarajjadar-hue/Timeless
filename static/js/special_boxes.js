/* ==========================================
   TIMELESS - A BOX FULL OF SURPRISES
   FUNNY SURPRISE ENGINE
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    const boxes = document.querySelectorAll(".surprise-box");
    const overlay = document.getElementById("messageOverlay");
    const closeButton = document.getElementById("closeButton");
    const closeMessageButton = document.getElementById("closeMessageButton");

    const popupIcon = document.getElementById("popupIcon");
    const popupTitle = document.getElementById("popupTitle");
    const popupText = document.getElementById("popupText");
    const popupNumber = document.getElementById("popupNumber");

    const progressText = document.getElementById("progressText");
    const progressFill = document.getElementById("progressFill");

    const closingMessage = document.getElementById("closingMessage");
    const replayButton = document.getElementById("replayButton");

    const particlesContainer = document.getElementById("particles");

    let openedBoxes = new Set();

    const surprises = [

        {
            icon: "😂",
            title: "LAUGH ATTACK",
            message:
                "BREAKING NEWS! 🚨\n\n" +
                "A girl named Deepu was spotted doing absolutely nothing...\n\n" +
                "But somehow she still managed to look busy! 🤣\n\n" +
                "Scientists are confused.\n" +
                "Her friends are not surprised.\n\n" +
                "Case closed. 😂"
        },

        {
            icon: "🤪",
            title: "CRAZY CHALLENGE",
            message:
                "DEEPU, YOUR MISSION STARTS NOW! 🎯\n\n" +
                "1. Look into a mirror.\n" +
                "2. Give yourself the most dramatic smile.\n" +
                "3. Say with full confidence:\n\n" +
                "\"Naanu saamanya hudugi alla... premium piece!\" 😎\n\n" +
                "BONUS: Try saying it without laughing!\n\n" +
                "Impossible mission, right? 🤣"
        },

        {
            icon: "🏆",
            title: "DEEPU AWARDS",
            message:
                "CONGRATULATIONS, DEEPIKA! 🎉\n\n" +
                "You have officially won...\n\n" +
                "🏆 THE NATIONAL AWARD FOR:\n\n" +
                "\"BEST PERSON TO SAY I'M NOT HUNGRY... AND THEN EAT EVERYONE'S FOOD!\" 😂\n\n" +
                "Prize money: ₹0\n" +
                "Trophy: Imaginary\n" +
                "Respect: Unlimited! 👑"
        },

        {
            icon: "🐒",
            title: "SECRET IDENTITY",
            message:
                "SECRET FILE: DEEPU 🕵️‍♀️\n\n" +
                "After years of investigation, we have discovered your secret identity!\n\n" +
                "Your real character is:\n\n" +
                "A CUTE MONKEY WITH A HUMAN WIFI CONNECTION! 🐒📶\n\n" +
                "Special powers:\n" +
                "• Finding snacks in seconds.\n" +
                "• Laughing at your own jokes.\n" +
                "• Creating drama out of absolutely nothing.\n\n" +
                "Please don't deny it. Investigation complete! 🤣"
        },

        {
            icon: "🚨",
            title: "WARNING BOX",
            message:
                "⚠️ OFFICIAL WARNING FOR DEEPU!\n\n" +
                "You are now entering a highly dangerous zone.\n\n" +
                "Possible side effects include:\n\n" +
                "😂 Random smiling.\n" +
                "🤣 Laughing without a reason.\n" +
                "🤪 Acting like a complete cartoon.\n" +
                "😎 Feeling unnecessarily famous.\n\n" +
                "If symptoms continue, repeat your favourite snack and take one extra selfie!\n\n" +
                "Doctor's advice: Stay silly! 😂"
        },

        {
            icon: "👑",
            title: "ULTIMATE SURPRISE",
            message:
                "ATTENTION EVERYONE! 📢\n\n" +
                "Please welcome...\n\n" +
                "THE ONE AND ONLY...\n\n" +
                "👑 DEEPU THE GREAT! 👑\n\n" +
                "Official titles:\n" +
                "• CEO of Random Laughing.\n" +
                "• Minister of Unlimited Drama.\n" +
                "• Queen of Making Ordinary Days Funny.\n\n" +
                "And one final announcement...\n\n" +
                "Jokes apart, Deepu, keep smiling, keep being yourself and never lose that fun side of yours.\n\n" +
                "This little corner was created just to make you smile. Happy Birthday, Deepu! ❤️"
        }

    ];

    /* OPEN SURPRISE BOX */

    boxes.forEach((box, index) => {

        box.addEventListener("click", () => {

            if (openedBoxes.has(index)) {
                showSurprise(index);
                return;
            }

            openedBoxes.add(index);

            box.classList.add("opened");

            const action = box.querySelector(".box-action");

            if (action) {
                action.textContent = "OPENED ✓";
            }

            updateProgress();

            showSurprise(index);

            createCelebration(box);

            if (openedBoxes.size === surprises.length) {
                setTimeout(() => {
                    closingMessage.classList.add("show");
                }, 700);
            }

        });

    });

    /* DISPLAY POPUP */

    function showSurprise(index) {

        const surprise = surprises[index];

        popupIcon.textContent = surprise.icon;
        popupTitle.textContent = surprise.title;
        popupText.textContent = surprise.message;
        popupNumber.textContent =
            `BOX ${String(index + 1).padStart(2, "0")} OF 06`;

        overlay.classList.add("show");
        document.body.style.overflow = "hidden";

    }

    /* CLOSE POPUP */

    function closePopup() {

        overlay.classList.remove("show");
        document.body.style.overflow = "";

    }

    closeButton.addEventListener("click", closePopup);

    closeMessageButton.addEventListener("click", closePopup);

    overlay.addEventListener("click", (event) => {

        if (event.target === overlay) {
            closePopup();
        }

    });

    document.addEventListener("keydown", (event) => {

        if (event.key === "Escape") {
            closePopup();
        }

    });

    /* UPDATE PROGRESS */

    function updateProgress() {

        const count = openedBoxes.size;
        const percentage = (count / surprises.length) * 100;

        progressText.textContent = `${count} / 6`;
        progressFill.style.width = `${percentage}%`;

    }

    /* BOX CELEBRATION */

    function createCelebration(box) {

        const rect = box.getBoundingClientRect();

        const emojis = ["✨", "⭐", "🎉", "💛", "😂"];

        for (let i = 0; i < 12; i++) {

            const particle = document.createElement("span");

            particle.textContent =
                emojis[Math.floor(Math.random() * emojis.length)];

            particle.style.position = "fixed";
            particle.style.left = `${rect.left + rect.width / 2}px`;
            particle.style.top = `${rect.top + rect.height / 2}px`;
            particle.style.pointerEvents = "none";
            particle.style.zIndex = "20";
            particle.style.fontSize = "20px";

            document.body.appendChild(particle);

            const angle = Math.random() * Math.PI * 2;
            const distance = 50 + Math.random() * 100;

            const x = Math.cos(angle) * distance;
            const y = Math.sin(angle) * distance;

            particle.animate(
                [
                    {
                        transform: "translate(0, 0) scale(1)",
                        opacity: 1
                    },
                    {
                        transform: `translate(${x}px, ${y}px) scale(0)`,
                        opacity: 0
                    }
                ],
                {
                    duration: 900,
                    easing: "ease-out"
                }
            );

            setTimeout(() => particle.remove(), 950);

        }

    }

    /* BACKGROUND PARTICLES */

    function createBackgroundParticles() {

        if (!particlesContainer) return;

        for (let i = 0; i < 35; i++) {

            const particle = document.createElement("span");

            particle.className = "particle";

            particle.style.left = `${Math.random() * 100}%`;
            particle.style.animationDuration =
                `${7 + Math.random() * 12}s`;

            particle.style.animationDelay =
                `${Math.random() * 10}s`;

            particle.style.opacity =
                `${0.2 + Math.random() * 0.5}`;

            const size = 3 + Math.random() * 4;

            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;

            particlesContainer.appendChild(particle);

        }

    }

    /* REPLAY ALL BOXES */

    replayButton.addEventListener("click", () => {

        openedBoxes.clear();

        boxes.forEach((box) => {

            box.classList.remove("opened");

            const action = box.querySelector(".box-action");

            if (action) {
                action.textContent = "OPEN BOX ✦";
            }

        });

        closingMessage.classList.remove("show");

        updateProgress();

        closePopup();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

    createBackgroundParticles();

    updateProgress();

});