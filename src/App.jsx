
import { useState } from "react";
import Header from "./components/Header";
import Banner from "./components/Banner";
import MovieRow from "./components/MovieRow";
import MyList from "./components/MyList";
import Watchlist from "./components/Watchlist";
import Search from "./components/Search";
import Footer from "./components/Footer";

function App() {
  const [currentPage, setCurrentPage] = useState("home");

  return (
    <div className="app">
      <Header
        onShowMyList={() => setCurrentPage("favorites")}
        onShowWatchlist={() => setCurrentPage("watchlist")}
        onShowHome={() => setCurrentPage("home")}
        onShowSearch={() => setCurrentPage("search")}
      />

      {currentPage === "favorites" ? (
        <MyList />
      ) : currentPage === "watchlist" ? (
        <Watchlist />
      ) : currentPage === "search" ? (
        <Search />
      ) : (
        <>
          <Banner />

          <MovieRow title="Trending Now" endpoint="/trending/movie/week" />
          <MovieRow title="Top Rated" endpoint="/movie/top_rated" />
          <MovieRow title="Action Movies" endpoint="/discover/movie?with_genres=28" />
          <MovieRow title="Comedy Movies" endpoint="/discover/movie?with_genres=35" />
          <MovieRow title="Horror Movies" endpoint="/discover/movie?with_genres=27" />
        </>
      )}

      <Footer />
    </div>
  );
}

export default App;
