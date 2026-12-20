document.addEventListener("DOMContentLoaded", () => {
    const introSection = document.getElementById("introSection");
    const gameSection = document.getElementById("gameSection");
    const resultSection = document.getElementById("resultSection");

    const startButton = document.getElementById("startButton");
    const restartButton = document.getElementById("restartButton");
    const hintButton = document.getElementById("hintButton");
    const playAgainButton = document.getElementById("playAgainButton");

    const roomScene = document.getElementById("roomScene");
    const targetList = document.getElementById("targetList");

    const timerDisplay = document.getElementById("timer");
    const scoreDisplay = document.getElementById("score");
    const foundCount = document.getElementById("foundCount");

    const hintMessage = document.getElementById("hintMessage");
    const gameFeedback = document.getElementById("gameFeedback");

    const finalScore = document.getElementById("finalScore");
    const finalTime = document.getElementById("finalTime");
    const resultDescription = document.getElementById("resultDescription");

    const objects = [
        { id: "key", name: "Golden Key", emoji: "🗝️", x: 12, y: 24, hint: "Look near the left side of the room." },
        { id: "star", name: "Star", emoji: "⭐", x: 78, y: 15, hint: "Look towards the upper-right corner." },
        { id: "book", name: "Book", emoji: "📕", x: 35, y: 65, hint: "Look around the middle of the room." },
        { id: "crown", name: "Crown", emoji: "👑", x: 60, y: 32, hint: "Look above the centre area." },
        { id: "bell", name: "Bell", emoji: "🔔", x: 88, y: 65, hint: "Look towards the right side." },
        { id: "flower", name: "Flower", emoji: "🌸", x: 18, y: 76, hint: "Look near the lower-left corner." },
        { id: "diamond", name: "Diamond", emoji: "💎", x: 48, y: 12, hint: "Look near the top-middle area." },
        { id: "moon", name: "Moon", emoji: "🌙", x: 70, y: 79, hint: "Look towards the lower-right area." }
    ];

    let foundObjects = [];
    let score = 0;
    let seconds = 0;
    let timerInterval = null;
    let gameRunning = false;
    let hintIndex = 0;

    function formatTime(totalSeconds) {
        const minutes = Math.floor(totalSeconds / 60);
        const secondsLeft = totalSeconds % 60;

        return (
            String(minutes).padStart(2, "0") +
            ":" +
            String(secondsLeft).padStart(2, "0")
        );
    }

    function updateStats() {
        timerDisplay.textContent = formatTime(seconds);
        scoreDisplay.textContent = score;
        foundCount.textContent = `${foundObjects.length} / ${objects.length}`;
    }

    function renderTargets() {
        targetList.innerHTML = "";

        objects.forEach(object => {
            const item = document.createElement("div");
            item.className = "target-item";
            item.dataset.id = object.id;
            item.textContent = `${object.emoji} ${object.name}`;

            if (foundObjects.includes(object.id)) {
                item.classList.add("found");
            }

            targetList.appendChild(item);
        });
    }

    function renderRoom() {
        roomScene.innerHTML = "";

        objects.forEach(object => {
            const button = document.createElement("button");

            button.className = "hidden-object";
            button.type = "button";
            button.textContent = object.emoji;
            button.style.left = `${object.x}%`;
            button.style.top = `${object.y}%`;
            button.style.transform = "translate(-50%, -50%)";
            button.setAttribute("aria-label", `Find ${object.name}`);

            button.addEventListener("click", () => {
                findObject(object, button);
            });

            roomScene.appendChild(button);
        });
    }

    function findObject(object, button) {
        if (!gameRunning || foundObjects.includes(object.id)) {
            return;
        }

        foundObjects.push(object.id);
        score += 100;

        button.classList.add("found");
        button.disabled = true;

        renderTargets();
        updateStats();

        gameFeedback.textContent = `✨ Wonderful! You found ${object.name}!`;
        hintMessage.textContent = "";

        if (foundObjects.length === objects.length) {
            finishGame();
        }
    }

    function startTimer() {
        clearInterval(timerInterval);

        timerInterval = setInterval(() => {
            if (!gameRunning) return;

            seconds++;
            timerDisplay.textContent = formatTime(seconds);
        }, 1000);
    }

    function startGame() {
        clearInterval(timerInterval);

        foundObjects = [];
        score = 0;
        seconds = 0;
        hintIndex = 0;
        gameRunning = true;

        introSection.classList.add("hidden");
        resultSection.classList.add("hidden");
        gameSection.classList.remove("hidden");

        hintMessage.textContent = "";
        gameFeedback.textContent = "";

        renderRoom();
        renderTargets();
        updateStats();
        startTimer();
    }

    function finishGame() {
        gameRunning = false;
        clearInterval(timerInterval);

        finalScore.textContent = score;
        finalTime.textContent = formatTime(seconds);

        resultDescription.textContent =
            seconds < 60
                ? "Incredible! You discovered every hidden object in less than a minute!"
                : "Amazing observation skills! You successfully discovered all eight hidden objects.";

        gameSection.classList.add("hidden");
        resultSection.classList.remove("hidden");
    }

    function giveHint() {
        if (!gameRunning) return;

        const remaining = objects.filter(
            object => !foundObjects.includes(object.id)
        );

        if (remaining.length === 0) return;

        const object = remaining[hintIndex % remaining.length];

        hintMessage.textContent = `💡 Hint: ${object.hint}`;
        hintIndex++;
    }

    function createParticles() {
        const container = document.getElementById("particles");
        if (!container) return;

        for (let i = 0; i < 25; i++) {
            const particle = document.createElement("span");
            particle.className = "particle";
            particle.style.left = `${Math.random() * 100}%`;
            particle.style.animationDelay = `${Math.random() * 8}s`;
            particle.style.animationDuration = `${6 + Math.random() * 7}s`;

            container.appendChild(particle);
        }
    }

    startButton.addEventListener("click", startGame);
    restartButton.addEventListener("click", startGame);
    hintButton.addEventListener("click", giveHint);
    playAgainButton.addEventListener("click", startGame);

    createParticles();
});