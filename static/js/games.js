// ==========================================
// TIMELESS - FUN & GAMES ZONE
// INTERACTIVE JAVASCRIPT
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    // ======================================
    // FLOATING GOLDEN PARTICLES
    // ======================================

    const particlesContainer = document.getElementById("particles");

    function createParticle() {

        if (!particlesContainer) return;

        const particle = document.createElement("div");

        particle.classList.add("particle");

        const size = Math.random() * 3 + 2;

        particle.style.width = size + "px";
        particle.style.height = size + "px";

        particle.style.left = Math.random() * 100 + "%";

        particle.style.animationDuration =
            (Math.random() * 7 + 6) + "s";

        particle.style.opacity =
            Math.random() * 0.6 + 0.2;

        particlesContainer.appendChild(particle);

        setTimeout(function () {
            particle.remove();
        }, 13000);
    }

    if (particlesContainer) {
        setInterval(createParticle, 400);
    }


    // ======================================
    // GAME CARD ENTRANCE ANIMATION
    // ======================================

    const gameCards = document.querySelectorAll(".game-card");

    gameCards.forEach(function (card, index) {

        card.style.animationDelay = (index * 0.12) + "s";

    });


    // ======================================
    // CARD CLICK EFFECT
    // ======================================

    gameCards.forEach(function (card) {

        card.addEventListener("click", function () {

            card.style.transform = "scale(0.97)";

            setTimeout(function () {

                card.style.transform = "";

            }, 180);

        });

    });


    // ======================================
    // WELCOME CONSOLE MESSAGE
    // ======================================

    console.log(
        "TIMELESS - Welcome to the Fun & Games Zone!"
    );

});