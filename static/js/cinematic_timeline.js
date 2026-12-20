/* ==========================================
   TIMELESS JOURNEY
   CINEMATIC MEMORY TIMELINE
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    const timelineList = document.getElementById("timelineList");
    const beginButton = document.getElementById("beginJourney");
    const journeySection = document.getElementById("journeySection");

    const previousButton = document.getElementById("previousMemory");
    const nextButton = document.getElementById("nextMemory");

    const progressFill = document.getElementById("progressFill");
    const journeyCounter = document.getElementById("journeyCounter");

    const particles = document.getElementById("particles");

    let photos = [];
    let currentIndex = 0;
    let visibleItems = [];

    const STORAGE_KEY = "timeless_timeline_previous_photos";


    /* PARTICLES */

    function createParticles() {

        if (!particles) return;

        for (let i = 0; i < 35; i++) {

            const particle = document.createElement("span");

            particle.className = "particle";

            particle.style.left = Math.random() * 100 + "%";
            particle.style.animationDuration = (8 + Math.random() * 12) + "s";
            particle.style.animationDelay = (Math.random() * 10) + "s";

            particles.appendChild(particle);
        }
    }


    /* SHUFFLE ARRAY */

    function shuffleArray(array) {

        const shuffled = [...array];

        for (let i = shuffled.length - 1; i > 0; i--) {

            const j = Math.floor(Math.random() * (i + 1));

            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }

        return shuffled;
    }


    /* SELECT RANDOM 12-15 PHOTOS */

    function selectRandomPhotos(allPhotos) {

        if (allPhotos.length <= 15) {
            return shuffleArray(allPhotos);
        }

        const previousPhotos = JSON.parse(
            localStorage.getItem(STORAGE_KEY) || "[]"
        );

        const previousNames = new Set(previousPhotos);

        let freshPhotos = allPhotos.filter(
            photo => !previousNames.has(photo.name)
        );

        freshPhotos = shuffleArray(freshPhotos);

        let selected = freshPhotos.slice(
            0,
            Math.min(15, Math.max(12, Math.min(allPhotos.length, 15)))
        );

        if (selected.length < 12) {

            const selectedNames = new Set(
                selected.map(photo => photo.name)
            );

            const remaining = shuffleArray(
                allPhotos.filter(
                    photo => !selectedNames.has(photo.name)
                )
            );

            selected = selected.concat(
                remaining.slice(0, 15 - selected.length)
            );
        }

        selected = shuffleArray(selected);

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(selected.map(photo => photo.name))
        );

        return selected;
    }


    /* LOAD PHOTOS */

    async function loadPhotos() {

        try {

            const response = await fetch("/api/deepika-photos");

            if (!response.ok) {
                throw new Error("Unable to load photos");
            }

            const data = await response.json();

            if (!Array.isArray(data) || data.length === 0) {

                showEmptyState();
                return;
            }

            photos = selectRandomPhotos(data);

            renderTimeline();

            updateNavigation();

        } catch (error) {

            console.error("Timeline error:", error);

            showEmptyState();
        }
    }


    /* EMPTY STATE */

    function showEmptyState() {

        timelineList.innerHTML = `
            <div class="timeline-empty">

                <div class="empty-icon">✧</div>

                <h3>Your Journey Awaits</h3>

                <p>
                    Your beautiful memories will appear here
                    once photos are added to your Deepika folder.
                </p>

            </div>
        `;

        journeyCounter.textContent = "0 / 0 MEMORIES EXPLORED";

        progressFill.style.width = "0%";

        previousButton.disabled = true;
        nextButton.disabled = true;
    }


    /* CREATE TIMELINE */

    function renderTimeline() {

        timelineList.innerHTML = "";

        photos.forEach((photo, index) => {

            const item = document.createElement("article");

            item.className = "timeline-item";

            if (index % 2 === 1) {
                item.classList.add("right");
            }

            const card = document.createElement("div");

            card.className = "memory-card";

            const image = document.createElement("img");

            image.className = "memory-image";
            image.src = photo.url;
            image.alt = "Deepika memory " + (index + 1);
            image.loading = "lazy";

            const info = document.createElement("div");

            info.className = "memory-info";

            const number = document.createElement("span");

            number.className = "memory-number";
            number.textContent = "MEMORY " + String(index + 1).padStart(2, "0");

            const title = document.createElement("h3");

            title.textContent = [
                "A Beautiful Moment",
                "A Little Happiness",
                "A Memory To Keep",
                "Simply Timeless",
                "A Special Memory"
            ][index % 5];

            const description = document.createElement("p");

            description.textContent =
                "Some moments may pass, but the happiness they bring stays with us.";

            info.appendChild(number);
            info.appendChild(title);
            info.appendChild(description);

            card.appendChild(image);
            card.appendChild(info);

            item.appendChild(card);

            const dot = document.createElement("div");

            dot.className = "timeline-dot";

            item.appendChild(dot);

            timelineList.appendChild(item);
        });

        visibleItems = Array.from(
            document.querySelectorAll(".timeline-item")
        );

        setupScrollReveal();

        updateNavigation();
    }


    /* SCROLL REVEAL */

    function setupScrollReveal() {

        const observer = new IntersectionObserver(
            (entries) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observer.unobserve(entry.target);
                    }
                });

            },
            {
                threshold: 0.15
            }
        );

        visibleItems.forEach(item => {
            observer.observe(item);
        });
    }


    /* NAVIGATION */

    function updateNavigation() {

        const total = photos.length;

        if (total === 0) {
            return;
        }

        previousButton.disabled = currentIndex <= 0;

        nextButton.disabled = currentIndex >= total - 1;

        journeyCounter.textContent =
            `${currentIndex + 1} / ${total} MEMORIES EXPLORED`;

        const percentage = ((currentIndex + 1) / total) * 100;

        progressFill.style.width = percentage + "%";
    }


    /* GO TO MEMORY */

    function goToMemory(index) {

        if (index < 0 || index >= visibleItems.length) {
            return;
        }

        currentIndex = index;

        const target = visibleItems[currentIndex];

        target.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

        target.classList.add("visible");

        updateNavigation();
    }


    /* BUTTON EVENTS */

    previousButton.addEventListener("click", () => {

        goToMemory(currentIndex - 1);
    });


    nextButton.addEventListener("click", () => {

        goToMemory(currentIndex + 1);
    });


    /* BEGIN JOURNEY */

    beginButton.addEventListener("click", async () => {

        journeySection.scrollIntoView({
            behavior: "smooth"
        });

        if (photos.length === 0) {

            beginButton.disabled = true;
            beginButton.textContent = "PREPARING YOUR JOURNEY...";

            await loadPhotos();

            beginButton.disabled = false;
            beginButton.innerHTML = 'BEGIN THE JOURNEY <span>→</span>';
        }

    });


    /* KEYBOARD NAVIGATION */

    document.addEventListener("keydown", event => {

        if (event.key === "ArrowRight") {

            goToMemory(currentIndex + 1);

        } else if (event.key === "ArrowLeft") {

            goToMemory(currentIndex - 1);
        }

    });


    /* INITIALIZE */

    createParticles();

});