/* ==========================================
   TIMELESS - SPECIAL CORNER
   INTERACTIVE EXPERIENCE
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    const particlesContainer = document.getElementById("particles");
    const exploreButton = document.getElementById("exploreButton");
    const experiencesSection = document.getElementById("experiences");

    /* FLOATING GOLD PARTICLES */

    function createParticles() {

        if (!particlesContainer) return;

        for (let i = 0; i < 45; i++) {

            const particle = document.createElement("span");

            particle.className = "particle";

            particle.style.left = Math.random() * 100 + "%";
            particle.style.animationDuration = (8 + Math.random() * 12) + "s";
            particle.style.animationDelay = (Math.random() * 10) + "s";

            const size = 2 + Math.random() * 3;

            particle.style.width = size + "px";
            particle.style.height = size + "px";

            particlesContainer.appendChild(particle);
        }
    }


    /* EXPLORE BUTTON */

    if (exploreButton && experiencesSection) {

        exploreButton.addEventListener("click", () => {

            experiencesSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        });
    }


    /* CARD REVEAL ANIMATION */

    function setupCardAnimations() {

        const cards = document.querySelectorAll(".experience-card");

        if (!("IntersectionObserver" in window)) {

            cards.forEach(card => {
                card.style.opacity = "1";
                card.style.transform = "translateY(0)";
            });

            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {

                entries.forEach((entry) => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("card-visible");

                        observer.unobserve(entry.target);
                    }

                });

            },
            {
                threshold: 0.15
            }
        );

        cards.forEach((card, index) => {

            card.style.opacity = "0";
            card.style.transform = "translateY(35px)";
            card.style.transition =
                `opacity 0.7s ease ${index * 0.08}s, transform 0.7s ease ${index * 0.08}s`;

            observer.observe(card);

        });

        const style = document.createElement("style");

        style.textContent = `
            .experience-card.card-visible {
                opacity: 1 !important;
                transform: translateY(0) !important;
            }
        `;

        document.head.appendChild(style);
    }


    /* CARD CLICK EFFECT */

    function setupCardClickEffects() {

        const cards = document.querySelectorAll(".experience-card");

        cards.forEach(card => {

            card.addEventListener("click", () => {

                card.style.transform = "scale(0.97)";

                setTimeout(() => {

                    card.style.transform = "";

                }, 180);

            });

        });
    }


    /* HERO SYMBOL EFFECT */

    function setupHeroEffect() {

        const symbol = document.querySelector(".hero-symbol");

        if (!symbol) return;

        symbol.addEventListener("mouseenter", () => {

            symbol.style.transform = "rotate(180deg) scale(1.2)";

        });

        symbol.addEventListener("mouseleave", () => {

            symbol.style.transform = "rotate(0deg) scale(1)";

        });

    }


    /* INITIALIZE */

    createParticles();

    setupCardAnimations();

    setupCardClickEffects();

    setupHeroEffect();

});