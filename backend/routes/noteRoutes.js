const express = require("express");
const router = express.Router();
const {
  getNotes,
  createNote,
  updateNote,
  deleteNote,
} = require("../controllers/noteController");

// GET all notes
router.get("/", getNotes);

// CREATE a note
router.post("/", createNote);

// UPDATE a note
router.put("/:id", updateNote);

// DELETE a note
router.delete("/:id", deleteNote);

module.exports = router;
