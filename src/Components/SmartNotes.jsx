import { useEffect, useState } from "react";
import { db } from "../Firebase/firebase";
import {
  collection,
  addDoc,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  orderBy,
  updateDoc,
} from "firebase/firestore";

// A few pastel colors like Google Keep
const NOTE_COLORS = [
  "bg-[#FFF9C4]", // light yellow
  "bg-[#C8E6C9]", // light green
  "bg-[#BBDEFB]", // light blue
  "bg-[#FFCCBC]", // light orange
  "bg-[#E1BEE7]", // light purple
  "bg-[#F8BBD0]", // pink
];

export default function Notes() {
  const [notes, setNotes] = useState([]);
  const [text, setText] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");
  const notesRef = collection(db, "notes");

  useEffect(() => {
    const q = query(notesRef, orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setNotes(data);
    });
    return () => unsubscribe();
  }, []);

  const addNote = async () => {
    if (!text.trim()) return;
    const randomColor =
      NOTE_COLORS[Math.floor(Math.random() * NOTE_COLORS.length)];
    await addDoc(notesRef, {
      text,
      color: randomColor,
      createdAt: new Date(),
    });
    setText("");
  };

  const deleteNote = async (id) => {
    await deleteDoc(doc(db, "notes", id));
  };

  const startEditing = (note) => {
    setEditingId(note.id);
    setEditText(note.text);
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditText("");
  };

  const saveEdit = async (id) => {
    if (!editText.trim()) return;
    const noteRef = doc(db, "notes", id);
    await updateDoc(noteRef, { text: editText });
    setEditingId(null);
    setEditText("");
  };

  return (
    <div className="min-h-screen bg-[#F1F3F4]">
      {/* --- Navbar --- */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="flex items-center px-6 py-3">
          <img
            src="https://www.gstatic.com/images/branding/product/2x/keep_48dp.png"
            alt="logo"
            className="w-10 h-10"
          />
          <h1 className="text-2xl font-semibold text-gray-700 ml-3">
            Smart Notes
          </h1>
        </div>
      </header>

      {/* --- Add Note Input --- */}
      <div className="flex justify-center mt-6">
        <div className="w-full max-w-2xl bg-white rounded-xl shadow p-4 flex items-center">
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Take a note..."
            className="flex-1 outline-none p-2 text-gray-700"
          />
          <button
            onClick={addNote}
            className="bg-yellow-400 text-white px-4 py-2 rounded-lg hover:bg-yellow-500 transition"
          >
            Add
          </button>
        </div>
      </div>

      {/* --- Notes Grid --- */}
      <div className="p-6 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {notes.map((note) => (
          <div
            key={note.id}
            className={`${note.color || "bg-[#FFF9C4]"} p-4 rounded-xl shadow hover:shadow-md transition relative`}
          >
            {editingId === note.id ? (
              <>
                <textarea
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  className="w-full bg-transparent border-none outline-none resize-none text-gray-800"
                  rows="4"
                />
                <div className="flex justify-end gap-2 mt-3">
                  <button
                    onClick={() => saveEdit(note.id)}
                    className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
                  >
                    Save
                  </button>
                  <button
                    onClick={cancelEditing}
                    className="bg-gray-400 text-white px-3 py-1 rounded hover:bg-gray-500"
                  >
                    Cancel
                  </button>
                </div>
              </>
            ) : (
              <>
                <p className="text-gray-800 whitespace-pre-wrap">
                  {note.text}
                </p>
                <div className="flex justify-between mt-3">
                  <button
                    onClick={() => startEditing(note)}
                    className="text-sm text-blue-600 hover:underline"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => deleteNote(note.id)}
                    className="text-sm text-red-600 hover:underline"
                  >
                    Delete
                  </button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
