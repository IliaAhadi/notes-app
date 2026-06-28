import { DragDropProvider } from "@dnd-kit/react";
import { useAppDispatch, useAppSelector } from "../lib/hooks";
import NoteItem from "./NoteItem";
import { isSortable } from "@dnd-kit/react/sortable";
import { sortNotes } from "../features/notes/notesSlice";

export default function NotesList() {
  const notes = useAppSelector((state) => state.notes);
  const dispatch = useAppDispatch();

  return (
    <div>
      <div className="columns-1 md:columns-2 lg:columns-3 xl:columns-4 gap-4 mx-auto p-4">
        <DragDropProvider
          onDragEnd={(event) => {
            if (event.canceled) return;
            const { source } = event.operation;

            if (!isSortable(source)) return;
            const { initialIndex, index } = source;

            if (initialIndex === index) return;
            const newItems = [...notes];
            const [removed] = newItems.splice(initialIndex, 1);
            newItems.splice(index, 0, removed);

            dispatch(sortNotes(newItems));
          }}
        >
          {notes.map((note, i) => (
            <NoteItem note={note} index={i} key={note.id} />
          ))}
        </DragDropProvider>
      </div>
    </div>
  );
}
