document.addEventListener("DOMContentLoaded", () => {

    const wheel = document.getElementById("wheel");
    const spinButton = document.getElementById("spinButton");
    const spinAgainButton = document.getElementById("spinAgainButton");

    const resultOverlay = document.getElementById("resultOverlay");
    const resultTitle = document.getElementById("resultTitle");
    const resultDescription = document.getElementById("resultDescription");

    const particlesContainer = document.getElementById("particles");

    const challenges = [
        {
            title: "FUNNY MEMORY 😂",
            description: "Tell everyone one of your funniest memories!"
        },
        {
            title: "BEST MOMENT ❤️",
            description: "Share a moment that made you genuinely happy."
        },
        {
            title: "HAPPY DANCE 💃",
            description: "Do your happiest dance for 15 seconds!"
        },
        {
            title: "SWEET COMPLIMENT 🌸",
            description: "Give someone a genuine and beautiful compliment."
        },
        {
            title: "TELL A JOKE 😄",
            description: "Make everyone laugh with your funniest joke!"
        },
        {
            title: "FAVOURITE PHOTO 📸",
            description: "Choose a photo that brings back a beautiful memory."
        },
        {
            title: "FUNNY FACE 🤪",
            description: "Make your funniest face and hold it for 10 seconds!"
        },
        {
            title: "TODAY'S STAR ⭐",
            description: "You are today's star! Enjoy your special moment."
        }
    ];

    const segmentAngle = 360 / challenges.length;

    let currentRotation = 0;
    let isSpinning = false;


    // CREATE FLOATING PARTICLES

    function createParticles() {

        if (!particlesContainer) return;

        for (let i = 0; i < 35; i++) {

            const particle = document.createElement("div");

            particle.className = "particle";

            particle.style.left = Math.random() * 100 + "%";

            particle.style.animationDuration =
                (7 + Math.random() * 12) + "s";

            particle.style.animationDelay =
                Math.random() * 10 + "s";

            particlesContainer.appendChild(particle);
        }
    }

    createParticles();


    // SHOW RESULT

    function showResult(index) {

        const selectedChallenge = challenges[index];

        resultTitle.textContent = selectedChallenge.title;

        resultDescription.textContent =
            selectedChallenge.description;

        resultOverlay.classList.add("show");
    }


    // SPIN THE WHEEL

    function spinWheel() {

        if (isSpinning) return;

        isSpinning = true;

        spinButton.disabled = true;

        resultOverlay.classList.remove("show");

        const selectedIndex = Math.floor(
            Math.random() * challenges.length
        );

        const randomOffset = Math.random() * segmentAngle;

        const targetAngle =
            360 - (selectedIndex * segmentAngle + randomOffset);

        const extraSpins = 360 * (5 + Math.floor(Math.random() * 4));

        const finalRotation =
            currentRotation +
            extraSpins +
            targetAngle -
            (currentRotation % 360);

        currentRotation = finalRotation;

        wheel.style.transform =
            `rotate(${currentRotation}deg)`;

        setTimeout(() => {

            isSpinning = false;

            spinButton.disabled = false;

            showResult(selectedIndex);

        }, 5200);
    }


    // SPIN AGAIN

    function spinAgain() {

        resultOverlay.classList.remove("show");

        spinWheel();
    }


    // BUTTON EVENTS

    spinButton.addEventListener("click", spinWheel);

    spinAgainButton.addEventListener("click", spinAgain);

});