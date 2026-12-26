// Three home pages to choose from. This is a preview, not for the live site.

import Link from "next/link";
import { AnyVerse } from "../components/home/AnyVerse.tsx";
import { starts, story, surprise } from "../components/home/content.tsx";
import { Print } from "../components/home/Print.tsx";
import { VersionSwitch } from "../components/home/VersionSwitch.tsx";
import { KeepGoing } from "../components/KeepGoing.tsx";
import { ThemeButton } from "../components/ThemeButton.tsx";

const Top = ({ children }: { children: string }) => (
  <header className="home-top">
    <h1 className="poster">{children}</h1>
    <ThemeButton />
  </header>
);

const Story = () => (
  <ol className="story">
    {story.map((panel) => (
      <li key={panel.words} className={panel.ink}>
        <Print picture={panel.picture} />
        <p>
          {panel.words}
          {panel.from && <small> ({panel.from})</small>}
        </p>
      </li>
    ))}
  </ol>
);

const Starts = () => (
  <ul className="starts">
    {starts.map((start) => (
      <li key={start.href}>
        <Link href={start.href} className={`start ${start.ink}`}>
          <Print picture={start.picture} />
          <span>
            <b>{start.title}</b>
            {start.words}
          </span>
        </Link>
      </li>
    ))}
  </ul>
);

const Surprise = () => (
  <section className="surprise">
    <div>
      <h2>{surprise.title}</h2>
      <p>{surprise.words}</p>
    </div>
    <AnyVerse />
  </section>
);

const how = "Pick a real-life mess. Choose what you’d do. Strike a match and see what the verse says.";

const StoryFirst = (
  <main className="new-home">
    <Top>You’re not the first person to freeze</Top>
    <KeepGoing />
    <Story />
    <h2>Your turn</h2>
    <p>{how}</p>
    <Starts />
    <Surprise />
  </main>
);

const Shelf = (
  <main className="new-home shelf">
    <Top>The Gita, for real life</Top>
    <KeepGoing />
    <p>{how}</p>
    <details className="what">
      <summary>
        <Print picture={story[1].picture} />
        <span>
          <b>Wait, what’s the Gita?</b>
          The story in five pictures.
        </span>
      </summary>
      <Story />
    </details>
    <Starts />
    <Surprise />
  </main>
);

const StrikeFirst = (
  <main className="new-home strike">
    <Top>Strike one, see what you get</Top>
    <KeepGoing />
    <Surprise />
    <p className="short">
      <b>What is this?</b> A star archer freezes before the biggest fight of his life. His friend Krishna talks him through
      it. That talk is the Bhagavad Gita, and it works on placement season too.
    </p>
    <h2>Or start here</h2>
    <Starts />
  </main>
);

export default function HomePage() {
  return <VersionSwitch names={["Story", "Shelf", "Strike"]} versions={[StoryFirst, Shelf, StrikeFirst]} />;
}
