"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";

export default function ThemeToggle() {
  const { theme, toggleTheme, ready } = useTheme();
  const isDark = ready ? theme === "dark" : false;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="nb-btn nb-btn-cyan h-10 w-10"
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
    >
      {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  );
}
