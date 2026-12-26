// One theme, such as "/themes/work-and-purpose". It lists the boxes that are ready to open.

import type { Metadata } from "next";
import { BoxLink } from "../../../components/BoxLink.tsx";
import { StartOver } from "../../../components/StartOver.tsx";
import { TopBar } from "../../../components/TopBar.tsx";
import { themes, writtenBoxes } from "../../../data/themes.ts";

type Props = { params: Promise<{ theme: string }> };

// Tells Next.js which pages to build: one for each theme that has something in it.
export function generateStaticParams() {
  return themes.filter((theme) => writtenBoxes(theme).length > 0).map((theme) => ({ theme: theme.slug }));
}
export const dynamicParams = false;

async function findTheme({ params }: Props) {
  const { theme } = await params;
  return themes.find((t) => t.slug === theme)!;
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const theme = await findTheme(props);
  return { title: `${theme.title} | Bhagavad Gita study site` };
}

export default async function ThemePage(props: Props) {
  const theme = await findTheme(props);
  const later = theme.topics.filter((topic) => !topic.box).map((topic) => topic.title);

  return (
    <main className="page split">
      <TopBar levels={[{ href: "/themes", title: "Themes" }]} />
      <div>
        <h1 className="poster">{theme.title}</h1>
        <p>Each box has five short lessons.</p>
      </div>
      <div>
        <ul className="stack">
          {writtenBoxes(theme).map((box) => (
            <li key={box.slug}>
              <BoxLink slug={box.slug} title={box.title} lessons={box.lessons.length} colour={theme.colour} />
              <StartOver slug={box.slug} title={box.title} />
            </li>
          ))}
        </ul>
        {later.length > 0 && <p className="small">Coming later: {later.join(", ")}.</p>}
        <p className="small">We picked the verses for each box. The Gita doesn’t group them this way.</p>
      </div>
    </main>
  );
}
