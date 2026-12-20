document.addEventListener("DOMContentLoaded", () => {

const bookLoading = document.getElementById("bookLoading");
const bookEmpty = document.getElementById("bookEmpty");
const bookContent = document.getElementById("bookContent");

const memoryImage = document.getElementById("memoryImage");
const pageNumber = document.getElementById("pageNumber");
const memoryTitle = document.getElementById("memoryTitle");
const memoryDescription = document.getElementById("memoryDescription");
const memoryCounter = document.getElementById("memoryCounter");

const previousButton = document.getElementById("previousMemory");
const nextButton = document.getElementById("nextMemory");

const momentsEnding = document.getElementById("momentsEnding");
const restartBook = document.getElementById("restartBook");

let photos = [];
let currentIndex = 0;
let touchStartX = 0;
let isAnimating = false;

const memoryTitles = [
    "A BEAUTIFUL BEGINNING",
    "LITTLE MOMENTS",
    "SIMPLY UNFORGETTABLE",
    "A REASON TO SMILE",
    "BEAUTIFUL MEMORIES",
    "THE SPECIAL MOMENTS",
    "A LITTLE HAPPINESS",
    "TIMELESS MOMENTS"
];

const memoryDescriptions = [
    "Some moments quietly become the most beautiful memories.",
    "It's the little things that make life so special.",
    "A beautiful memory is always worth remembering.",
    "May you always find a reason to smile.",
    "Some memories never lose their beautiful feeling.",
    "Every special moment deserves a place in our hearts.",
    "Life becomes brighter with little moments of happiness.",
    "Some moments are simply timeless."
];


// =====================================
// FLOATING PARTICLES
// =====================================

const particleContainer = document.getElementById("particles");

if (particleContainer) {

    for (let i = 0; i < 45; i++) {

        const particle = document.createElement("span");

        particle.className = "particle";

        particle.style.left = Math.random() * 100 + "%";
        particle.style.top = Math.random() * 100 + "%";

        particle.style.animationDuration =
            (7 + Math.random() * 12) + "s";

        particle.style.animationDelay =
            (Math.random() * 8) + "s";

        particleContainer.appendChild(particle);
    }
}


// =====================================
// LOAD PHOTOS
// =====================================

async function loadPhotos() {

    try {

        const response = await fetch("/api/deepika-photos");

        if (!response.ok) {
            throw new Error("Unable to load photos");
        }

        const data = await response.json();

        photos = data
            .map(photo => {

                if (typeof photo === "string") {
                    return {
                        name: photo.split("/").pop(),
                        url: photo
                    };
                }

                return photo;

            })
            .filter(photo => photo && photo.url);

        bookLoading.hidden = true;

        if (photos.length === 0) {
            bookEmpty.hidden = false;
            return;
        }

        bookContent.hidden = false;

        showMemory(0);

    } catch (error) {

        console.error("Memory Book Error:", error);

        bookLoading.hidden = true;
        bookEmpty.hidden = false;

    }
}


// =====================================
// SHOW MEMORY
// =====================================

function showMemory(index) {

    if (!photos.length || isAnimating) return;

    currentIndex = index;

    const photo = photos[currentIndex];

    isAnimating = true;

    bookContent.style.animation = "none";
    void bookContent.offsetWidth;
    bookContent.style.animation = "pageAppear 0.8s ease both";

    memoryImage.style.opacity = "0";

    const newImage = new Image();

    newImage.onload = () => {

        memoryImage.src = photo.url;
        memoryImage.style.opacity = "1";

        updateMemoryDetails(photo);

        setTimeout(() => {
            isAnimating = false;
        }, 650);

    };

    newImage.onerror = () => {

        console.error("Unable to load:", photo.url);

        memoryImage.src = photo.url;

        updateMemoryDetails(photo);

        isAnimating = false;

    };

    newImage.src = photo.url;

    previousButton.disabled = currentIndex === 0;
    nextButton.disabled = currentIndex === photos.length - 1;

}


// =====================================
// MEMORY DETAILS
// =====================================

function updateMemoryDetails(photo) {

    const number = currentIndex + 1;

    const titleIndex = currentIndex % memoryTitles.length;

    const descriptionIndex =
        currentIndex % memoryDescriptions.length;

    pageNumber.textContent =
        "MEMORY " + String(number).padStart(2, "0");

    memoryTitle.textContent =
        memoryTitles[titleIndex];

    memoryDescription.textContent =
        memoryDescriptions[descriptionIndex];

    memoryCounter.textContent =
        String(number).padStart(2, "0") +
        " / " +
        String(photos.length).padStart(2, "0");

}


// =====================================
// NEXT MEMORY
// =====================================

function nextMemory() {

    if (isAnimating || currentIndex >= photos.length - 1) return;

    showMemory(currentIndex + 1);

    if (currentIndex === photos.length - 1) {
        nextButton.disabled = true;
    }

    if (currentIndex === photos.length - 1) {
        setTimeout(() => {
            momentsEnding.hidden = false;

            momentsEnding.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

        }, 800);
    }

}


// =====================================
// PREVIOUS MEMORY
// =====================================

function previousMemory() {

    if (isAnimating || currentIndex <= 0) return;

    momentsEnding.hidden = true;

    showMemory(currentIndex - 1);

}


// =====================================
// BUTTON EVENTS
// =====================================

nextButton.addEventListener("click", nextMemory);

previousButton.addEventListener("click", previousMemory);


// =====================================
// RESTART MEMORY BOOK
// =====================================

restartBook.addEventListener("click", () => {

    momentsEnding.hidden = true;

    currentIndex = 0;

    showMemory(0);

    document.querySelector(".memory-book").scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

});


// =====================================
// MOBILE SWIPE SUPPORT
// =====================================

const memoryBook = document.getElementById("memoryBook");

memoryBook.addEventListener("touchstart", event => {

    touchStartX = event.changedTouches[0].screenX;

}, { passive: true });


memoryBook.addEventListener("touchend", event => {

    const touchEndX = event.changedTouches[0].screenX;

    const difference = touchEndX - touchStartX;

    if (Math.abs(difference) < 55) return;

    if (difference < 0) {
        nextMemory();
    } else {
        previousMemory();
    }

}, { passive: true });


// =====================================
// KEYBOARD NAVIGATION
// =====================================

document.addEventListener("keydown", event => {

    if (event.key === "ArrowRight") {
        nextMemory();
    }

    if (event.key === "ArrowLeft") {
        previousMemory();
    }

});


// =====================================
// START MEMORY BOOK
// =====================================

loadPhotos();

console.log("✨ TIMELESS - Beautiful Moments Memory Book Ready ✨");

});