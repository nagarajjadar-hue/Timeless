document.addEventListener("DOMContentLoaded", () => {

    // Floating golden particles
    const particleContainer = document.getElementById("particles");

    if (particleContainer) {
        for (let i = 0; i < 45; i++) {
            const particle = document.createElement("span");

            particle.classList.add("particle");

            particle.style.left = Math.random() * 100 + "%";
            particle.style.bottom = "-10px";

            const size = 2 + Math.random() * 3;

            particle.style.width = size + "px";
            particle.style.height = size + "px";

            particle.style.animationDuration =
                (8 + Math.random() * 12) + "s";

            particle.style.animationDelay =
                (Math.random() * 10) + "s";

            particleContainer.appendChild(particle);
        }
    }

    // Reveal experience cards while scrolling
    const cards = document.querySelectorAll(".experience-card");

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("card-visible");
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15
        });

        cards.forEach(card => observer.observe(card));
    } else {
        cards.forEach(card => card.classList.add("card-visible"));
    }

    // Card click animation
    cards.forEach(card => {
        card.addEventListener("click", () => {
            card.classList.add("card-clicked");
        });
    });

    console.log("✨ TIMELESS – Deepika's World is ready! ✨");

});