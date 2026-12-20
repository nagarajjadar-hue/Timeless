document.addEventListener("DOMContentLoaded", () => {

    const particleContainer = document.getElementById("particles");

    // FUNNY FLOATING EMOJIS
    const funnyEmojis = ["😂", "🤣", "😜", "🤪", "🙈", "🤭", "😎", "👑"];

    function createParticle() {
        if (!particleContainer) return;

        const particle = document.createElement("span");
        particle.className = "particle";

        particle.textContent =
            funnyEmojis[Math.floor(Math.random() * funnyEmojis.length)];

        particle.style.left = Math.random() * 100 + "%";
        particle.style.fontSize = (14 + Math.random() * 15) + "px";
        particle.style.animationDuration = (7 + Math.random() * 8) + "s";

        particleContainer.appendChild(particle);

        setTimeout(() => {
            particle.remove();
        }, 16000);
    }

    setInterval(createParticle, 650);

    for (let i = 0; i < 12; i++) {
        setTimeout(createParticle, i * 300);
    }

    // EXPERIENCE CARD ENTRANCE ANIMATION
    const cards = document.querySelectorAll(".experience-card");

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver((entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("card-visible");

                    observer.unobserve(entry.target);
                }

            });

        }, {
            threshold: 0.12
        });

        cards.forEach((card, index) => {

            card.style.opacity = "0";
            card.style.transform = "translateY(35px)";

            card.style.transition =
                `opacity 0.7s ease ${index * 0.08}s,
                 transform 0.7s ease ${index * 0.08}s,
                 border-color 0.4s ease,
                 box-shadow 0.4s ease`;

            observer.observe(card);

        });

    } else {

        cards.forEach(card => {
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        });

    }

    // CARD CLICK EFFECT
    cards.forEach(card => {

        card.addEventListener("click", () => {

            card.style.transform = "scale(0.96)";

            setTimeout(() => {
                card.style.transform = "";
            }, 180);

        });

    });

    // EXPLORE BUTTON
    const exploreButton = document.querySelector(".explore-button");

    if (exploreButton) {

        exploreButton.addEventListener("click", (event) => {

            const target = document.querySelector("#crazy-world");

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    }

    // FUNNY WELCOME CARD EFFECT
    const welcomeCard = document.querySelector(".welcome-card");

    if (welcomeCard) {

        welcomeCard.addEventListener("mouseenter", () => {
            welcomeCard.style.borderColor = "rgba(255, 210, 130, 0.8)";
        });

        welcomeCard.addEventListener("mouseleave", () => {
            welcomeCard.style.borderColor = "";
        });

    }

    // FINAL CARD SPECIAL EFFECT
    const finalCard = document.querySelector(".featured-card");

    if (finalCard) {

        finalCard.addEventListener("mouseenter", () => {
            finalCard.style.transform = "translateY(-14px) scale(1.03)";
        });

        finalCard.addEventListener("mouseleave", () => {
            finalCard.style.transform = "";
        });

    }

});