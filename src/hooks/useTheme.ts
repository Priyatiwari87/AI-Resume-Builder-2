import { useEffect } from "react";
import { useUIStore } from "../store/uiStore";

export function useTheme() {
  const { theme } = useUIStore();

  useEffect(() => {
    const root = window.document.documentElement;

    const applyTheme = (t: typeof theme) => {
      if (t === "system") {
        const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
        root.classList.toggle("dark", prefersDark);
      } else {
        root.classList.toggle("dark", t === "dark");
      }
    };

    applyTheme(theme);
  }, [theme]);
}
