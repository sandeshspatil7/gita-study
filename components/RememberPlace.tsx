"use client";

// Shows nothing. It saves which verse is open, so the home page can offer to continue from it, and counts it as read.

import { useEffect } from "react";
import { markSeen, rememberPlace } from "../lib/progress.ts";

export function RememberPlace({ place }: { place: string }) {
  useEffect(() => {
    rememberPlace(place);
    // A verse page counts as reading that verse.
    if (place.startsWith("verse:")) markSeen(place.slice(6));
  }, [place]);
  return null;
}
