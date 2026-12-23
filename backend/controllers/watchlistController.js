
export async function addToWatchlist(req, res) {
  try {
    const { movieId, title, posterPath } = req.body;
    console.log("Watchlist Request Body:", req.body);
console.log("User Watchlist:", req.user.watchlist);

    if (!movieId || !title) {
      return res.status(400).json({
        message: "Movie ID and title are required"
      });
    }

    const alreadyExists = req.user.watchlist.some(
      (movie) => movie.movieId === Number(movieId)
    );

    if (alreadyExists) {
      return res.status(409).json({
        message: "Movie already in watchlist"
      });
    }

    req.user.watchlist.push({
      movieId: Number(movieId),
      title,
      posterPath: posterPath || ""
    });

    await req.user.save();

    res.status(200).json({
      message: "Movie added to watchlist",
      watchlist: req.user.watchlist
    });
  } catch (error) {
    console.error("Add Watchlist Error:", error);

    res.status(500).json({
      message: "Failed to add movie to watchlist"
    });
  }
}

export async function getWatchlist(req, res) {
  try {
    res.status(200).json({
      watchlist: req.user.watchlist
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to retrieve watchlist"
    });
  }
}

export async function removeFromWatchlist(req, res) {
  try {
    const movieId = Number(req.params.movieId);

    req.user.watchlist = req.user.watchlist.filter(
      (movie) => movie.movieId !== movieId
    );

    await req.user.save();

    res.status(200).json({
      message: "Movie removed from watchlist",
      watchlist: req.user.watchlist
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to remove movie from watchlist"
    });
  }
}
