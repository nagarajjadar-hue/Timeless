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

        const size = 2 + Math.random() * 3;

        particle.style.width = size + "px";
        particle.style.height = size + "px";

        particleContainer.appendChild(particle);
    }
}

// EXPERIENCE CARD ANIMATIONS
const cards = document.querySelectorAll(".experience-card");

cards.forEach((card, index) => {

    card.style.opacity = "0";

    card.style.animation = `cardReveal 0.8s ease forwards`;
    card.style.animationDelay = (index * 0.12) + "s";

    card.addEventListener("click", function () {
        this.classList.add("card-clicked");
    });

});

// HERO ENTRANCE
const hero = document.querySelector(".gang-hero");

if (hero) {
    hero.classList.add("hero-visible");
}

console.log("✨ TIMELESS – Our Gang Memories ✨");

});