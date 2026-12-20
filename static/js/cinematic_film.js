document.addEventListener("DOMContentLoaded", () => {

const photo = document.getElementById("moviePhoto");
const placeholder = document.getElementById("moviePlaceholder");
const caption = document.getElementById("movieCaption");
const number = document.getElementById("movieNumber");

const startButton = document.getElementById("startMovie");
const previousButton = document.getElementById("previousMovie");
const nextButton = document.getElementById("nextMovie");
const playPauseButton = document.getElementById("playPauseMovie");

const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");

let photos = [];
let currentIndex = 0;
let movieTimer = null;
let isPlaying = false;
let movieStarted = false;

const MOVIE_INTERVAL = 4500;

// BACKGROUND PARTICLES

const particleContainer = document.getElementById("filmParticles");

for (let i = 0; i < 35; i++) {

    const particle = document.createElement("span");

    particle.className = "film-particle";

    particle.style.left = Math.random() * 100 + "%";
    particle.style.animationDuration = (7 + Math.random() * 12) + "s";
    particle.style.animationDelay = (Math.random() * 10) + "s";

    particleContainer.appendChild(particle);
}

// FETCH PHOTOS

async function loadPhotos() {

    try {

        const response = await fetch("/api/deepika-photos");

        if (!response.ok) {
            throw new Error("Could not load photos");
        }

        const data = await response.json();

        photos = data
            .filter(item => item && item.url)
            .map(item => item.url);

        if (photos.length === 0) {
            showEmptyState();
            return;
        }

        shufflePhotos();

        displayPhoto();

    } catch (error) {

        console.error("Memory Movie Error:", error);

        showEmptyState(
            "Unable to load photos. Please refresh the page."
        );
    }
}

// RANDOM PHOTO ORDER

function shufflePhotos() {

    for (let i = photos.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [photos[i], photos[j]] = [photos[j], photos[i]];
    }

}

// DISPLAY PHOTO

function displayPhoto() {

    if (photos.length === 0) {
        showEmptyState();
        return;
    }

    const imageUrl = photos[currentIndex];

    photo.classList.remove("visible");
    caption.classList.remove("visible");

    const newImage = new Image();

    newImage.onload = () => {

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

    newImage.onerror = () => {

        console.error("Unable to load image:", imageUrl);

        moveToNextAvailablePhoto();
    };

    newImage.src = imageUrl;

    caption.textContent = getCaption(currentIndex);

    number.textContent =
        String(currentIndex + 1).padStart(2, "0") +
        " / " +
        String(photos.length).padStart(2, "0");

    updateProgress();
}

// FRIENDSHIP CAPTIONS

function getCaption(index) {

    const captions = [
        "A beautiful moment to remember",
        "Little moments, lasting memories",
        "Every picture has a story",
        "A memory worth keeping",
        "The beauty of simple moments",
        "Some memories never fade",
        "A special moment in time",
        "Happiness lives in little things",
        "A frame full of memories",
        "Moments that make life beautiful",
        "A collection of timeless memories",
        "The moments we treasure"
    ];

    return captions[index % captions.length];
}

// EMPTY STATE

function showEmptyState(message) {

    photos = [];

    stopMovie();

    photo.style.display = "none";
    photo.classList.remove("visible");

    caption.classList.remove("visible");

    placeholder.style.display = "block";

    const heading = placeholder.querySelector("h2");
    const paragraph = placeholder.querySelector("p");

    if (heading) {
        heading.textContent = "Your Memory Movie Awaits";
    }

    if (paragraph) {
        paragraph.textContent = message ||
            "Add photos to Deepika's photo folder to bring this movie to life.";
    }

    number.textContent = "00 / 00";

    progressFill.style.width = "0%";
    progressText.textContent = "0%";

    playPauseButton.disabled = true;
    previousButton.disabled = true;
    nextButton.disabled = true;
}

// NEXT AVAILABLE PHOTO

function moveToNextAvailablePhoto() {

    if (photos.length === 0) return;

    if (photos.length === 1) {
        showEmptyState("This photo could not be loaded. Please check the image file.");
        return;
    }

    photos.splice(currentIndex, 1);

    if (currentIndex >= photos.length) {
        currentIndex = 0;
    }

    displayPhoto();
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

// PROGRESS BAR

function updateProgress() {

    if (photos.length === 0) return;

    const percentage =
        ((currentIndex + 1) / photos.length) * 100;

    progressFill.style.width = percentage + "%";

    progressText.textContent =
        Math.round(percentage) + "%";
}

// PLAY MOVIE

function playMovie() {

    if (photos.length === 0) return;

    stopMovie();

    isPlaying = true;

    playPauseButton.textContent = "❚❚ Pause";

    movieTimer = setInterval(() => {

        nextPhoto();

    }, MOVIE_INTERVAL);

}

// PAUSE MOVIE

function stopMovie() {

    if (movieTimer) {
        clearInterval(movieTimer);
        movieTimer = null;
    }

    isPlaying = false;

    playPauseButton.textContent = "▶ Play";
}

// START BUTTON

startButton.addEventListener("click", () => {

    movieStarted = true;

    document.getElementById("movieStage").scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

    if (photos.length > 0) {
        playMovie();
    }

});

// PLAY / PAUSE BUTTON

playPauseButton.addEventListener("click", () => {

    if (isPlaying) {
        stopMovie();
    } else {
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

// KEYBOARD CONTROLS

document.addEventListener("keydown", (event) => {

    if (event.key === "ArrowRight") {

        stopMovie();

        nextPhoto();

    }

    if (event.key === "ArrowLeft") {

        stopMovie();

        previousPhoto();

    }

    if (event.code === "Space") {

        const tag = document.activeElement.tagName;

        if (tag === "BUTTON") return;

        event.preventDefault();

        if (isPlaying) {
            stopMovie();
        } else {
            playMovie();
        }

    }

});

// INITIAL BUTTON STATE

playPauseButton.disabled = true;
previousButton.disabled = true;
nextButton.disabled = true;

// INITIALIZE

loadPhotos().then(() => {

    if (photos.length > 0) {

        playPauseButton.disabled = false;
        previousButton.disabled = false;
        nextButton.disabled = false;

    }

});

});