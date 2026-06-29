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
  // useReducer centralizes all library mutations; the 3rd arg lazily loads the
  // saved library from localStorage on first render.
  const [library, dispatch] = useReducer(libraryReducer, [], loadLibrary);

  const [theme, setTheme] = useState<Theme>(loadTheme);
  const [filter, setFilter] = useState<Filter>("all");
  const [sortKey, setSortKey] = useState<SortKey>("addedAt");
  const [sortDir, setSortDir] = useState<SortDir>("desc");

  // Changing this key remounts <SearchBar>, which resets its internal search state.
  const [searchKey, setSearchKey] = useState(0);

  useEffect(() => {
    saveLibrary(library);
  }, [library]);

  // Dark/light mode change + persistence 
  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    saveTheme(theme);
  }, [theme]);

  //Home view reset, goes back to default state on event
  function goHome() {
    setFilter("all");
    setSortKey("addedAt");
    setSortDir("desc");
    setSearchKey((k) => k + 1);
    window.scrollTo(0, 0);
  }

  // useMemo avoids re-sorting on renders where the inputs didn't change.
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
    <div className="min-h-screen bg-gray-50 font-mono text-gray-900 dark:bg-gray-900 dark:text-gray-100">
      <div className="mx-auto max-w-5xl px-4 py-6">
        <header className="mb-6 flex items-center justify-between">
          <button
            onClick={goHome}
            className="cursor-pointer border-0 bg-transparent p-0 text-2xl font-bold"
          >
            Reading Tracker
          </button>
          <ThemeToggle
            theme={theme}
            onToggle={() => setTheme(theme === "dark" ? "light" : "dark")}
          />
        </header>

        <SearchBar
          key={searchKey}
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
          <p className="mt-8 text-center text-gray-600 dark:text-gray-400">
            {library.length === 0
              ? "Your library is empty, lets get those pages up."
              : "No books match this filter."}
          </p>
        ) : (
          <ul className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visibleBooks.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                onDelete={() => dispatch({ type: "delete", id: book.id })}
                onSetStatus={(status) => dispatch({ type: "setStatus", id: book.id, status })}
                onRate={(rating) => dispatch({ type: "rate", id: book.id, rating })}
              />
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
