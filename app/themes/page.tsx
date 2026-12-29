// "/themes" was the old list of topics. It now lives in Explore, so this sends readers there.

import { MoveTo } from "../../components/MoveTo.tsx";

export default function ThemesPage() {
  return <MoveTo href="/explore" />;
}
