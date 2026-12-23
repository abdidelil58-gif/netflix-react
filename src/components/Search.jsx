
import { useState, useEffect } from "react";
import { searchMovies } from "../api/tmdb";
import MovieDetails from "./MovieDetails";
import "./Search.css";

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

function Search() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState(null);

  useEffect(() => {
    if (!query.trim()) {
      setMovies([]);
      setLoading(false);
      return;
    }

    const timer = setTimeout(async () => {
      setLoading(true);

      const results = await searchMovies(query.trim());

      setMovies(results);
      setLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, [query]);

  function clearSearch() {
    setQuery("");
    setMovies([]);
  }

  return (
    <div className="search-page">
      <div className="search-form">
        <input
          type="text"
          placeholder="Search movies..."
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />

        {query && (
          <button
            type="button"
            className="search-clear"
            onClick={clearSearch}
          >
            ✕
          </button>
        )}
      </div>

      {loading && <p className="search-message">Searching...</p>}

      {!loading && query && movies.length === 0 && (
        <p className="search-message">No movies found.</p>
      )}

      <div className="search-results">
        {movies.map((movie) => (
          movie.poster_path && (
            <div className="search-card" key={movie.id}>
              <img
                src={`${IMAGE_BASE_URL}${movie.poster_path}`}
                alt={movie.title}
                onClick={() => setSelectedMovie(movie.id)}
              />

              <h3>{movie.title}</h3>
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

export default Search;
