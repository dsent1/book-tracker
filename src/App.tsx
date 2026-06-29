import { useEffect, useMemo, useReducer, useState } from "react";
import type { Filter, SortDir, SortKey, Theme } from "./types";
import { libraryReducer } from "./libraryReducer";
import { loadLibrary, saveLibrary, loadTheme, saveTheme } from "./storage";
import SearchBar from "./components/SearchBar";
import BookCard from "./components/BookCard";
import StatsBar from "./components/StatsBar";
import Controls from "./components/Controls";
import ThemeToggle from "./components/ThemeToggle";

export default function App() {
  // Library is the central state; useReducer keeps all its mutations in one place.
  // The 3rd arg lazily initializes from localStorage on first render.
  const [library, dispatch] = useReducer(libraryReducer, [], loadLibrary);

  const [theme, setTheme] = useState<Theme>(loadTheme);
  const [filter, setFilter] = useState<Filter>("all");
  const [sortKey, setSortKey] = useState<SortKey>("addedAt");
  const [sortDir, setSortDir] = useState<SortDir>("desc");

  // Persist the library whenever it changes.
  useEffect(() => {
    saveLibrary(library);
  }, [library]);

  // Apply the theme class to <html> and persist it whenever it changes.
  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    saveTheme(theme);
  }, [theme]);

  // Filter + sort derived from state. useMemo avoids re-sorting on unrelated renders.
  const visibleBooks = useMemo(() => {
    const filtered =
      filter === "all" ? library : library.filter((b) => b.status === filter);

    return [...filtered].sort((a, b) => {
      let cmp = 0;
      if (sortKey === "title") cmp = a.title.localeCompare(b.title);
      else if (sortKey === "author") cmp = a.author.localeCompare(b.author);
      else cmp = a.addedAt - b.addedAt;
      return sortDir === "asc" ? cmp : -cmp;
    });
  }, [library, filter, sortKey, sortDir]);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 dark:bg-gray-900 dark:text-gray-100">
      <div className="mx-auto max-w-5xl px-4 py-6">
        <header className="mb-6 flex items-center justify-between">
          <h1 className="text-2xl font-bold">Reading Tracker</h1>
          <ThemeToggle
            theme={theme}
            onToggle={() => setTheme(theme === "dark" ? "light" : "dark")}
          />
        </header>

        <SearchBar
          library={library}
          onAdd={(book) => dispatch({ type: "add", book })}
        />

        <StatsBar library={library} />

        <Controls
          filter={filter}
          sortKey={sortKey}
          sortDir={sortDir}
          onFilterChange={setFilter}
          onSortKeyChange={setSortKey}
          onSortDirChange={setSortDir}
        />

        {visibleBooks.length === 0 ? (
          <p className="mt-8 text-center text-gray-500 dark:text-gray-400">
            {library.length === 0
              ? "Your library is empty — search for a book above to get started."
              : "No books match this filter."}
          </p>
        ) : (
          <ul className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visibleBooks.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                onDelete={() => dispatch({ type: "delete", id: book.id })}
                onAdvance={() => dispatch({ type: "advance", id: book.id })}
                onRegress={() => dispatch({ type: "regress", id: book.id })}
                onRate={(rating) =>
                  dispatch({ type: "rate", id: book.id, rating })
                }
              />
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
