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

export default function Controls({
  filter,
  sortKey,
  sortDir,
  onFilterChange,
  onSortKeyChange,
  onSortDirChange,
}: Props) {
  return (
    <div className="flex flex-wrap items-center gap-3 text-sm">
      <div className="flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            onClick={() => onFilterChange(f.value)}
            className={filter === f.value ? "font-bold underline" : ""}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="ml-auto flex items-center gap-2">
        <label>
          Sort:{" "}
          <select
            value={sortKey}
            onChange={(e) => onSortKeyChange(e.target.value as SortKey)}
            className="border border-gray-400 dark:border-gray-600 dark:bg-gray-800"
          >
            <option value="addedAt">Date added</option>
            <option value="title">Title</option>
            <option value="author">Author</option>
          </select>
        </label>
        <button onClick={() => onSortDirChange(sortDir === "asc" ? "desc" : "asc")}>
          {sortDir === "asc" ? "Ascending" : "Descending"}
        </button>
      </div>
    </div>
  );
}
