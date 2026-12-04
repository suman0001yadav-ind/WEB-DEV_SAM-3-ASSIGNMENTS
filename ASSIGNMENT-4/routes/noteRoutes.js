
import express from "express";

import {
  createNote,
  getMyNotes,
  getNoteById,
  updateNote,
  deleteNote
} from "../controllers/noteController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// All note routes require authentication
router.use(protect);

router.post("/", createNote);
router.get("/", getMyNotes);
router.get("/:id", getNoteById);
router.put("/:id", updateNote);
router.delete("/:id", deleteNote);

export default router;
