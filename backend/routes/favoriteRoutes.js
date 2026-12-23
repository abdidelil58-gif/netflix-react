import express from "express";

import {
  addFavorite,
  getFavorites,
  removeFavorite
} from "../controllers/favoriteController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", protect, getFavorites);

router.post("/", protect, addFavorite);

router.delete("/:movieId", protect, removeFavorite);

export default router;