// Use environment variable for backend URL
const API_URL = import.meta.env.VITE_API_URL;

// GET all notes
export const getNotes = async () => {
  try {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error("Failed to fetch notes");
    return await res.json();
  } catch (error) {
    console.error("Error fetching notes:", error);
    return [];
  }
};

// CREATE a new note
export const createNote = async (noteData) => {
  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(noteData),
    });
    if (!res.ok) throw new Error("Failed to create note");
    return await res.json();
  } catch (error) {
    console.error("Error creating note:", error);
    return null;
  }
};

// UPDATE an existing note by ID
export const updateNote = async (id, noteData) => {
  try {
    const res = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(noteData),
    });
    if (!res.ok) throw new Error("Failed to update note");
    return await res.json();
  } catch (error) {
    console.error("Error updating note:", error);
    return null;
  }
};

// DELETE a note by ID
export const deleteNote = async (id) => {
  try {
    const res = await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });
    if (!res.ok) throw new Error("Failed to delete note");
    return await res.json();
  } catch (error) {
    console.error("Error deleting note:", error);
    return null;
  }
};
