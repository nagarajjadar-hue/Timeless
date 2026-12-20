document.addEventListener("DOMContentLoaded", () => {

    const gallery = document.getElementById("photoGallery");
    const emptyGallery = document.getElementById("emptyGallery");

    const viewer = document.getElementById("photoViewer");
    const viewerImage = document.getElementById("viewerImage");

    const closeViewer = document.getElementById("closeViewer");
    const previousButton = document.getElementById("previousPhoto");
    const nextButton = document.getElementById("nextPhoto");

    const caption = document.getElementById("viewerCaption");

    let photos = [];
    let currentIndex = 0;

    const STORAGE_KEY = "timeless_deepika_gallery_last_photo";

    // GOLDEN PARTICLES

    const particleContainer = document.getElementById("particles");

    if (particleContainer) {

        for (let i = 0; i < 40; i++) {

            const particle = document.createElement("span");

            particle.className = "particle";

            particle.style.left = Math.random() * 100 + "%";
            particle.style.bottom = "-10px";

            const size = 2 + Math.random() * 3;

            particle.style.width = size + "px";
            particle.style.height = size + "px";

            particle.style.animationDuration =
                (8 + Math.random() * 12) + "s";

            particle.style.animationDelay =
                (Math.random() * 10) + "s";

            particleContainer.appendChild(particle);
        }
    }

    // RANDOM PHOTO SELECTION

    function selectRandomPhoto(list) {

        if (list.length === 1) {
            return 0;
        }

        const previousPhoto = localStorage.getItem(STORAGE_KEY);

        let availablePhotos = list
            .map((photo, index) => index)
            .filter(index => list[index] !== previousPhoto);

        if (availablePhotos.length === 0) {
            availablePhotos = list.map((photo, index) => index);
        }

        const randomPosition = Math.floor(
            Math.random() * availablePhotos.length
        );

        return availablePhotos[randomPosition];
    }

    // LOAD PHOTOS

    async function loadPhotos() {

        try {

            const response = await fetch("/api/deepika-photos");

            if (!response.ok) {
                throw new Error("Photo API unavailable");
            }

            const allPhotos = await response.json();

            if (!Array.isArray(allPhotos) || allPhotos.length === 0) {
                showEmptyGallery();
                return;
            }

            // Check which files are valid images.
            const validPhotos = await Promise.all(
                allPhotos.map(photo => {

                    return new Promise(resolve => {

                        const testImage = new Image();

                        testImage.onload = () => resolve(photo);

                        testImage.onerror = () => resolve(null);

                        testImage.src = photo;

                    });

                })
            );

            photos = validPhotos.filter(photo => photo !== null);

            if (photos.length === 0) {
                showEmptyGallery();
                return;
            }

            emptyGallery.hidden = true;

            // Select one random photo.
            currentIndex = selectRandomPhoto(photos);

            const selectedPhoto = photos[currentIndex];

            localStorage.setItem(STORAGE_KEY, selectedPhoto);

            createPhotoCard(selectedPhoto);

            gallery.style.display = "flex";

        } catch (error) {

            console.error("Gallery error:", error);

            showEmptyGallery();

            emptyGallery.querySelector("h3").textContent =
                "GALLERY IS TEMPORARILY UNAVAILABLE";

            emptyGallery.querySelector("p").textContent =
                "Please refresh the page and try again.";

        }
    }

    // EMPTY GALLERY

    function showEmptyGallery() {

        gallery.innerHTML = "";
        gallery.style.display = "none";

        emptyGallery.hidden = false;
    }

    // CREATE ONE CENTERED CARD

    function createPhotoCard(photo) {

        gallery.innerHTML = "";

        const card = document.createElement("div");

        card.className = "photo-card";

        const image = document.createElement("img");

        image.src = photo;

        image.alt = "Deepika's beautiful memory";

        image.loading = "eager";

        image.addEventListener("error", () => {
            showEmptyGallery();
        });

        card.appendChild(image);

        card.addEventListener("click", () => {
            openViewer(currentIndex);
        });

        gallery.appendChild(card);

    }

    // OPEN VIEWER

    function openViewer(index) {

        if (!photos.length) return;

        currentIndex = index;

        updateViewer();

        viewer.classList.add("active");

        document.body.style.overflow = "hidden";
    }

    // UPDATE VIEWER

    function updateViewer() {

        viewerImage.src = photos[currentIndex];

        caption.textContent =
            "A BEAUTIFUL MEMORY  ✦  " +
            (currentIndex + 1) + " / " + photos.length;

    }

    // CLOSE VIEWER

    function closePhotoViewer() {

        viewer.classList.remove("active");

        viewerImage.src = "";

        document.body.style.overflow = "";
    }

    // PREVIOUS PHOTO

    function showPreviousPhoto() {

        if (!photos.length) return;

        currentIndex =
            (currentIndex - 1 + photos.length) % photos.length;

        updateViewer();
    }

    // NEXT PHOTO

    function showNextPhoto() {

        if (!photos.length) return;

        currentIndex =
            (currentIndex + 1) % photos.length;

        updateViewer();
    }

    // BUTTON EVENTS

    closeViewer.addEventListener("click", closePhotoViewer);

    previousButton.addEventListener("click", showPreviousPhoto);

    nextButton.addEventListener("click", showNextPhoto);

    // OUTSIDE CLICK

    viewer.addEventListener("click", event => {

        if (event.target === viewer) {
            closePhotoViewer();
        }

    });

    // KEYBOARD CONTROLS

    document.addEventListener("keydown", event => {

        if (!viewer.classList.contains("active")) return;

        if (event.key === "Escape") {
            closePhotoViewer();
        }

        if (event.key === "ArrowLeft") {
            showPreviousPhoto();
        }

        if (event.key === "ArrowRight") {
            showNextPhoto();
        }

    });

    // START

    loadPhotos();

    console.log("TIMELESS - Random Centered Photo Gallery Ready");

});