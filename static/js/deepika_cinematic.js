/* ==========================================
TIMELESS - CINEMATIC MEMORIES
INTERACTIVE EXPERIENCE
========================================== */

document.addEventListener("DOMContentLoaded", () => {

const startButton = document.getElementById("startCinematic");
const cinemaFrame = document.querySelector(".cinema-frame");
const viewer = document.getElementById("cinematicViewer");
const emptyState = document.getElementById("cinematicEmpty");

const photo = document.getElementById("cinematicPhoto");
const photoNumber = document.getElementById("photoNumber");
const photoTitle = document.getElementById("photoTitle");
const photoDescription = document.getElementById("photoDescription");

const previousButton = document.getElementById("previousMemory");
const nextButton = document.getElementById("nextMemory");
const restartButton = document.getElementById("restartCinematic");

let photos = [];
let currentIndex = 0;

/* GOLDEN PARTICLES */

const particleContainer = document.getElementById("particles");

if (particleContainer) {
    for (let i = 0; i < 45; i++) {

        const particle = document.createElement("span");

        particle.className = "particle";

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

/* LOAD PHOTOS */

async function loadPhotos() {

    try {

        const response = await fetch("/api/deepika-photos");

        if (!response.ok) {
            throw new Error("Unable to load photographs.");
        }

        const data = await response.json();

        photos = Array.isArray(data) ? data : [];

        if (photos.length === 0) {
            showEmptyState();
            return;
        }

        startButton.disabled = false;

    } catch (error) {

        console.error("Cinematic gallery error:", error);

        showEmptyState();

    }
}

/* EMPTY STATE */

function showEmptyState() {

    cinemaFrame.hidden = true;
    viewer.hidden = true;
    emptyState.hidden = false;

}

/* START EXPERIENCE */

startButton.addEventListener("click", async () => {

    startButton.disabled = true;

    startButton.textContent = "PREPARING YOUR MEMORIES...";

    if (photos.length === 0) {
        await loadPhotos();
    }

    if (photos.length === 0) {
        return;
    }

    currentIndex = 0;

    cinemaFrame.hidden = true;
    emptyState.hidden = true;
    viewer.hidden = false;

    showPhoto();

});

/* DISPLAY PHOTO */

function showPhoto() {

    if (!photos.length) return;

    const currentPhoto = photos[currentIndex];

    photo.style.opacity = "0";

    setTimeout(() => {

        photo.src = currentPhoto;

        photo.onload = () => {
            photo.style.opacity = "1";
        };

        photo.onerror = () => {

            console.error("Unable to display photo:", currentPhoto);

            photo.style.opacity = "0";

        };

        photoNumber.textContent =
            "MEMORY " + String(currentIndex + 1).padStart(2, "0");

        photoTitle.textContent = "A BEAUTIFUL MOMENT";

        photoDescription.textContent =
            "Some memories stay special forever.";

    }, 250);

}

/* NEXT PHOTO */

nextButton.addEventListener("click", () => {

    if (!photos.length) return;

    currentIndex = (currentIndex + 1) % photos.length;

    showPhoto();

});

/* PREVIOUS PHOTO */

previousButton.addEventListener("click", () => {

    if (!photos.length) return;

    currentIndex =
        (currentIndex - 1 + photos.length) % photos.length;

    showPhoto();

});

/* RESTART */

restartButton.addEventListener("click", () => {

    currentIndex = 0;

    viewer.hidden = true;
    cinemaFrame.hidden = false;

    startButton.disabled = false;
    startButton.textContent = "BEGIN THE JOURNEY ✦";

});

/* KEYBOARD NAVIGATION */

document.addEventListener("keydown", (event) => {

    if (viewer.hidden) return;

    if (event.key === "ArrowRight") {
        nextButton.click();
    }

    if (event.key === "ArrowLeft") {
        previousButton.click();
    }

});

/* INITIALIZE */

loadPhotos();

console.log("✨ TIMELESS – Cinematic Memories Ready ✨");

});