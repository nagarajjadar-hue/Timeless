// ==========================================
// TIMELESS - Created For Deepika
// SECRET CODE UNLOCK SYSTEM
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

// ELEMENTS
const particlesContainer = document.getElementById("particles");
const unlockButton = document.getElementById("unlockButton");
const secretCodeInput = document.getElementById("secretCode");
const message = document.getElementById("message");
const secretForm = document.getElementById("secretForm");

const CORRECT_CODE = "TIMELESS";

let isUnlocking = false;

// ======================================
// FLOATING GOLDEN PARTICLES
// ======================================

function createParticle() {

    if (!particlesContainer) return;

    const particle = document.createElement("div");

    particle.classList.add("particle");

    particle.style.left = Math.random() * 100 + "vw";
    particle.style.animationDuration = (5 + Math.random() * 8) + "s";
    particle.style.opacity = Math.random() * 0.7 + 0.2;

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

// ======================================
// SHAKE ANIMATION
// ======================================

function shakeInput() {

    if (!secretCodeInput) return;

    secretCodeInput.classList.remove("shake");

    void secretCodeInput.offsetWidth;

    secretCodeInput.classList.add("shake");

    setTimeout(() => {
        secretCodeInput.classList.remove("shake");
    }, 450);
}

// ======================================
// UNLOCK FUNCTION
// ======================================

function unlockExperience() {

    if (!unlockButton || !secretCodeInput || !message) {
        console.error("TIMELESS: Required HTML elements missing.");
        return;
    }

    if (isUnlocking) return;

    const enteredCode = secretCodeInput.value.trim().toUpperCase();

    // EMPTY CODE
    if (enteredCode === "") {

        message.textContent = "Please enter your secret code, Deepu.";
        message.style.color = "#ff9999";

        shakeInput();
        secretCodeInput.focus();

        return;
    }

    // CORRECT CODE
    if (enteredCode === CORRECT_CODE) {

        isUnlocking = true;

        message.textContent =
            "Welcome, Deepika! Your special world awaits.";

        message.style.color = "#e7c27e";

        unlockButton.textContent = "UNLOCKED ✓";

        unlockButton.disabled = true;
        secretCodeInput.disabled = true;

        console.log("TIMELESS: Access granted!");

        setTimeout(function () {

            window.location.assign("/puzzle");

        }, 1200);

        return;
    }

    // WRONG CODE
    message.textContent = "Wrong code, Deepu! Please try again.";

    message.style.color = "#ff9999";

    shakeInput();

    secretCodeInput.value = "";
    secretCodeInput.focus();

}

// ======================================
// FORM SUBMISSION
// ======================================

if (secretForm) {

    secretForm.addEventListener("submit", function (event) {

        event.preventDefault();

        unlockExperience();

    });

} else if (unlockButton) {

    // FALLBACK IF FORM IS NOT PRESENT

    unlockButton.addEventListener("click", function (event) {

        event.preventDefault();

        unlockExperience();

    });

}

// ======================================
// INITIAL MESSAGE
// ======================================

console.log("TIMELESS Unlock System Loaded Successfully.");

});