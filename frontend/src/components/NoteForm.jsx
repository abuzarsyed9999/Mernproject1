// import { useState } from "react";
// import { createNote } from "../services/noteService";

// const NoteForm = ({ onNoteAdded }) => {
//   // form state
//   const [title, setTitle] = useState("");
//   const [content, setContent] = useState("");

//   // submit handler
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!title.trim() || !content.trim()) {
//       alert("Title and content are required");
//       return;
//     }

//     // create note via API
//     const newNote = await createNote({ title, content });

//     // update parent state only if API succeeds
//     if (newNote) {
//       onNoteAdded(newNote);
//       setTitle("");
//       setContent("");
//     }
//   };

//   return (
//     <form
//       onSubmit={handleSubmit}
//       className="bg-white p-6 rounded-lg shadow mb-6"
//     >
//       <h2 className="text-xl font-bold mb-4">Add Note</h2>

//       <input
//         type="text"
//         placeholder="Title"
//         value={title}
//         onChange={(e) => setTitle(e.target.value)}
//         className="w-full p-2 mb-3 border rounded"
//       />

//       <textarea
//         placeholder="Content"
//         value={content}
//         onChange={(e) => setContent(e.target.value)}
//         className="w-full p-2 mb-4 border rounded"
//         rows="4"
//       />

//       <button
//         type="submit"
//         className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
//       >
//         Add Note
//       </button>

//     </form>
//   );
// };

// export default NoteForm;
import React, { useState, useEffect } from "react";
import { createNote, updateNote } from "../services/noteService";

const NoteForm = ({ onNoteAdded, noteToEdit, onNoteUpdated, onCancelEdit }) => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => {
    if (noteToEdit) {
      setTitle(noteToEdit.title);
      setContent(noteToEdit.content);
    } else {
      setTitle("");
      setContent("");
    }
  }, [noteToEdit]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !content) return alert("Title and content are required!");

    if (noteToEdit) {
      const updatedNote = await updateNote(noteToEdit._id, { title, content });
      onNoteUpdated(updatedNote);
    } else {
      const newNote = await createNote({ title, content });
      onNoteAdded(newNote);
    }

    setTitle("");
    setContent("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded shadow-md mb-6"
    >
      <h2 className="text-xl font-bold mb-4">
        {noteToEdit ? "Edit Note" : "Add a Note"}
      </h2>

      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full p-2 mb-4 border rounded"
      />

      <textarea
        placeholder="Content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        className="w-full p-2 mb-4 border rounded"
      />

      <div className="flex gap-2">
        <button
          type="submit"
          className={`px-4 py-2 rounded ${
            noteToEdit
              ? "bg-yellow-500 hover:bg-yellow-600"
              : "bg-blue-500 hover:bg-blue-600"
          } text-white`}
        >
          {noteToEdit ? "Update Note" : "Add Note"}
        </button>

        {noteToEdit && (
          <button
            type="button"
            onClick={onCancelEdit}
            className="px-4 py-2 rounded bg-gray-400 hover:bg-gray-500 text-white"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default NoteForm;
