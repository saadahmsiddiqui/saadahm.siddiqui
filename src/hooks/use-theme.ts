import { useCallback, useEffect, useState } from "react";

export type Theme = "light" | "dark";

const STORAGE_KEY = "theme";
const systemDark = () => window.matchMedia("(prefers-color-scheme: dark)").matches;

function storedTheme(): Theme | null {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null;
  }
}

/** Puts the theme on <html> and in the browser's address bar colour. */
function apply(theme: Theme) {
  const root = document.documentElement;
  root.classList.toggle("dark", theme === "dark");
  const background = getComputedStyle(root).getPropertyValue("--slate-1").trim();
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", background);
}

/**
 * The site's colour theme. It follows the system setting until the visitor
 * picks one, which is then remembered. index.html sets it before the first
 * paint, so this starts from what is already on <html>.
 */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() =>
    document.documentElement.classList.contains("dark") ? "dark" : "light",
  );

  useEffect(() => apply(theme), [theme]);

  // Follow the system setting while the visitor hasn't picked a theme.
  useEffect(() => {
    const query = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => {
      if (!storedTheme()) setTheme(systemDark() ? "dark" : "light");
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  const toggle = useCallback(() => {
    setTheme((current) => {
      const next = current === "dark" ? "light" : "dark";
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Private browsing can refuse storage; the choice lasts for this visit.
      }
      return next;
    });
  }, []);

  return { theme, toggle };
}
