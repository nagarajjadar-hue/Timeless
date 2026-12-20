document.addEventListener("DOMContentLoaded", () => {

    const board = document.getElementById("puzzleBoard");
    const moveCounter = document.getElementById("moveCounter");
    const message = document.getElementById("puzzleMessage");
    const shuffleButton = document.getElementById("shuffleButton");
    const completionMessage = document.getElementById("completionMessage");
    const particleContainer = document.getElementById("particles");

    let pieces = [];
    let moves = 0;
    let selectedPiece = null;
    let currentPhoto = "";

    let isDragging = false;
    let dragSource = null;
    let completed = false;

    const TOTAL_PIECES = 9;
    const LAST_PHOTO_KEY = "timeless_deepika_puzzle_last_photo";

    /* GOLDEN PARTICLES */

    if (particleContainer) {

        for (let i = 0; i < 35; i++) {

            const particle = document.createElement("span");

            particle.className = "particle";
            particle.style.left = Math.random() * 100 + "%";
            particle.style.animationDuration =
                (8 + Math.random() * 12) + "s";

            particle.style.animationDelay =
                Math.random() * 8 + "s";

            const size = 2 + Math.random() * 3;

            particle.style.width = size + "px";
            particle.style.height = size + "px";

            particleContainer.appendChild(particle);
        }
    }

    /* LOAD PHOTOS */

    async function loadPhotos() {

        try {

            const response = await fetch("/api/deepika-photos", {
                cache: "no-store"
            });

            if (!response.ok) {
                throw new Error("Photo API unavailable");
            }

            const data = await response.json();

            const photos = Array.isArray(data)
                ? data.map(photo =>
                    typeof photo === "string" ? photo : photo.url
                ).filter(url => typeof url === "string" && url.trim() !== "")
                : [];

            if (!photos.length) {

                board.innerHTML = `
                    <div class="loading-message">
                        ✦ Your memories will appear here ✦
                        <br><br>
                        Add photos to static/images/deepika/
                    </div>
                `;

                message.textContent =
                    "Your photo collection is waiting for its first memory.";

                shuffleButton.disabled = true;

                return;
            }

            const previousPhoto =
                localStorage.getItem(LAST_PHOTO_KEY);

            let availablePhotos = photos.filter(
                photo => photo !== previousPhoto
            );

            if (availablePhotos.length === 0) {
                availablePhotos = [...photos];
            }

            const selectedPhoto = availablePhotos[
                Math.floor(Math.random() * availablePhotos.length)
            ];

            const image = new Image();

            image.onload = () => {

                currentPhoto = selectedPhoto;

                localStorage.setItem(
                    LAST_PHOTO_KEY,
                    currentPhoto
                );

                startPuzzle();

            };

            image.onerror = () => {

                board.innerHTML = `
                    <div class="loading-message">
                        Unable to load this photo.
                        <br><br>
                        Please check your image file.
                    </div>
                `;

            };

            image.src = selectedPhoto;

        } catch (error) {

            console.error("Puzzle loading error:", error);

            board.innerHTML = `
                <div class="loading-message">
                    Something went wrong while loading memories.
                    <br><br>
                    Please refresh the page.
                </div>
            `;
        }
    }

    /* CREATE PUZZLE */

    function startPuzzle() {

        moves = 0;
        selectedPiece = null;
        completed = false;

        moveCounter.textContent = moves;

        message.textContent =
            "Arrange all nine pieces to reveal the memory.";

        completionMessage.classList.remove("show");

        pieces = Array.from(
            { length: TOTAL_PIECES },
            (_, index) => index
        );

        shufflePieces();

        renderBoard();
    }

    /* SHUFFLE PIECES */

    function shufflePieces() {

        do {

            for (let i = pieces.length - 1; i > 0; i--) {

                const j = Math.floor(Math.random() * (i + 1));

                [pieces[i], pieces[j]] =
                    [pieces[j], pieces[i]];

            }

        } while (isSolved());

    }

    /* RENDER BOARD */

    function renderBoard() {

        board.innerHTML = "";

        pieces.forEach((pieceNumber, position) => {

            const piece = document.createElement("div");

            piece.className = "puzzle-piece";

            piece.dataset.position = position;
            piece.dataset.piece = pieceNumber;

            const row = Math.floor(pieceNumber / 3);
            const column = pieceNumber % 3;

            piece.style.backgroundImage =
                `url("${currentPhoto}")`;

            piece.style.backgroundPosition =
                `${column * 50}% ${row * 50}%`;

            piece.addEventListener("click", () => {
                handleSelection(position);
            });

            piece.addEventListener("pointerdown", event => {
                handlePointerDown(event, position);
            });

            board.appendChild(piece);

        });
    }

    /* CLICK TO SELECT AND SWAP */

    function handleSelection(position) {

        if (completed || isDragging) return;

        const allPieces =
            board.querySelectorAll(".puzzle-piece");

        if (selectedPiece === null) {

            selectedPiece = position;

            allPieces[position].classList.add("selected");

            message.textContent =
                "Now select another piece to swap.";

            return;
        }

        if (selectedPiece === position) {

            allPieces[position].classList.remove("selected");

            selectedPiece = null;

            message.textContent =
                "Select two pieces to swap them.";

            return;
        }

        swapPieces(selectedPiece, position);

        selectedPiece = null;
    }

    /* SWAP PIECES */

    function swapPieces(first, second) {

        if (completed || first === second) return;

        [pieces[first], pieces[second]] =
            [pieces[second], pieces[first]];

        moves++;

        moveCounter.textContent = moves;

        selectedPiece = null;

        renderBoard();

        checkCompletion();
    }

    /* DRAG AND DROP */

    function handlePointerDown(event, position) {

        if (completed) return;

        if (event.button !== undefined && event.button !== 0) {
            return;
        }

        event.preventDefault();

        isDragging = false;
        dragSource = position;

        const startX = event.clientX;
        const startY = event.clientY;

        const piece = event.currentTarget;

        piece.setPointerCapture(event.pointerId);

        function onMove(moveEvent) {

            const distance = Math.hypot(
                moveEvent.clientX - startX,
                moveEvent.clientY - startY
            );

            if (distance > 8) {

                isDragging = true;

                piece.classList.add("dragging");
            }
        }

        function onUp(upEvent) {

            piece.classList.remove("dragging");

            const targetElement = document.elementFromPoint(
                upEvent.clientX,
                upEvent.clientY
            );

            const targetPiece = targetElement
                ? targetElement.closest(".puzzle-piece")
                : null;

            if (isDragging && targetPiece) {

                const targetPosition = Number(
                    targetPiece.dataset.position
                );

                if (targetPosition !== dragSource) {

                    swapPieces(
                        dragSource,
                        targetPosition
                    );

                }
            }

            piece.removeEventListener("pointermove", onMove);
            piece.removeEventListener("pointerup", onUp);
            piece.removeEventListener("pointercancel", onUp);

            setTimeout(() => {
                isDragging = false;
            }, 100);

        }

        piece.addEventListener("pointermove", onMove);
        piece.addEventListener("pointerup", onUp);
        piece.addEventListener("pointercancel", onUp);
    }

    /* CHECK SOLUTION */

    function isSolved() {

        return pieces.every(
            (piece, index) => piece === index
        );
    }

    function checkCompletion() {

        if (!isSolved()) {

            message.textContent =
                "Keep going, Deepu! You're getting closer.";

            return;
        }

        completed = true;

        message.textContent =
            "✨ YOU DID IT, DEEPU! ✨";

        const allPieces =
            board.querySelectorAll(".puzzle-piece");

        allPieces.forEach(piece => {
            piece.classList.add("correct");
        });

        completionMessage.classList.add("show");

        createCelebration();
    }

    /* CELEBRATION */

    function createCelebration() {

        for (let i = 0; i < 45; i++) {

            const sparkle = document.createElement("span");

            sparkle.textContent = ["✦", "✧", "✨", "★"][
                Math.floor(Math.random() * 4)
            ];

            sparkle.style.position = "fixed";
            sparkle.style.left = Math.random() * 100 + "vw";
            sparkle.style.top = Math.random() * 100 + "vh";
            sparkle.style.color = "#f5dfaa";

            sparkle.style.fontSize =
                (12 + Math.random() * 20) + "px";

            sparkle.style.pointerEvents = "none";
            sparkle.style.zIndex = "9999";

            sparkle.style.animation =
                "puzzleCelebration 2s ease-out forwards";

            document.body.appendChild(sparkle);

            setTimeout(() => sparkle.remove(), 2200);
        }
    }

    /* SHUFFLE AGAIN */

    shuffleButton.addEventListener("click", () => {

        if (!currentPhoto) return;

        startPuzzle();

        message.textContent =
            "A fresh challenge awaits you, Deepu!";

    });

    /* CELEBRATION ANIMATION */

    const style = document.createElement("style");

    style.textContent = `

        @keyframes puzzleCelebration {

            0% {
                transform: translateY(0) rotate(0deg) scale(0.5);
                opacity: 0;
            }

            30% {
                opacity: 1;
            }

            100% {
                transform: translateY(-120px) rotate(180deg) scale(1.4);
                opacity: 0;
            }

        }

    `;

    document.head.appendChild(style);

    /* START */

    loadPhotos();

    console.log("TIMELESS - Royal Memory Puzzle Ready");

});