import type { Book, Status } from "../types";
import { coverUrl } from "../api";

interface Props {
  book: Book;
  onDelete: () => void;
  onSetStatus: (status: Status) => void;
  onRate: (rating: number) => void;
}

const STATUS_LABEL: Record<Status, string> = {
  "to-read": "To Read",
  reading: "Reading",
  finished: "Finished",
};

// Colors: to-read = blue, reading = orange, finished = green.
// Filled style is used for the book's current status.
const STATUS_FILLED: Record<Status, string> = {
  "to-read": "border-blue-700 bg-blue-700 text-white",
  reading: "border-orange-600 bg-orange-600 text-white",
  finished: "border-green-700 bg-green-700 text-white",
};

const STATUSES: Status[] = ["to-read", "reading", "finished"];

export default function BookCard({ book, onDelete, onSetStatus, onRate }: Props) {
  return (
    <li className="flex flex-col border border-gray-300 bg-white p-3 dark:border-gray-700 dark:bg-gray-800">
      <div className="flex gap-3">
        {book.coverId ? (
          <img
            src={coverUrl(book.coverId)}
            alt={`Cover of ${book.title}`}
            className="h-24 w-16 flex-shrink-0 object-cover"
          />
        ) : (
          <div className="flex h-24 w-16 flex-shrink-0 items-center justify-center bg-gray-200 text-center text-xs text-gray-600 dark:bg-gray-700 dark:text-gray-400">
            No cover
          </div>
        )}
        <div className="min-w-0 flex-1">
          <h3 className="font-semibold leading-tight">{book.title}</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {book.author}
            {book.year ? ` · ${book.year}` : ""}
          </p>
        </div>
      </div>

      {book.status === "finished" && (
        <div className="mt-3">
          <StarRating value={book.rating ?? 0} onRate={onRate} />
        </div>
      )}

      {/* Click a status to set the book to it; the current status is filled in its color. */}
      <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
        {STATUSES.map((s) => (
          <button
            key={s}
            onClick={() => onSetStatus(s)}
            className={`border px-2 py-1 ${
              book.status === s ? STATUS_FILLED[s] : "border-gray-400 dark:border-gray-600"
            }`}
          >
            {STATUS_LABEL[s]}
          </button>
        ))}
        <button
          onClick={onDelete}
          className="ml-auto border border-gray-400 px-2 py-1 dark:border-gray-600"
        >
          Delete
        </button>
      </div>
    </li>
  );
}

// 1-5 clickable stars; only rendered for finished books.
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
          className={n <= value ? "text-black dark:text-white" : "text-gray-400"}
        >
          ★
        </button>
      ))}
    </div>
  );
}
