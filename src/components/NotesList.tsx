import Masonry from "react-masonry-css";
import { useAppSelector } from "../lib/hooks";
import NoteItem from "./NoteItem";

export default function NotesList() {
  const notes = useAppSelector((state) => state.notes);

  return (
    <div>
      <Masonry
        breakpointCols={{
          default: 4,
          1100: 3,
          700: 2,
          500: 1,
        }}
        className="flex gap-6 p-4"
        columnClassName="flex flex-col gap-6"
      >
        {notes.map((note) => (
          <NoteItem note={note} key={note.id} />
        ))}
      </Masonry>
    </div>
  );
}
