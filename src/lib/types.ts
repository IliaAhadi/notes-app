import z from "zod";
import { COLORS } from "./constants";

export const noteSchema = z.object({
  title: z.string().min(2).max(50).trim(),
  text: z.string().min(2).max(400).trim(),
  bgColor: z.enum(COLORS),
});

export type Note = z.input<typeof noteSchema>;

export interface NoteState extends Note {
  id: string;
}

export interface EditedNote {
  id: string;
  title: string;
  text: string;
}
