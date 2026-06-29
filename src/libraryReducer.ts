import type { Book, SearchResult, Status } from "./types";

// The reading pipeline order. Moving "forward"/"back" steps through this array.
const ORDER: Status[] = ["to-read", "reading", "finished"];

export type LibraryAction =
  | { type: "add"; book: SearchResult }
  | { type: "delete"; id: string }
  | { type: "advance"; id: string }
  | { type: "regress"; id: string }
  | { type: "rate"; id: string; rating: number };

// All library mutations live here so App.tsx stays declarative. Each case returns
// a new array/objects (no mutation) so React detects the change and re-renders.
export function libraryReducer(state: Book[], action: LibraryAction): Book[] {
  switch (action.type) {
    case "add": {
      // Detect duplicates by id and ignore the second add.
      if (state.some((b) => b.id === action.book.id)) return state;
      const newBook: Book = {
        ...action.book,
        status: "to-read",
        addedAt: Date.now(),
      };
      return [...state, newBook];
    }

    case "delete":
      return state.filter((b) => b.id !== action.id);

    case "advance":
      return state.map((b) => {
        if (b.id !== action.id) return b;
        const next = ORDER[Math.min(ORDER.indexOf(b.status) + 1, ORDER.length - 1)];
        return { ...b, status: next };
      });

    case "regress":
      return state.map((b) => {
        if (b.id !== action.id) return b;
        const prev = ORDER[Math.max(ORDER.indexOf(b.status) - 1, 0)];
        // Rating only applies to finished books, so clear it when leaving finished.
        const rating = prev === "finished" ? b.rating : undefined;
        return { ...b, status: prev, rating };
      });

    case "rate":
      return state.map((b) =>
        b.id === action.id ? { ...b, rating: action.rating } : b
      );

    default:
      return state;
  }
}
