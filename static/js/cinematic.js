document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // FLOATING GOLDEN PARTICLES
    // =====================================

    const particlesContainer = document.getElementById("particles");

    if (particlesContainer) {

        const particleCount = 45;

        for (let i = 0; i < particleCount; i++) {

            const particle = document.createElement("span");

            particle.classList.add("particle");

            particle.style.left = Math.random() * 100 + "%";

            particle.style.animationDuration =
                (8 + Math.random() * 12) + "s";

            particle.style.animationDelay =
                (Math.random() * 12) + "s";

            const size = 2 + Math.random() * 3;

            particle.style.width = size + "px";
            particle.style.height = size + "px";

            particlesContainer.appendChild(particle);
        }
    }


    // =====================================
    // REVEAL ELEMENTS ON SCROLL
    // =====================================

    const revealElements = document.querySelectorAll(
        ".cinematic-card, .section-heading, .cinematic-message"
    );

    revealElements.forEach(element => {
        element.style.opacity = "0";
        element.style.transform = "translateY(35px)";
        element.style.transition =
            "opacity 0.8s ease, transform 0.8s ease";
    });


    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";

                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.15
    });


    revealElements.forEach(element => {
        observer.observe(element);
    });


    // =====================================
    // STAGGERED CARD ANIMATION
    // =====================================

    const cards = document.querySelectorAll(".cinematic-card");

    cards.forEach((card, index) => {

        card.style.transitionDelay = "0s";

        card.addEventListener("mouseenter", () => {

            card.style.transitionDelay = "0s";

        });

        card.addEventListener("mouseleave", () => {

            card.style.transitionDelay = "0s";

        });

    });


    // =====================================
    // SMOOTH EXPERIENCE CARD CLICK
    // =====================================

    cards.forEach(card => {

        card.addEventListener("click", () => {

            card.style.transform = "scale(0.97)";

        });

    });


    // =====================================
    // CINEMATIC SCROLL BUTTON
    // =====================================

    const scrollButton = document.querySelector(".cinematic-scroll");

    const experienceSection = document.querySelector(".cinematic-section");

    if (scrollButton && experienceSection) {

        scrollButton.style.cursor = "pointer";

        scrollButton.addEventListener("click", () => {

            experienceSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        });

    }


    // =====================================
    // PAGE READY
    // =====================================

    document.body.classList.add("cinematic-ready");

    console.log("TIMELESS Cinematic Experiences Ready!");

});