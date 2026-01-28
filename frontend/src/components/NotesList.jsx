// import React from "react";
// import NoteItem from "./NoteItem";

// const NotesList = ({ notes, onDelete, onEdit }) => {
//   if (!notes || notes.length === 0) {
//     return <p className="text-gray-500">No notes available. Add a new note!</p>;
//   }

//   return (
//     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
//       {notes.map((note) => (
//         <NoteItem
//           key={note._id}
//           note={note}
//           onDelete={onDelete}
//           onEdit={onEdit}
//         />
//       ))}
//     </div>
//   );
// };

// export default NotesList;

import React from "react";
import NoteItem from "./NoteItem";

const NotesList = ({ notes, onDelete, onEdit }) => {
  if (!notes || notes.length === 0) {
    return <p className="text-gray-500">No notes available. Add a new note!</p>;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {notes.map((note) => (
        <NoteItem
          key={note._id}
          note={note}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </div>
  );
};

export default NotesList;
