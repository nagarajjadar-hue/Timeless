document.addEventListener("DOMContentLoaded", () => {

    const board = document.getElementById("puzzleBoard");
    const moveDisplay = document.getElementById("moveCount");
    const timerDisplay = document.getElementById("timer");
    const message = document.getElementById("puzzleMessage");

    const shuffleButton = document.getElementById("shuffleButton");
    const restartButton = document.getElementById("restartButton");
    const playAgainButton = document.getElementById("playAgainButton");

    const winOverlay = document.getElementById("winOverlay");
    const finalMoves = document.getElementById("finalMoves");
    const finalTime = document.getElementById("finalTime");

    let pieces = [];
    let selectedPiece = null;
    let moves = 0;
    let seconds = 0;
    let timerInterval = null;
    let timerStarted = false;
    let gameFinished = false;
    let draggedPiece = null;

    const TOTAL_PIECES = 9;

    // FLOATING PARTICLES

    const particlesContainer = document.getElementById("particles");

    function createParticles() {
        if (!particlesContainer) return;

        for (let i = 0; i < 35; i++) {
            const particle = document.createElement("div");

            particle.className = "particle";
            particle.style.left = Math.random() * 100 + "%";
            particle.style.animationDuration = (7 + Math.random() * 12) + "s";
            particle.style.animationDelay = Math.random() * 10 + "s";

            particlesContainer.appendChild(particle);
        }
    }

    createParticles();


    // TIMER

    function formatTime(value) {
        const minutes = Math.floor(value / 60);
        const remainingSeconds = value % 60;

        return String(minutes).padStart(2, "0") + ":" +
               String(remainingSeconds).padStart(2, "0");
    }

    function startTimer() {
        if (timerStarted || gameFinished) return;

        timerStarted = true;

        timerInterval = setInterval(() => {
            seconds++;

            timerDisplay.textContent = formatTime(seconds);
        }, 1000);
    }

    function stopTimer() {
        clearInterval(timerInterval);
        timerInterval = null;
    }


    // SHUFFLE

    function shufflePieces() {
        const shuffled = [...Array(TOTAL_PIECES).keys()];

        do {
            for (let i = shuffled.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));

                [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
            }
        } while (
            shuffled.every((value, index) => value === index) ||
            isSolvable(shuffled) === false
        );

        return shuffled;
    }


    // CHECK PUZZLE SOLVABILITY

    function isSolvable(array) {
        let inversions = 0;

        for (let i = 0; i < array.length; i++) {
            for (let j = i + 1; j < array.length; j++) {
                if (array[i] !== 8 && array[j] !== 8 &&
                    array[i] > array[j]) {
                    inversions++;
                }
            }
        }

        return inversions % 2 === 0;
    }


    // CREATE BOARD

    function createBoard() {
        board.innerHTML = "";

        pieces.forEach((piece, index) => {

            const tile = document.createElement("div");

            tile.className = "puzzle-piece";
            tile.dataset.value = piece;
            tile.dataset.position = index;

            if (piece === 8) {
                tile.textContent = "";
                tile.style.background = "rgba(255,255,255,0.025)";
                tile.style.border = "1px dashed rgba(217,173,117,0.2)";
                tile.style.cursor = "default";
            } else {
                tile.textContent = piece + 1;
                tile.draggable = true;

                tile.addEventListener("click", () => {
                    handleSelection(tile);
                });

                tile.addEventListener("dragstart", (event) => {
                    if (gameFinished) {
                        event.preventDefault();
                        return;
                    }

                    draggedPiece = tile;
                    tile.classList.add("dragging");

                    event.dataTransfer.setData("text/plain", piece);
                });

                tile.addEventListener("dragend", () => {
                    tile.classList.remove("dragging");
                    draggedPiece = null;
                });

                tile.addEventListener("dragover", (event) => {
                    event.preventDefault();
                });

                tile.addEventListener("dragenter", () => {
                    tile.classList.add("drag-over");
                });

                tile.addEventListener("dragleave", () => {
                    tile.classList.remove("drag-over");
                });

                tile.addEventListener("drop", (event) => {
                    event.preventDefault();
                    tile.classList.remove("drag-over");

                    if (!draggedPiece || gameFinished) return;

                    const first = Number(draggedPiece.dataset.position);
                    const second = Number(tile.dataset.position);

                    swapPieces(first, second);
                });
            }

            board.appendChild(tile);
        });
    }


    // CLICK SELECTION

    function handleSelection(tile) {
        if (gameFinished) return;

        startTimer();

        const position = Number(tile.dataset.position);

        if (selectedPiece === null) {
            selectedPiece = position;
            tile.classList.add("selected");
            message.textContent = "Now select another piece to swap.";
            return;
        }

        if (selectedPiece === position) {
            selectedPiece = null;
            createBoard();
            message.textContent = "Select a piece to begin.";
            return;
        }

        swapPieces(selectedPiece, position);
    }


    // SWAP PIECES

    function swapPieces(first, second) {
        if (gameFinished || first === second) return;

        startTimer();

        [pieces[first], pieces[second]] =
            [pieces[second], pieces[first]];

        moves++;

        moveDisplay.textContent = moves;

        selectedPiece = null;

        createBoard();

        message.textContent = "Keep going! You're getting closer.";

        checkWin();
    }


    // CHECK COMPLETION

    function checkWin() {
        const completed = pieces.every((piece, index) => piece === index);

        if (completed) {
            gameFinished = true;

            stopTimer();

            finalMoves.textContent = moves;
            finalTime.textContent = formatTime(seconds);

            message.textContent = "Amazing! Puzzle completed.";

            setTimeout(() => {
                winOverlay.classList.add("show");
            }, 400);
        }
    }


    // START NEW GAME

    function newGame() {
        stopTimer();

        pieces = shufflePieces();

        selectedPiece = null;
        draggedPiece = null;

        moves = 0;
        seconds = 0;

        timerStarted = false;
        gameFinished = false;

        moveDisplay.textContent = "0";
        timerDisplay.textContent = "00:00";

        message.textContent = "Arrange all the pieces to complete the picture.";

        winOverlay.classList.remove("show");

        createBoard();
    }


    // BUTTON EVENTS

    shuffleButton.addEventListener("click", newGame);

    restartButton.addEventListener("click", newGame);

    playAgainButton.addEventListener("click", newGame);


    // INITIALIZE

    newGame();

});