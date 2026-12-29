// The old page for one theme, such as "/themes/work-and-purpose". Its topics now live in Explore.

import { MoveTo } from "../../../components/MoveTo.tsx";
import { themes, writtenBoxes } from "../../../data/themes.ts";

// Tells Next.js which pages to build: one for each theme that has something in it.
export function generateStaticParams() {
  return themes.filter((theme) => writtenBoxes(theme).length > 0).map((theme) => ({ theme: theme.slug }));
}
export const dynamicParams = false;

export default function ThemePage() {
  return <MoveTo href="/explore" />;
}
