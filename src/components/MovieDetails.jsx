
import { useEffect, useState } from "react";
import { fetchMovieDetails } from "../api/tmdb";
import { addFavorite, getFavorites, removeFavorite } from "../api/backend";
import "./MovieDetails.css";

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";
const BACKDROP_URL = "https://image.tmdb.org/t/p/original";

function MovieDetails({ movieId, onClose }) {
  const [movie, setMovie] = useState(null);
  const [isFavorite, setIsFavorite] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function loadMovie() {
      const data = await fetchMovieDetails(movieId);
      setMovie(data);
    }

    async function checkFavorite() {
      if (!localStorage.getItem("netflix_token")) return;

      try {
        const data = await getFavorites();

        setIsFavorite(
          (data.favorites || []).some(
            (item) => item.movieId === Number(movieId)
          )
        );
      } catch (error) {
        console.error(error);
      }
    }

    loadMovie();
    checkFavorite();
  }, [movieId]);

  async function handleFavorite() {
    if (!localStorage.getItem("netflix_token")) {
      setMessage("Please sign in first.");
      return;
    }

    try {
      if (isFavorite) {
        await removeFavorite(movie.id);
        setIsFavorite(false);
        setMessage("Removed from My List");
      } else {
        await addFavorite({
          movieId: movie.id,
          title: movie.title,
          posterPath: movie.poster_path
        });

        setIsFavorite(true);
        setMessage("Added to My List");
      }
    } catch (error) {
      setMessage(error.message);
    }
  }

  if (!movie) {
    return <div className="movieDetails">Loading movie details...</div>;
  }

  return (
    <div className="movieDetails">
      <button className="movieDetails__close" onClick={onClose}>
        ✕
      </button>

      <div
        className="movieDetails__hero"
        style={{
          backgroundImage: `linear-gradient(to right, #111 25%, transparent), linear-gradient(to top, #111, transparent), url(${BACKDROP_URL}${movie.backdrop_path})`
        }}
      >
        <div className="movieDetails__content">
          <h1>{movie.title}</h1>

          <div className="movieDetails__info">
            <span>{movie.release_date?.slice(0, 4)}</span>
            <span>⭐ {movie.vote_average?.toFixed(1)}</span>
            <span>{movie.runtime} minutes</span>
          </div>

          <p>{movie.overview}</p>

          <button
            className="movieDetails__favorite"
            onClick={handleFavorite}
          >
            {isFavorite ? "✓ My List" : "+ My List"}
          </button>

          {message && <p className="movieDetails__message">{message}</p>}
        </div>
      </div>
    </div>
  );
}

export default MovieDetails;
