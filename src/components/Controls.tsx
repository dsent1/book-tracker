import type { Filter, SortDir, SortKey } from "../types";

interface Props {
  filter: Filter;
  sortKey: SortKey;
  sortDir: SortDir;
  onFilterChange: (f: Filter) => void;
  onSortKeyChange: (k: SortKey) => void;
  onSortDirChange: (d: SortDir) => void;
}

const FILTERS: { value: Filter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "to-read", label: "To Read" },
  { value: "reading", label: "Reading" },
  { value: "finished", label: "Finished" },
];

// Filter buttons + sort controls. Pure presentational: parent owns the state.
export default function Controls({
  filter,
  sortKey,
  sortDir,
  onFilterChange,
  onSortKeyChange,
  onSortDirChange,
}: Props) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <div className="flex flex-wrap gap-1">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            onClick={() => onFilterChange(f.value)}
            className={`rounded px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 ${
              filter === f.value
                ? "bg-blue-600 text-white"
                : "bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="ml-auto flex items-center gap-2 text-sm">
        <label className="flex items-center gap-1">
          Sort:
          <select
            value={sortKey}
            onChange={(e) => onSortKeyChange(e.target.value as SortKey)}
            className="rounded border border-gray-300 px-2 py-1 dark:border-gray-600 dark:bg-gray-800"
          >
            <option value="addedAt">Date added</option>
            <option value="title">Title</option>
            <option value="author">Author</option>
          </select>
        </label>
        <button
          onClick={() => onSortDirChange(sortDir === "asc" ? "desc" : "asc")}
          className="rounded border border-gray-300 px-2 py-1 hover:bg-gray-100 dark:border-gray-600 dark:hover:bg-gray-700"
        >
          {sortDir === "asc" ? "Ascending" : "Descending"}
        </button>
      </div>
    </div>
  );
}
