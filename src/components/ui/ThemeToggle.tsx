import { useUIStore } from "../../store/uiStore";

export default function ThemeToggle() {
  const theme = useUIStore((state) => state.theme);
  const setTheme = useUIStore((state) => state.setTheme);

  return (
    <div className="flex gap-2 items-center">
      <button
        onClick={() => setTheme("light")}
        className={`px-3 py-1 rounded ${
          theme === "light" ? "bg-blue-600 text-white" : "bg-gray-200 dark:bg-slate-800"
        }`}
      >
        Light
      </button>
      <button
        onClick={() => setTheme("dark")}
        className={`px-3 py-1 rounded ${
          theme === "dark" ? "bg-blue-600 text-white" : "bg-gray-200 dark:bg-slate-800"
        }`}
      >
        Dark
      </button>
      <button
        onClick={() => setTheme("system")}
        className={`px-3 py-1 rounded ${
          theme === "system" ? "bg-blue-600 text-white" : "bg-gray-200 dark:bg-slate-800"
        }`}
      >
        System
      </button>
    </div>
  );
}
