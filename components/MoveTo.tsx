"use client";

// Sends an old address on to its new home. The site is plain files, so this happens in the browser.

import { useEffect } from "react";

export function MoveTo({ href }: { href: string }) {
  useEffect(() => window.location.replace(href), [href]);
  return (
    <main className="page">
      <p>
        This page has moved to <a href={href}>Explore</a>.
      </p>
    </main>
  );
}
