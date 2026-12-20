document.addEventListener("DOMContentLoaded", () => {

    const memoryWorld = document.getElementById("memoryWorld");
    const scene = document.getElementById("scene");
    const particles = document.getElementById("particles");
    const rotateLeft = document.getElementById("rotateLeft");
    const rotateRight = document.getElementById("rotateRight");
    const pauseButton = document.getElementById("pauseButton");
    const photoCount = document.getElementById("photoCount");

    let photos = [];
    let rotation = 0;
    let autoRotate = true;
    let isDragging = false;
    let previousX = 0;
    let animationFrame;

    // FLOATING PARTICLES

    for (let i = 0; i < 45; i++) {
        const particle = document.createElement("span");

        particle.className = "particle";
        particle.style.left = Math.random() * 100 + "%";
        particle.style.animationDuration = (8 + Math.random() * 12) + "s";
        particle.style.animationDelay = Math.random() * 10 + "s";

        const size = (2 + Math.random() * 3) + "px";
        particle.style.width = size;
        particle.style.height = size;

        particles.appendChild(particle);
    }

    // LOAD PHOTOS

    async function loadPhotos() {
        try {
            const response = await fetch("/api/deepika-photos");

            if (!response.ok) {
                throw new Error("Photo API unavailable");
            }

            const data = await response.json();

            photos = data.filter(photo => photo && photo.url);

            if (photos.length === 0) {
                showEmptyState();
                return;
            }

            createMemoryWorld();

        } catch (error) {
            console.error("Memory World Error:", error);
            showEmptyState();
        }
    }

    // EMPTY STATE

    function showEmptyState() {
        memoryWorld.innerHTML = `
            <div class="empty-world">
                <div class="empty-symbol">✧</div>
                <h2>Your Memory Universe Awaits</h2>
                <p>Add Deepika's photos to static/images/deepika/</p>
            </div>
        `;

        photoCount.textContent = "0 MEMORIES DISCOVERED";
        pauseButton.disabled = true;
        rotateLeft.disabled = true;
        rotateRight.disabled = true;
    }

    // CREATE 3D WORLD

    function createMemoryWorld() {

        memoryWorld.innerHTML = "";

        const total = photos.length;

        const radius = Math.max(
            220,
            Math.min(430, 150 + total * 13)
        );

        photos.forEach((photo, index) => {

            const angle = (360 / total) * index;

            const card = document.createElement("div");
            card.className = "memory-card";

            card.style.transform =
                `rotateY(${angle}deg) translateZ(${radius}px)`;

            const img = document.createElement("img");
            img.src = photo.url;
            img.alt = "Deepika Memory";
            img.loading = "lazy";
            img.draggable = false;

            img.addEventListener("error", () => {
                card.style.display = "none";
            });

            card.appendChild(img);

            card.addEventListener("click", () => {
                openPhoto(photo);
            });

            memoryWorld.appendChild(card);
        });

        photoCount.textContent =
            `${total} MEMORIES DISCOVERED`;

        pauseButton.disabled = false;
        rotateLeft.disabled = false;
        rotateRight.disabled = false;

        startRotation();
    }

    // ROTATION ANIMATION

    function startRotation() {

        if (animationFrame) {
            cancelAnimationFrame(animationFrame);
        }

        function animate() {

            if (autoRotate && !isDragging && photos.length > 0) {
                rotation += 0.12;
            }

            memoryWorld.style.transform =
                `rotateX(-8deg) rotateY(${rotation}deg)`;

            animationFrame = requestAnimationFrame(animate);
        }

        animate();
    }

    // LEFT / RIGHT CONTROLS

    rotateLeft.addEventListener("click", () => {
        rotation -= 35;
        memoryWorld.style.transform =
            `rotateX(-8deg) rotateY(${rotation}deg)`;
    });

    rotateRight.addEventListener("click", () => {
        rotation += 35;
        memoryWorld.style.transform =
            `rotateX(-8deg) rotateY(${rotation}deg)`;
    });

    // PAUSE / RESUME

    pauseButton.addEventListener("click", () => {

        autoRotate = !autoRotate;

        pauseButton.textContent = autoRotate
            ? "PAUSE ROTATION"
            : "RESUME ROTATION";
    });

    // MOUSE AND TOUCH DRAG

    scene.addEventListener("pointerdown", event => {

        if (!photos.length) return;

        isDragging = true;
        previousX = event.clientX;

        scene.setPointerCapture(event.pointerId);
    });

    scene.addEventListener("pointermove", event => {

        if (!isDragging) return;

        const difference = event.clientX - previousX;

        rotation += difference * 0.45;
        previousX = event.clientX;

    });

    function stopDragging() {
        isDragging = false;
    }

    scene.addEventListener("pointerup", stopDragging);
    scene.addEventListener("pointercancel", stopDragging);
    scene.addEventListener("lostpointercapture", stopDragging);

    // OPEN PHOTO

    function openPhoto(photo) {

        const overlay = document.createElement("div");

        overlay.className = "photo-lightbox";

        overlay.innerHTML = `
            <button class="lightbox-close" aria-label="Close">×</button>
            <img src="${photo.url}" alt="Deepika Memory">
            <p>TIMELESS MEMORY ✦</p>
        `;

        Object.assign(overlay.style, {
            position: "fixed",
            inset: "0",
            zIndex: "9999",
            background: "rgba(5, 3, 9, 0.94)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "25px"
        });

        const image = overlay.querySelector("img");

        Object.assign(image.style, {
            maxWidth: "90%",
            maxHeight: "75vh",
            objectFit: "contain",
            border: "2px solid #d8b477",
            padding: "7px",
            background: "#120b1c",
            boxShadow: "0 0 40px rgba(216,180,119,0.2)"
        });

        const caption = overlay.querySelector("p");

        Object.assign(caption.style, {
            color: "#d8b477",
            fontSize: "11px",
            letterSpacing: "4px",
            marginTop: "20px"
        });

        const closeButton = overlay.querySelector(".lightbox-close");

        Object.assign(closeButton.style, {
            position: "absolute",
            top: "20px",
            right: "25px",
            border: "none",
            background: "transparent",
            color: "#f3dfb5",
            fontSize: "40px",
            cursor: "pointer"
        });

        closeButton.addEventListener("click", () => {
            overlay.remove();
        });

        overlay.addEventListener("click", event => {
            if (event.target === overlay) {
                overlay.remove();
            }
        });

        document.addEventListener("keydown", function closeOnEscape(event) {
            if (event.key === "Escape") {
                overlay.remove();
                document.removeEventListener("keydown", closeOnEscape);
            }
        });

        document.body.appendChild(overlay);
    }

    // START

    loadPhotos();

});