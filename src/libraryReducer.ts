import type { Book, SearchResult, Status } from "./types";

export type LibraryAction =
  | { type: "add"; book: SearchResult }
  | { type: "delete"; id: string }
  | { type: "setStatus"; id: string; status: Status }
  | { type: "rate"; id: string; rating: number };

// Every case returns new arrays/objects (no mutation) so React sees the change.
export function libraryReducer(state: Book[], action: LibraryAction): Book[] {
  switch (action.type) {
    case "add": {
      if (state.some((b) => b.id === action.book.id)) return state; // no duplicates
      const newBook: Book = { ...action.book, status: "to-read", addedAt: Date.now() };
      return [...state, newBook];
    }

    case "delete":
      return state.filter((b) => b.id !== action.id);

    case "setStatus":
      return state.map((b) => {
        if (b.id !== action.id) return b;
        // Rating only applies to finished books, so clear it when leaving finished.
        const rating = action.status === "finished" ? b.rating : undefined;
        return { ...b, status: action.status, rating };
      });

    case "rate":
      return state.map((b) =>
        b.id === action.id ? { ...b, rating: action.rating } : b
      );

    default:
      return state;
  }
}
