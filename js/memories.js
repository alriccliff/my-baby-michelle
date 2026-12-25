
// ============================================
// MICHELLE'S PHOTO MEMORIES GALLERY
// ============================================

function renderMichelleMemories() {
    const display = document.getElementById("chapterDisplay");
    if (!display) return;

    const photos = [
        "IMG-20261220-WA0048.jpg",
        "IMG-20261226-WA0008.jpg",
        "IMG-20261226-WA0009.jpg",
        "IMG-20261226-WA0010.jpg",
        "IMG-20261226-WA0011.jpg",
        "IMG-20261226-WA0012.jpg",
        "IMG-20261226-WA0013.jpg",
        "IMG-20261226-WA0014.jpg",
        "IMG-20261226-WA0015.jpg",
        "IMG-20261226-WA0016.jpg",
        "IMG-20261226-WA0017.jpg",
        "IMG-20261226-WA0018.jpg",
        "IMG-20261226-WA0019.jpg",
        "IMG-20261226-WA0020.jpg",
        "IMG-20261226-WA0021.jpg",
        "IMG-20261226-WA0022.jpg",
        "Screenshot_20261220-183155.png",
        "Snapchat-1922869179.jpg"
    ];

    display.innerHTML = `
        <div class="memories-gallery">
            <p class="memories-eyebrow">A COLLECTION OF LITTLE MOMENTS</p>
            <h2>Our Beautiful Memories</h2>
            <p class="memories-intro">
                Every picture holds a moment.
                Here's a little collection of moments I never want to forget.
            </p>

            <div class="memory-photo-grid">
                ${photos.map((file, index) => `
                    <figure class="memory-card">
                        <div class="memory-media-frame">
                            <img
                                src="assets/memories/photos/${file}"
                                alt="Our memory ${index + 1}"
                                loading="lazy"
                                onclick="openMemoryImage(this.src)"
                        </div>
                        <figcaption>
                            Memory ${String(index + 1).padStart(2, "0")}
                        </figcaption>
                    </figure>
                `).join("")}
            </div>

            <p class="memories-ending">
                More than photographs.
                Little pieces of a story that means so much to me.
            </p>
        </div>

        <div id="memoryLightbox" class="memory-lightbox"
             onclick="closeMemoryImage(event)">
            <button class="memory-lightbox-close"
                    onclick="closeMemoryImage(event)">×</button>
            <img id="memoryLightboxImage" src="" alt="Selected memory">
        </div>
    `;
}

function openMemoryImage(source) {
    const lightbox = document.getElementById("memoryLightbox");
    const image = document.getElementById("memoryLightboxImage");
    if (!lightbox || !image) return;

    image.src = source;
    lightbox.classList.add("active");
}

function closeMemoryImage(event) {
    if (event.target.id === "memoryLightboxImage") return;

    const lightbox = document.getElementById("memoryLightbox");
    if (lightbox) lightbox.classList.remove("active");
}

// Connect to the existing Memories chapter.
const originalShowChapter = window.showChapter;

if (typeof originalShowChapter === "function") {
    window.showChapter = function(chapter) {
        originalShowChapter(chapter);

        if (chapter === "memories") {
            renderMichelleMemories();
        }
    };
}
