
import { useEffect, useState } from "react";
import {
  getWatchlist,
  removeFromWatchlist
} from "../api/backend";
import "./Watchlist.css";

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

function Watchlist() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadWatchlist() {
      try {
        const data = await getWatchlist();
        setMovies(data.watchlist || []);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }

    loadWatchlist();
  }, []);

  async function handleRemove(movieId) {
    try {
      await removeFromWatchlist(movieId);

      setMovies((previous) =>
        previous.filter((movie) => movie.movieId !== movieId)
      );
    } catch (error) {
      setError(error.message);
    }
  }

  if (loading) {
    return <p className="watchlist__status">Loading Watchlist...</p>;
  }

  if (error) {
    return <p className="watchlist__status">{error}</p>;
  }

  return (
    <section className="watchlist">
      <h2>My Watchlist</h2>

      {movies.length === 0 ? (
        <p className="watchlist__empty">
          Your watchlist is empty.
        </p>
      ) : (
        <div className="watchlist__grid">
          {movies.map((movie) => (
            <div className="watchlist__item" key={movie.movieId}>
              {movie.posterPath && (
                <img
                  src={`${IMAGE_BASE_URL}${movie.posterPath}`}
                  alt={movie.title}
                />
              )}

              <h3>{movie.title}</h3>

              <button onClick={() => handleRemove(movie.movieId)}>
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default Watchlist;
