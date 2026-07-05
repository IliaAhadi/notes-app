import { useSortable } from "@dnd-kit/react/sortable";
import { Check, Ellipsis, Plus, Trash, X } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import TextareaAutosize from "react-textarea-autosize";
import {
  changeNoteColor,
  editNote,
  removeNote,
} from "../features/notes/notesSlice";
import { COLOR_ICON, COLORS } from "../lib/constants";
import { useAppDispatch } from "../lib/hooks";
import { noteSchema, type EditedNote, type NoteState } from "../lib/types";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

export default function NoteItem({
  note,
  index,
}: {
  note: NoteState;
  index: number;
}) {
  const [showOptions, setShowOptions] = useState(false);
  const dispatch = useAppDispatch();
  const optionsRef = useRef<HTMLDivElement>(null);
  const { ref, isDragging } = useSortable({
    id: note.id,
    index,
  });
  const { register, handleSubmit } = useForm<EditedNote>({
    resolver: zodResolver(
      noteSchema.omit({ bgColor: true }).extend({ id: z.uuid() }),
    ),
  });

  function onSubmit(data: EditedNote) {
    setTimeout(() => dispatch(editNote(data)), 1000);
  }

  useEffect(() => {
    if (!showOptions) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        optionsRef.current &&
        !optionsRef.current.contains(event.target as Node)
      ) {
        setShowOptions(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showOptions]);

  return (
    <motion.div
      className={`${note.bgColor} rounded-lg overflow-hidden relative w-full mb-4 break-inside-avoid`}
      style={{ height: "auto" }}
      key={note.id}
      layout
      ref={ref}
      data-dragging={isDragging}
    >
      <div
        ref={optionsRef}
        className={`backdrop-blur-lg absolute top-0 left-0 z-20 w-full cursor-pointer -translate-y-32 transition-transform duration-300 ${showOptions ? "visible translate-y-0" : `-translate-y-15 ${setTimeout(() => "invisible", 300)}`}`}
      >
        <div className="flex justify-between">
          <div>
            <span
              className="flex items-center justify-center px-3 h-full hover:bg-[#ffffff3f]"
              onClick={() => setShowOptions(false)}
            >
              <X color={COLOR_ICON} />
            </span>
          </div>

          <div className="flex">
            {COLORS.map((color) => (
              <span
                className={`${color} w-12 h-12 flex justify-center items-center`}
                onClick={() =>
                  dispatch(
                    changeNoteColor({
                      id: note.id,
                      bgColor: color,
                    }),
                  )
                }
                key={color}
              >
                {note.bgColor === color && <Check />}
              </span>
            ))}
          </div>
        </div>

        <div
          className={`flex items-center px-4 py-2 gap-4 text-[${COLOR_ICON}] font-bold shadow-sm hover:bg-[#ffffff3f]`}
          onClick={() => dispatch(removeNote(note.id))}
        >
          <Trash size={20} /> Delete note
        </div>
      </div>

      <div className="h-10 flex justify-between backdrop-brightness-75">
        <div className="flex justify-start cursor-pointer flex-1">
          <a
            className="flex items-center px-2 hover:bg-[#ffffff3f]"
            href="#title"
            aria-label="Add note"
          >
            <Plus color={COLOR_ICON} />
          </a>
        </div>

        <div className="flex justify-center flex-2 pt-2">
          <div className="h-1 w-1/3 rounded-full bg-gray-300" />
        </div>

        <div className="flex justify-end cursor-pointer flex-1">
          <span
            className="flex items-center px-2 hover:bg-[#ffffff3f]"
            onClick={(event) => {
              event.stopPropagation();
              setShowOptions((state) => !state);
            }}
          >
            <Ellipsis color={COLOR_ICON} />
          </span>
          <span
            className="flex items-center px-2 hover:bg-[#ffffff3f]"
            onClick={() => dispatch(removeNote(note.id))}
          >
            <X color={COLOR_ICON} />
          </span>
        </div>
      </div>
      <form className="p-4" onChange={handleSubmit(onSubmit)}>
        <input type="hidden" defaultValue={note.id} {...register("id")} />

        <TextareaAutosize
          className="font-bold text-3xl wrap-break-word outline-none resize-none w-full"
          dir="auto"
          defaultValue={note.title}
          {...register("title")}
          minLength={2}
          maxLength={50}
        />

        <TextareaAutosize
          className="resize-none outline-none w-full wrap-break-word"
          dir="auto"
          defaultValue={note.text}
          {...register("text")}
          minLength={2}
          maxLength={400}
        />
      </form>
    </motion.div>
  );
}
