// app.js
import { searchMovies, getMovieDetails } from "./api.js";
import { renderMovies, renderMovieDetails } from "./ui.js";

const searchInput = document.querySelector("#searchInput");
const moviesContainer = document.querySelector("#moviesContainer");
const movieModal = document.querySelector("#movieModal");
const modalBody = document.querySelector("#modalBody");
const closeModal = document.querySelector("#closeModal");

// Search movie on typing
searchInput.addEventListener("input", async () => {
  const query = searchInput.value.trim();
  clearSearch.style.display = query.length > 0 ? "block" : "none";

  if (query.length < 3) return;

  const movies = await searchMovies(query);

  if (movies.length === 0) {
    moviesContainer.innerHTML = `
      <p class="no-results">❌ No movies found. Try another name.</p>`;
    return;
  }
renderMovies(movies, moviesContainer);
});

// Open modal on card click
moviesContainer.addEventListener("click", async (e) => {
  const card = e.target.closest(".movie-card");
  if (!card) return;

  const movieId = card.dataset.id;
  const movie = await getMovieDetails(movieId);

  renderMovieDetails(movie, modalBody);
  movieModal.showModal();
});

// Close modal
closeModal.addEventListener("click", () => {
  movieModal.close();
});

clearSearch.addEventListener("click", () => {
  searchInput.value = "";
  moviesContainer.innerHTML = "";
  clearSearch.style.display = "none";
  searchInput.focus();
});