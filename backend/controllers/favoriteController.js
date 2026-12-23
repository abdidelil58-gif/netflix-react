import User from "../models/User.js";

export async function addFavorite(req, res) {
  try {
    const { movieId, title, posterPath } = req.body;

    if (!movieId || !title) {
      return res.status(400).json({
        message: "Movie ID and title are required"
      });
    }

    const alreadyFavorite = req.user.favorites.some(
      (movie) => movie.movieId === Number(movieId)
    );

    if (alreadyFavorite) {
      return res.status(409).json({
        message: "Movie already in favorites"
      });
    }

    req.user.favorites.push({
      movieId: Number(movieId),
      title,
      posterPath: posterPath || ""
    });

    await req.user.save();

    res.status(200).json({
      message: "Movie added to favorites",
      favorites: req.user.favorites
    });
  } catch (error) {
    console.error("Add Favorite Error:", error);

    res.status(500).json({
      message: "Failed to add favorite",
      error: error.message
    });
  }
}

export async function getFavorites(req, res) {
  try {
    res.status(200).json({
      favorites: req.user.favorites
    });
  } catch (error) {
    console.error("Get Favorites Error:", error);

    res.status(500).json({
      message: "Failed to retrieve favorites"
    });
  }
}

export async function removeFavorite(req, res) {
  try {
    const movieId = Number(req.params.movieId);

    req.user.favorites = req.user.favorites.filter(
      (movie) => movie.movieId !== movieId
    );

    await req.user.save();

    res.status(200).json({
      message: "Movie removed from favorites",
      favorites: req.user.favorites
    });
  } catch (error) {
    console.error("Remove Favorite Error:", error);

    res.status(500).json({
      message: "Failed to remove favorite"
    });
  }
}