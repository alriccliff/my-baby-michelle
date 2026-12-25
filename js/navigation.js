// ============================================
// MICHELLE'S LIVING UNIVERSE
// Navigation, Music, Memories and Surprises
// ============================================

const michellePlaylist = [
    {
        title: "Unethical",
        artist: "Faouzia",
        file: "assets/music/song4.m4a"
    },
    {
        title: "Our First Song",
        artist: "A song for us",
        file: "assets/music/song1.mp3"
    },
    {
        title: "A Thousand Years",
        artist: "Christina Perri",
        file: "assets/music/song2.m4a"
    },
    {
        title: "Heart Attack",
        artist: "Demi Lovato",
        file: "assets/music/song3.m4a"
    }
];

let currentSong = 0;
let michelleMusic = new Audio();

michelleMusic.volume = 0.5;
michelleMusic.loop = false;

function playMichelleSong(index) {
    if (!michellePlaylist.length) return;

    currentSong = (index + michellePlaylist.length) % michellePlaylist.length;

    const song = michellePlaylist[currentSong];

    michelleMusic.pause();
    michelleMusic.src = song.file;
    michelleMusic.load();

    michelleMusic.play()
        .then(() => {
            console.log("Now playing:", song.title);
            updateMusicPlayer();
        })
        .catch(error => {
            console.error("Could not play " + song.title + ":", error);
            updateMusicPlayer();
        });
}

function toggleMichelleMusic() {
    if (michelleMusic.paused) {
        if (!michelleMusic.src) {
            playMichelleSong(currentSong);
        } else {
            michelleMusic.play()
                .catch(error => console.error("Playback error:", error));
        }
    } else {
        michelleMusic.pause();
    }

    updateMusicPlayer();
}

function nextMichelleSong() {
    playMichelleSong(currentSong + 1);
}

function previousMichelleSong() {
    playMichelleSong(currentSong - 1);
}

function changeMichelleVolume(value) {
    michelleMusic.volume = Math.max(0, Math.min(1, Number(value)));
}

function updateMusicPlayer() {
    const song = michellePlaylist[currentSong];

    if (!song) return;

    const title = document.getElementById("songTitle");
    const artist = document.getElementById("songArtist");
    const playButton = document.getElementById("musicPlayButton");

    if (title) title.textContent = song.title;
    if (artist) artist.textContent = song.artist;

    if (playButton) {
        playButton.textContent = michelleMusic.paused ? "▶ PLAY" : "Ⅱ PAUSE";
    }
}

michelleMusic.addEventListener("ended", nextMichelleSong);
michelleMusic.addEventListener("play", updateMusicPlayer);
michelleMusic.addEventListener("pause", updateMusicPlayer);


// ============================================
// CHAPTER NAVIGATION
// ============================================

