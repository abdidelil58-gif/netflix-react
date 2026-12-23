
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const BASE_URL = "https://api.themoviedb.org/3";

export async function fetchMovies(endpoint) {
  try {
    const separator = endpoint.includes("?") ? "&" : "?";

    const response = await fetch(
      `${BASE_URL}${endpoint}${separator}api_key=${API_KEY}`
    );

    if (!response.ok) {
      throw new Error(`TMDB Error: ${response.status}`);
    }

    const data = await response.json();
    return data.results || [];
  } catch (error) {
    console.error("TMDB API Error:", error);
    return [];
  }
}

export async function fetchMovieDetails(movieId) {
  try {
    const response = await fetch(
      `${BASE_URL}/movie/${movieId}?api_key=${API_KEY}`
    );

    if (!response.ok) {
      throw new Error(`TMDB Error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Movie Details Error:", error);
    return null;
  }
}

export async function searchMovies(query) {
  try {
    const response = await fetch(
      `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`
    );

    if (!response.ok) {
      throw new Error(`TMDB Search Error: ${response.status}`);
    }

    const data = await response.json();
    return data.results || [];
  } catch (error) {
    console.error("Movie Search Error:", error);
    return [];
  }
}

export async function fetchMovieVideos(movieId) {
  try {
    const response = await fetch(
      `${BASE_URL}/movie/${movieId}/videos?api_key=${API_KEY}`
    );

    if (!response.ok) {
      throw new Error(`TMDB Videos Error: ${response.status}`);
    }

    const data = await response.json();

    return data.results || [];
  } catch (error) {
    console.error("Movie Videos Error:", error);
    return [];
  }
}
