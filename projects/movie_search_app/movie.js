// Create stars background
const starsContainer = document.getElementById("stars");
for (let i = 0; i < 100; i++) {
  const star = document.createElement("div");
  star.className = "star";
  star.style.left = Math.random() * 100 + "%";
  star.style.top = Math.random() * 100 + "%";
  star.style.animationDelay = Math.random() * 3 + "s";
  starsContainer.appendChild(star);
}

const btnMovie = document.getElementById("btnMovie");
const movieResult = document.getElementById("movieResult");
const movieInput = document.getElementById("movieInput");
const yearFilter = document.getElementById("yearFilter");
const ratingFilter = document.getElementById("ratingFilter");
const resultsHeader = document.getElementById("resultsHeader");
const resultsCount = document.getElementById("resultsCount");
const watchlistSection = document.getElementById("watchlistSection");
const watchlistContent = document.getElementById("watchlistContent");
const watchlistBadge = document.getElementById("watchlistBadge");

// Modal elements
const movieModal = document.getElementById("movieModal");
const movieModalBackdrop = document.getElementById("movieModalBackdrop");
const movieModalClose = document.getElementById("movieModalClose");
const modalPoster = document.getElementById("modalPoster");
const modalTitle = document.getElementById("modalTitle");
const modalMeta = document.getElementById("modalMeta");
const modalGenres = document.getElementById("modalGenres");
const modalOverview = document.getElementById("modalOverview");
const modalRating = document.getElementById("modalRating");
const modalTrailerBtn = document.getElementById("modalTrailerBtn");
const modalWatchlistBtn = document.getElementById("modalWatchlistBtn");

let allMovies = [];
let watchlist = [];
let currentView = "grid";
let showingWatchlist = false;
let modalCurrentMovie = null;

// Watchlist logic
function loadWatchlist() {
  watchlist = JSON.parse(localStorage.getItem("movieWatchlist") || "[]");
  updateWatchlistBadge();
}
function saveWatchlist() {
  localStorage.setItem("movieWatchlist", JSON.stringify(watchlist));
  updateWatchlistBadge();
}
function updateWatchlistBadge() {
  watchlistBadge.textContent = watchlist.length;
}
function isInWatchlist(title) {
  return watchlist.some((m) => m.title === title);
}
function addToWatchlist(movie) {
  if (!isInWatchlist(movie.title)) {
    watchlist.push(movie);
    saveWatchlist();
    displayMovies(allMovies);
  }
}
function removeFromWatchlist(title) {
  watchlist = watchlist.filter((m) => m.title !== title);
  saveWatchlist();
  showingWatchlist ? showWatchlist() : displayMovies(allMovies);
}
function clearWatchlist() {
  if (confirm("Clear all movies from watchlist?")) {
    watchlist = [];
    saveWatchlist();
    showWatchlist();
  }
}

// Watchlist View
function toggleWatchlistView() {
  showingWatchlist = !showingWatchlist;
  showingWatchlist ? showWatchlist() : displayMovies(allMovies);
}

function showWatchlist() {
  showingWatchlist = true;
  watchlistSection.style.display = "block";
  movieResult.innerHTML = "";
  resultsHeader.style.display = "none";

  if (watchlist.length === 0) {
    watchlistContent.innerHTML =
      '<div class="empty-state">💔 Your watchlist is empty<br>Add some movies to get started!</div>';
  } else {
    watchlistContent.innerHTML =
      '<div id="watchlistGrid" style="display:grid; grid-template-columns:repeat(auto-fill, minmax(280px, 1fr)); gap:25px;"></div>';
    const grid = document.getElementById("watchlistGrid");
    watchlist.forEach((movie) => {
      grid.innerHTML += createMovieCard(movie);
    });
  }
}

// View toggle
document.querySelectorAll(".view-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document
      .querySelectorAll(".view-btn")
      .forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentView = btn.dataset.view;
    movieResult.className = currentView === "list" ? "list-view" : "";
  });
});

// Filters
yearFilter.addEventListener("change", () => displayMovies(allMovies));
ratingFilter.addEventListener("change", () => displayMovies(allMovies));

btnMovie.addEventListener("click", searchMovies);
movieInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") searchMovies();
});

// Trailer search
function searchTrailer(title) {
  const query = encodeURIComponent(title + " official trailer");
  window.open(
    `https://www.youtube.com/results?search_query=${query}`,
    "_blank"
  );
}

// ============================
// 🎬 OPEN MOVIE MODAL
// ============================
function openMovieModal(movieId) {
  const movie = allMovies.find((m) => m.id === movieId);
  if (!movie) return;

  modalCurrentMovie = movie;

  const bg = movie.backdrop || movie.poster;
  movieModalBackdrop.style.backgroundImage = bg ? `url("${bg}")` : "";

  const year = movie.releaseDate
    ? movie.releaseDate.substring(0, 4)
    : "Unknown";
  const rating = movie.rating ? movie.rating.toFixed(1) : "N/A";
  const lang = movie.language?.toUpperCase() || "-";

  modalTitle.textContent = movie.title;
  modalMeta.textContent = `${year} • ${lang}`;
  modalOverview.textContent = movie.overview || "No overview available.";
  modalPoster.src =
    movie.poster || "https://placehold.co/300x450?text=No+Poster";
  modalRating.innerHTML = `<strong>${rating}</strong>/10`;

  modalTrailerBtn.onclick = () => searchTrailer(movie.title);

  modalWatchlistBtn.textContent = isInWatchlist(movie.title)
    ? "✓ In Watchlist"
    : "+ Watchlist";
  modalWatchlistBtn.onclick = () => {
    if (isInWatchlist(movie.title)) {
      removeFromWatchlist(movie.title);
      modalWatchlistBtn.textContent = "+ Watchlist";
    } else {
      addToWatchlist(movie);
      modalWatchlistBtn.textContent = "✓ In Watchlist";
    }
  };

  movieModal.classList.add("show");
  document.body.style.overflow = "hidden";
}

