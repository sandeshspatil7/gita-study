"use client";

// Shows nothing. It saves which verse is open, so the home page can offer to continue from it.

import { useEffect } from "react";
import { rememberPlace } from "../lib/progress.ts";

export function RememberPlace({ place }: { place: string }) {
  useEffect(() => rememberPlace(place), [place]);
  return null;
}
