export function renderMovies(movies, container) {
  container.innerHTML = movies
    .map(movie => `
      <div class="movie-card" data-id="${movie.imdbID}">
        <img src="${movie.Poster !== "N/A" ? movie.Poster : "./assets/no-image.png"}">
        <h3>${movie.Title}</h3>
        <p>${movie.Year}</p>
      </div>
    `)
    .join("");
}

export function renderMovieDetails(movie, modalBody) {
  modalBody.innerHTML = `
    <h2>${movie.Title} (${movie.Year})</h2>
    <img src="${movie.Poster}" width="200" />
    <p><strong>Genre:</strong> ${movie.Genre}</p>
    <p><strong>Actors:</strong> ${movie.Actors}</p>
    <p><strong>Plot:</strong> ${movie.Plot}</p>
  `;
}
