document.addEventListener("DOMContentLoaded", () => {

const cube = document.getElementById("memoryCube");
const scene = document.getElementById("cubeScene");
const emptyCube = document.getElementById("emptyCube");
const pauseButton = document.getElementById("pauseButton");

const viewer = document.getElementById("photoViewer");
const viewerImage = document.getElementById("viewerImage");
const viewerCaption = document.getElementById("viewerCaption");
const viewerClose = document.getElementById("viewerClose");

const leftButton = document.getElementById("rotateLeft");
const rightButton = document.getElementById("rotateRight");

const faces = ["front", "back", "right", "left", "top", "bottom"];

let photos = [];
let currentX = -18;
let currentY = 25;

let isPaused = false;
let isDragging = false;

let startX = 0;
let startY = 0;
let lastX = 0;
let lastY = 0;

let autoRotation;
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
            showEmptyState();
            return;
        }

        fillCube();
        startRotation();

    } catch (error) {

        console.error("Gang Cube Error:", error);
        showEmptyState();

    }
}

// EMPTY STATE

function showEmptyState() {

    scene.style.display = "none";
    document.querySelector(".cube-controls").style.display = "none";

    emptyCube.hidden = false;

}

// FILL SIX CUBE FACES

function fillCube() {

    faces.forEach((faceName, index) => {

        const face = cube.querySelector("." + faceName);

        face.innerHTML = "";

        const photoIndex = index % photos.length;
        const photo = photos[photoIndex];

        const image = document.createElement("img");

        image.src = photo.url;
        image.alt = photo.name || "Gang Memory";
        image.loading = "lazy";

        image.addEventListener("click", () => {
            openViewer(photoIndex);
        });

        face.appendChild(image);

    });

    updateCube();

}

// UPDATE ROTATION

function updateCube() {

    cube.style.transform =
        `rotateX(${currentX}deg) rotateY(${currentY}deg)`;

}

// AUTOMATIC ROTATION

function startRotation() {

    stopRotation();

    if (isPaused) return;

    autoRotation = setInterval(() => {

        currentY += 0.35;
        updateCube();

    }, 30);

}

function stopRotation() {

    clearInterval(autoRotation);

}

// PAUSE / RESUME

pauseButton.addEventListener("click", () => {

    isPaused = !isPaused;

    if (isPaused) {

        stopRotation();
        pauseButton.textContent = "RESUME ROTATION";

    } else {

        startRotation();
        pauseButton.textContent = "PAUSE ROTATION";

    }

});

// MANUAL ROTATION

leftButton.addEventListener("click", () => {

    stopRotation();

    currentY -= 45;
    updateCube();

    if (!isPaused) startRotation();

});

rightButton.addEventListener("click", () => {

    stopRotation();

    currentY += 45;
    updateCube();

    if (!isPaused) startRotation();

});

// MOUSE AND MOBILE DRAG

scene.addEventListener("pointerdown", event => {

    isDragging = true;

    startX = event.clientX;
    startY = event.clientY;

    lastX = event.clientX;
    lastY = event.clientY;

    stopRotation();

    scene.setPointerCapture(event.pointerId);

});

scene.addEventListener("pointermove", event => {

    if (!isDragging) return;

    const moveX = event.clientX - lastX;
    const moveY = event.clientY - lastY;

    currentY += moveX * 0.7;
    currentX -= moveY * 0.7;

    currentX = Math.max(-85, Math.min(85, currentX));

    updateCube();

    lastX = event.clientX;
    lastY = event.clientY;

});

function stopDragging() {

    if (!isDragging) return;

    isDragging = false;

    if (!isPaused) {
        startRotation();
    }

}

scene.addEventListener("pointerup", stopDragging);
scene.addEventListener("pointercancel", stopDragging);
scene.addEventListener("lostpointercapture", stopDragging);

// FULLSCREEN PHOTO VIEWER

function openViewer(index) {

    viewerIndex = index;

    updateViewer();

    viewer.classList.add("active");
    document.body.style.overflow = "hidden";

    stopRotation();

}

function updateViewer() {

    const photo = photos[viewerIndex];

    viewerImage.src = photo.url;
    viewerCaption.textContent =
        photo.name || "A Beautiful Gang Memory";

}

function closeViewer() {

    viewer.classList.remove("active");
    document.body.style.overflow = "";

    if (!isPaused) {
        startRotation();
    }

}

viewerClose.addEventListener("click", closeViewer);

viewer.addEventListener("click", event => {

    if (event.target === viewer) {
        closeViewer();
    }

});

// KEYBOARD CONTROLS

document.addEventListener("keydown", event => {

    if (viewer.classList.contains("active")) {

        if (event.key === "Escape") {
            closeViewer();
        }

        return;

    }

    if (event.key === "ArrowLeft") {

        currentY -= 20;
        updateCube();

    }

    if (event.key === "ArrowRight") {

        currentY += 20;
        updateCube();

    }

});

// INITIALIZE

loadPhotos();

console.log("✨ TIMELESS – 3D Gang Memory Cube Ready ✨");

});