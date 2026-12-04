import { LuMoon, LuSun } from "react-icons/lu";
import { useTheme } from "../hooks/use-theme";

/** Switches between the light and dark themes. */
export default function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const next = theme === "dark" ? "light" : "dark";
  const Icon = theme === "dark" ? LuSun : LuMoon;

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${next} theme`}
      title={`Switch to ${next} theme`}
      className="grid size-8 place-items-center rounded-full text-dust transition-colors hover:text-lamp"
    >
      <Icon aria-hidden="true" className="size-4" />
    </button>
  );
}
