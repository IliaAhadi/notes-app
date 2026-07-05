import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { addNewNote } from "../features/notes/notesSlice";
import { COLORS } from "../lib/constants";
import { useAppDispatch } from "../lib/hooks";
import { noteSchema, type Note } from "../lib/types";
import Input from "./Input";

export default function NotesForm() {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<Note>({
    resolver: zodResolver(noteSchema),
    defaultValues: {
      bgColor: COLORS[Math.floor(Math.random() * COLORS.length)],
    },
  });
  const dispatch = useAppDispatch();
  const selectedColor = watch("bgColor");

  function onSubmit(data: Note) {
    dispatch(addNewNote(data));
  }

  return (
    <div className="px-4">
      <div className="rounded-2xl max-w-150 mx-auto border border-mauve-700 bg-[#ffffff0d]">
        <form
          className="py-8 px-6 space-y-12"
          onSubmit={handleSubmit(onSubmit)}
        >
          <Input
            label="Enter your title"
            id="title"
            {...register("title")}
            error={errors.title?.message}
            minLength={2}
            maxLength={50}
          />

          <Input
            label="Enter your note text"
            id="text"
            {...register("text")}
            error={errors.text?.message}
            minLength={2}
            maxLength={400}
          />

          <div className="flex justify-between items-center">
            <div className="flex gap-3">
              {COLORS.map((color) => (
                <span
                  key={color}
                  onClick={() => setValue("bgColor", color)}
                  className={`w-6 h-6 rounded-full cursor-pointer ${color} ${
                    selectedColor === color
                      ? "ring-2 ring-offset-2 ring-white"
                      : ""
                  }`}
                />
              ))}
            </div>

            <button
              className="rounded-full border border-mauve-700 px-9 py-1 bg-[#ffffff1d] hover:bg-[#ffffff2d] transition-colors cursor-pointer"
              type="submit"
            >
              Add
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
