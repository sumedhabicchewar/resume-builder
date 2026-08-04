const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  createResume,
  getResumes,
  deleteResume,
  updateResume,
} = require("../controllers/resumeController");

// Protected Resume Routes
router.post("/", protect, createResume);

router.get("/", protect, getResumes);

router.put("/:id", protect, updateResume);

router.delete("/:id", protect, deleteResume);

module.exports = router;