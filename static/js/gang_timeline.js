/* ==========================================
TIMELESS - GANG FRIENDSHIP TIMELINE
========================================== */

document.addEventListener("DOMContentLoaded", () => {

const timeline = document.getElementById("timeline");
const emptyState = document.getElementById("timelineEmpty");
const particles = document.getElementById("particles");

// FLOATING PARTICLES

function createParticles() {
    if (!particles) return;

    for (let i = 0; i < 35; i++) {
        const particle = document.createElement("span");

        particle.className = "particle";
        particle.style.left = Math.random() * 100 + "%";
        particle.style.animationDelay = Math.random() * 9 + "s";
        particle.style.animationDuration =
            (6 + Math.random() * 8) + "s";

        particles.appendChild(particle);
    }
}

createParticles();


// TIMELINE CAPTIONS

const captions = [
    {
        title: "The Beginning",
        description: "Every beautiful friendship has a beginning."
    },
    {
        title: "Unforgettable Days",
        description: "Little moments that became big memories."
    },
    {
        title: "Crazy Together",
        description: "The laughter, the fun and the madness."
    },
    {
        title: "Always Connected",
        description: "Different days, same friendship."
    },
    {
        title: "Golden Memories",
        description: "Some moments deserve to stay forever."
    },
    {
        title: "Forever Friends",
        description: "A friendship worth remembering."
    }
];


// LOAD GANG PHOTOS

async function loadTimeline() {

    try {
        const response = await fetch("/api/gang-photos");

        if (!response.ok) {
            throw new Error("Unable to load gang photos.");
        }

        const photos = await response.json();

        if (!Array.isArray(photos) || photos.length === 0) {
            emptyState.style.display = "block";
            return;
        }

        emptyState.style.display = "none";

        const line = timeline.querySelector(".timeline-line");

        timeline.innerHTML = "";

        if (line) {
            timeline.appendChild(line);
        }

        photos.forEach((photo, index) => {

            const imageUrl =
                typeof photo === "string"
                    ? photo
                    : photo.url;

            if (!imageUrl) return;

            const caption = captions[index % captions.length];

            const item = document.createElement("article");
            item.className = "timeline-item";

            item.style.animationDelay = (index * 0.15) + "s";

            const card = document.createElement("div");
            card.className = "timeline-card";

            const image = document.createElement("img");
            image.src = imageUrl;
            image.alt = "Gang memory " + (index + 1);
            image.loading = "lazy";

            image.onerror = () => {
                item.remove();
            };

            const content = document.createElement("div");
            content.className = "timeline-card-content";

            const heading = document.createElement("h3");
            heading.textContent = caption.title;

            const description = document.createElement("p");
            description.textContent = caption.description;

            content.appendChild(heading);
            content.appendChild(description);

            card.appendChild(image);
            card.appendChild(content);

            item.appendChild(card);

            timeline.appendChild(item);
        });

    } catch (error) {

        console.error("Gang Timeline Error:", error);

        emptyState.style.display = "block";
    }
}


loadTimeline();

});