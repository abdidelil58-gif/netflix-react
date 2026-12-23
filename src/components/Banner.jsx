
import { useEffect, useState } from "react";
import { fetchMovies, fetchMovieVideos } from "../api/tmdb";
import "./Banner.css";

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/original";

function Banner() {
  const [movie, setMovie] = useState(null);
  const [trailerKey, setTrailerKey] = useState(null);
  const [loadingTrailer, setLoadingTrailer] = useState(false);
  const [error, setError] = useState("");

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
      console.error("Trailer error:", err);
      setError("Unable to load the trailer. Please try again.");
    } finally {
      setLoadingTrailer(false);
    }
  }

  if (!movie) {
    return <div className="banner">Loading...</div>;
  }

  return (
    <div
      className="banner"
      style={{
        backgroundImage: `url(${IMAGE_BASE_URL}${movie.backdrop_path})`,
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

          <button className="banner__button">
            My List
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
