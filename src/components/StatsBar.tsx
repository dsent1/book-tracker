import type { Book } from "../types";

interface Props {
  library: Book[];
}

export default function StatsBar({ library }: Props) {
  const toRead = library.filter((b) => b.status === "to-read").length;
  const reading = library.filter((b) => b.status === "reading").length;
  const finished = library.filter((b) => b.status === "finished").length;

  const rated = library.filter(
    (b) => b.status === "finished" && typeof b.rating === "number"
  );
  const avg =
    rated.length > 0
      ? (rated.reduce((sum, b) => sum + (b.rating ?? 0), 0) / rated.length).toFixed(1)
      : "—";

  return (
    <div className="mb-4 flex flex-wrap gap-x-6 gap-y-1 border border-gray-300 bg-white p-3 text-sm dark:border-gray-700 dark:bg-gray-800">
      <span><strong>{toRead}</strong> to read</span>
      <span><strong>{reading}</strong> reading</span>
      <span><strong>{finished}</strong> finished</span>
      <span>Avg rating (finished): <strong>{avg}</strong></span>
    </div>
  );
}
