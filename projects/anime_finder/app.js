document.getElementById("btnSearch").addEventListener("click", searchAnime);

async function searchAnime() {
    const query = document.getElementById("animeInput").value.trim();
    const resultBox = document.getElementById("result");
    const loading = document.getElementById("loading");

    if (!query) return;

    // Show loading
    loading.classList.add("active");
    resultBox.innerHTML = "";

    try {
        const res = await fetch(`https://api.jikan.moe/v4/anime?q=${query}&limit=1`);
        const json = await res.json();

        if (!json.data || json.data.length === 0) {
            resultBox.innerHTML = `<p class="error-message">Anime not found!</p>`;
            return;
        }

        const anime = json.data[0];

        resultBox.innerHTML = `
            <div class="card">
                <div class="card-content">
                    
                    <div class="card-image">
                        <img src="${anime.images.jpg.image_url}" alt="${anime.title}">
                    </div>

                    <div class="card-info">
                        <h2 class="card-title">${anime.title}</h2>

                        <div class="card-stats">
                            <div class="stat-item">
                                <span class="stat-icon">⭐</span>
                                <span class="stat-label">Score</span>
                                <span class="stat-value">${anime.score ?? "N/A"}</span>
                            </div>

                            <div class="stat-item">
                                <span class="stat-icon">🎞</span>
                                <span class="stat-label">Episodes</span>
                                <span class="stat-value">${anime.episodes ?? "?"}</span>
                            </div>

                            <div class="stat-item">
                                <span class="stat-icon">📅</span>
                                <span class="stat-label">Year</span>
                                <span class="stat-value">${anime.year ?? "-"}</span>
                            </div>
                        </div>

                        <p class="card-description">
                            ${anime.synopsis ? anime.synopsis.substring(0, 250) + "..." : ""}
                        </p>

                        <div class="card-genres">
                            ${anime.genres
                                .map(g => `<div class="genre-tag">${g.name}</div>`)
                                .join("")}
                        </div>

                    </div>
                </div>
            </div>
        `;
    } catch (err) {
        resultBox.innerHTML = `<p class="error-message">Failed to fetch anime. Try again.</p>`;
        console.log(err);
    } finally {
        loading.classList.remove("active");
    }
}
