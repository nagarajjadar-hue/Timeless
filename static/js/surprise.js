// ==========================================
// TIMELESS - SPECIAL SURPRISE FOR DEEPIKA ❤️
// ==========================================


// 1. FLOATING GOLDEN PARTICLES

const particlesContainer = document.getElementById("particles");

function createParticle() {

    if (!particlesContainer) return;

    const particle = document.createElement("div");

    particle.className = "particle";

    particle.style.left = Math.random() * 100 + "vw";

    particle.style.animationDuration =
        (5 + Math.random() * 8) + "s";

    particle.style.opacity =
        Math.random() * 0.7 + 0.2;

    const size = (2 + Math.random() * 3) + "px";

    particle.style.width = size;
    particle.style.height = size;

    particlesContainer.appendChild(particle);

    setTimeout(() => {
        particle.remove();
    }, 13000);

}

if (particlesContainer) {
    setInterval(createParticle, 350);
}


// 2. GOLDEN SPARKLE EFFECT

const sparkleContainer = document.getElementById("sparkles");

function createSparkle() {

    if (!sparkleContainer) return;

    const sparkle = document.createElement("div");

    sparkle.textContent = "✦";

    sparkle.style.position = "absolute";
    sparkle.style.left = Math.random() * 100 + "vw";
    sparkle.style.top = Math.random() * 100 + "vh";
    sparkle.style.color = "#e7c27e";
    sparkle.style.fontSize = (10 + Math.random() * 12) + "px";
    sparkle.style.pointerEvents = "none";
    sparkle.style.textShadow = "0 0 12px #e7c27e";
    sparkle.style.opacity = "0";

    sparkleContainer.appendChild(sparkle);

    sparkle.animate(
        [
            {
                opacity: 0,
                transform: "scale(0.4) rotate(0deg)"
            },
            {
                opacity: 1,
                transform: "scale(1.2) rotate(90deg)"
            },
            {
                opacity: 0,
                transform: "scale(0.4) rotate(180deg)"
            }
        ],
        {
            duration: 1800,
            easing: "ease-in-out"
        }
    );

    setTimeout(() => {
        sparkle.remove();
    }, 1900);

}

if (sparkleContainer) {
    setInterval(createSparkle, 600);
}


// 3. SURPRISE BUTTON

const surpriseButton =
    document.getElementById("surpriseButton");

if (surpriseButton) {

    surpriseButton.addEventListener("click", function () {

        if (surpriseButton.disabled) return;

        surpriseButton.disabled = true;

        surpriseButton.textContent =
            "GETTING YOUR NEXT SURPRISE READY... ✨";

        surpriseButton.style.opacity = "0.7";

        // Celebration particles

        for (let i = 0; i < 35; i++) {

            setTimeout(createParticle, i * 40);

        }

        // Navigate to friendship page

        setTimeout(() => {

            window.location.href = "/friendship";

        }, 1500);

    });

}


// 4. PAGE ENTRANCE ANIMATION

document.addEventListener("DOMContentLoaded", function () {

    const container =
        document.querySelector(".surprise-container");

    if (container) {

        container.style.opacity = "0";

        container.style.transform = "translateY(20px)";

        container.style.transition =
            "opacity 1.2s ease, transform 1.2s ease";

        setTimeout(() => {

            container.style.opacity = "1";

            container.style.transform = "translateY(0)";

        }, 150);

    }

});


// 5. CONSOLE MESSAGE

console.log(
    "TIMELESS - A Beautiful Surprise for Deepika ❤️"
);