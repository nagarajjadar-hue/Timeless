// ==========================================
// TIMELESS - DEEPIKA MEMORY PUZZLE ❤️
// PHOTO REVEAL + CELEBRATION ANIMATION
// MOBILE BUTTON VISIBILITY FIX
// ==========================================

const puzzleBoard = document.getElementById("puzzleBoard");
const puzzleMessage = document.getElementById("puzzleMessage");
const moveCounter = document.getElementById("moveCounter");

let pieces = [];
let photoURL = "";
let moves = 0;
let draggedPiece = null;
let selectedPiece = null;
let puzzleCompleted = false;
let activePointerId = null;


// ==========================================
// 1. LOAD RANDOM PHOTO
// ==========================================

async function loadPuzzle() {
    try {
        puzzleMessage.textContent = "Loading your beautiful memory...";

        const response = await fetch("/api/puzzle-photos");

        if (!response.ok) {
            throw new Error("Unable to load photos");
        }

        const photos = await response.json();

        if (!photos.length) {
            throw new Error("No photos available");
        }

        const previousPhoto = localStorage.getItem("timelessLastPhoto");

        let availablePhotos = photos.filter(
            photo => photo !== previousPhoto
        );

        if (!availablePhotos.length) {
            availablePhotos = photos;
        }

        photoURL = availablePhotos[
            Math.floor(Math.random() * availablePhotos.length)
        ];

        localStorage.setItem("timelessLastPhoto", photoURL);

        const image = new Image();

        image.onload = startPuzzle;

        image.onerror = function () {
            puzzleMessage.textContent = "Unable to load your photo.";
        };

        image.src = photoURL;

    } catch (error) {
        console.error("Puzzle error:", error);

        puzzleMessage.textContent =
            "Something went wrong while loading the puzzle.";
    }
}


// ==========================================
// 2. START PUZZLE
// ==========================================

function startPuzzle() {
    pieces = [0, 1, 2, 3, 4, 5, 6, 7, 8];

    for (let i = pieces.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [pieces[i], pieces[j]] = [pieces[j], pieces[i]];
    }

    if (pieces.every((value, index) => value === index)) {
        [pieces[0], pieces[1]] = [pieces[1], pieces[0]];
    }

    moves = 0;
    draggedPiece = null;
    selectedPiece = null;
    puzzleCompleted = false;
    activePointerId = null;

    puzzleBoard.classList.remove("completed");

    const oldButton = document.getElementById("continueToSurprise");
    if (oldButton) oldButton.remove();

    const oldMoveMessage = document.getElementById("completionMoveMessage");
    if (oldMoveMessage) oldMoveMessage.remove();

    updateMoves();
    renderPuzzle();

    puzzleMessage.textContent =
        "Drag one piece onto another to swap their positions, Deepu. ❤️";
}


// ==========================================
// 3. RENDER PUZZLE
// ==========================================

function renderPuzzle() {
    puzzleBoard.innerHTML = "";

    pieces.forEach((pieceNumber, position) => {
        const piece = document.createElement("div");

        piece.className = "puzzle-piece";
        piece.dataset.position = position;

        const row = Math.floor(pieceNumber / 3);
        const column = pieceNumber % 3;

        piece.style.backgroundImage = `url("${photoURL}")`;
        piece.style.backgroundSize = "300% 300%";

        piece.style.backgroundPosition =
            `${column * 50}% ${row * 50}%`;

        piece.style.touchAction = "none";
        piece.style.cursor = "grab";

        if (selectedPiece === position) {
            piece.classList.add("selected");
        }

        puzzleBoard.appendChild(piece);
    });
}


// ==========================================
// 4. SWAP PIECES
// ==========================================

function swapPieces(firstPosition, secondPosition) {
    if (puzzleCompleted) return;
    if (firstPosition === secondPosition) return;

    if (
        firstPosition < 0 ||
        secondPosition < 0 ||
        firstPosition >= 9 ||
        secondPosition >= 9
    ) {
        return;
    }

    const temp = pieces[firstPosition];

    pieces[firstPosition] = pieces[secondPosition];
    pieces[secondPosition] = temp;

    moves++;

    selectedPiece = null;
    draggedPiece = null;

    updateMoves();
    renderPuzzle();
    checkPuzzleComplete();
}


// ==========================================
// 5. FIND PIECE UNDER POINTER
// ==========================================

function findPieceAtPoint(x, y) {
    const element = document.elementFromPoint(x, y);

    if (!element) return null;

    const piece = element.closest(".puzzle-piece");

    if (!piece || !puzzleBoard.contains(piece)) {
        return null;
    }

    return piece;
}


// ==========================================
// 6. POINTER DOWN
// ==========================================

puzzleBoard.addEventListener("pointerdown", function (event) {
    if (puzzleCompleted) return;

    const piece = event.target.closest(".puzzle-piece");

    if (!piece) return;

    event.preventDefault();

    draggedPiece = piece;
    activePointerId = event.pointerId;

    piece.classList.add("dragging");

    puzzleMessage.textContent =
        "Now drop it onto another piece!";
});


// ==========================================
// 7. POINTER UP
// ==========================================

document.addEventListener("pointerup", function (event) {
    if (draggedPiece === null) return;
    if (event.pointerId !== activePointerId) return;

    const sourcePosition =
        Number(draggedPiece.dataset.position);

    const targetPiece =
        findPieceAtPoint(event.clientX, event.clientY);

    if (targetPiece) {
        const targetPosition =
            Number(targetPiece.dataset.position);

        if (sourcePosition !== targetPosition) {
            swapPieces(sourcePosition, targetPosition);
        } else {
            draggedPiece.classList.remove("dragging");
        }
    } else {
        draggedPiece.classList.remove("dragging");
    }

    draggedPiece = null;
    activePointerId = null;
});


