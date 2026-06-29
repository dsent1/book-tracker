import type { Book, Status } from "../types";
import { coverUrl } from "../api";

interface Props {
  book: Book;
  onDelete: () => void;
  onAdvance: () => void;
  onRegress: () => void;
  onRate: (rating: number) => void;
}

const STATUS_LABEL: Record<Status, string> = {
  "to-read": "To Read",
  reading: "Reading",
  finished: "Finished",
};

// One library entry: cover, metadata, status pipeline controls, delete, and
// (when finished) a star rating.
export default function BookCard({
  book,
  onDelete,
  onAdvance,
  onRegress,
  onRate,
}: Props) {
  return (
    <li className="flex flex-col rounded border border-gray-200 bg-white p-3 shadow-sm dark:border-gray-700 dark:bg-gray-800">
      <div className="flex gap-3">
        {book.coverId ? (
          <img
            src={coverUrl(book.coverId)}
            alt={`Cover of ${book.title}`}
            className="h-24 w-16 flex-shrink-0 object-cover"
          />
        ) : (
          <div className="flex h-24 w-16 flex-shrink-0 items-center justify-center bg-gray-200 text-center text-xs text-gray-500 dark:bg-gray-700">
            No cover
          </div>
        )}
        <div className="min-w-0 flex-1">
          <h3 className="font-semibold leading-tight">{book.title}</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {book.author}
            {book.year ? ` · ${book.year}` : ""}
          </p>
          <span className="mt-1 inline-block rounded bg-gray-100 px-2 py-0.5 text-xs dark:bg-gray-700">
            {STATUS_LABEL[book.status]}
          </span>
        </div>
      </div>

      {book.status === "finished" && (
        <div className="mt-3">
          <StarRating value={book.rating ?? 0} onRate={onRate} />
        </div>
      )}

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button
          onClick={onRegress}
          disabled={book.status === "to-read"}
          className="rounded border border-gray-300 px-2 py-1 text-sm hover:bg-gray-100 disabled:opacity-40 dark:border-gray-600 dark:hover:bg-gray-700"
        >
          Back
        </button>
        <button
          onClick={onAdvance}
          disabled={book.status === "finished"}
          className="rounded bg-blue-600 px-2 py-1 text-sm text-white hover:bg-blue-700 disabled:opacity-40"
        >
          Next
        </button>
        <button
          onClick={onDelete}
          className="ml-auto rounded border border-red-300 px-2 py-1 text-sm text-red-600 hover:bg-red-50 dark:border-red-700 dark:text-red-400 dark:hover:bg-red-950"
        >
          Delete
        </button>
      </div>
    </li>
  );
}

// 1-5 clickable stars. Local helper component; only rendered for finished books.
function StarRating({
  value,
  onRate,
}: {
  value: number;
  onRate: (n: number) => void;
}) {
  return (
    <div className="flex gap-1" role="group" aria-label="Rate this book">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          onClick={() => onRate(n)}
          aria-label={`${n} star${n > 1 ? "s" : ""}`}
          className={`text-xl leading-none hover:text-yellow-400 ${
            n <= value ? "text-yellow-500" : "text-gray-300 dark:text-gray-600"
          }`}
        >
          ★
        </button>
      ))}
    </div>
  );
}
