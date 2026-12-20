document.addEventListener("DOMContentLoaded", () => {

const photoWall = document.getElementById("photoWall");
const wallLoading = document.getElementById("wallLoading");
const wallEmpty = document.getElementById("wallEmpty");

const photoViewer = document.getElementById("photoViewer");
const viewerImage = document.getElementById("viewerImage");
const viewerCaption = document.getElementById("viewerCaption");
const viewerCounter = document.getElementById("viewerCounter");

const closeViewer = document.getElementById("closeViewer");
const viewerPrev = document.getElementById("viewerPrev");
const viewerNext = document.getElementById("viewerNext");

let photos = [];
let currentIndex = 0;
let touchStartX = 0;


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
// LOAD DEEPIKA PHOTOS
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

        wallLoading.hidden = true;

        if (photos.length === 0) {
            showEmptyState();
            return;
        }

        renderPhotoWall();

    } catch (error) {

        console.error("Photo Wall Error:", error);

        wallLoading.hidden = true;
        showEmptyState();

    }
}


// =====================================
// EMPTY STATE
// =====================================

function showEmptyState() {

    wallEmpty.hidden = false;

}


// =====================================
// CREATE PHOTO WALL
// =====================================

function renderPhotoWall() {

    photoWall.querySelectorAll(".memory-card").forEach(card => {
        card.remove();
    });

    wallEmpty.hidden = true;

    photos.forEach((photo, index) => {

        const card = document.createElement("button");

        card.type = "button";
        card.className = "memory-card";

        card.style.animationDelay = (index * 0.12) + "s";

        card.setAttribute(
            "aria-label",
            "View memory " + (index + 1)
        );

        const image = document.createElement("img");

        image.src = photo.url;
        image.alt = "Deepika's memory " + (index + 1);
        image.loading = "lazy";

        image.addEventListener("error", () => {
            card.remove();
        });

        card.appendChild(image);

        card.addEventListener("click", () => {
            openViewer(index);
        });

        photoWall.appendChild(card);

    });

}


// =====================================
// OPEN FULLSCREEN VIEWER
// =====================================

function openViewer(index) {

    if (!photos.length) return;

    currentIndex = index;

    updateViewer();

    photoViewer.hidden = false;

    document.body.style.overflow = "hidden";

}


// =====================================
// UPDATE VIEWER
// =====================================

function updateViewer() {

    const photo = photos[currentIndex];

    viewerImage.src = photo.url;

    viewerCaption.textContent =
        photo.name || "A BEAUTIFUL MEMORY";

    viewerCounter.textContent =
        (currentIndex + 1) + " / " + photos.length;

}


// =====================================
// NEXT PHOTO
// =====================================

function nextPhoto() {

    if (!photos.length) return;

    currentIndex = (currentIndex + 1) % photos.length;

    updateViewer();

}


// =====================================
// PREVIOUS PHOTO
// =====================================

function previousPhoto() {

    if (!photos.length) return;

    currentIndex =
        (currentIndex - 1 + photos.length) % photos.length;

    updateViewer();

}


// =====================================
// CLOSE VIEWER
// =====================================

function closePhotoViewer() {

    photoViewer.hidden = true;

    viewerImage.src = "";

    document.body.style.overflow = "";

}


// =====================================
// BUTTON EVENTS
// =====================================

closeViewer.addEventListener("click", closePhotoViewer);

viewerNext.addEventListener("click", nextPhoto);

viewerPrev.addEventListener("click", previousPhoto);


// =====================================
// CLICK OUTSIDE PHOTO TO CLOSE
// =====================================

photoViewer.addEventListener("click", event => {

    if (event.target === photoViewer) {
        closePhotoViewer();
    }

});


// =====================================
// KEYBOARD SUPPORT
// =====================================

document.addEventListener("keydown", event => {

    if (photoViewer.hidden) return;

    if (event.key === "Escape") {
        closePhotoViewer();
    }

    if (event.key === "ArrowRight") {
        nextPhoto();
    }

    if (event.key === "ArrowLeft") {
        previousPhoto();
    }

});


// =====================================
// MOBILE SWIPE SUPPORT
// =====================================

photoViewer.addEventListener("touchstart", event => {

    touchStartX = event.changedTouches[0].screenX;

}, { passive: true });


photoViewer.addEventListener("touchend", event => {

    const touchEndX = event.changedTouches[0].screenX;

    const difference = touchEndX - touchStartX;

    if (Math.abs(difference) < 50) return;

    if (difference < 0) {
        nextPhoto();
    } else {
        previousPhoto();
    }

}, { passive: true });


// =====================================
// START
// =====================================

loadPhotos();

console.log("✨ TIMELESS - Magical Photo Wall Ready ✨");

});