// Close modal
function closeMovieModal() {
  movieModal.classList.remove("show");
  document.body.style.overflow = "";
}

movieModalClose.addEventListener("click", closeMovieModal);
movieModal.addEventListener("click", (e) => {
  if (e.target === movieModal) closeMovieModal();
});

// Create movie card template
function createMovieCard(movie) {
  const poster = movie.poster || "https://placehold.co/300x450?text=No+Poster";
  const year = movie.releaseDate
    ? movie.releaseDate.substring(0, 4)
    : "Unknown";
  const rating = movie.rating ? movie.rating.toFixed(1) : "N/A";
  const inWatchlist = isInWatchlist(movie.title);

  return `
        <div class="movie-card" onclick="openMovieModal(${movie.id})">
            <div style="position:relative;">
                <img src="${poster}" alt="${movie.title}" class="movie-poster">
                <div class="movie-rating">⭐ ${rating}</div>
            </div>
            <div class="movie-info">
                <div class="movie-title">${movie.title}</div>
                <div class="movie-year">📅 ${year} • 🌐 ${
    movie.language?.toUpperCase() || "-"
  }</div>
                <div class="movie-overview">${
                  movie.overview || "No overview available."
                }</div>
                <div class="movie-actions">
                    <button class="action-btn trailer-btn" onclick="event.stopPropagation(); searchTrailer('${movie.title.replace(
                      /'/g,
                      "\\'"
                    )}')">
                        ▶️ Trailer
                    </button>
                    <button class="action-btn watchlist-btn ${
                      inWatchlist ? "added" : ""
                    }" 
                            onclick='event.stopPropagation(); ${
                              inWatchlist
                                ? `removeFromWatchlist("${movie.title.replace(
                                    /'/g,
                                    "\\'"
                                  )}")`
                                : `addToWatchlist(${JSON.stringify(
                                    movie
                                  ).replace(/'/g, "\\'")})`
                            }'>
                        ${inWatchlist ? "✓ Added" : "+ List"}
                    </button>
                </div>
            </div>
        </div>
    `;
}

// Filtering system
function filterMovies(movies) {
  let filtered = [...movies];

  const yearValue = yearFilter.value;
  if (yearValue !== "all") {
    filtered = filtered.filter((m) => {
      const year = parseInt(m.releaseDate?.substring(0, 4));
      if (yearValue === "recent") return year >= 2020;
      if (yearValue === "2010s") return year >= 2010 && year < 2020;
      if (yearValue === "2000s") return year >= 2000 && year < 2010;
      if (yearValue === "classic") return year < 2000;
    });
  }

  const ratingValue = ratingFilter.value;
  if (ratingValue !== "all") {
    filtered = filtered.filter((m) => {
      const rating = m.rating || 0;
      if (ratingValue === "high") return rating >= 8;
      if (ratingValue === "good") return rating >= 7 && rating < 8;
      if (ratingValue === "average") return rating >= 6 && rating < 7;
      if (ratingValue === "low") return rating < 6;
    });
  }

  return filtered;
}

function displayMovies(movies) {
  showingWatchlist = false;
  watchlistSection.style.display = "none";

  const filtered = filterMovies(movies);

  if (filtered.length === 0) {
    movieResult.innerHTML =
      '<div class="error">❌ No movies match your filters</div>';
    resultsHeader.style.display = "none";
    return;
  }

  resultsHeader.style.display = "flex";
  resultsCount.textContent = `📽️ ${filtered.length} movies found`;
  movieResult.innerHTML = filtered
    .map((movie) => createMovieCard(movie))
    .join("");
}

// Search movies
async function searchMovies() {
  const keyword = movieInput.value.trim();

  if (!keyword) {
    movieResult.innerHTML =
      "<p class='error'>⚠️ Please enter a movie keyword!</p>";
    return;
  }

  btnMovie.disabled = true;
  btnMovie.innerHTML = "⏳ Searching...";
  movieResult.innerHTML = "<p class='loading'>🎬 Searching movies...</p>";
  resultsHeader.style.display = "none";

  try {
    const res = await fetch(
      `https://portfolio-backend-production-5246.up.railway.app/movies/search?q=${encodeURIComponent(
        keyword
      )}`
    );
    const data = await res.json();

    if (!data.results || data.results.length === 0) {
      movieResult.innerHTML = `<p class='error'>❌ No movies found for "${keyword}"</p>`;
      return;
    }

    allMovies = data.results;
    displayMovies(allMovies);
  } catch (err) {
    console.error(err);
    movieResult.innerHTML = "<p class='error'>❌ Error loading movies</p>";
  } finally {
    btnMovie.disabled = false;
    btnMovie.innerHTML = "🔍 Search";
  }
}

loadWatchlist();
