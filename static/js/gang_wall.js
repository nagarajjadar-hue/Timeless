/* ==========================================
   TIMELESS - GANG MEMORY WALL
   PHOTO GALLERY & LIGHTBOX
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    const photoWall = document.getElementById("photoWall");
    const emptyState = document.getElementById("emptyState");

    const lightbox = document.getElementById("lightbox");
    const lightboxImage = document.getElementById("lightboxImage");

    const closeLightbox = document.getElementById("closeLightbox");
    const previousPhoto = document.getElementById("previousPhoto");
    const nextPhoto = document.getElementById("nextPhoto");

    const photoCounter = document.getElementById("photoCounter");

    let photos = [];
    let currentIndex = 0;
    let touchStartX = 0;

    /* =====================================
       LOAD GANG PHOTOS
    ===================================== */

    async function loadPhotos() {

        try {

            const response = await fetch("/api/gang-photos");

            if (!response.ok) {
                throw new Error("Unable to load gang photos");
            }

            const data = await response.json();

            photos = data.map(photo => {

                if (typeof photo === "string") {
                    return photo;
                }

                return photo.url;

            }).filter(Boolean);

            renderPhotos();

        } catch (error) {

            console.error("Gang Photo Wall Error:", error);

            showEmptyState();

        }

    }

    /* =====================================
       SHOW EMPTY STATE
    ===================================== */

    function showEmptyState() {

        photoWall.innerHTML = "";

        photoWall.appendChild(emptyState);

        emptyState.classList.add("show");

    }

    /* =====================================
       DISPLAY PHOTOS
    ===================================== */

    function renderPhotos() {

        photoWall.innerHTML = "";

        if (!photos.length) {

            showEmptyState();

            return;

        }

        emptyState.classList.remove("show");

        photos.forEach((photo, index) => {

            const card = document.createElement("div");

            card.className = "wall-card";

            card.style.animationDelay = `${Math.min(index * 0.07, 0.7)}s`;

            const image = document.createElement("img");

            image.src = photo;

            image.alt = `Gang memory ${index + 1}`;

            image.loading = "lazy";

            image.addEventListener("error", () => {
                card.remove();
            });

            card.appendChild(image);

            card.addEventListener("click", () => {
                openLightbox(index);
            });

            photoWall.appendChild(card);

        });

    }

    /* =====================================
       OPEN LIGHTBOX
    ===================================== */

    function openLightbox(index) {

        if (!photos.length) return;

        currentIndex = index;

        updateLightbox();

        lightbox.classList.add("active");

        document.body.style.overflow = "hidden";

    }

    /* =====================================
       UPDATE LIGHTBOX
    ===================================== */

    function updateLightbox() {

        if (!photos.length) return;

        lightboxImage.src = photos[currentIndex];

        lightboxImage.alt = `Gang memory ${currentIndex + 1}`;

        photoCounter.textContent =
            `${String(currentIndex + 1).padStart(2, "0")} / ${String(photos.length).padStart(2, "0")}`;

    }

    /* =====================================
       CLOSE LIGHTBOX
    ===================================== */

    function closeViewer() {

        lightbox.classList.remove("active");

        document.body.style.overflow = "";

        lightboxImage.src = "";

    }

    /* =====================================
       NEXT PHOTO
    ===================================== */

    function showNextPhoto() {

        if (!photos.length) return;

        currentIndex = (currentIndex + 1) % photos.length;

        updateLightbox();

    }

    /* =====================================
       PREVIOUS PHOTO
    ===================================== */

    function showPreviousPhoto() {

        if (!photos.length) return;

        currentIndex =
            (currentIndex - 1 + photos.length) % photos.length;

        updateLightbox();

    }

    /* =====================================
       BUTTON EVENTS
    ===================================== */

    closeLightbox.addEventListener("click", closeViewer);

    nextPhoto.addEventListener("click", showNextPhoto);

    previousPhoto.addEventListener("click", showPreviousPhoto);

    /* Close when clicking outside image */

    lightbox.addEventListener("click", (event) => {

        if (event.target === lightbox) {
            closeViewer();
        }

    });

    /* =====================================
       KEYBOARD CONTROLS
    ===================================== */

    document.addEventListener("keydown", (event) => {

        if (!lightbox.classList.contains("active")) return;

        if (event.key === "Escape") {
            closeViewer();
        }

        if (event.key === "ArrowRight") {
            showNextPhoto();
        }

        if (event.key === "ArrowLeft") {
            showPreviousPhoto();
        }

    });

    /* =====================================
       MOBILE TOUCH SWIPE
    ===================================== */

    lightbox.addEventListener("touchstart", (event) => {

        touchStartX = event.changedTouches[0].screenX;

    }, { passive: true });

    lightbox.addEventListener("touchend", (event) => {

        const touchEndX = event.changedTouches[0].screenX;

        const difference = touchEndX - touchStartX;

        if (Math.abs(difference) < 50) return;

        if (difference < 0) {
            showNextPhoto();
        } else {
            showPreviousPhoto();
        }

    }, { passive: true });

    /* =====================================
       BACKGROUND PARTICLES
    ===================================== */

    function createParticles() {

        const container = document.getElementById("particles");

        if (!container) return;

        for (let i = 0; i < 35; i++) {

            const particle = document.createElement("span");

            particle.className = "particle";

            particle.style.left = `${Math.random() * 100}%`;

            particle.style.top = `${Math.random() * 100}%`;

            particle.style.animationDuration =
                `${8 + Math.random() * 12}s`;

            particle.style.animationDelay =
                `${Math.random() * 8}s`;

            container.appendChild(particle);

        }

    }

    /* =====================================
       INITIALIZE
    ===================================== */

    createParticles();

    loadPhotos();

});