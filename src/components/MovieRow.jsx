
import { useEffect, useState } from "react";
import { fetchMovies } from "../api/tmdb";
import {
  addFavorite,
  removeFavorite,
  getFavorites,
  addToWatchlist,
  removeFromWatchlist,
  getWatchlist
} from "../api/backend";
import MovieDetails from "./MovieDetails";
import "./MovieRow.css";

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

function MovieRow({ title, endpoint }) {
  const [movies, setMovies] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [watchlist, setWatchlist] = useState([]);
  const [message, setMessage] = useState("");
  const [selectedMovie, setSelectedMovie] = useState(null);

  useEffect(() => {
    async function getMovies() {
      const data = await fetchMovies(endpoint);
      setMovies(data);
    }

    getMovies();
  }, [endpoint]);

  useEffect(() => {
    async function loadUserMovies() {
      if (!localStorage.getItem("netflix_token")) return;

      try {
        const [favoriteData, watchlistData] = await Promise.all([
          getFavorites(),
          getWatchlist()
        ]);

        setFavorites(favoriteData.favorites || []);
        setWatchlist(watchlistData.watchlist || []);
      } catch (error) {
        console.error("Failed to load saved movies:", error);
      }
    }

    loadUserMovies();
  }, []);

  function showMessage(text) {
    setMessage(text);
    setTimeout(() => setMessage(""), 2500);
  }

  async function handleFavorite(movie) {
    if (!localStorage.getItem("netflix_token")) {
      showMessage("Please sign in to save movies.");
      return;
    }

    const isFavorite = favorites.some(
      (item) => item.movieId === movie.id
    );

    try {
      if (isFavorite) {
        await removeFavorite(movie.id);
        setFavorites((previous) =>
          previous.filter((item) => item.movieId !== movie.id)
        );
        showMessage("Removed from My List");
      } else {
        const favorite = {
          movieId: movie.id,
          title: movie.title || movie.name,
          posterPath: movie.poster_path
        };

        await addFavorite(favorite);
        setFavorites((previous) => [...previous, favorite]);
        showMessage("Added to My List");
      }
    } catch (error) {
      showMessage(error.message);
    }
  }

  async function handleWatchlist(movie) {
    if (!localStorage.getItem("netflix_token")) {
      showMessage("Please sign in to use Watchlist.");
      return;
    }

    const isInWatchlist = watchlist.some(
      (item) => item.movieId === movie.id
    );

    try {
      if (isInWatchlist) {
        await removeFromWatchlist(movie.id);
        setWatchlist((previous) =>
          previous.filter((item) => item.movieId !== movie.id)
        );
        showMessage("Removed from Watchlist");
      } else {
        const newMovie = {
          movieId: movie.id,
          title: movie.title || movie.name,
          posterPath: movie.poster_path
        };

        await addToWatchlist(newMovie);
        setWatchlist((previous) => [...previous, newMovie]);
        showMessage("Added to Watchlist");
      }
    } catch (error) {
      showMessage(error.message);
    }
  }

  return (
    <div className="movieRow">
      <h2>{title}</h2>

      {message && <p className="movieRow__message">{message}</p>}

      <div className="movieRow__posters">
        {movies.map((movie) => (
          movie.poster_path && (
            <div className="movieRow__item" key={movie.id}>
              <img
                className="movieRow__poster"
                src={`${IMAGE_BASE_URL}${movie.poster_path}`}
                alt={movie.title || movie.name}
                onClick={() => setSelectedMovie(movie.id)}
                style={{ cursor: "pointer" }}
              />

              <p className="movieRow__name">
                {movie.title || movie.name}
              </p>

              <button
                className="movieRow__favorite"
                onClick={() => handleFavorite(movie)}
              >
                {favorites.some(
                  (item) => item.movieId === movie.id
                ) ? "✓ My List" : "+ My List"}
              </button>

              <button
                className="movieRow__watchlist"
                onClick={() => handleWatchlist(movie)}
              >
                {watchlist.some(
                  (item) => item.movieId === movie.id
                ) ? "✓ Watchlist" : "+ Watchlist"}
              </button>
            </div>
          )
        ))}
      </div>

      {selectedMovie && (
        <MovieDetails
          movieId={selectedMovie}
          onClose={() => setSelectedMovie(null)}
        />
      )}
    </div>
  );
}

export default MovieRow;
