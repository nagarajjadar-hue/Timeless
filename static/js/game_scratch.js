document.addEventListener("DOMContentLoaded", () => {

    const introSection = document.getElementById("introSection");
    const scratchSection = document.getElementById("scratchSection");

    const startButton = document.getElementById("startButton");
    const resetButton = document.getElementById("resetButton");

    const canvas = document.getElementById("scratchCanvas");
    const ctx = canvas.getContext("2d");

    const progressFill = document.getElementById("progressFill");
    const progressText = document.getElementById("progressText");

    const revealMessage = document.getElementById("revealMessage");

    let isScratching = false;
    let isRevealed = false;
    let lastProgressCheck = 0;

    const revealThreshold = 55;
    const brushSize = 30;

    function setupCanvas() {
        const rect = canvas.getBoundingClientRect();

        const pixelRatio = Math.max(1, window.devicePixelRatio || 1);

        canvas.width = Math.round(rect.width * pixelRatio);
        canvas.height = Math.round(rect.height * pixelRatio);

        ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

        drawScratchLayer();
    }

    function drawScratchLayer() {
        const rect = canvas.getBoundingClientRect();

        ctx.globalCompositeOperation = "source-over";

        const gradient = ctx.createLinearGradient(
            0, 0, rect.width, rect.height
        );

        gradient.addColorStop(0, "#fff0c6");
        gradient.addColorStop(0.25, "#d9b56d");
        gradient.addColorStop(0.5, "#f6dda0");
        gradient.addColorStop(0.75, "#bd9252");
        gradient.addColorStop(1, "#f2d18c");

        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, rect.width, rect.height);

        ctx.fillStyle = "rgba(91, 57, 38, 0.12)";
        ctx.font = "bold 12px Arial";
        ctx.textAlign = "center";

        ctx.fillText(
            "✦  SCRATCH TO REVEAL  ✦",
            rect.width / 2,
            rect.height / 2 - 10
        );

        ctx.font = "45px Arial";
        ctx.fillText("🎁", rect.width / 2, rect.height / 2 + 45);

        ctx.font = "11px Arial";
        ctx.fillText(
            "A SURPRISE IS WAITING FOR YOU",
            rect.width / 2,
            rect.height / 2 + 75
        );

        ctx.strokeStyle = "rgba(255,255,255,0.5)";
        ctx.lineWidth = 2;

        for (let i = 0; i < 18; i++) {
            const x = Math.random() * rect.width;
            const y = Math.random() * rect.height;

            ctx.beginPath();
            ctx.arc(x, y, 2, 0, Math.PI * 2);
            ctx.stroke();
        }

        ctx.globalCompositeOperation = "destination-out";
    }

    function getPosition(event) {
        const rect = canvas.getBoundingClientRect();

        return {
            x: event.clientX - rect.left,
            y: event.clientY - rect.top
        };
    }

    function scratch(event) {
        if (!isScratching || isRevealed) return;

        const position = getPosition(event);

        ctx.globalCompositeOperation = "destination-out";

        ctx.beginPath();
        ctx.arc(
            position.x,
            position.y,
            brushSize,
            0,
            Math.PI * 2
        );

        ctx.fill();

        checkProgress();
    }

    function checkProgress() {
        const now = Date.now();

        if (now - lastProgressCheck < 300) return;

        lastProgressCheck = now;

        const imageData = ctx.getImageData(
            0,
            0,
            canvas.width,
            canvas.height
        );

        const data = imageData.data;

        let transparentPixels = 0;

        for (let i = 3; i < data.length; i += 16) {
            if (data[i] < 128) {
                transparentPixels++;
            }
        }

        const totalPixels = Math.ceil(data.length / 16);

        const percentage = Math.min(
            100,
            Math.round((transparentPixels / totalPixels) * 100)
        );

        progressFill.style.width = `${percentage}%`;

        progressText.textContent =
            `Scratch to reveal your surprise · ${percentage}%`;

        if (percentage >= revealThreshold) {
            revealSurprise();
        }
    }

    function revealSurprise() {
        if (isRevealed) return;

        isRevealed = true;
        isScratching = false;

        canvas.style.transition = "opacity 0.8s ease";
        canvas.style.opacity = "0";
        canvas.style.pointerEvents = "none";

        progressFill.style.width = "100%";
        progressText.textContent = "Surprise completely revealed!";

        revealMessage.classList.remove("hidden");

        createCelebration();

        setTimeout(() => {
            canvas.style.display = "none";
        }, 850);
    }

    function createCelebration() {
        const container = document.getElementById("particles");

        if (!container) return;

        const symbols = ["✨", "🌸", "⭐", "💛", "🎉"];

        for (let i = 0; i < 35; i++) {
            const particle = document.createElement("span");

            particle.textContent =
                symbols[Math.floor(Math.random() * symbols.length)];

            particle.style.position = "absolute";
            particle.style.left = `${Math.random() * 100}%`;
            particle.style.top = `${Math.random() * 100}%`;
            particle.style.fontSize = `${14 + Math.random() * 16}px`;
            particle.style.animation = `floatUp ${3 + Math.random() * 4}s linear forwards`;

            container.appendChild(particle);

            setTimeout(() => {
                particle.remove();
            }, 7000);
        }
    }

    function startGame() {
        introSection.classList.add("hidden");
        scratchSection.classList.remove("hidden");

        revealMessage.classList.add("hidden");

        canvas.style.display = "block";
        canvas.style.opacity = "1";
        canvas.style.pointerEvents = "auto";

        progressFill.style.width = "0%";
        progressText.textContent = "Scratch to reveal your surprise · 0%";

        isScratching = false;
        isRevealed = false;
        lastProgressCheck = 0;

        requestAnimationFrame(() => {
            setupCanvas();
        });
    }

    function resetGame() {
        startGame();
    }

    canvas.addEventListener("pointerdown", event => {
        if (isRevealed) return;

        isScratching = true;

        if (canvas.setPointerCapture) {
            canvas.setPointerCapture(event.pointerId);
        }

        scratch(event);
    });

    canvas.addEventListener("pointermove", scratch);

    canvas.addEventListener("pointerup", () => {
        isScratching = false;
        checkProgress();
    });

    canvas.addEventListener("pointercancel", () => {
        isScratching = false;
    });

    canvas.addEventListener("lostpointercapture", () => {
        isScratching = false;
    });

    startButton.addEventListener("click", startGame);
    resetButton.addEventListener("click", resetGame);

    function createParticles() {
        const container = document.getElementById("particles");

        if (!container) return;

        for (let i = 0; i < 20; i++) {
            const particle = document.createElement("span");

            particle.className = "particle";
            particle.style.left = `${Math.random() * 100}%`;
            particle.style.animationDelay = `${Math.random() * 8}s`;
            particle.style.animationDuration = `${6 + Math.random() * 7}s`;

            container.appendChild(particle);
        }
    }

    createParticles();

    window.addEventListener("resize", () => {
        if (!scratchSection.classList.contains("hidden") && !isRevealed) {
            setupCanvas();
        }
    });

});