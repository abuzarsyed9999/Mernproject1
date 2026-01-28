const Note = require("../models/Note");

// GET all notes
const getNotes = async (req, res) => {
  try {
    const notes = await Note.find(); // fetch all notes from DB
    res.json(notes); // send as JSON response
  } catch (error) {
    console.error("GET /api/notes error:", error); // log the real error
    res.status(500).json({ message: "Server Error" });
  }
};

// CREATE a new note
const createNote = async (req, res) => {
  try {
    const { title, content } = req.body; // get data from request

    // Validation: make sure fields exist
    if (!title || !content) {
      return res
        .status(400)
        .json({ message: "Title and Content are required" });
    }

    const note = new Note({ title, content }); // create new Note
    const createdNote = await note.save(); // save to DB

    res.status(201).json(createdNote); // return saved note
  } catch (error) {
    console.error("POST /api/notes error:", error); // log the actual error
    res.status(500).json({ message: "Server Error" });
  }
};

// UPDATE a note
const updateNote = async (req, res) => {
  try {
    const { id } = req.params; // get note ID from URL
    const { title, content } = req.body; // get updated data

    const note = await Note.findById(id);
    if (!note) {
      return res.status(404).json({ message: "Note not found" });
    }

    // Update fields if provided
    note.title = title || note.title;
    note.content = content || note.content;

    const updatedNote = await note.save();
    res.json(updatedNote);
  } catch (error) {
    console.error(`PUT /api/notes/${req.params.id} error:`, error);
    res.status(500).json({ message: "Server Error" });
  }
};

// DELETE a note
// DELETE a note
const deleteNote = async (req, res) => {
  try {
    const { id } = req.params;

    // Validate ID format
    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({ message: "Invalid note ID" });
    }

    // Find the note by ID
    const note = await Note.findById(id);
    if (!note) {
      return res.status(404).json({ message: "Note not found" });
    }

    // Delete the note
    await Note.deleteOne({ _id: id });
    res.json({ message: "Note deleted successfully" });
  } catch (error) {
    console.error(`DELETE /api/notes/${req.params.id} error:`, error);
    res.status(500).json({ message: "Server Error" });
  }
};

module.exports = { getNotes, createNote, updateNote, deleteNote };
