
const birthday = new Date("2026-12-26T00:00:00+03:00").getTime();

function updateCountdown() {
    const now = Date.now();
    const distance = birthday - now;

    const days = Math.max(0, Math.floor(distance / (1000 * 60 * 60 * 24)));
    const hours = Math.max(0, Math.floor((distance / (1000 * 60 * 60)) % 24));
    const minutes = Math.max(0, Math.floor((distance / (1000 * 60)) % 60));
    const seconds = Math.max(0, Math.floor((distance / 1000) % 60));

    document.getElementById("days").textContent = String(days).padStart(2, "0");
    document.getElementById("hours").textContent = String(hours).padStart(2, "0");
    document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
    document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);
