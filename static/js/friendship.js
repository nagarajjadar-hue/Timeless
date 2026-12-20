// ==========================================
// TIMELESS - FRIENDSHIP PAGE FOR DEEPIKA ❤️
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


// 2. START PARTICLE ANIMATION

if (particlesContainer) {

    setInterval(createParticle, 350);

}


// 3. FRIENDSHIP PAGE ENTRANCE

document.addEventListener("DOMContentLoaded", function () {

    const container =
        document.querySelector(".friendship-container");

    const letterCard =
        document.querySelector(".letter-card");

    if (container) {

        container.animate(
            [
                {
                    opacity: 0,
                    transform: "translateY(20px)"
                },
                {
                    opacity: 1,
                    transform: "translateY(0)"
                }
            ],
            {
                duration: 1200,
                easing: "ease-out",
                fill: "both"
            }
        );

    }

    if (letterCard) {

        letterCard.animate(
            [
                {
                    opacity: 0,
                    transform: "translateY(25px) scale(0.98)"
                },
                {
                    opacity: 1,
                    transform: "translateY(0) scale(1)"
                }
            ],
            {
                duration: 1600,
                delay: 300,
                easing: "ease-out",
                fill: "both"
            }
        );

    }

});


// 4. GOLDEN HEART SPARKLES

function createHeartSparkle() {

    if (!particlesContainer) return;

    const sparkle = document.createElement("div");

    sparkle.textContent = "✦";

    sparkle.style.position = "fixed";
    sparkle.style.left = Math.random() * 100 + "vw";
    sparkle.style.top = Math.random() * 100 + "vh";
    sparkle.style.color = "#e7c27e";
    sparkle.style.fontSize = "14px";
    sparkle.style.pointerEvents = "none";
    sparkle.style.zIndex = "1";
    sparkle.style.textShadow = "0 0 12px #e7c27e";

    document.body.appendChild(sparkle);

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

setInterval(createHeartSparkle, 900);


// 5. CONSOLE MESSAGE

console.log(
    "TIMELESS - Celebrating a Beautiful Friendship with Deepika ❤️"
);