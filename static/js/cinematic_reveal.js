document.addEventListener("DOMContentLoaded", () => {

    const particles = document.getElementById("particles");
    const beginButton = document.getElementById("beginButton");
    const gallerySection = document.getElementById("gallerySection");
    const photoStage = document.getElementById("photoStage");
    const photoCounter = document.getElementById("photoCounter");
    const previousButton = document.getElementById("previousButton");
    const nextButton = document.getElementById("nextButton");

    let photos = [];
    let currentIndex = 0;
    let experienceStarted = false;

    // FLOATING PARTICLES

    for (let i = 0; i < 45; i++) {
        const particle = document.createElement("span");
        particle.className = "particle";

        particle.style.left = Math.random() * 100 + "%";
        particle.style.animationDuration = (7 + Math.random() * 12) + "s";
        particle.style.animationDelay = (Math.random() * 10) + "s";
        particle.style.opacity = Math.random();

        const size = (2 + Math.random() * 3) + "px";
        particle.style.width = size;
        particle.style.height = size;

        particles.appendChild(particle);
    }

    // LOAD ALL DEEPIKA PHOTOS

    async function loadPhotos() {
        try {
            const response = await fetch("/api/deepika-photos");

            if (!response.ok) {
                throw new Error("Unable to load photos");
            }

            const data = await response.json();

            photos = data.filter(photo => photo && photo.url);

            if (photos.length > 0) {
                currentIndex = 0;
                showPhoto();
            } else {
                showEmptyState();
            }

        } catch (error) {
            console.error("Photo loading error:", error);
            showEmptyState();
        }
    }

    // EMPTY PHOTO PLACEHOLDER

    function showEmptyState() {
        photoStage.innerHTML = `
            <div class="photo-frame">
                <div class="photo-placeholder">
                    <span class="placeholder-icon">✧</span>
                    <h2>Your Memories Will Shine Here</h2>
                    <p>Add photos to static/images/deepika/</p>
                </div>
            </div>
        `;

        photoCounter.textContent = "0 / 0";
        previousButton.disabled = true;
        nextButton.disabled = true;
    }

    // DISPLAY PHOTO

    function showPhoto() {
        if (!photos.length) {
            showEmptyState();
            return;
        }

        const photo = photos[currentIndex];

        photoStage.innerHTML = `
            <div class="photo-frame" id="activePhotoFrame">
                <img src="${escapeHTML(photo.url)}"
                     alt="Deepika Memory"
                     draggable="false">
            </div>
        `;

        photoCounter.textContent =
            `${currentIndex + 1} / ${photos.length}`;

        previousButton.disabled = photos.length <= 1;
        nextButton.disabled = photos.length <= 1;

        const image = photoStage.querySelector("img");

        image.addEventListener("error", () => {
            image.alt = "Unable to display this photo";
        });
    }

    // SAFE HTML TEXT

    function escapeHTML(value) {
        return String(value).replace(/[&<>"']/g, character => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        })[character]);
    }

    // NEXT PHOTO

    function nextPhoto() {
        if (!photos.length) return;

        currentIndex = (currentIndex + 1) % photos.length;
        showPhoto();
    }

    // PREVIOUS PHOTO

    function previousPhoto() {
        if (!photos.length) return;

        currentIndex =
            (currentIndex - 1 + photos.length) % photos.length;

        showPhoto();
    }

    // START EXPERIENCE

    beginButton.addEventListener("click", () => {
        if (experienceStarted) {
            gallerySection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
            return;
        }

        experienceStarted = true;

        beginButton.innerHTML = "EXPERIENCE STARTED ✦";

        gallerySection.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

        loadPhotos();
    });

    // PHOTO CONTROLS

    nextButton.addEventListener("click", nextPhoto);
    previousButton.addEventListener("click", previousPhoto);

    // KEYBOARD NAVIGATION

    document.addEventListener("keydown", event => {
        if (!experienceStarted) return;

        if (event.key === "ArrowRight") {
            nextPhoto();
        }

        if (event.key === "ArrowLeft") {
            previousPhoto();
        }
    });

    // INITIAL STATE

    showEmptyState();

});