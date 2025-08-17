import express from "express";
import { getClassById, addResource } from "../controllers/classController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/:id", getClassById);
router.post("/add-resource", protect, addResource);

export default router;
