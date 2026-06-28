import Header from "./components/Header";
import NotesForm from "./components/NotesForm";
import NotesList from "./components/NotesList";
import NotesRemove from "./components/NotesRemove";

export default function App() {
  return (
    <>
      <div
        className="fixed inset-0 -z-10"
        style={{
          background:
            "radial-gradient(125% 125% at 50% 100%, #000000 40%, #350136 100%)",
        }}
      />
      <div className="py-8 text-white font-caveat text-2xl">
        <div className="container mx-auto space-y-12">
          <Header />
          <NotesForm />
          <NotesRemove />
        </div>
        <NotesList />
      </div>
    </>
  );
}
