const scenes = [
    {
        icon: "😭",
        title: "THE EMOTIONAL QUEEN",
        description: "Ninna favourite chocolate mugidu hoytu anta imagine maadu. Iga world end aadange reaction kodu!",
        instruction: "CHALLENGE: Give your most dramatic crying face!"
    },
    {
        icon: "👑",
        title: "THE ROYAL PRINCESS",
        description: "Neenu palace queen. Servants chocolate tarodu late madidare. Iga avarige warning kodu!",
        instruction: "CHALLENGE: Act like a furious queen!"
    },
    {
        icon: "😱",
        title: "THE BIGGEST SHOCK",
        description: "Ninna phone battery 1% ide... charger bere room alli ide. Idakkinta dodda tragedy ideya?",
        instruction: "CHALLENGE: Show your shocked expression!"
    },
    {
        icon: "🕵️",
        title: "THE SECRET DETECTIVE",
        description: "Yaaro ninna snacks thindiddare. Investigation start maadu, Detective Deepu!",
        instruction: "CHALLENGE: Act like a serious detective!"
    },
    {
        icon: "😂",
        title: "THE FAKE LAUGH",
        description: "Yaaro boring joke helidare. Funny illa aadru full sincere aagi nagbeku!",
        instruction: "CHALLENGE: Give your most fake laugh!"
    },
    {
        icon: "💃",
        title: "THE SUPERSTAR ENTRY",
        description: "Room olage entry kodbeku like world-famous celebrity. Camera illa, fans illa!",
        instruction: "CHALLENGE: Perform a superstar entry!"
    },
    {
        icon: "🤨",
        title: "THE SUSPICIOUS FRIEND",
        description: "Friend 'Naan yenu madilla' anta helta iddane. But ninge doubt ide!",
        instruction: "CHALLENGE: Give your suspicious look!"
    },
    {
        icon: "🥺",
        title: "THE INNOCENT FACE",
        description: "Mistake neene madidya. But blame bere avrige hogbeku. Innocent face activate maadu!",
        instruction: "CHALLENGE: Look completely innocent!"
    },
    {
        icon: "🎤",
        title: "THE OSCAR SPEECH",
        description: "Ninge best actress award sikkide. Speech kodbeku... but award plastic spoon!",
        instruction: "CHALLENGE: Give your Oscar-winning speech!"
    },
    {
        icon: "🤣",
        title: "THE FINAL BOSS",
        description: "Ninna acting nodi audience confuse aagiddare. Iga one final overacting performance kodu!",
        instruction: "CHALLENGE: Show your ultimate acting talent!"
    }
];

const sceneNumber = document.getElementById("sceneNumber");
const sceneIcon = document.getElementById("sceneIcon");
const sceneTitle = document.getElementById("sceneTitle");
const sceneDescription = document.getElementById("sceneDescription");
const sceneInstruction = document.getElementById("sceneInstruction");

const sceneCount = document.getElementById("sceneCount");
const startDramaButton = document.getElementById("startDramaButton");
const stage = document.querySelector(".stage");
const particles = document.getElementById("particles");

let completedScenes = 0;
let previousScene = -1;
let isPlaying = false;

function getRandomScene() {
    let index;

    do {
        index = Math.floor(Math.random() * scenes.length);
    } while (index === previousScene && scenes.length > 1);

    previousScene = index;

    return scenes[index];
}

function createParticles() {
    const symbols = ["✨", "🎭", "⭐", "😂", "🎬"];

    for (let i = 0; i < 16; i++) {
        const particle = document.createElement("span");

        particle.className = "particle";
        particle.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        particle.style.left = Math.random() * 100 + "%";
        particle.style.animationDelay = Math.random() * 1.5 + "s";

        particles.appendChild(particle);

        setTimeout(() => {
            particle.remove();
        }, 5000);
    }
}

function startDrama() {
    if (isPlaying) return;

    isPlaying = true;
    startDramaButton.disabled = true;
    startDramaButton.textContent = "PREPARING THE SCENE... 🎬";

    const scene = getRandomScene();

    sceneInstruction.textContent = "LIGHTS... CAMERA... ACTION!";

    setTimeout(() => {
        completedScenes++;

        sceneNumber.textContent =
            "SCENE " + String(completedScenes).padStart(2, "0");

        sceneIcon.textContent = scene.icon;
        sceneTitle.textContent = scene.title;
        sceneDescription.textContent = scene.description;
        sceneInstruction.textContent = scene.instruction;

        sceneCount.textContent = completedScenes;

        stage.classList.remove("playing");
        void stage.offsetWidth;
        stage.classList.add("playing");

        createParticles();

        startDramaButton.disabled = false;
        startDramaButton.textContent = "NEXT DRAMA SCENE 🎭";

        isPlaying = false;

    }, 1100);
}

startDramaButton.addEventListener("click", startDrama);