// ==========================================
// 8. POINTER CANCEL
// ==========================================

document.addEventListener("pointercancel", function (event) {
    if (event.pointerId !== activePointerId) return;

    if (draggedPiece) {
        draggedPiece.classList.remove("dragging");
    }

    draggedPiece = null;
    activePointerId = null;
});


// ==========================================
// 9. CLICK TO SELECT AND SWAP
// ==========================================

puzzleBoard.addEventListener("click", function (event) {
    const piece = event.target.closest(".puzzle-piece");

    if (!piece || puzzleCompleted) return;
    if (draggedPiece !== null) return;

    const position = Number(piece.dataset.position);

    if (selectedPiece === null) {
        selectedPiece = position;
        renderPuzzle();

    } else if (selectedPiece === position) {
        selectedPiece = null;
        renderPuzzle();

    } else {
        swapPieces(selectedPiece, position);
    }
});


// ==========================================
// 10. MOVE COUNTER
// ==========================================

function updateMoves() {
    moveCounter.textContent = `MOVES: ${moves}`;
}


// ==========================================
// 11. PHOTO REVEAL CELEBRATION
// ==========================================

function celebrateCompletion() {
    puzzleBoard.classList.add("completed");

    puzzleBoard.animate(
        [
            {
                transform: "scale(0.94)",
                opacity: 0.65,
                filter: "brightness(0.7)"
            },
            {
                transform: "scale(1.04)",
                opacity: 1,
                filter: "brightness(1.25)"
            },
            {
                transform: "scale(1)",
                opacity: 1,
                filter: "brightness(1)"
            }
        ],
        {
            duration: 1100,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)"
        }
    );

    const allPieces =
        puzzleBoard.querySelectorAll(".puzzle-piece");

    allPieces.forEach((piece, index) => {
        piece.animate(
            [
                { filter: "brightness(1)" },
                { filter: "brightness(1.8)" },
                { filter: "brightness(1)" }
            ],
            {
                duration: 900,
                delay: index * 70,
                easing: "ease-in-out"
            }
        );
    });

    puzzleMessage.textContent =
        "✨ A BEAUTIFUL MEMORY COMPLETED! ✨";

    puzzleMessage.style.fontSize = "17px";
    puzzleMessage.style.fontWeight = "bold";
    puzzleMessage.style.color = "#f5dfaa";

    puzzleMessage.animate(
        [
            {
                opacity: 0,
                transform: "translateY(12px)"
            },
            {
                opacity: 1,
                transform: "translateY(0)"
            }
        ],
        {
            duration: 1000,
            easing: "ease-out"
        }
    );

    const moveMessage = document.createElement("p");

    moveMessage.id = "completionMoveMessage";

    moveMessage.textContent =
        `You completed this beautiful memory in ${moves} moves!`;

    moveMessage.style.color = "#e7c27e";
    moveMessage.style.textAlign = "center";
    moveMessage.style.marginTop = "12px";
    moveMessage.style.lineHeight = "1.6";

    puzzleMessage.after(moveMessage);

    createSurpriseButton();
}


// ==========================================
// 12. RESPONSIVE SURPRISE BUTTON
// ==========================================

function createSurpriseButton() {
    if (document.getElementById("continueToSurprise")) {
        return;
    }

    const button = document.createElement("button");

    button.id = "continueToSurprise";
    button.type = "button";

    button.textContent = "UNLOCK YOUR SURPRISE ✦";

    button.style.display = "block";
    button.style.width = "fit-content";
    button.style.maxWidth = "90%";
    button.style.minHeight = "50px";
    button.style.margin = "25px auto 20px";
    button.style.padding = "15px 25px";

    button.style.background =
        "linear-gradient(135deg, #d8b46a, #f5dfaa)";

    button.style.color = "#24152e";
    button.style.border = "none";
    button.style.borderRadius = "30px";
    button.style.fontSize = "14px";
    button.style.fontWeight = "bold";
    button.style.letterSpacing = "1px";
    button.style.cursor = "pointer";

    button.style.boxShadow =
        "0 0 25px rgba(216,180,106,0.3)";

    button.style.position = "relative";
    button.style.zIndex = "10";
    button.style.visibility = "visible";
    button.style.opacity = "1";
    button.style.whiteSpace = "normal";

    button.style.webkitTapHighlightColor = "transparent";

    button.addEventListener("click", function () {
        button.disabled = true;

        button.textContent =
            "PREPARING YOUR SURPRISE... ✨";

        setTimeout(() => {
            window.location.href = "/surprise";
        }, 800);
    });

    const container =
        document.querySelector(".puzzle-container");

    container.appendChild(button);

    // Ensure the button is visible on mobile screens too.
    requestAnimationFrame(() => {
        button.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    });
}


// ==========================================
// 13. CHECK PUZZLE COMPLETION
// ==========================================

function checkPuzzleComplete() {
    const completed = pieces.every(
        (value, index) => value === index
    );

    if (completed) {
        puzzleCompleted = true;
        selectedPiece = null;

        renderPuzzle();
        celebrateCompletion();

        console.log(
            "TIMELESS - DEEPIKA COMPLETED THE MEMORY PUZZLE!"
        );
    }
}


// ==========================================
// 14. LOAD PUZZLE
// ==========================================

if (puzzleBoard) {
    loadPuzzle();
}

console.log(
    "TIMELESS - Deepika Memory Puzzle Ready ❤️"
);