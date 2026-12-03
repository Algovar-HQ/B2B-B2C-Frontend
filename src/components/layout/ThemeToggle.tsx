// coding-standard: maintained
"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect } from "react";
import { Tooltip } from "@/components/common";
import { Button } from "@/components/ui";
import { THEME_KEY } from "@/lib/theme";

function toggleTheme() {
  const dark = document.documentElement.classList.toggle("dark");
  try {
    localStorage.setItem(THEME_KEY, dark ? "dark" : "light");
  } catch {
    // The browser blocks storage: the choice lasts until the next page load.
  }
}

export default function ThemeToggle() {
  useEffect(() => {
    // Another tab changed the theme.
    function follow({ key, newValue }: StorageEvent) {
      if (key === THEME_KEY) document.documentElement.classList.toggle("dark", newValue === "dark");
    }
    window.addEventListener("storage", follow);
    return () => window.removeEventListener("storage", follow);
  }, []);

  return (
    <Tooltip content="Light or dark theme">
      <Button
        variant="outline"
        size="icon-sm"
        onClick={toggleTheme}
        aria-label="Toggle color theme"
      >
        <Sun className="hidden size-4 dark:block" aria-hidden="true" />
        <Moon className="size-4 dark:hidden" aria-hidden="true" />
      </Button>
    </Tooltip>
  );
}