function showChapter(chapter) {
    const section = document.getElementById("chapterContent");
    const display = document.getElementById("chapterDisplay");

    if (!section || !display) return;

    const chapters = {
        memories: `
            <div class="chapter-inner">
                <p class="chapter-eyebrow">OUR LITTLE COLLECTION</p>
                <h2>Our Memories</h2>
                <p>Every beautiful story is made of little moments. These are the moments I wish I could keep forever.</p>
                <div class="memory-gallery">
                    <div class="memory-card">
                        <div class="memory-placeholder">✦</div>
                        <h3>A Beautiful Beginning</h3>
                        <p>The beginning of something special.</p>
                    </div>
                    <div class="memory-card">
                        <div class="memory-placeholder">♡</div>
                        <h3>My Favourite Smile</h3>
                        <p>A smile that makes everything brighter.</p>
                    </div>
                    <div class="memory-card">
                        <div class="memory-placeholder">✧</div>
                        <h3>Forever Moments</h3>
                        <p>Little memories, endless meaning.</p>
                    </div>
                </div>
                <p class="chapter-note">More memories are waiting to be added here.</p>
            </div>
        `,

        music: `
            <div class="chapter-inner">
                <p class="chapter-eyebrow">THE SOUNDTRACK OF US</p>
                <h2>Our Soundtrack</h2>
                <p>Some feelings are too beautiful for words. So I collected a few songs for you.</p>
                <div class="music-player">
                    <div class="music-disc">♫</div>
                    <h3 id="songTitle">Unethical</h3>
                    <p id="songArtist">Faouzia</p>
                    <div class="music-controls">
                        <button onclick="previousMichelleSong()">⏮</button>
                        <button id="musicPlayButton" onclick="toggleMichelleMusic()">▶ PLAY</button>
                        <button onclick="nextMichelleSong()">⏭</button>
                    </div>
                    <div class="volume-control">
                        <label for="musicVolume">VOLUME</label>
                        <input id="musicVolume" type="range" min="0" max="1" step="0.05" value="0.5" oninput="changeMichelleVolume(this.value)">
                    </div>
                </div>
                <p class="chapter-note">Let the music play while you explore your universe.</p>
            </div>
        `,

        letter: `
            <div class="chapter-inner love-letter">
                <p class="chapter-eyebrow">A LETTER FROM MY HEART</p>
                <h2>My Baby Michelle</h2>
                <div class="letter-paper">
                    <p>My love,</p>
                    <p>Today is all about celebrating you. Your beautiful heart, your smile, your presence, and all the little things that make you who you are.</p>
                    <p>I hope this new chapter of your life brings you happiness, peace, beautiful opportunities and everything your heart has been wishing for.</p>
                    <p>Never forget how special you are. You deserve to feel loved, appreciated and celebrated, not just today, but every day.</p>
                    <p>Happy Birthday, my baby.</p>
                    <p class="letter-signature">Forever with love ♡</p>
                </div>
            </div>
        `,

        surprises: `
            <div class="chapter-inner">
                <p class="chapter-eyebrow">A LITTLE MAGIC FOR YOU</p>
                <h2>Hidden Surprises</h2>
                <p>There are little messages hidden here. Open them one by one.</p>
                <div class="surprise-grid">
                    <button onclick="revealSurprise(1)">✦ Surprise One</button>
                    <button onclick="revealSurprise(2)">♡ Surprise Two</button>
                    <button onclick="revealSurprise(3)">✧ Surprise Three</button>
                </div>
                <div id="surpriseMessage" class="surprise-message">Choose a surprise to reveal your message.</div>
            </div>
        `,

        gift: `
            <div class="chapter-inner">
                <p class="chapter-eyebrow">MADE ESPECIALLY FOR YOU</p>
                <h2>Your Special Gift</h2>
                <div class="gift-box">
                    <div class="gift-icon">🎁</div>
                    <h3>A gift wrapped in love</h3>
                    <p>My wish for you is a lifetime filled with laughter, courage, beautiful memories and dreams that come true.</p>
                    <p class="gift-message">You are the special gift. ♡</p>
                </div>
            </div>
        `
    };

    if (!chapters[chapter]) return;

    display.innerHTML = chapters[chapter];
    section.classList.remove("hidden");

    if (chapter === "music") updateMusicPlayer();

    section.scrollIntoView({ behavior: "smooth" });
}

function closeChapter() {
    const section = document.getElementById("chapterContent");

    if (section) section.classList.add("hidden");

    const home = document.getElementById("home");

    if (home) home.scrollIntoView({ behavior: "smooth" });
}

function revealSurprise(number) {
    const message = document.getElementById("surpriseMessage");

    if (!message) return;

    const surprises = {
        1: "You are one of the most beautiful parts of my world. Never forget that. ♡",
        2: "If I could give you one thing, it would be the ability to see yourself through my eyes. You would understand how special you are. ✦",
        3: "My wish is that life gives you a thousand reasons to smile and a million beautiful moments to remember. ♡"
    };

    message.textContent = surprises[number] || "A little surprise for you.";
}