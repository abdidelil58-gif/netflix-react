
import { useEffect, useState } from "react";
import {
  getFavorites,
  addFavorite,
  removeFavorite
} from "../api/backend";
import { fetchMovies, fetchMovieVideos } from "../api/tmdb";
import "./Banner.css";

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/original";

function Banner() {
  const [movie, setMovie] = useState(null);
  const [trailerKey, setTrailerKey] = useState(null);
  const [loadingTrailer, setLoadingTrailer] = useState(false);
  const [error, setError] = useState("");

  const [isInMyList, setIsInMyList] = useState(false);
  const [loadingList, setLoadingList] = useState(false);

  useEffect(() => {
    async function getMovies() {
      const movies = await fetchMovies("/movie/popular");

      if (movies.length > 0) {
        const randomMovie =
          movies[Math.floor(Math.random() * movies.length)];

        setMovie(randomMovie);
      }
    }

    getMovies();
  }, []);

  useEffect(() => {
    async function checkMyList() {
      if (!movie) return;

      const token = localStorage.getItem("netflix_token");

      if (!token) {
        setIsInMyList(false);
        return;
      }

      try {
        const data = await getFavorites();
        const favorites = data.favorites || [];

        const exists = favorites.some(
          (item) => Number(item.movieId) === Number(movie.id)
        );

        setIsInMyList(exists);
      } catch (err) {
        console.error("Get Favorites Error:", err);
      }
    }

    checkMyList();
  }, [movie]);

  async function handlePlay() {
    if (!movie || loadingTrailer) return;

    setLoadingTrailer(true);
    setError("");
    setTrailerKey(null);

    try {
      const videos = await fetchMovieVideos(movie.id);

      const trailer =
        videos.find(
          (video) =>
            video.site === "YouTube" &&
            video.type === "Trailer" &&
            video.official
        ) ||
        videos.find(
          (video) =>
            video.site === "YouTube" &&
            (video.type === "Trailer" ||
              video.type === "Teaser")
        );

      if (trailer) {
        setTrailerKey(trailer.key);
      } else {
        setError("No trailer is available for this movie.");
      }
    } catch (err) {
      console.error("Trailer Error:", err);
      setError("Unable to load the trailer. Please try again.");
    } finally {
      setLoadingTrailer(false);
    }
  }

  async function handleMyList() {
    if (!movie || loadingList) return;

    const token = localStorage.getItem("netflix_token");

    if (!token) {
      alert("Please sign in to use My List.");
      return;
    }

    setLoadingList(true);

    try {
      if (isInMyList) {
        await removeFavorite(movie.id);
        setIsInMyList(false);
      } else {
        await addFavorite({
          movieId: movie.id,
          title: movie.title || movie.name,
          posterPath: movie.poster_path || ""
        });

        setIsInMyList(true);
      }
    } catch (err) {
      console.error("My List Error:", err);
      alert(err.message || "Unable to update My List.");
    } finally {
      setLoadingList(false);
    }
  }

  if (!movie) {
    return <div className="banner">Loading...</div>;
  }

  return (
    <div
      className="banner"
      style={{
        backgroundImage: `url(${IMAGE_BASE_URL}${movie.backdrop_path})`
      }}
    >
      <div className="banner__contents">
        <h1 className="banner__title">
          {movie.title || movie.name}
        </h1>

        <div className="banner__buttons">
          <button
            className="banner__button"
            onClick={handlePlay}
            disabled={loadingTrailer}
          >
            {loadingTrailer ? "Loading..." : "▶ Play"}
          </button>

          <button
            className="banner__button"
            onClick={handleMyList}
            disabled={loadingList}
          >
            {loadingList
              ? "Loading..."
              : isInMyList
              ? "✓ My List"
              : "+ My List"}
          </button>
        </div>

        {error && <p>{error}</p>}

        <p className="banner__description">
          {movie.overview}
        </p>
      </div>

      <div className="banner--fadeBottom"></div>

      {trailerKey && (
        <div className="trailer-overlay">
          <button
            className="trailer-close"
            onClick={() => setTrailerKey(null)}
          >
            ✕
          </button>

          <iframe
            src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1`}
            title={`${movie.title || movie.name} Trailer`}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        </div>
      )}
    </div>
  );
}

export default Banner;
