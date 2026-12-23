
import { useEffect, useState } from "react";
import { getFavorites, removeFavorite } from "../api/backend";
import "./MyList.css";

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

function MyList() {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadFavorites() {
      try {
        const data = await getFavorites();
        setFavorites(data.favorites || []);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }

    loadFavorites();
  }, []);

  async function handleRemove(movieId) {
    try {
      await removeFavorite(movieId);

      setFavorites((previous) =>
        previous.filter((movie) => movie.movieId !== movieId)
      );
    } catch (error) {
      setError(error.message);
    }
  }

  if (loading) {
    return <p className="myList__status">Loading My List...</p>;
  }

  if (error) {
    return <p className="myList__status">{error}</p>;
  }

  return (
    <section className="myList">
      <h2>My List</h2>

      {favorites.length === 0 ? (
        <p className="myList__empty">
          You haven't added any movies yet.
        </p>
      ) : (
        <div className="myList__grid">
          {favorites.map((movie) => (
            <div className="myList__item" key={movie.movieId}>
              <img
                src={`${IMAGE_BASE_URL}${movie.posterPath}`}
                alt={movie.title}
              />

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

export default MyList;
