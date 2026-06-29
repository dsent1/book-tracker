// Shared types for the reading tracker.

export type Status = "to-read" | "reading" | "finished";

// A book saved in the user's library.
export interface Book {
  id: string; // Open Library work key, e.g. "/works/OL45883W"
  title: string;
  author: string;
  year?: number;
  coverId?: number; // Open Library cover_i, used to build the cover image URL
  status: Status;
  rating?: number; // 1-5, only set while the book is "finished"
  addedAt: number; // timestamp (ms) used for "date added" sorting
}

// A single result from the Open Library search API (not yet in the library).
export interface SearchResult {
  id: string;
  title: string;
  author: string;
  year?: number;
  coverId?: number;
}

export type Theme = "light" | "dark";
export type Filter = "all" | Status;
export type SortKey = "title" | "author" | "addedAt";
export type SortDir = "asc" | "desc";
