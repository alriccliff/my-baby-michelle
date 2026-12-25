
// MICHELLE'S MUSIC ROOM

const playlist = [
    { title: "Our First Song", artist: "A song for us", file: "assets/music/song1.mp3" },
    { title: "A Little Piece of Heaven", artist: "For Michelle", file: "assets/music/song2.mp3" },
    { title: "Forever Us", artist: "Our soundtrack", file: "assets/music/song3.mp3" }
];

let currentSong = 0;

const music = new Audio();
music.loop = false;
music.volume = 0.5;

function playSong(index) {
    currentSong = (index + playlist.length) % playlist.length;

    music.src = playlist[currentSong].file;
    music.play().catch(() => {
        console.log("Press the play button to start the music.");
    });

    renderPlaylist();
    updateMusicButton();
}

function toggleMusic() {
    if (!music.src) {
        playSong(currentSong);
        return;
    }

    if (music.paused) {
        music.play();
    } else {
        music.pause();
    }

    updateMusicButton();
}

function nextSong() {
    playSong(currentSong + 1);
}

function previousSong() {
    playSong(currentSong - 1);
}

function setMusicVolume(value) {
    music.volume = Number(value);
}

function renderPlaylist() {
    const list = document.getElementById("playlist");
    if (!list) return;

    list.innerHTML = "";

    playlist.forEach((song, index) => {
        const item = document.createElement("button");
        item.className = "playlist-song";
        item.textContent =
            (index === currentSong ? "♫  " : "♪  ") +
            song.title + " — " + song.artist;

        item.onclick = () => playSong(index);
        list.appendChild(item);
    });
}

function updateMusicButton() {
    const button = document.getElementById("musicToggle");
    if (button) {
        button.textContent = music.paused ? "▶ PLAY MUSIC" : "Ⅱ PAUSE MUSIC";
    }
}

music.addEventListener("ended", nextSong);
music.addEventListener("play", updateMusicButton);
music.addEventListener("pause", updateMusicButton);

document.addEventListener("DOMContentLoaded", renderPlaylist);
