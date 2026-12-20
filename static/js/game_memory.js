// ==========================================
// TIMELESS - MEMORY MATCH GAME
// COMPLETE GAME LOGIC
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    // GAME ELEMENTS

    const memoryBoard = document.getElementById("memoryBoard");
    const movesDisplay = document.getElementById("moves");
    const matchedDisplay = document.getElementById("matched");
    const timerDisplay = document.getElementById("timer");

    const restartButton = document.getElementById("restartButton");
    const playAgainButton = document.getElementById("playAgainButton");

    const winOverlay = document.getElementById("winOverlay");
    const finalTime = document.getElementById("finalTime");
    const finalMoves = document.getElementById("finalMoves");


    // GAME DATA

    const symbols = [
        "🌸",
        "🌙",
        "⭐",
        "🦋",
        "🌷",
        "💎",
        "🎀",
        "🧸"
    ];

    let firstCard = null;
    let secondCard = null;

    let lockBoard = false;

    let moves = 0;
    let matchedPairs = 0;

    let seconds = 0;
    let timerInterval = null;

    let gameStarted = false;
    let gameFinished = false;


    // ======================================
    // TIMER FORMAT
    // ======================================

    function formatTime(value) {

        const minutes = Math.floor(value / 60);
        const remainingSeconds = value % 60;

        return (
            String(minutes).padStart(2, "0") +
            ":" +
            String(remainingSeconds).padStart(2, "0")
        );

    }


    // ======================================
    // START TIMER
    // ======================================

    function startTimer() {

        if (gameStarted) return;

        gameStarted = true;

        timerInterval = setInterval(function () {

            seconds++;

            timerDisplay.textContent = formatTime(seconds);

        }, 1000);

    }


    // ======================================
    // STOP TIMER
    // ======================================

    function stopTimer() {

        clearInterval(timerInterval);

        timerInterval = null;

    }


    // ======================================
    // UPDATE GAME STATS
    // ======================================

    function updateStats() {

        movesDisplay.textContent = moves;

        matchedDisplay.textContent =
            matchedPairs + " / 8";

        timerDisplay.textContent = formatTime(seconds);

    }


    // ======================================
    // SHUFFLE CARDS
    // ======================================

    function shuffleCards(array) {

        const shuffled = [...array];

        for (let i = shuffled.length - 1; i > 0; i--) {

            const randomIndex = Math.floor(
                Math.random() * (i + 1)
            );

            [shuffled[i], shuffled[randomIndex]] =
                [shuffled[randomIndex], shuffled[i]];

        }

        return shuffled;

    }


    // ======================================
    // CREATE MEMORY CARD
    // ======================================

    function createCard(symbol, index) {

        const card = document.createElement("button");

        card.type = "button";
        card.className = "memory-card";

        card.dataset.symbol = symbol;
        card.setAttribute("aria-label", "Memory card " + (index + 1));

        card.innerHTML = `
            <div class="card-inner">

                <div class="card-front"></div>

                <div class="card-back">
                    <span>${symbol}</span>
                </div>

            </div>
        `;

        card.addEventListener("click", function () {

            flipCard(card);

        });

        return card;

    }


    // ======================================
    // FLIP CARD
    // ======================================

    function flipCard(card) {

        if (lockBoard) return;

        if (gameFinished) return;

        if (card === firstCard) return;

        if (
            card.classList.contains("flipped") ||
            card.classList.contains("matched")
        ) {
            return;
        }

        startTimer();

        card.classList.add("flipped");

        if (!firstCard) {

            firstCard = card;

            return;

        }

        secondCard = card;

        moves++;

        updateStats();

        checkMatch();

    }


    // ======================================
    // CHECK MATCH
    // ======================================

    function checkMatch() {

        const isMatch =
            firstCard.dataset.symbol ===
            secondCard.dataset.symbol;

        if (isMatch) {

            disableMatchedCards();

        } else {

            unflipCards();

        }

    }


    // ======================================
    // MATCHED CARDS
    // ======================================

    function disableMatchedCards() {

        firstCard.classList.add("matched");
        secondCard.classList.add("matched");

        firstCard.disabled = true;
        secondCard.disabled = true;

        matchedPairs++;

        updateStats();

        resetTurn();

        if (matchedPairs === symbols.length) {

            finishGame();

        }

    }


    // ======================================
    // WRONG MATCH
    // ======================================

    function unflipCards() {

        lockBoard = true;

        setTimeout(function () {

            firstCard.classList.remove("flipped");
            secondCard.classList.remove("flipped");

            resetTurn();

        }, 900);

    }


    // ======================================
    // RESET TURN
    // ======================================

    function resetTurn() {

        firstCard = null;
        secondCard = null;

        lockBoard = false;

    }


    // ======================================
    // GAME COMPLETED
    // ======================================

    function finishGame() {

        gameFinished = true;

        stopTimer();

        finalTime.textContent = formatTime(seconds);

        finalMoves.textContent = moves;

        setTimeout(function () {

            winOverlay.classList.add("show");

        }, 500);

    }


    // ======================================
    // START / RESTART GAME
    // ======================================

    function startGame() {

        stopTimer();

        firstCard = null;
        secondCard = null;

        lockBoard = false;

        moves = 0;
        matchedPairs = 0;

        seconds = 0;

        gameStarted = false;
        gameFinished = false;

        winOverlay.classList.remove("show");

        updateStats();

        memoryBoard.innerHTML = "";

        const allCards = shuffleCards([
            ...symbols,
            ...symbols
        ]);

        allCards.forEach(function (symbol, index) {

            const card = createCard(symbol, index);

            memoryBoard.appendChild(card);

        });

    }


    // ======================================
    // BUTTON EVENTS
    // ======================================

    restartButton.addEventListener("click", function () {

        startGame();

    });


    playAgainButton.addEventListener("click", function () {

        startGame();

    });


    // ======================================
    // INITIALIZE GAME
    // ======================================

    startGame();

    console.log(
        "TIMELESS - Memory Match Game Loaded Successfully!"
    );

});