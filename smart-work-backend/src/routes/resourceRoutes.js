import express from "express";
import {
  bookmarkResource,
  unbookmarkResource,
  getUserBookmarks
} from "../controllers/resourceController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/:id/bookmark", protect, bookmarkResource);
router.delete("/:id/bookmark", protect, unbookmarkResource);
router.get("/bookmarks/me", protect, getUserBookmarks);

export default router;
