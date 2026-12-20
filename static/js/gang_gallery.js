document.addEventListener("DOMContentLoaded", () => {

const stage = document.getElementById("carouselStage");
const carousel = document.getElementById("photoGallery");
const emptyGallery = document.getElementById("emptyGallery");
const controls = document.getElementById("galleryControls");

const previousButton = document.getElementById("previousPhoto");
const nextButton = document.getElementById("nextPhoto");

const viewer = document.getElementById("photoViewer");
const viewerImage = document.getElementById("viewerImage");
const viewerCaption = document.getElementById("viewerCaption");

const viewerClose = document.getElementById("viewerClose");
const viewerPrevious = document.getElementById("viewerPrevious");
const viewerNext = document.getElementById("viewerNext");

let photos = [];
let currentIndex = 0;
let rotation = 0;
let radius = 350;
let isDragging = false;
let startX = 0;
let lastX = 0;
let autoRotate;
let viewerIndex = 0;

// GOLDEN PARTICLES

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
            Math.random() * 10 + "s";

        const size = 2 + Math.random() * 3;
        particle.style.width = size + "px";
        particle.style.height = size + "px";

        particleContainer.appendChild(particle);
    }
}

// LOAD GANG PHOTOS

async function loadPhotos() {
    try {
        const response = await fetch("/api/gang-photos");

        if (!response.ok) {
            throw new Error("Unable to load gang photos.");
        }

        const data = await response.json();

        photos = data.map(photo => {
            if (typeof photo === "string") {
                return {
                    name: photo.split("/").pop(),
                    url: photo
                };
            }

            return photo;
        });

        if (photos.length === 0) {
            showEmptyGallery();
            return;
        }

        createGallery();

    } catch (error) {
        console.error("Gang Gallery Error:", error);
        showEmptyGallery();
    }
}

// EMPTY GALLERY

function showEmptyGallery() {
    stage.style.display = "none";
    controls.style.display = "none";
    emptyGallery.hidden = false;
}

// CREATE 3D GALLERY

function createGallery() {
    carousel.innerHTML = "";

    stage.style.display = "flex";
    controls.style.display = "flex";
    emptyGallery.hidden = true;

    photos.forEach((photo, index) => {

        const card = document.createElement("div");
        card.className = "gallery-photo";

        const image = document.createElement("img");
        image.src = photo.url;
        image.alt = photo.name || "Gang Memory";
        image.loading = "lazy";

        card.appendChild(image);

        card.addEventListener("click", () => {
            if (Math.abs(lastX - startX) > 5) return;
            openViewer(index);
        });

        carousel.appendChild(card);
    });

    updateRadius();
    arrangePhotos();
    startAutoRotation();
}

// RESPONSIVE 3D RADIUS

function updateRadius() {
    if (photos.length <= 2) {
        radius = 0;
        return;
    }

    const width = window.innerWidth;

    if (width <= 480) {
        radius = 190;
    } else if (width <= 768) {
        radius = 260;
    } else {
        radius = 350;
    }
}

// ARRANGE PHOTOS IN 3D CIRCLE

function arrangePhotos() {
    const cards = carousel.querySelectorAll(".gallery-photo");
    const count = cards.length;

    if (count === 0) return;

    const angle = 360 / count;

    cards.forEach((card, index) => {

        const cardAngle = angle * index + rotation;

        card.style.transform =
            `rotateY(${cardAngle}deg) translateZ(${radius}px)`;

    });

    carousel.style.transform = "rotateY(0deg)";
}

// ROTATION CONTROLS

function rotateNext() {
    rotation -= 360 / photos.length;
    currentIndex = (currentIndex + 1) % photos.length;
    arrangePhotos();
}

function rotatePrevious() {
    rotation += 360 / photos.length;
    currentIndex =
        (currentIndex - 1 + photos.length) % photos.length;
    arrangePhotos();
}

nextButton.addEventListener("click", () => {
    stopAutoRotation();
    rotateNext();
    startAutoRotation();
});

previousButton.addEventListener("click", () => {
    stopAutoRotation();
    rotatePrevious();
    startAutoRotation();
});

// AUTOMATIC ROTATION

function startAutoRotation() {
    stopAutoRotation();

    if (photos.length > 2) {
        autoRotate = setInterval(() => {
            rotateNext();
        }, 4500);
    }
}

function stopAutoRotation() {
    clearInterval(autoRotate);
}

// MOUSE AND MOBILE DRAG

stage.addEventListener("pointerdown", event => {
    if (event.target.closest(".gallery-photo")) {
        isDragging = true;
        startX = event.clientX;
        lastX = event.clientX;

        stopAutoRotation();

        stage.setPointerCapture(event.pointerId);
    }
});

stage.addEventListener("pointermove", event => {
    if (!isDragging) return;

    const difference = event.clientX - lastX;

    if (Math.abs(difference) > 1) {
        rotation += difference * 0.45;
        arrangePhotos();
    }

    lastX = event.clientX;
});

function stopDragging() {
    if (!isDragging) return;

    isDragging = false;
    startAutoRotation();
}

stage.addEventListener("pointerup", stopDragging);
stage.addEventListener("pointercancel", stopDragging);
stage.addEventListener("lostpointercapture", stopDragging);

// FULLSCREEN VIEWER

function openViewer(index) {
    viewerIndex = index;
    updateViewer();

    viewer.classList.add("active");
    document.body.style.overflow = "hidden";
    stopAutoRotation();
}

function updateViewer() {
    const photo = photos[viewerIndex];

    viewerImage.src = photo.url;
    viewerCaption.textContent = photo.name || "A Beautiful Gang Memory";
}

function closeViewer() {
    viewer.classList.remove("active");
    document.body.style.overflow = "";
    startAutoRotation();
}

viewerClose.addEventListener("click", closeViewer);

viewer.addEventListener("click", event => {
    if (event.target === viewer) {
        closeViewer();
    }
});

viewerNext.addEventListener("click", () => {
    viewerIndex = (viewerIndex + 1) % photos.length;
    updateViewer();
});

viewerPrevious.addEventListener("click", () => {
    viewerIndex =
        (viewerIndex - 1 + photos.length) % photos.length;
    updateViewer();
});

// KEYBOARD CONTROLS

document.addEventListener("keydown", event => {

    if (viewer.classList.contains("active")) {

        if (event.key === "Escape") closeViewer();

        if (event.key === "ArrowRight") {
            viewerNext.click();
        }

        if (event.key === "ArrowLeft") {
            viewerPrevious.click();
        }

    } else {

        if (event.key === "ArrowRight") {
            stopAutoRotation();
            rotateNext();
            startAutoRotation();
        }

        if (event.key === "ArrowLeft") {
            stopAutoRotation();
            rotatePrevious();
            startAutoRotation();
        }
    }
});

// RESPONSIVE RESIZE

window.addEventListener("resize", () => {
    updateRadius();
    arrangePhotos();
});

// INITIALIZE

loadPhotos();

console.log("✨ TIMELESS – Premium Gang Gallery Ready ✨");

});