
const API_URL = "https://netflix-rnetflix-backend-apieact.onrender.com";

// Reusable API request function
async function apiRequest(endpoint, options = {}) {
  const token = localStorage.getItem("netflix_token");

  const headers = {
    ...(options.body ? { "Content-Type": "application/json" } : {}),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers
  };

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Something went wrong");
  }

  return data;
}

// Authentication
 export async function registerUser(userData) {
  const data = await apiRequest("/auth/register", {
    method: "POST",
    body: JSON.stringify(userData)
  });

  localStorage.setItem("netflix_token", data.token);

  return data;
}

export async function loginUser(credentials) {
  const data = await apiRequest("/auth/login", {
    method: "POST",
    body: JSON.stringify(credentials)
  });

  localStorage.setItem("netflix_token", data.token);

  return data;
}

export function logoutUser() {
  localStorage.removeItem("netflix_token");
}

// User Profile
export function getMyProfile() {
  return apiRequest("/users/profile");
}

// Favorites
export function getFavorites() {
  return apiRequest("/favorites");
}

export function addFavorite(movie) {
  return apiRequest("/favorites", {
    method: "POST",
    body: JSON.stringify(movie)
  });
}

export function removeFavorite(movieId) {
  return apiRequest(`/favorites/${movieId}`, {
    method: "DELETE"
  });
}

// Watchlist
export function getWatchlist() {
  return apiRequest("/watchlist");
}

export function addToWatchlist(movie) {
  return apiRequest("/watchlist", {
    method: "POST",
    body: JSON.stringify(movie)
  });
}

export function removeFromWatchlist(movieId) {
  return apiRequest(`/watchlist/${movieId}`, {
    method: "DELETE"
  });
}
