"use client";

// Switches between day and night. The button names the version you will get.
// The choice is saved, and layout.tsx applies it on the next visit.

export function ThemeButton() {
  function toggle() {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem("gita-study-theme", next);
    } catch {
      // Storage is blocked. The switch still works for this visit.
    }
  }

  return (
    <button type="button" className="theme-button" onClick={toggle}>
      {/* Both are on the page, and globals.css hides the one that doesn't apply. */}
      <span className="only-day">
        <svg viewBox="0 0 20 20" aria-hidden="true">
          <path d="M8 2a8 8 0 1 0 10 10A7 7 0 0 1 8 2z" fill="currentColor" />
        </svg>
        Dark
      </span>
      <span className="only-night">
        <svg viewBox="0 0 20 20" aria-hidden="true">
          <circle cx="10" cy="10" r="4.5" fill="currentColor" />
          <path
            d="M10 0v3M10 17v3M0 10h3M17 10h3M3 3l2 2M15 15l2 2M17 3l-2 2M5 15l-2 2"
            stroke="currentColor"
            strokeWidth="2"
          />
        </svg>
        Light
      </span>
    </button>
  );
}
