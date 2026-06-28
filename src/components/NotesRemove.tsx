import { removeAllNotes } from "../features/notes/notesSlice";
import { useAppDispatch, useAppSelector } from "../lib/hooks";

export default function NotesRemove() {
  const notes = useAppSelector((state) => state.notes);
  const dispatch = useAppDispatch();

  if (notes.length < 1) return;

  return (
    <div className="flex justify-center">
      <button
        className="underline"
        onClick={() => dispatch(removeAllNotes())}
        type="button"
      >
        Remove all notes
      </button>
    </div>
  );
}
