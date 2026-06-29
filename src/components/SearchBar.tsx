import { useState, type FormEvent } from "react";
import type { Book, SearchResult } from "../types";
import { searchBooks, coverUrl } from "../api";

interface Props {
  library: Book[];
  onAdd: (book: SearchResult) => void;
}

// Owns the search query + results + loading/error state (this state is local to
// search, so it doesn't need to be lifted into App).
export default function SearchBar({ library, onAdd }: Props) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searched, setSearched] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const q = query.trim();
    if (!q) return;

    setLoading(true);
    setError(null);
    setSearched(true);
    try {
      setResults(await searchBooks(q));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setResults([]);
    } finally {
      setLoading(false);
    }
  }

  const inLibrary = (id: string) => library.some((b) => b.id === id);

  return (
    <section className="mb-6">
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search books by title, author, or keyword…"
          className="flex-1 rounded border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 dark:border-gray-600 dark:bg-gray-800"
        />
        <button
          type="submit"
          disabled={loading}
          className="rounded bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 disabled:opacity-50"
        >
          Search
        </button>
      </form>

      {loading && (
        <p className="mt-3 text-gray-500 dark:text-gray-400">Searching…</p>
      )}
      {error && (
        <p className="mt-3 text-red-600 dark:text-red-400">Error: {error}</p>
      )}
      {!loading && !error && searched && results.length === 0 && (
        <p className="mt-3 text-gray-500 dark:text-gray-400">No results found.</p>
      )}

      {results.length > 0 && (
        <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {results.map((r) => (
            <li
              key={r.id}
              className="flex items-center gap-3 rounded border border-gray-200 p-2 dark:border-gray-700"
            >
              {r.coverId ? (
                <img
                  src={coverUrl(r.coverId)}
                  alt={`Cover of ${r.title}`}
                  className="h-16 w-12 flex-shrink-0 object-cover"
                />
              ) : (
                <div className="flex h-16 w-12 flex-shrink-0 items-center justify-center bg-gray-200 text-center text-[10px] text-gray-500 dark:bg-gray-700">
                  No cover
                </div>
              )}
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium">{r.title}</p>
                <p className="truncate text-sm text-gray-500 dark:text-gray-400">
                  {r.author}
                  {r.year ? ` · ${r.year}` : ""}
                </p>
              </div>
              <button
                onClick={() => onAdd(r)}
                disabled={inLibrary(r.id)}
                className="rounded bg-green-600 px-3 py-1 text-sm text-white hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-400 disabled:bg-gray-400"
              >
                {inLibrary(r.id) ? "Added" : "Add"}
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
