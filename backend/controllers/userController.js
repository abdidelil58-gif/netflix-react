export async function getMyProfile(req, res) {
  try {
    res.status(200).json({
      message: "User profile retrieved successfully",
      user: {
        id: req.user._id,
        fullName: req.user.fullName,
        email: req.user.email,
        role: req.user.role,
        favorites: req.user.favorites,
        watchlist: req.user.watchlist
      }
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to retrieve user profile"
    });
  }
}