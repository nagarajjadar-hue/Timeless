/* ==========================================
   TIMELESS - GANG MEMORY PUZZLE
   3x3 INTERACTIVE PHOTO PUZZLE
   RANDOM PHOTO + SEAMLESS COMPLETION
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    const SIZE = 3;
    const TOTAL = SIZE * SIZE;
    const LAST_PHOTO_KEY = "timeless_gang_puzzle_last_photo";

    const board = document.getElementById("puzzleBoard");
    const moveCount = document.getElementById("moveCount");
    const gameStatus = document.getElementById("gameStatus");

    const shuffleBtn = document.getElementById("shuffleBtn");
    const restartBtn = document.getElementById("restartBtn");

    const loadingMessage = document.getElementById("loadingMessage");
    const emptyState = document.getElementById("emptyState");

    const completionOverlay = document.getElementById("completionOverlay");
    const finalMoves = document.getElementById("finalMoves");
    const playAgainBtn = document.getElementById("playAgainBtn");

    let photos = [];
    let currentPhoto = "";

    let pieces = [];
    let selectedPiece = null;

    let moves = 0;
    let isCompleted = false;
    let draggedPiece = null;

    /* =====================================
       LOAD GANG PHOTOS
    ===================================== */

    async function loadPhotos() {

        loadingMessage.style.display = "block";
        board.style.display = "none";

        try {

            const response = await fetch("/api/gang-photos");

            if (!response.ok) {
                throw new Error("Could not load gang photos");
            }

            const data = await response.json();

            photos = data.map(photo => {
                return typeof photo === "string" ? photo : photo.url;
            }).filter(Boolean);

            if (!photos.length) {
                showEmptyState();
                return;
            }

            startNewGame();

        } catch (error) {

            console.error("Gang Puzzle Error:", error);
            showEmptyState();

        } finally {

            loadingMessage.style.display = "none";

        }
    }

    /* =====================================
       EMPTY STATE
    ===================================== */

    function showEmptyState() {

        board.style.display = "none";

        emptyState.classList.add("show");

        gameStatus.textContent = "WAITING";

        shuffleBtn.disabled = true;
        restartBtn.disabled = true;

    }

    /* =====================================
       SELECT RANDOM PHOTO
       AVOID PREVIOUS ENTRY PHOTO
    ===================================== */

    function selectRandomPhoto() {

        if (!photos.length) return "";

        let previousPhoto = "";

        try {
            previousPhoto = localStorage.getItem(LAST_PHOTO_KEY) || "";
        } catch (error) {
            console.warn("Local storage unavailable.");
        }

        let availablePhotos = photos.filter(
            photo => photo !== previousPhoto
        );

        if (!availablePhotos.length) {
            availablePhotos = photos;
        }

        const randomIndex = Math.floor(
            Math.random() * availablePhotos.length
        );

        const selected = availablePhotos[randomIndex];

        try {
            localStorage.setItem(LAST_PHOTO_KEY, selected);
        } catch (error) {
            console.warn("Could not save previous photo.");
        }

        return selected;

    }

    /* =====================================
       START NEW GAME
    ===================================== */

    function startNewGame() {

        if (!photos.length) return;

        emptyState.classList.remove("show");
        completionOverlay.classList.remove("active");

        board.style.display = "grid";
        board.classList.remove("solved");

        shuffleBtn.disabled = false;
        restartBtn.disabled = false;

        currentPhoto = selectRandomPhoto();

        moves = 0;
        selectedPiece = null;
        draggedPiece = null;

        isCompleted = false;

        updateMoveCounter();

        gameStatus.textContent = "PLAYING";

        pieces = Array.from(
            { length: TOTAL },
            (_, index) => index
        );

        shufflePieces();
        renderBoard();

    }

    /* =====================================
       SOLVABLE SHUFFLE
    ===================================== */

    function shufflePieces() {

        let attempts = 0;

        do {

            pieces = Array.from(
                { length: TOTAL },
                (_, index) => index
            );

            for (let i = pieces.length - 1; i > 0; i--) {

                const j = Math.floor(Math.random() * (i + 1));

                [pieces[i], pieces[j]] = [
                    pieces[j],
                    pieces[i]
                ];

            }

            attempts++;

        } while (
            (!isSolvable(pieces) || isSolved()) &&
            attempts < 1000
        );

    }

    /* =====================================
       CHECK PUZZLE SOLVABILITY
    ===================================== */

    function isSolvable(arrangement) {

        let inversions = 0;

        for (let i = 0; i < arrangement.length; i++) {

            for (let j = i + 1; j < arrangement.length; j++) {

                if (arrangement[i] > arrangement[j]) {
                    inversions++;
                }

            }

        }

        return inversions % 2 === 0;

    }

    /* =====================================
       CHECK SOLVED
    ===================================== */

    function isSolved() {

        return pieces.every(
            (piece, index) => piece === index
        );

    }

    /* =====================================
       RENDER PUZZLE BOARD
    ===================================== */

    function renderBoard() {

        board.innerHTML = "";
        board.classList.remove("solved");

        pieces.forEach((piece, position) => {

            const tile = document.createElement("div");

            tile.className = "puzzle-piece";

            tile.dataset.position = position;
            tile.dataset.piece = piece;

            const row = Math.floor(piece / SIZE);
            const column = piece % SIZE;

            tile.style.backgroundImage = `url("${currentPhoto}")`;

            tile.style.backgroundSize =
                `${SIZE * 100}% ${SIZE * 100}%`;

            tile.style.backgroundPosition =
                `${column * 50}% ${row * 50}%`;

            tile.draggable = true;

            if (piece === position) {
                tile.classList.add("correct");
            }

            attachTileEvents(tile);

            board.appendChild(tile);

        });

    }

    /* =====================================
       TILE EVENTS
    ===================================== */

    function attachTileEvents(tile) {

        tile.addEventListener("click", () => {

            if (isCompleted) return;

            handleTileClick(tile);

        });

        tile.addEventListener("dragstart", event => {

            if (isCompleted) {
                event.preventDefault();
                return;
            }

            draggedPiece = Number(tile.dataset.position);

            tile.classList.add("dragging");

            event.dataTransfer.effectAllowed = "move";

            event.dataTransfer.setData(
                "text/plain",
                String(draggedPiece)
            );

        });

        tile.addEventListener("dragend", () => {

            tile.classList.remove("dragging");

            document.querySelectorAll(".puzzle-piece").forEach(
                piece => piece.classList.remove("drag-over")
            );

        });

        tile.addEventListener("dragover", event => {

            if (isCompleted) return;

            event.preventDefault();

            event.dataTransfer.dropEffect = "move";

            tile.classList.add("drag-over");

        });

        tile.addEventListener("dragleave", () => {

            tile.classList.remove("drag-over");

        });

        tile.addEventListener("drop", event => {

            event.preventDefault();

            tile.classList.remove("drag-over");

            if (isCompleted) return;

            const from = Number(
                event.dataTransfer.getData("text/plain")
            );

            const to = Number(tile.dataset.position);

            if (Number.isNaN(from) || from === to) return;

            swapPieces(from, to);

        });

    }

    /* =====================================
       CLICK TO SELECT AND SWAP
    ===================================== */

    function handleTileClick(tile) {

        const position = Number(tile.dataset.position);

        if (selectedPiece === null) {

            selectedPiece = position;

            tile.classList.add("selected");

            return;

        }

        if (selectedPiece === position) {

            tile.classList.remove("selected");

            selectedPiece = null;

            return;

        }

        const previous = selectedPiece;

        selectedPiece = null;

        swapPieces(previous, position);

    }

    /* =====================================
       SWAP PIECES
    ===================================== */

    function swapPieces(first, second) {

        if (
            first < 0 ||
            second < 0 ||
            first >= TOTAL ||
            second >= TOTAL ||
            first === second
        ) {
            return;
        }

        if (isCompleted) return;

        [pieces[first], pieces[second]] = [
            pieces[second],
            pieces[first]
        ];

        moves++;

        selectedPiece = null;

        updateMoveCounter();

        renderBoard();

        checkCompletion();

    }

    /* =====================================
       MOVE COUNTER
    ===================================== */

    function updateMoveCounter() {

        moveCount.textContent = moves;

    }

    /* =====================================
       CHECK COMPLETION
    ===================================== */

    function checkCompletion() {

        if (!isSolved()) {

            gameStatus.textContent = "PLAYING";

            return;

        }

        isCompleted = true;

        gameStatus.textContent = "COMPLETED";

        finalMoves.textContent = moves;

        // Remove all gaps between completed photo pieces.
        board.classList.add("solved");

        board.querySelectorAll(".puzzle-piece").forEach(tile => {

            tile.classList.add("correct");
            tile.classList.remove("selected");

        });

        showCelebration();

    }

    /* =====================================
       CELEBRATION
    ===================================== */

    function showCelebration() {

        completionOverlay.classList.add("active");

        createConfetti();

    }

    /* =====================================
       CONFETTI
    ===================================== */

    function createConfetti() {

        const colors = [
            "#d6ad72",
            "#c78d9b",
            "#ffffff",
            "#8c45b4"
        ];

        for (let i = 0; i < 75; i++) {

            const confetti = document.createElement("span");

            confetti.style.position = "fixed";
            confetti.style.left = `${Math.random() * 100}%`;
            confetti.style.top = "-15px";

            confetti.style.width = "7px";
            confetti.style.height = "11px";

            confetti.style.background =
                colors[Math.floor(Math.random() * colors.length)];

            confetti.style.zIndex = "200";
            confetti.style.pointerEvents = "none";
            confetti.style.borderRadius = "2px";

            confetti.style.transition =
                `transform ${2 + Math.random() * 2}s linear, opacity 3s`;

            document.body.appendChild(confetti);

            requestAnimationFrame(() => {

                confetti.style.transform =
                    `translate(${Math.random() * 250 - 125}px, ${window.innerHeight + 100}px) rotate(${Math.random() * 900}deg)`;

                confetti.style.opacity = "0";

            });

            setTimeout(() => {
                confetti.remove();
            }, 4500);

        }

    }

    /* =====================================
       SHUFFLE BUTTON
       SAME PHOTO
    ===================================== */

    shuffleBtn.addEventListener("click", () => {

        if (!photos.length || isCompleted) return;

        moves = 0;

        updateMoveCounter();

        selectedPiece = null;

        shufflePieces();

        renderBoard();

        gameStatus.textContent = "PLAYING";

    });

    /* =====================================
       RESTART BUTTON
       SAME PHOTO
    ===================================== */

    restartBtn.addEventListener("click", () => {

        if (!photos.length) return;

        pieces = Array.from(
            { length: TOTAL },
            (_, index) => index
        );

        moves = 0;

        selectedPiece = null;

        isCompleted = false;

        updateMoveCounter();

        completionOverlay.classList.remove("active");

        shufflePieces();

        renderBoard();

        gameStatus.textContent = "PLAYING";

    });

    /* =====================================
       PLAY AGAIN
       NEW RANDOM PHOTO
    ===================================== */

    playAgainBtn.addEventListener("click", () => {

        startNewGame();

    });

    /* =====================================
       BACKGROUND PARTICLES
    ===================================== */

    function createParticles() {

        const container = document.getElementById("particles");

        if (!container) return;

        for (let i = 0; i < 35; i++) {

            const particle = document.createElement("span");

            particle.className = "particle";

            particle.style.left = `${Math.random() * 100}%`;
            particle.style.top = `${Math.random() * 100}%`;

            particle.style.animationDuration =
                `${8 + Math.random() * 12}s`;

            particle.style.animationDelay =
                `${Math.random() * 8}s`;

            container.appendChild(particle);

        }

    }

    /* =====================================
       INITIALIZE GAME
    ===================================== */

    createParticles();

    loadPhotos();

});