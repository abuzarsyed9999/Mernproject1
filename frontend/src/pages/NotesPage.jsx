// import React, { useState, useEffect } from "react";
// import NoteForm from "../components/NoteForm";
// import NotesList from "../components/NotesList";
// import { getNotes } from "../services/noteService";

// const NotesPage = () => {
//   const [notes, setNotes] = useState([]);

//   // Fetch notes from backend on component mount
//   useEffect(() => {
//     const fetchNotes = async () => {
//       const data = await getNotes(); // call backend API
//       setNotes(data); // save to state
//     };

//     fetchNotes();
//   }, []);

//   // Add a new note to the state
//   const handleNoteAdded = (newNote) => {
//     setNotes([newNote, ...notes]); // add new note at the top
//   };

//   // Remove a note from the state after deletion
//   const handleNoteDeleted = (id) => {
//     setNotes(notes.filter((note) => note._id !== id));
//   };

//   // Handle edit (for future update feature)
//   const handleNoteEdit = (noteToEdit) => {
//     alert(`Edit feature coming soon for: ${noteToEdit.title}`);
//   };

//   return (
//     <div className="container mx-auto p-6">
//       <h1 className="text-3xl font-bold mb-6">My Notes</h1>

//       {/* Form to add a new note */}
//       <NoteForm onNoteAdded={handleNoteAdded} />

//       {/* List of notes */}
//       <NotesList
//         notes={notes}
//         onDelete={handleNoteDeleted}
//         onEdit={handleNoteEdit}
//       />
//     </div>
//   );
// };

// export default NotesPage;
import React, { useState, useEffect } from "react";
import NoteForm from "../components/NoteForm";
import NotesList from "../components/NotesList";
import { getNotes } from "../services/noteService";

const NotesPage = () => {
  const [notes, setNotes] = useState([]);
  const [noteToEdit, setNoteToEdit] = useState(null);

  useEffect(() => {
    const fetchNotes = async () => {
      const data = await getNotes();
      setNotes(data);
    };
    fetchNotes();
  }, []);

  // Add a new note
  const handleNoteAdded = (newNote) => {
    setNotes([newNote, ...notes]);
  };

  // Update a note in state
  const handleNoteUpdated = (updatedNote) => {
    setNotes(
      notes.map((note) => (note._id === updatedNote._id ? updatedNote : note)),
    );
    setNoteToEdit(null); // exit edit mode
  };

  // Delete a note from state
  const handleNoteDeleted = (id) => {
    setNotes(notes.filter((note) => note._id !== id));
  };

  // Trigger edit mode
  const handleEditClick = (note) => {
    setNoteToEdit(note);
  };

  // Cancel edit
  const handleCancelEdit = () => {
    setNoteToEdit(null);
  };

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Abuzar Notes</h1>

      {/* Add / Edit Form */}
      <NoteForm
        onNoteAdded={handleNoteAdded}
        noteToEdit={noteToEdit}
        onNoteUpdated={handleNoteUpdated}
        onCancelEdit={handleCancelEdit}
      />

      {/* List of Notes */}
      <NotesList
        notes={notes}
        onDelete={handleNoteDeleted}
        onEdit={handleEditClick}
      />
    </div>
  );
};

export default NotesPage;
