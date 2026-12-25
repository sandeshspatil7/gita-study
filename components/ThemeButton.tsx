"use client";

// Switches between day and night. The choice is saved, and layout.tsx applies it on the next visit.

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
    <button type="button" className="theme-button" onClick={toggle} aria-label="Switch between light and dark">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" />
      </svg>
    </button>
  );
}
