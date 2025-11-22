const artistInput = document.getElementById("artist");
const titleInput = document.getElementById("title");
const btnLyrics = document.getElementById("btnLyrics");
const lyricsBox = document.getElementById("lyricsBox");

// Sparkle effect on button click
btnLyrics.addEventListener("click", function (e) {
  createSparkles(e);
  searchLyrics();
});

function createSparkles(e) {
  for (let i = 0; i < 15; i++) {
    const sparkle = document.createElement("div");
    sparkle.className = "sparkle";
    sparkle.style.left = e.clientX + "px";
    sparkle.style.top = e.clientY + "px";
    sparkle.style.setProperty("--tx", (Math.random() - 0.5) * 100 + "px");
    sparkle.style.setProperty("--ty", (Math.random() - 0.5) * 100 + "px");
    document.body.appendChild(sparkle);

    setTimeout(() => sparkle.remove(), 1000);
  }
}

artistInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") searchLyrics();
});

titleInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") searchLyrics();
});

// ============================
//      SEARCH LYRICS GENIUS
// ============================
// ============================
//      SEARCH LYRICS GENIUS
// ============================
async function searchLyrics() {
  const artist = artistInput.value.trim();
  const title = titleInput.value.trim();

  if (!artist || !title) {
    lyricsBox.innerHTML =
      '<p class="error">⚠️ Please enter both artist and song title</p>';
    return;
  }

  lyricsBox.innerHTML = '<p class="loading">🔍 Searching for lyrics...</p>';

  try {
    const response = await fetch(
      `https://portfolio-backend-production-5246.up.railway.app/lyrics?artist=${encodeURIComponent(
        artist
      )}&title=${encodeURIComponent(title)}`
    );

    const data = await response.json();

    if (data.error) {
      lyricsBox.innerHTML = `<p class="error">😔 ${data.error}</p>`;
      return;
    }

    // ✨ CLEAN LYRICS FIX ✨
    let text = data.lyrics
      .split("\n")
      .filter((line) => {
        const t = line.trim();
        if (!t) return false;

        const bannedWords = [
          "contributors",
          "translations",
          "español",
          "read more",
          "lyrics",
          "genius",
          "embed",
          "you might also like",
          "promotional",
        ];

        if (bannedWords.some((w) => t.toLowerCase().includes(w))) return false;

        if (t.length > 120 && !/\[(.*?)\]/.test(t)) return false;

        return true;
      })
      .join("\n")
      .trim();

    // Hapus text deskripsi sebelum bagian lirik pertama
    text = text.replace(
      /^([\s\S]*?)(?=\[(Verse|Chorus|Intro|Bridge|Outro))/i,
      ""
    );

    // Formatting section label + spacing
    const formattedLyrics = text
      .replace(/\[(.*?)\]/g, "\n[$1]\n") // cukup 1 baris di atas & 1 baris di bawah
      .replace(/\n{3,}/g, "\n\n") // cegah jarak jadi terlalu besar
      .trim();

    lyricsBox.innerHTML = `
      <h3>${data.title} — ${data.artist}</h3>
      <pre>${formattedLyrics}</pre>
    `;
  } catch (error) {
    lyricsBox.innerHTML =
      '<p class="error">🚀 Backend waking up... try again in 2 seconds!</p>';
    setTimeout(searchLyrics, 2000);
  }
}
