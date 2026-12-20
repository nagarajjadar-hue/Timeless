document.addEventListener("DOMContentLoaded", () => {

    const photo = document.getElementById("spotlightPhoto");
    const placeholder = document.getElementById("spotlightPlaceholder");
    const caption = document.getElementById("spotlightCaption");
    const counter = document.getElementById("spotlightCounter");

    const enterButton = document.getElementById("enterSpotlight");
    const previousButton = document.getElementById("previousSpotlight");
    const nextButton = document.getElementById("nextSpotlight");
    const playButton = document.getElementById("playSpotlight");
    const fullscreenButton = document.getElementById("fullscreenButton");

    const progressFill = document.getElementById("spotlightProgressFill");
    const progressText = document.getElementById("spotlightProgressText");
    const stage = document.getElementById("spotlightStage");

    const particleContainer = document.getElementById("spotlightParticles");

    const STORAGE_KEY = "timeless_spotlight_previous_photos";
    const MOVIE_INTERVAL = 4500;

    let photos = [];
    let currentIndex = 0;
    let timer = null;
    let isPlaying = false;

    // BACKGROUND PARTICLES

    for (let i = 0; i < 40; i++) {

        const particle = document.createElement("span");

        particle.className = "spotlight-particle";
        particle.style.left = Math.random() * 100 + "%";
        particle.style.animationDuration = (8 + Math.random() * 12) + "s";
        particle.style.animationDelay = Math.random() * 10 + "s";

        particleContainer.appendChild(particle);
    }

    // RANDOMIZE ARRAY

    function shuffleArray(array) {

        const shuffled = [...array];

        for (let i = shuffled.length - 1; i > 0; i--) {

            const j = Math.floor(Math.random() * (i + 1));

            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }

        return shuffled;
    }

    // SELECT 12–15 PHOTOS AND AVOID PREVIOUS ENTRY

    function selectPhotos(allPhotos) {

        if (allPhotos.length <= 15) {
            return shuffleArray(allPhotos);
        }

        let previousPhotos = [];

        try {
            previousPhotos = JSON.parse(
                localStorage.getItem(STORAGE_KEY) || "[]"
            );
        } catch (error) {
            previousPhotos = [];
        }

        const previousSet = new Set(previousPhotos);

        const freshPhotos = allPhotos.filter(
            url => !previousSet.has(url)
        );

        const shuffledFresh = shuffleArray(freshPhotos);
        const shuffledAll = shuffleArray(allPhotos);

        const selectedCount = Math.min(
            allPhotos.length,
            12 + Math.floor(Math.random() * 4)
        );

        let selected = shuffledFresh.slice(0, selectedCount);

        if (selected.length < selectedCount) {

            const remaining = shuffledAll.filter(
                url => !selected.includes(url)
            );

            selected = selected.concat(
                remaining.slice(0, selectedCount - selected.length)
            );
        }

        try {
            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(selected)
            );
        } catch (error) {
            console.warn("Unable to save previous photo selection.");
        }

        return shuffleArray(selected);
    }

    // LOAD PHOTOS

    async function loadPhotos() {

        try {

            const response = await fetch("/api/deepika-photos");

            if (!response.ok) {
                throw new Error("Photo API failed.");
            }

            const data = await response.json();

            const allPhotos = data
                .filter(item => item && item.url)
                .map(item => item.url);

            if (allPhotos.length === 0) {
                showEmptyState();
                return;
            }

            photos = selectPhotos(allPhotos);

            currentIndex = 0;

            displayPhoto();

            previousButton.disabled = false;
            nextButton.disabled = false;
            playButton.disabled = false;

        } catch (error) {

            console.error("Golden Spotlight Error:", error);

            showEmptyState(
                "Unable to load memories. Please refresh the page."
            );
        }
    }

    // DISPLAY PHOTO

    function displayPhoto() {

        if (photos.length === 0) return;

        const imageUrl = photos[currentIndex];

        photo.classList.remove("visible");
        caption.classList.remove("visible");

        const image = new Image();

        image.onload = () => {

            photo.src = imageUrl;

            placeholder.style.display = "none";
            photo.style.display = "block";

            requestAnimationFrame(() => {
                photo.classList.add("visible");

                setTimeout(() => {
                    caption.classList.add("visible");
                }, 350);
            });
        };

        image.onerror = () => {

            console.error("Image failed:", imageUrl);

            photos.splice(currentIndex, 1);

            if (photos.length === 0) {
                showEmptyState("No available photos could be loaded.");
                return;
            }

            if (currentIndex >= photos.length) {
                currentIndex = 0;
            }

            displayPhoto();
        };

        image.src = imageUrl;

        caption.textContent = getCaption(currentIndex);

        counter.textContent =
            String(currentIndex + 1).padStart(2, "0") +
            " / " +
            String(photos.length).padStart(2, "0");

        updateProgress();
    }

    // CAPTIONS

    function getCaption(index) {

        const captions = [
            "A beautiful moment to remember",
            "Let this memory shine forever",
            "A little moment, a lasting memory",
            "Every picture has a story",
            "A special moment in time",
            "Some memories never fade",
            "Happiness captured in a frame",
            "A moment worth keeping",
            "The beauty of simple memories",
            "A golden memory to treasure",
            "Little moments make life beautiful",
            "A timeless memory"
        ];

        return captions[index % captions.length];
    }

    // EMPTY STATE

    function showEmptyState(message) {

        stopMovie();

        photos = [];

        photo.style.display = "none";
        photo.classList.remove("visible");

        caption.classList.remove("visible");

        placeholder.style.display = "block";

        const heading = placeholder.querySelector("h2");
        const paragraph = placeholder.querySelector("p");

        if (heading) {
            heading.textContent = "Waiting for a Beautiful Memory";
        }

        if (paragraph) {
            paragraph.textContent = message ||
                "Add photos to Deepika's photo folder and let every memory shine.";
        }

        counter.textContent = "00 / 00";

        progressFill.style.width = "0%";
        progressText.textContent = "0%";

        previousButton.disabled = true;
        nextButton.disabled = true;
        playButton.disabled = true;
    }

    // NEXT PHOTO

    function nextPhoto() {

        if (photos.length === 0) return;

        currentIndex = (currentIndex + 1) % photos.length;

        displayPhoto();
    }

    // PREVIOUS PHOTO

    function previousPhoto() {

        if (photos.length === 0) return;

        currentIndex =
            (currentIndex - 1 + photos.length) % photos.length;

        displayPhoto();
    }

    // PROGRESS

    function updateProgress() {

        if (photos.length === 0) return;

        const percentage =
            ((currentIndex + 1) / photos.length) * 100;

        progressFill.style.width = percentage + "%";
        progressText.textContent = Math.round(percentage) + "%";
    }

    // PLAY

    function playMovie() {

        if (photos.length === 0) return;

        stopMovie();

        isPlaying = true;
        playButton.textContent = "❚❚ Pause";

        timer = setInterval(() => {
            nextPhoto();
        }, MOVIE_INTERVAL);
    }

    // PAUSE

    function stopMovie() {

        if (timer) {
            clearInterval(timer);
            timer = null;
        }

        isPlaying = false;
        playButton.textContent = "▶ Play";
    }

    // ENTER SPOTLIGHT

    enterButton.addEventListener("click", () => {

        stage.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

        if (photos.length > 0) {
            playMovie();
        }
    });

    // NEXT BUTTON

    nextButton.addEventListener("click", () => {

        stopMovie();
        nextPhoto();
    });

    // PREVIOUS BUTTON

    previousButton.addEventListener("click", () => {

        stopMovie();
        previousPhoto();
    });

    // PLAY / PAUSE BUTTON

    playButton.addEventListener("click", () => {

        if (isPlaying) {
            stopMovie();
        } else {
            playMovie();
        }
    });

    // FULLSCREEN

    fullscreenButton.addEventListener("click", async () => {

        try {

            if (!document.fullscreenElement) {

                await stage.requestFullscreen();

            } else {

                await document.exitFullscreen();

            }

        } catch (error) {

            console.error("Fullscreen error:", error);

        }
    });

    // KEYBOARD CONTROLS

    document.addEventListener("keydown", event => {

        if (event.key === "ArrowRight") {
            stopMovie();
            nextPhoto();
        }

        if (event.key === "ArrowLeft") {
            stopMovie();
            previousPhoto();
        }

        if (event.code === "Space") {

            if (
                document.activeElement.tagName === "BUTTON" ||
                document.activeElement.tagName === "INPUT"
            ) {
                return;
            }

            event.preventDefault();

            if (isPlaying) {
                stopMovie();
            } else {
                playMovie();
            }
        }

        if (event.key === "Escape" && document.fullscreenElement) {
            document.exitFullscreen();
        }
    });

    // INITIAL STATE

    previousButton.disabled = true;
    nextButton.disabled = true;
    playButton.disabled = true;

    // START

    loadPhotos();

});