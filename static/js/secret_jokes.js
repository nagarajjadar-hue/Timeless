document.addEventListener("DOMContentLoaded", () => {

    const jokeEmoji = document.getElementById("jokeEmoji");
    const jokeTitle = document.getElementById("jokeTitle");
    const jokeText = document.getElementById("jokeText");
    const jokeCounter = document.getElementById("jokeCounter");
    const nextJokeButton = document.getElementById("nextJokeButton");
    const particlesContainer = document.getElementById("particles");

    const jokes = [
        {
            emoji: "😂",
            title: "Deepu's Memory Power",
            text: "Deepu: Nange ella nenapide!\nAlso Deepu after 5 minutes: Naan yaake illige bande? 🤣"
        },
        {
            emoji: "🤭",
            title: "The Sleeping Champion",
            text: "Deepu alarm: Wake up madam!\nDeepu: 5 minutes.\nAlarm after 2 hours: Madam, naanu resign madtini! 😂"
        },
        {
            emoji: "😎",
            title: "Attitude Unlimited",
            text: "Deepu walk madkondu bandre runway model antha ankobeda.\nActually avlu yaarannu nodade hogta irtale! 🤣"
        },
        {
            emoji: "🍕",
            title: "Food Is Everything",
            text: "Someone: Deepu, life alli important yenu?\nDeepu: First food kodi. Philosophy aamele madona! 😂"
        },
        {
            emoji: "🤪",
            title: "The Overthinking Queen",
            text: "Deepu: Naanu overthink madalla.\nAlso Deepu at 2 AM: Avanu 'ok' andiddu yaake? Full investigation start! 🕵️"
        },
        {
            emoji: "🤣",
            title: "Battery Low",
            text: "Phone battery 2% idru Deepu tension madalla.\nBut phone alli internet illa andre emergency meeting! 😂"
        },
        {
            emoji: "🙈",
            title: "The Photo Expert",
            text: "Deepu: Nanna photo chennagilla!\nCamera: Madam, 47 photos tegedidini. Ondadru select maadi please! 😭"
        },
        {
            emoji: "😜",
            title: "One Minute Madam",
            text: "Deepu: Just one minute!\nThat one minute is longer than a full movie interval! 🤣"
        },
        {
            emoji: "🤫",
            title: "Secret Keeper",
            text: "Friend: Deepu, ondu secret helbeku.\nDeepu: Helu, nanna memory mele full trust ide!\nFive minutes later: Secret yenu? 😂"
        },
        {
            emoji: "😴",
            title: "Sleep Mode Activated",
            text: "Deepu study madoke book open madtale.\nBook: Finally!\nDeepu: 2 minutes later... good night! 😴"
        },
        {
            emoji: "💃",
            title: "Dance Department",
            text: "Music start aadre Deepu body automatic move agutte.\nStep correct idya antha kelbeda, confidence nodu! 🤣"
        },
        {
            emoji: "📱",
            title: "Phone Addiction",
            text: "Deepu: Naanu phone jaasti use madalla.\nScreen Time Report: Madam, swalpa satya heli! 😂"
        },
        {
            emoji: "😏",
            title: "The Silent Killer",
            text: "Deepu silent iddaga ella calm antha ankobedi.\nAvalu next en comedy madbeku antha plan madta irbahudu! 🤣"
        },
        {
            emoji: "🛍️",
            title: "Shopping Logic",
            text: "Deepu: Naanu shopping madalla.\nAlso Deepu: Just nodoke hogidde... 4 bags jothe return! 😂"
        },
        {
            emoji: "🤯",
            title: "Simple Question",
            text: "Friend: Deepu, tea beka coffee beka?\nDeepu: Life alli ivella difficult decisions yaake barutte? 😭"
        },
        {
            emoji: "👑",
            title: "Royal Treatment",
            text: "Deepu ge special treatment beku.\nReason: Avalu normal person alla... self-declared VIP! 🤣"
        },
        {
            emoji: "🙄",
            title: "The Expression Queen",
            text: "Deepu words use madade expression inda answer kodtale.\nSubtitle haakbeku andre separate budget beku! 😂"
        },
        {
            emoji: "😆",
            title: "Laughing Mystery",
            text: "Deepu obbale nagta iddare...\nEither joke nenapagide, illa bere yaarigu artha agada thought bandide! 🤣"
        },
        {
            emoji: "🤡",
            title: "Plan vs Reality",
            text: "Deepu: Ivattu full productive day!\nReality: Phone, snacks, sleep... repeat! 😂"
        },
        {
            emoji: "🏆",
            title: "Official Champion",
            text: "Congratulations Deepu!\nNinage award sigide: 'Most Creative Excuses of the Year!' 🏆🤣"
        }
    ];

    let previousIndex = -1;
    let jokeCount = 0;

    function getRandomJoke() {

        if (jokes.length === 0) {
            return;
        }

        let randomIndex;

        do {
            randomIndex = Math.floor(Math.random() * jokes.length);
        } while (randomIndex === previousIndex && jokes.length > 1);

        previousIndex = randomIndex;
        jokeCount++;

        const selectedJoke = jokes[randomIndex];

        jokeEmoji.textContent = selectedJoke.emoji;
        jokeTitle.textContent = selectedJoke.title;
        jokeText.textContent = selectedJoke.text;

        jokeCounter.textContent =
            "JOKE #" + String(jokeCount).padStart(2, "0");

        createJokeBurst();
    }

    function createJokeBurst() {

        const emojis = ["😂", "🤣", "😜", "🤪", "🙈", "🤭", "🎉"];

        for (let i = 0; i < 12; i++) {

            const particle = document.createElement("span");

            particle.className = "particle";
            particle.textContent =
                emojis[Math.floor(Math.random() * emojis.length)];

            particle.style.left = Math.random() * 100 + "%";
            particle.style.animationDuration =
                (4 + Math.random() * 3) + "s";

            particle.style.fontSize =
                (15 + Math.random() * 18) + "px";

            particlesContainer.appendChild(particle);

            setTimeout(() => {
                particle.remove();
            }, 7500);
        }
    }

    function createBackgroundParticles() {

        const emojis = ["😂", "🤣", "😜", "🤭", "✨"];

        setInterval(() => {

            const particle = document.createElement("span");

            particle.className = "particle";
            particle.textContent =
                emojis[Math.floor(Math.random() * emojis.length)];

            particle.style.left = Math.random() * 100 + "%";
            particle.style.animationDuration =
                (5 + Math.random() * 4) + "s";

            particlesContainer.appendChild(particle);

            setTimeout(() => {
                particle.remove();
            }, 9500);

        }, 1100);
    }

    nextJokeButton.addEventListener("click", () => {

        nextJokeButton.disabled = true;
        nextJokeButton.textContent = "LOADING COMEDY... 😂";

        getRandomJoke();

        setTimeout(() => {
            nextJokeButton.disabled = false;
            nextJokeButton.textContent = "NEXT JOKE 🤣";
        }, 450);
    });

    getRandomJoke();
    createBackgroundParticles();

});