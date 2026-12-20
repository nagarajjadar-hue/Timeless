document.addEventListener("DOMContentLoaded", () => {

    const cube = document.getElementById("memoryCube");
    const stage = document.querySelector(".cube-stage");
    const controls = document.querySelector(".cube-controls");
    const emptyState = document.getElementById("emptyCube");
    const counter = document.getElementById("cubeCounter");

    const pauseButton = document.getElementById("pauseRotation");
    const leftButton = document.getElementById("rotateLeft");
    const rightButton = document.getElementById("rotateRight");

    const viewer = document.getElementById("cubePhotoViewer");
    const viewerImage = document.getElementById("cubeViewerImage");
    const closeViewer = document.getElementById("closeCubeViewer");

    const faces = Array.from(document.querySelectorAll(".cube-face"));

    let rotationX = -22;
    let rotationY = -35;

    let isDragging = false;
    let isPaused = false;
    let hasDragged = false;

    let startX = 0;
    let startY = 0;
    let previousX = 0;
    let previousY = 0;

    let animationFrame;
    let lastTime = 0;
    let photos = [];

    const ROTATION_SPEED = 0.012;

    const STORAGE_KEY = "timeless_deepika_cube_previous_photos";

    /* PARTICLES */

    const particleContainer = document.getElementById("particles");

    if (particleContainer) {

        for (let i = 0; i < 40; i++) {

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

    /* ROTATION */

    function updateCubeRotation() {

        cube.style.transform =
            `rotateX(${rotationX}deg) rotateY(${rotationY}deg)`;

    }

    function viewerIsOpen() {
        return !viewer.hidden;
    }

    function animateCube(timestamp) {

        if (!lastTime) lastTime = timestamp;

        const delta = Math.min(timestamp - lastTime, 40);

        lastTime = timestamp;

        if (!isPaused && !isDragging && !viewerIsOpen()) {

            rotationY += ROTATION_SPEED * delta;

            updateCubeRotation();

        }

        animationFrame = requestAnimationFrame(animateCube);
    }

    /* RANDOM PHOTO SELECTION */

    function selectNewPhotos(allPhotos) {

        const previousPhotos = JSON.parse(
            localStorage.getItem(STORAGE_KEY) || "[]"
        );

        let availablePhotos = allPhotos.filter(
            photo => !previousPhotos.includes(photo)
        );

        // If not enough new photos remain, allow previous photos.
        if (availablePhotos.length < faces.length) {
            availablePhotos = [...allPhotos];
        }

        // Shuffle photos.
        for (let i = availablePhotos.length - 1; i > 0; i--) {

            const j = Math.floor(Math.random() * (i + 1));

            [availablePhotos[i], availablePhotos[j]] =
                [availablePhotos[j], availablePhotos[i]];

        }

        // Select six unique photos.
        const selectedPhotos = availablePhotos.slice(
            0,
            Math.min(faces.length, allPhotos.length)
        );

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(selectedPhotos)
        );

        return selectedPhotos;
    }

    /* LOAD PHOTOS */

    async function loadPhotos() {

        try {

            const response = await fetch("/api/deepika-photos", {
                cache: "no-store"
            });

            if (!response.ok) {
                throw new Error("Could not load photographs.");
            }

            const data = await response.json();

            const allPhotos = Array.isArray(data)
                ? data.map(photo => photo.url || photo)
                : [];

            photos = allPhotos.filter(photo => typeof photo === "string");

            if (photos.length === 0) {
                showEmptyState();
                return;
            }

            const selectedPhotos = selectNewPhotos(photos);

            showCube();

            populateCube(selectedPhotos);

        } catch (error) {

            console.error("TIMELESS Cube:", error);

            showEmptyState();

        }
    }

    /* EMPTY STATE */

    function showEmptyState() {

        stage.hidden = true;
        controls.hidden = true;
        counter.hidden = true;
        emptyState.hidden = false;

    }

    function showCube() {

        stage.hidden = false;
        controls.hidden = false;
        counter.hidden = false;
        emptyState.hidden = true;

    }

    /* POPULATE CUBE */

    function populateCube(selectedPhotos) {

        faces.forEach((face, index) => {

            face.innerHTML = "";

            face.onclick = null;

            if (!selectedPhotos[index]) {
                return;
            }

            const image = document.createElement("img");

            image.src = selectedPhotos[index];

            image.alt = "Deepika's beautiful memory";

            image.loading = "eager";

            image.draggable = false;

            image.addEventListener("error", () => {
                image.remove();
            });

            face.appendChild(image);

            face.addEventListener("click", function openFacePhoto() {

                if (hasDragged) return;

                openPhoto(image.src);

            });

        });

        counter.textContent =
            `${selectedPhotos.length} UNIQUE MEMORIES SELECTED FOR THIS VISIT`;

    }

    /* PHOTO VIEWER */

    function openPhoto(source) {

        if (!source) return;

        viewerImage.src = source;

        viewer.hidden = false;

        isPaused = true;

        pauseButton.textContent = "RESUME ROTATION";

    }

    function closePhotoViewer() {

        viewer.hidden = true;

        viewerImage.src = "";

        isPaused = false;

        pauseButton.textContent = "PAUSE ROTATION";

    }

    closeViewer.addEventListener("click", closePhotoViewer);

    viewer.addEventListener("click", event => {

        if (event.target === viewer) {
            closePhotoViewer();
        }

    });

    /* DRAG ROTATION */

    stage.addEventListener("pointerdown", event => {

        if (viewerIsOpen()) return;

        isDragging = true;
        hasDragged = false;

        startX = event.clientX;
        startY = event.clientY;

        previousX = event.clientX;
        previousY = event.clientY;

        cube.classList.add("dragging");

        stage.setPointerCapture(event.pointerId);

    });

    stage.addEventListener("pointermove", event => {

        if (!isDragging) return;

        const differenceX = event.clientX - previousX;
        const differenceY = event.clientY - previousY;

        if (
            Math.abs(event.clientX - startX) > 5 ||
            Math.abs(event.clientY - startY) > 5
        ) {
            hasDragged = true;
        }

        rotationY += differenceX * 0.65;
        rotationX -= differenceY * 0.65;

        rotationX = Math.max(-360, Math.min(360, rotationX));

        previousX = event.clientX;
        previousY = event.clientY;

        updateCubeRotation();

    });

    function stopDragging() {

        if (!isDragging) return;

        isDragging = false;

        cube.classList.remove("dragging");

        setTimeout(() => {
            hasDragged = false;
        }, 120);

    }

    stage.addEventListener("pointerup", stopDragging);

    stage.addEventListener("pointercancel", stopDragging);

    stage.addEventListener("lostpointercapture", stopDragging);

    /* MANUAL ROTATION */

    leftButton.addEventListener("click", () => {

        rotationY -= 45;

        updateCubeRotation();

    });

    rightButton.addEventListener("click", () => {

        rotationY += 45;

        updateCubeRotation();

    });

    /* PAUSE */

    pauseButton.addEventListener("click", () => {

        isPaused = !isPaused;

        pauseButton.textContent = isPaused
            ? "RESUME ROTATION"
            : "PAUSE ROTATION";

    });

    /* KEYBOARD */

    document.addEventListener("keydown", event => {

        if (event.key === "Escape" && !viewer.hidden) {

            closePhotoViewer();

            return;

        }

        if (viewerIsOpen()) return;

        if (event.key === "ArrowLeft") {
            rotationY -= 15;
            updateCubeRotation();
        }

        if (event.key === "ArrowRight") {
            rotationY += 15;
            updateCubeRotation();
        }

        if (event.key === "ArrowUp") {
            rotationX -= 15;
            updateCubeRotation();
        }

        if (event.key === "ArrowDown") {
            rotationX += 15;
            updateCubeRotation();
        }

    });

    /* START */

    updateCubeRotation();

    animationFrame = requestAnimationFrame(animateCube);

    loadPhotos();

    console.log("TIMELESS - Fresh Random 3D Memories Ready");

});