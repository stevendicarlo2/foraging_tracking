"use client";

import { toggleTheme } from "@/lib/theme/client";

export function ThemeToggle() {
  return (
    <button type="button" className="icon-button theme-toggle" onClick={toggleTheme} aria-label="Toggle light and dark mode">
      <span className="theme-toggle__to-dark" aria-hidden="true">
        ☾
      </span>
      <span className="theme-toggle__to-light" aria-hidden="true">
        ☀
      </span>
    </button>
  );
}
