const movieGrid = document.getElementById("movie-grid");

function buildWatchButtons(movie) {
    const watch = movie.youtubeUrl
        ? `<a href="${movie.youtubeUrl}" target="_blank" class="movie-btn btn-watch">Watch Full Film</a>`
        : `<span class="movie-btn btn-disabled">Coming to YouTube soon</span>`;
    const trailer = movie.trailerUrl
        ? `<a href="${movie.trailerUrl}" target="_blank" class="movie-btn btn-trailer">Watch Trailer</a>`
        : "";
    return watch + trailer;
}

function buildDbLinks(movie) {
    const lb = movie.letterboxdUrl
        ? `<a href="${movie.letterboxdUrl}" target="_blank" class="db-link">Letterboxd</a>`
        : "";
    const tmdb = movie.tmdbUrl
        ? `<a href="${movie.tmdbUrl}" target="_blank" class="db-link">TMDB</a>`
        : "";
    return lb + tmdb;
}

function displayMovies() {
    movieGrid.innerHTML = "";

    myMovies.forEach(movie => {
        const card = document.createElement("div");

        if (movie.status === "upcoming") {
            card.className = "movie-card upcoming-card";
            card.innerHTML = `
                <div>
                    <span class="badge">In Production</span>
                    <h3>${movie.title}</h3>
                    <div class="movie-meta">${movie.genre}</div>
                    <p class="movie-info">${movie.info}</p>
                </div>
            `;
        } else {
            card.className = "movie-card";
            card.style.cursor = "pointer";
            card.innerHTML = `
                <div class="card-content">
                    <img src="${movie.posterUrl}" alt="${movie.title} Poster" class="movie-poster">
                    <div class="movie-details">
                        <h3>${movie.title}</h3>
                        <div class="movie-meta">${movie.year} • ${movie.genre} • ${movie.runtime}</div>
                        <p class="movie-info">${movie.info}</p>
                        <div class="movie-links">
                            ${buildWatchButtons(movie)}
                            <a href="movie.html?movie=${movie.slug}" class="movie-btn btn-trailer">Read More...</a>
                        </div>
                        <div class="database-links">
                            ${buildDbLinks(movie)}
                        </div>
                    </div>
                </div>
            `;

            card.addEventListener("click", (e) => {
                if (e.target.closest("a")) return;
                window.location.href = `movie.html?movie=${movie.slug}`;
            });
        }
        movieGrid.appendChild(card);
    });
}

displayMovies();

// easter egg
const pfp = document.querySelector(".profile-pic");
let clicks = 0;
let clickTimer;
let flashing = false;

if (pfp) {
    pfp.addEventListener("click", function () {
        if (flashing) return;

        clicks++;
        clearTimeout(clickTimer);
        clickTimer = setTimeout(function () { clicks = 0; }, 1000);

        if (clicks === 5) {
            flashing = true;

            const flash = document.createElement("div");
            flash.id = "flash";
            document.body.appendChild(flash);

            setTimeout(function () {
                window.location.href = "secret.html";
            }, 3000);
        }
    });
}
