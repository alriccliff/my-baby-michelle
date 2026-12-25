// ============================================
// MICHELLE'S CINEMATIC INTRO
// ============================================

const starsContainer = document.getElementById("stars");
const particlesContainer = document.getElementById("particles");

function createStars(amount = 150) {
    if (!starsContainer) return;

    for (let i = 0; i < amount; i++) {
        const star = document.createElement("div");
        star.className = "star";
        star.style.left = Math.random() * 100 + "%";
        star.style.top = Math.random() * 100 + "%";
        star.style.setProperty("--duration", (2 + Math.random() * 4) + "s");
        star.style.animationDelay = Math.random() * 4 + "s";
        starsContainer.appendChild(star);
    }
}

function createParticles(amount = 35) {
    if (!particlesContainer) return;

    for (let i = 0; i < amount; i++) {
        const particle = document.createElement("div");
        particle.className = "particle";
        particle.style.left = Math.random() * 100 + "%";
        particle.style.animationDelay = Math.random() * 12 + "s";
        particle.style.setProperty("--duration", (8 + Math.random() * 12) + "s");
        particlesContainer.appendChild(particle);
    }
}

createStars();
createParticles();

const startButton = document.getElementById("startButton");

window.addEventListener("load", () => {
    if (!startButton) return;

    setTimeout(() => {
        startButton.disabled = false;
    }, 10500);
});

startButton?.addEventListener("click", () => {
    if (startButton.disabled) return;

    // Start the first song directly from the START button.
    playMichelleSong(0);

    document.getElementById("universe").classList.add("hidden");
    document.getElementById("home").classList.remove("hidden");

    document.body.style.overflow = "auto";

    console.log("Michelle's journey started. Playing Unethical.");
});