document.addEventListener("DOMContentLoaded", () => {

const gallery = document.getElementById("funnyGallery");
const emptyState = document.getElementById("emptyFunny");
const quoteElement = document.getElementById("funnyQuote");
const quoteButton = document.getElementById("quoteButton");
const particleContainer = document.getElementById("particles");

// FUNNY QUOTES

const funnyQuotes = [
    "Friends who laugh together create memories forever.",
    "We don't need a reason to be crazy together!",
    "Normal is boring. Our gang is different!",
    "Too many jokes, too much laughter, endless memories.",
    "Our friendship comes with unlimited comedy!",
    "One gang, countless stories, zero seriousness.",
    "We may be crazy, but at least we're crazy together!",
    "Some friendships are built on laughter and silly moments.",
    "Life is better when your friends are equally crazy!",
    "No plans, no logic, just pure gang madness!"
];

let previousQuote = -1;

function showRandomQuote() {

    if (!quoteElement) return;

    let randomIndex;

    do {
        randomIndex = Math.floor(Math.random() * funnyQuotes.length);
    } while (
        funnyQuotes.length > 1 &&
        randomIndex === previousQuote
    );

    previousQuote = randomIndex;

    quoteElement.style.opacity = "0";

    setTimeout(() => {
        quoteElement.textContent = funnyQuotes[randomIndex];
        quoteElement.style.opacity = "1";
    }, 250);
}

if (quoteButton) {
    quoteButton.addEventListener("click", showRandomQuote);
}

// PHOTO CAPTIONS

const captions = [
    "The legendary crazy moment 😂",
    "When nobody knows what's happening!",
    "Too much fun in one frame!",
    "Our gang being our gang!",
    "A moment worth laughing about!",
    "No explanation needed! 🤣",
    "Crazy memories, happy hearts!",
    "The day we forgot to behave!",
    "Friendship at its funniest!",
    "Another unforgettable gang moment!"
];

function getCaption(index) {
    return captions[index % captions.length];
}

// CREATE PHOTO CARD

function createPhotoCard(photo, index) {

    const card = document.createElement("article");
    card.className = "funny-card";

    card.style.animationDelay = `${index * 0.08}s`;

    const image = document.createElement("img");

    image.src = photo.url;
    image.alt = `Gang funny memory ${index + 1}`;
    image.loading = "lazy";

    image.addEventListener("error", () => {
        card.remove();
        updateEmptyState();
    });

    const number = document.createElement("span");
    number.className = "card-number";
    number.textContent = `MEMORY ${String(index + 1).padStart(2, "0")}`;

    const caption = document.createElement("div");
    caption.className = "funny-card-caption";
    caption.textContent = photo.caption || getCaption(index);

    card.appendChild(image);
    card.appendChild(number);
    card.appendChild(caption);

    return card;
}

function updateEmptyState() {

    if (!gallery || !emptyState) return;

    const hasPhotos = gallery.children.length > 0;

    emptyState.hidden = hasPhotos;
    gallery.style.display = hasPhotos ? "grid" : "none";
}

// LOAD GANG PHOTOS

async function loadGangPhotos() {

    if (!gallery || !emptyState) return;

    try {

        const response = await fetch("/api/gang-photos");

        if (!response.ok) {
            throw new Error("Unable to load gang photos.");
        }

        const photos = await response.json();

        gallery.innerHTML = "";

        if (!Array.isArray(photos) || photos.length === 0) {
            updateEmptyState();
            return;
        }

        photos.forEach((photo, index) => {

            const photoObject = typeof photo === "string"
                ? { url: photo }
                : photo;

            if (!photoObject || !photoObject.url) return;

            const card = createPhotoCard(photoObject, index);

            gallery.appendChild(card);
        });

        updateEmptyState();

    } catch (error) {

        console.error("Gang Funny Moments Error:", error);

        gallery.innerHTML = "";
        updateEmptyState();

    }
}

// GOLDEN PARTICLES

function createParticles() {

    if (!particleContainer) return;

    for (let i = 0; i < 40; i++) {

        const particle = document.createElement("span");

        particle.className = "particle";

        particle.style.left = Math.random() * 100 + "%";
        particle.style.top = Math.random() * 100 + "%";

        particle.style.animationDuration =
            (8 + Math.random() * 12) + "s";

        particle.style.animationDelay =
            (Math.random() * 10) + "s";

        particleContainer.appendChild(particle);
    }
}

// INITIALIZE

createParticles();
loadGangPhotos();

console.log("😂 TIMELESS – Gang Funny Moments Ready!");

});