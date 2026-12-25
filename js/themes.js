
const worlds = {
  royal: {
    color: "#e8c879",
    actors: ["🌙", "✨", "☄️", "🔮"],
    count: 65
  },
  garden: {
    color: "#a8f5b5",
    actors: ["🌸", "🦋", "🌼", "✨", "🍃"],
    count: 35
  },
  ocean: {
    color: "#9bdcff",
    actors: ["🫧", "🪼", "🐠", "✨"],
    count: 35
  },
  velvet: {
    color: "#e8a5ad",
    actors: ["🌹", "🌸", "💗", "✨"],
    count: 30
  },
  lavender: {
    color: "#e2caff",
    actors: ["🦋", "☁️", "🌙", "✨"],
    count: 40
  },
  golden: {
    color: "#ffd477",
    actors: ["☄️", "✨", "🌟", "💫"],
    count: 50
  }
};

const themeNames = Object.keys(worlds);
let currentTheme = 0;
let automaticThemes = true;
let themeTimer = null;
let actorTimer = null;

let worldLayer = document.getElementById("living-world");

if (!worldLayer) {
  worldLayer = document.createElement("div");
  worldLayer.id = "living-world";
  document.body.prepend(worldLayer);
}

function randomBetween(min, max) {
  return Math.random() * (max - min) + min;
}

function createParticles(themeName) {
  const world = worlds[themeName];
  worldLayer.innerHTML = "";

  for (let i = 0; i < world.count; i++) {
    const particle = document.createElement("span");
    particle.className = "world-particle";

    particle.style.left = randomBetween(0, 100) + "%";
    particle.style.top = randomBetween(0, 100) + "%";
    particle.style.setProperty("--size", randomBetween(2, 5) + "px");
    particle.style.setProperty("--duration", randomBetween(5, 14) + "s");
    particle.style.setProperty("--delay", randomBetween(-14, 0) + "s");
    particle.style.setProperty("--particle-color", world.color);

    worldLayer.appendChild(particle);
  }
}

function createActor(themeName) {
  const actors = worlds[themeName].actors;
  const actor = document.createElement("span");

  actor.className = "world-actor";
  actor.textContent = actors[Math.floor(Math.random() * actors.length)];

  actor.style.top = randomBetween(15, 80) + "%";
  actor.style.setProperty("--travel-time", randomBetween(12, 23) + "s");
  actor.style.setProperty("--actor-size", randomBetween(18, 32) + "px");

  worldLayer.appendChild(actor);

  actor.addEventListener("animationend", () => actor.remove());
}

function startActorMovement(themeName) {
  clearInterval(actorTimer);

  // A few decorations appear at the beginning.
  for (let i = 0; i < 3; i++) {
    setTimeout(() => createActor(themeName), i * 1800);
  }

  // Then new decorations appear occasionally.
  actorTimer = setInterval(() => {
    createActor(themeName);
  }, 6500);
}

function changeTheme(themeName) {
  if (!worlds[themeName]) return;

  document.body.dataset.theme = themeName;
  currentTheme = themeNames.indexOf(themeName);

  createParticles(themeName);
  startActorMovement(themeName);

  console.log("Living world:", themeName);
}

function selectTheme(themeName) {
  if (!worlds[themeName]) return;

  automaticThemes = false;
  clearInterval(themeTimer);
  changeTheme(themeName);
}

function resumeAutomaticThemes() {
  automaticThemes = true;
  startThemeRotation();
}

function nextTheme() {
  if (!automaticThemes) return;

  currentTheme = (currentTheme + 1) % themeNames.length;
  changeTheme(themeNames[currentTheme]);
}

function startThemeRotation() {
  clearInterval(themeTimer);

  themeTimer = setInterval(() => {
    nextTheme();
  }, 5000);
}

changeTheme("royal");
startThemeRotation();
