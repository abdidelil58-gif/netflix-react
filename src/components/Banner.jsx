
import { useEffect, useState } from "react";
import { fetchMovies } from "../api/tmdb";
import "./Banner.css";

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/original";

function Banner() {
  const [movie, setMovie] = useState(null);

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
          <button className="banner__button">Play</button>
          <button className="banner__button">My List</button>
        </div>

        <p className="banner__description">
          {movie.overview}
        </p>
      </div>

      <div className="banner--fadeBottom"></div>
    </div>
  );
}

export default Banner;
