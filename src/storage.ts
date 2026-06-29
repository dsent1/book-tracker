import type { Book, Theme } from "./types";

const LIBRARY_KEY = "reading-tracker:library";
const THEME_KEY = "reading-tracker:theme";

// Read the saved library. Returns an empty array if nothing is stored or if the
// stored value is missing/corrupt — so a bad localStorage value can never crash the app.
export function loadLibrary(): Book[] {
  try {
    const raw = localStorage.getItem(LIBRARY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Book[]) : [];
  } catch {
    return [];
  }
}

export function saveLibrary(books: Book[]): void {
  localStorage.setItem(LIBRARY_KEY, JSON.stringify(books));
}

// Read the saved theme, defaulting to light if missing or unreadable.
export function loadTheme(): Theme {
  try {
    return localStorage.getItem(THEME_KEY) === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
}

export function saveTheme(theme: Theme): void {
  localStorage.setItem(THEME_KEY, theme);
}
