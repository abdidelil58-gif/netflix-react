
import { useState, useEffect } from "react";
import LoginModal from "./LoginModal";
import RegisterModal from "./RegisterModal";
import {
  logoutUser,
  getMyProfile
} from "../api/backend";
import "./Header.css";

function Header({
  onShowMyList,
  onShowWatchlist,
  onShowHome,
  onShowSearch
}) {
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [user, setUser] = useState(null);
  const [checkingLogin, setCheckingLogin] = useState(true);

  useEffect(() => {
    async function checkLogin() {
      const token = localStorage.getItem("netflix_token");

      if (!token) {
        setCheckingLogin(false);
        return;
      }

      try {
        const data = await getMyProfile();
        setUser(data.user);
      } catch {
        logoutUser();
        setUser(null);
      } finally {
        setCheckingLogin(false);
      }
    }

    checkLogin();
  }, []);

  function handleLogout() {
    logoutUser();
    setUser(null);
    onShowHome();
  }

  return (
    <>
      <header className="header">
        <div
          className="header__logo"
          onClick={onShowHome}
          style={{ cursor: "pointer" }}
        >
          NETFLIX
        </div>

        <div className="header__buttons">
          <select className="language">
            <option value="en">English</option>
            <option value="am">Amharic</option>
          </select>

          <button className="my-list-button" onClick={onShowSearch}>
            Search
          </button>

          {!checkingLogin && (
            user ? (
              <>
                <span className="header__username">
                  {user.fullName}
                </span>

                <button className="my-list-button" onClick={onShowHome}>
                  Home
                </button>

                <button className="my-list-button" onClick={onShowMyList}>
                  My List
                </button>

                <button
                  className="my-list-button"
                  onClick={onShowWatchlist}
                >
                  Watchlist
                </button>

                <button className="sign-in" onClick={handleLogout}>
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <button
                  className="sign-in"
                  onClick={() => setShowLogin(true)}
                >
                  Sign In
                </button>

                <button
                  className="sign-up"
                  onClick={() => setShowRegister(true)}
                >
                  Sign Up
                </button>
              </>
            )
          )}
        </div>
      </header>

      {showLogin && (
        <LoginModal
          onClose={() => setShowLogin(false)}
          onLogin={setUser}
        />
      )}

      {showRegister && (
        <RegisterModal
          onClose={() => setShowRegister(false)}
          onRegister={setUser}
        />
      )}
    </>
  );
}

export default Header;
