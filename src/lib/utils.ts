import type { Note } from "./types";

export function updateLocalStorage(state: Note[]) {
  localStorage.setItem("notes", JSON.stringify(state));
}
