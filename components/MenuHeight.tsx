"use client";

// Keeps --menu-height equal to the menu's real height, so anything that sticks under it
// (the progress row on a path) sits flush on every screen and text size.

import { useEffect } from "react";

export function MenuHeight() {
  useEffect(() => {
    const menu = document.querySelector<HTMLElement>(".site-menu");
    if (!menu) return;
    const set = () => document.documentElement.style.setProperty("--menu-height", `${menu.offsetHeight}px`);
    set();
    const watcher = new ResizeObserver(set);
    watcher.observe(menu);
    return () => watcher.disconnect();
  }, []);
  return null;
}
