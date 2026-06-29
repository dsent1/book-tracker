import type { Theme } from "../types";

interface Props {
  theme: Theme;
  onToggle: () => void;
}

export default function ThemeToggle({ theme, onToggle }: Props) {
  return (
    <button
      onClick={onToggle}
      aria-label="Toggle dark mode"
      className="border border-gray-400 px-2 py-1 text-sm dark:border-gray-600"
    >
      {theme === "dark" ? "Light mode" : "Dark mode"}
    </button>
  );
}
