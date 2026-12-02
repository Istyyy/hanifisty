"use client";

import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ThemeToggleProps {
  label: string;
}

export function ThemeToggle({ label }: ThemeToggleProps) {
  function handleToggle() {
    const root = document.documentElement;
    const isDark = root.classList.contains("dark");
    if (isDark) {
      root.classList.remove("dark");
      root.style.colorScheme = "light";
      localStorage.setItem("theme", "light");
    } else {
      root.classList.add("dark");
      root.style.colorScheme = "dark";
      localStorage.setItem("theme", "dark");
    }
  }

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      onClick={handleToggle}
      aria-label={label}
      title={label}
      className="border border-border bg-surface hover:bg-surface-muted"
    >
      <Sun className="hidden h-4 w-4 text-amber-400 dark:block" aria-hidden="true" />
      <Moon className="block h-4 w-4 text-slate-700 dark:hidden" aria-hidden="true" />
    </Button>
  );
}
