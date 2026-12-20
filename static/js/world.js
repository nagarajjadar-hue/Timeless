document.addEventListener("DOMContentLoaded", () => {

    // GOLDEN FLOATING PARTICLES
    const particleContainer = document.getElementById("particles");

    if (particleContainer) {

        for (let i = 0; i < 45; i++) {

            const particle = document.createElement("span");

            particle.classList.add("particle");

            particle.style.left = Math.random() * 100 + "%";
            particle.style.top = Math.random() * 100 + "%";

            particle.style.animationDuration =
                (8 + Math.random() * 12) + "s";

            particle.style.animationDelay =
                (Math.random() * 10) + "s";

            const size = 2 + Math.random() * 2;

            particle.style.width = size + "px";
            particle.style.height = size + "px";

            particleContainer.appendChild(particle);
        }
    }


    // CARD CLICK EFFECT
    const cards = document.querySelectorAll(".experience-card");

    cards.forEach(card => {

        card.addEventListener("click", function () {

            this.classList.add("card-clicked");

        });

    });


    // WELCOME CONSOLE MESSAGE
    console.log(
        "✨ TIMELESS – Welcome to Deepika's Little World ✨"
    );

});