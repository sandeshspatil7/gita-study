// The menu at the top of every page: three places, the text size and light or dark.

import Link from "next/link";
import { MenuHeight } from "./MenuHeight.tsx";
import { MenuLinks } from "./MenuLinks.tsx";
import { TextSize } from "./TextSize.tsx";
import { ThemeButton } from "./ThemeButton.tsx";

// The guided lesson on 2.47, linked from the question about outcomes.
export const FIRST_LESSON = "/fear-of-failure#1-situation";

export function SiteMenu() {
  return (
    <header className="site-menu">
      <MenuHeight />
      <Link href="/" className="site-name">
        <span lang="sa" aria-hidden="true">
          गीता
        </span>
        Bhagavad Gita
      </Link>
      <div className="menu-tools">
        <TextSize />
        <ThemeButton />
      </div>
      <MenuLinks />
    </header>
  );
}
