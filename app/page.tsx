// The home page, at the address "/". Two doors: real-life themes, or the book in order.

import Link from "next/link";
import { KeepGoing } from "../components/KeepGoing.tsx";
import { Label } from "../components/Label.tsx";
import { bow, lamp } from "../components/pictures.tsx";
import { ThemeButton } from "../components/ThemeButton.tsx";

export default function HomePage() {
  return (
    <main className="home">
      <header className="home-top">
        <h1 className="poster">The Gita, for real life</h1>
        <ThemeButton />
      </header>
      <KeepGoing />
      <nav className="doors" aria-label="Two ways in">
        <Link href="/themes" className="door">
          <Label
            title="What’s on your mind?"
            band="Start from real life"
            picture={lamp}
            width={340}
            height={280}
            titleSize={33}
          />
        </Link>
        <Link href="/chapters" className="door door-chapters">
          <Label
            title="Chapter by chapter"
            band="18 chapters, in order"
            picture={bow}
            width={340}
            height={280}
            titleSize={33}
          />
        </Link>
      </nav>
    </main>
  );
}
