document.addEventListener("DOMContentLoaded", () => {

const memorySky = document.getElementById("memorySky");
const emptyState = document.getElementById("floatingEmpty");
const instruction = document.getElementById("floatingInstruction");
const counter = document.getElementById("memoryCount");

const viewer = document.getElementById("photoViewer");
const viewerImage = document.getElementById("viewerImage");
const closeViewer = document.getElementById("closeViewer");

let photos = [];

/* ----------------------------------
   FLOATING GOLD PARTICLES
---------------------------------- */

const particleContainer = document.getElementById("particles");

if (particleContainer) {

    for (let i = 0; i < 45; i++) {

        const particle = document.createElement("span");

        particle.className = "particle";

        particle.style.left = Math.random() * 100 + "%";
        particle.style.top = Math.random() * 100 + "%";

        const size = 2 + Math.random() * 3;

        particle.style.width = size + "px";
        particle.style.height = size + "px";

        particle.style.animationDuration =
            (7 + Math.random() * 12) + "s";

        particle.style.animationDelay =
            (Math.random() * 8) + "s";

        particleContainer.appendChild(particle);
    }
}

/* ----------------------------------
   LOAD DEEPIKA PHOTOS
---------------------------------- */

async function loadMemories() {

    try {

        const response = await fetch("/api/deepika-photos", {
            cache: "no-store"
        });

        if (!response.ok) {
            throw new Error("Unable to load memories.");
        }

        const data = await response.json();

        photos = Array.isArray(data) ? data : [];

        if (photos.length === 0) {
            showEmptyState();
            return;
        }

        showMemories();
        createFloatingMemories();

    } catch (error) {

        console.error("TIMELESS Floating Memories:", error);

        showEmptyState();
    }
}

/* ----------------------------------
   EMPTY STATE
---------------------------------- */

function showEmptyState() {

    emptyState.hidden = false;
    instruction.hidden = true;
    counter.hidden = true;

}

function showMemories() {

    emptyState.hidden = true;
    instruction.hidden = false;
    counter.hidden = false;

}

/* ----------------------------------
   CREATE FLOATING MEMORY CARDS
---------------------------------- */

function createFloatingMemories() {

    memorySky.querySelectorAll(".memory-card").forEach(card => {
        card.remove();
    });

    const width = memorySky.clientWidth;
    const height = memorySky.clientHeight;

    const mobile = window.innerWidth <= 700;

    const cardWidth = mobile ? 105 : 145;
    const cardHeight = mobile ? 145 : 190;

    const columns = mobile ? 3 : 4;
    const rows = Math.ceil(photos.length / columns);

    photos.forEach((photo, index) => {

        const card = document.createElement("div");

        card.className = "memory-card";

        const image = document.createElement("img");

        image.src = photo.url || photo;
        image.alt = "Deepika's beautiful memory";
        image.loading = "lazy";
        image.draggable = false;

        image.addEventListener("error", () => {
            card.remove();
        });

        card.appendChild(image);

        const column = index % columns;
        const row = Math.floor(index / columns);

        const usableWidth = Math.max(0, width - cardWidth - 30);
        const usableHeight = Math.max(0, height - cardHeight - 30);

        const cellWidth = usableWidth / columns;
        const cellHeight = usableHeight / Math.max(rows, 1);

        const left = 15 + column * cellWidth +
            Math.random() * Math.min(25, cellWidth * 0.25);

        const top = 15 + row * cellHeight +
            Math.random() * Math.min(25, cellHeight * 0.25);

        card.style.left = Math.min(left, width - cardWidth - 10) + "px";
        card.style.top = Math.min(top, height - cardHeight - 10) + "px";

        card.style.setProperty(
            "--duration",
            (6 + Math.random() * 5) + "s"
        );

        card.style.setProperty(
            "--delay",
            (-Math.random() * 8) + "s"
        );

        card.style.setProperty(
            "--tilt",
            (-7 + Math.random() * 14) + "deg"
        );

        card.addEventListener("click", () => {
            openViewer(image.src);
        });

        memorySky.appendChild(card);

    });

    counter.textContent =
        `${photos.length} BEAUTIFUL ${photos.length === 1 ? "MEMORY" : "MEMORIES"} FLOATING HERE`;

}

/* ----------------------------------
   FULLSCREEN PHOTO VIEWER
---------------------------------- */

function openViewer(source) {

    if (!source) return;

    viewerImage.src = source;
    viewer.hidden = false;

    document.body.style.overflow = "hidden";

}

function closePhotoViewer() {

    viewer.hidden = true;
    viewerImage.src = "";

    document.body.style.overflow = "";

}

closeViewer.addEventListener("click", closePhotoViewer);

viewer.addEventListener("click", event => {

    if (event.target === viewer) {
        closePhotoViewer();
    }

});

document.addEventListener("keydown", event => {

    if (event.key === "Escape" && !viewer.hidden) {
        closePhotoViewer();
    }

});

/* ----------------------------------
   RESPONSIVE LAYOUT
---------------------------------- */

let resizeTimer;

window.addEventListener("resize", () => {

    clearTimeout(resizeTimer);

    resizeTimer = setTimeout(() => {

        if (photos.length > 0) {
            createFloatingMemories();
        }

    }, 250);

});

/* ----------------------------------
   START EXPERIENCE
---------------------------------- */

loadMemories();

console.log("✨ TIMELESS – Floating Memories Ready ✨");

});