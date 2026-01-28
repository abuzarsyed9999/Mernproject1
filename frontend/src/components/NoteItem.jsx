// import { deleteNote } from "../services/noteService";

// const NoteItem = ({ note, onDelete, onEdit }) => {
//   // ----------------------------
//   // DELETE NOTE HANDLER
//   // ----------------------------
//   const handleDelete = async () => {
//     // Ask confirmation before deleting
//     const confirmDelete = window.confirm(
//       "Are you sure you want to delete this note?",
//     );

//     if (!confirmDelete) return;

//     // Call backend API to delete note
//     const deleted = await deleteNote(note._id);

//     // If backend delete succeeds, update UI
//     if (deleted) {
//       onDelete(note._id);
//     }
//   };

//   return (
//     <div className="bg-white p-4 rounded-lg shadow mb-4">
//       <h3 className="text-lg font-bold">{note.title}</h3>
//       <p className="text-gray-700 mt-1">{note.content}</p>

//       <div className="mt-3 flex gap-2">
//         <button
//           onClick={handleDelete}
//           className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
//         >
//           Delete
//         </button>

//         <button
//           onClick={() => onEdit(note)}
//           className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
//         >
//           Edit
//         </button>
//       </div>
//     </div>
//   );
// };

// export default NoteItem;
import React from "react";
import { deleteNote } from "../services/noteService";

const NoteItem = ({ note, onDelete, onEdit }) => {
  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this note?")) {
      await deleteNote(note._id);
      onDelete(note._id);
    }
  };

  return (
    <div className="bg-white p-4 rounded shadow mb-4">
      <h3 className="text-lg font-bold">{note.title}</h3>
      <p className="text-gray-700">{note.content}</p>
      <div className="mt-2 flex gap-2">
        <button
          onClick={handleDelete}
          className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
        >
          Delete
        </button>
        <button
          onClick={() => onEdit(note)}
          className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
        >
          Edit
        </button>
      </div>
    </div>
  );
};

export default NoteItem;
