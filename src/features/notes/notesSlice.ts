import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import { updateLocalStorage } from "../../lib/utils";
import type { Note, NoteState } from "../../lib/types";

const initialState: NoteState[] =
  JSON.parse(localStorage.getItem("notes")!) || [];

export const counterSlice = createSlice({
  name: "notes",
  initialState,
  reducers: {
    addNewNote(state, action: PayloadAction<Note>) {
      const newNote = { id: crypto.randomUUID(), ...action.payload };

      state.unshift(newNote);
      updateLocalStorage(state);
    },

    removeNote(state, action: PayloadAction<string>) {
      if (!action.payload) return;

      const filteredNote = state.filter((note) => note.id !== action.payload);
      updateLocalStorage(filteredNote);

      return filteredNote;
    },

    changeNoteColor(
      state,
      action: PayloadAction<{ id: string; bgColor: string }>,
    ) {
      if (!action.payload) return;

      state.map((note) =>
        note.id === action.payload.id
          ? (note.bgColor = action.payload.bgColor)
          : note,
      );
      updateLocalStorage(state);
    },
  },
});

export const { addNewNote, removeNote, changeNoteColor } = counterSlice.actions;
export default counterSlice.reducer;
