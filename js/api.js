const API_KEY = "6c1cfd9";
const BASE_URL = "https://www.omdbapi.com/";

export async function searchMovies(query) {
    const res = await fetch(`${BASE_URL}?apikey=${API_KEY}&s=${query}`);
    const data = await res.json();
    return data.Search || [];
}

export async function getMovieDetails(id) {
    const res = await fetch(`${BASE_URL}?apikey=${API_KEY}&i=${id}&plot=full`);
    const data = await res.json();
    return data;
}
