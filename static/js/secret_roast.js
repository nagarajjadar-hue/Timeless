/* ==========================================
   TIMELESS - DEEPU ROAST ROOM
   RANDOM COMEDY GENERATOR
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    const roastButton = document.getElementById("roastButton");
    const roastEmoji = document.getElementById("roastEmoji");
    const roastTitle = document.getElementById("roastTitle");
    const roastText = document.getElementById("roastText");
    const roastCounter = document.getElementById("roastCounter");
    const particlesContainer = document.getElementById("particles");

    let roastNumber = 0;
    let previousRoast = -1;

    // FUNNY ROAST COLLECTION

    const roasts = [

        {
            emoji: "😂",
            title: "OVERACTING QUEEN!",
            text: "Deepu, ninna acting nodi cinema directors ella retirement togondru. Industryge competition beda anta!"
        },

        {
            emoji: "🤭",
            title: "INNOCENT FACE AWARD!",
            text: "Ninna face nodidre innocent anisutte... aadre background alli full planning nadita irutte! 😂"
        },

        {
            emoji: "🤣",
            title: "ATTITUDE DEPARTMENT!",
            text: "Deepu attitude level NASA measure madoke try madtu... signal space ge hogbitthu!"
        },

        {
            emoji: "😎",
            title: "MADAM BUSY!",
            text: "Deepu busy iddini andre meaning: phone nodta iddini, aadre reply madoke royal permission illa!"
        },

        {
            emoji: "🤪",
            title: "BRAIN LOADING!",
            text: "Deepu, ninna brain loading screen nodi WiFi kooda patience lose madkonditu!"
        },

        {
            emoji: "🙈",
            title: "DRAMA QUEEN!",
            text: "Ondu small problem bandre Deepu reaction: background music haaki, interval card torisi!"
        },

        {
            emoji: "😂",
            title: "SLEEPING LEGEND!",
            text: "Deepu alarm ge snooze kodalla... alarm ge life lesson kodtale!"
        },

        {
            emoji: "😜",
            title: "GOOGLE COMPETITION!",
            text: "Google ella answer kodutte... aadre Deepu yake heege behave madtale anta adakku gothilla!"
        },

        {
            emoji: "🤣",
            title: "MOOD SWING EXPRESS!",
            text: "Deepu mood change speed nodi weather forecast kooda confuse aagide!"
        },

        {
            emoji: "🤭",
            title: "SECRET AGENT!",
            text: "Deepu yenu helalla... aadre ella information collect madirtale. FBI recruitment open ide!"
        },

        {
            emoji: "😎",
            title: "QUEEN OF EXCUSES!",
            text: "Deepu excuses list nodidre dictionary ge second edition release madbeku!"
        },

        {
            emoji: "😂",
            title: "LAUGHING MACHINE!",
            text: "Deepu nagoke reason bekaagilla... bereyavara serious face nodidru comedy sigutte!"
        },

        {
            emoji: "🤪",
            title: "CONFUSION QUEEN!",
            text: "Deepu decision togoloke time tagotale... aadre confusion create madoke lightning speed!"
        },

        {
            emoji: "🤣",
            title: "PHONE ADDICT!",
            text: "Phone battery 2% idru Deepu confidence 100%. Charger hudukodu national emergency!"
        },

        {
            emoji: "🙈",
            title: "SILENT MODE!",
            text: "Deepu silent aagiddale andre two possibilities: nidde madtiddale athava next dialogue prepare madtiddale!"
        },

        {
            emoji: "😂",
            title: "QUEEN ENTRY!",
            text: "Deepu room ge entry kododu normal alla... background alli intro song missing aste!"
        },

        {
            emoji: "😜",
            title: "TIME MANAGEMENT!",
            text: "Deepu five minutes andre normal people ge one hour. Time itself resignation kotide!"
        },

        {
            emoji: "🤭",
            title: "MEMORY POWER!",
            text: "Deepu ge bekaada vishaya full memory... aadre important work bandre brain temporary leave!"
        },

        {
            emoji: "🤣",
            title: "ULTIMATE TALENT!",
            text: "Deepu ondu simple story heloke start madtale... ending barovaga web series season 4 ready!"
        },

        {
            emoji: "😂",
            title: "ATTENTION PLEASE!",
            text: "Deepu attention siglilla andre phone silent madalla... whole world silent madbeku anta expect madtale!"
        },

        {
            emoji: "👑",
            title: "SPECIAL EDITION!",
            text: "Deepu tara character market alli sigalla. Reason: Manufacturer itself production stop madiddare! 😂"
        }

    ];


    // RANDOM ROAST GENERATOR

    function generateRoast() {

        if (!roastButton) return;

        let randomIndex;

        do {
            randomIndex = Math.floor(Math.random() * roasts.length);
        } while (randomIndex === previousRoast && roasts.length > 1);

        previousRoast = randomIndex;

        const selectedRoast = roasts[randomIndex];

        roastNumber++;

        roastButton.disabled = true;
        roastButton.textContent = "🤣 ROAST LOADING...";

        roastText.classList.add("roast-changing");

        setTimeout(function () {

            roastEmoji.textContent = selectedRoast.emoji;
            roastTitle.textContent = selectedRoast.title;
            roastText.textContent = selectedRoast.text;

            roastCounter.textContent =
                "ROAST #" + String(roastNumber).padStart(3, "0");

            roastText.classList.remove("roast-changing");

            roastButton.disabled = false;
            roastButton.textContent = "🔥 GIVE ME ANOTHER ROAST!";

            createRoastBurst();

        }, 450);
    }


    // ROAST BUTTON

    if (roastButton) {
        roastButton.addEventListener("click", generateRoast);
    }


    // FLOATING EMOJI PARTICLES

    function createParticle() {

        if (!particlesContainer) return;

        const particle = document.createElement("span");

        const emojis = ["😂", "🤣", "😜", "🤪", "🙈", "🤭", "🔥"];

        particle.className = "particle";
        particle.textContent =
            emojis[Math.floor(Math.random() * emojis.length)];

        particle.style.left = Math.random() * 100 + "%";
        particle.style.animationDuration =
            (7 + Math.random() * 8) + "s";

        particle.style.fontSize =
            (15 + Math.random() * 15) + "px";

        particlesContainer.appendChild(particle);

        setTimeout(function () {
            particle.remove();
        }, 16000);
    }


    // INITIAL PARTICLES

    for (let i = 0; i < 12; i++) {
        setTimeout(createParticle, i * 350);
    }

    setInterval(createParticle, 900);


    // FUNNY EMOJI BURST

    function createRoastBurst() {

        if (!particlesContainer) return;

        const burstEmojis = ["😂", "🤣", "🔥", "💀", "😜"];

        for (let i = 0; i < 10; i++) {

            const emoji = document.createElement("span");

            emoji.textContent =
                burstEmojis[
                    Math.floor(Math.random() * burstEmojis.length)
                ];

            emoji.style.position = "fixed";
            emoji.style.left = (35 + Math.random() * 30) + "vw";
            emoji.style.top = (45 + Math.random() * 20) + "vh";
            emoji.style.fontSize = "25px";
            emoji.style.pointerEvents = "none";
            emoji.style.zIndex = "100";
            emoji.style.transition = "all 1.2s ease";

            document.body.appendChild(emoji);

            setTimeout(function () {

                emoji.style.transform =
                    `translate(${Math.random() * 300 - 150}px, -180px) rotate(360deg)`;

                emoji.style.opacity = "0";

            }, 50);

            setTimeout(function () {
                emoji.remove();
            }, 1400);
        }
    }


    // INITIAL DISPLAY

    console.log("DEEPU ROAST ROOM ACTIVATED!");
    console.log("Warning: Deepu laughing level may increase! 😂");

});