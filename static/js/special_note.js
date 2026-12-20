/* ==========================================
   TIMELESS - A SPECIAL BIRTHDAY NOTE
   ENVELOPE OPENING & MESSAGE REVEAL
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    const envelope = document.getElementById("envelope");
    const envelopeWrapper = document.getElementById("envelopeWrapper");
    const openInstruction = document.getElementById("openInstruction");

    const messageCard = document.getElementById("messageCard");
    const messageContent = document.getElementById("messageContent");

    const actionArea = document.getElementById("actionArea");
    const replayButton = document.getElementById("replayButton");

    const particlesContainer = document.getElementById("particles");

    let isOpened = false;
    let typingTimer = null;


    /* BIRTHDAY MESSAGE */

    const birthdayMessage = `On your special day, I just want to remind you how wonderful it is to have a friend like you.

May your life always be filled with genuine smiles, beautiful opportunities, peaceful moments and countless reasons to be happy.

Never stop being yourself. Keep growing, keep shining and keep believing in all the amazing things you can achieve.

No matter where life takes you, I hope you always find people who appreciate you, support you and make you smile.

Wishing you a beautiful birthday and a year filled with happiness, success and unforgettable memories.

Keep smiling, Deepu. You deserve all the good things life has to offer!`;


    /* PARTICLE GENERATOR */

    function createParticles() {

        if (!particlesContainer) return;

        particlesContainer.innerHTML = "";

        for (let i = 0; i < 45; i++) {

            const particle = document.createElement("span");

            particle.className = "particle";

            particle.style.left = Math.random() * 100 + "%";

            particle.style.animationDuration =
                (7 + Math.random() * 12) + "s";

            particle.style.animationDelay =
                (Math.random() * 10) + "s";

            const size = 2 + Math.random() * 4;

            particle.style.width = size + "px";
            particle.style.height = size + "px";

            particlesContainer.appendChild(particle);
        }
    }


    /* TYPEWRITER EFFECT */

    function typeMessage() {

        clearInterval(typingTimer);

        messageContent.textContent = "";

        let index = 0;

        typingTimer = setInterval(() => {

            if (index < birthdayMessage.length) {

                messageContent.textContent += birthdayMessage.charAt(index);

                index++;

            } else {

                clearInterval(typingTimer);

                actionArea.classList.add("visible");

            }

        }, 24);
    }


    /* OPEN ENVELOPE */

    function openLetter() {

        if (isOpened) return;

        isOpened = true;

        envelope.classList.add("open");

        openInstruction.style.opacity = "0";

        setTimeout(() => {

            envelopeWrapper.classList.add("opened");

        }, 1100);

        setTimeout(() => {

            envelopeWrapper.style.display = "none";

            messageCard.classList.add("visible");

            typeMessage();

        }, 1700);

    }


    /* REPLAY EXPERIENCE */

    function replayExperience() {

        clearInterval(typingTimer);

        isOpened = false;

        messageContent.textContent = "";

        messageCard.classList.remove("visible");

        actionArea.classList.remove("visible");

        envelopeWrapper.style.display = "block";

        envelopeWrapper.classList.remove("opened");

        envelope.classList.remove("open");

        openInstruction.style.opacity = "1";

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }


    /* CLICK EVENTS */

    if (envelopeWrapper) {

        envelopeWrapper.addEventListener("click", openLetter);

        envelopeWrapper.addEventListener("keydown", (event) => {

            if (event.key === "Enter" || event.key === " ") {

                event.preventDefault();

                openLetter();

            }

        });

    }


    if (replayButton) {

        replayButton.addEventListener("click", replayExperience);

    }


    /* INITIALIZE */

    createParticles();

});