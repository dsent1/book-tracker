import type { Theme } from "../types";

interface Props {
  theme: Theme;
  onToggle: () => void;
}

// Small presentational button. The actual theme state + persistence lives in App.
export default function ThemeToggle({ theme, onToggle }: Props) {
  return (
    <button
      onClick={onToggle}
      aria-label="Toggle dark mode"
      className="rounded border border-gray-300 px-3 py-1 text-sm hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-400 dark:border-gray-600 dark:hover:bg-gray-700"
    >
      {theme === "dark" ? "Light mode" : "Dark mode"}
    </button>
  );
}
