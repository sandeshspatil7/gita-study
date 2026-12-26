import type { Metadata } from "next";
import { Comic_Neue, Dela_Gothic_One, Tiro_Devanagari_Sanskrit } from "next/font/google";
import "./globals.css";

// The title shown in the browser tab and in search results.
export const metadata: Metadata = {
  title: "Bhagavad Gita study site",
  description: "The Bhagavad Gita for real life, one verse at a time.",
};

// Three typefaces: a heavy one for titles, a comic one for text, and one made for Sanskrit verses. Next.js downloads them once, when the site is built.
const dela = Dela_Gothic_One({ weight: "400", subsets: ["latin", "latin-ext"], variable: "--font-poster" });
const comic = Comic_Neue({ weight: "700", subsets: ["latin"], variable: "--font-text" });
const tiro = Tiro_Devanagari_Sanskrit({
  weight: "400",
  subsets: ["devanagari", "latin", "latin-ext"],
  variable: "--font-verse",
});

// Runs before the page is drawn, so a dark page never flashes white.
const applyTheme = `
  try { var saved = localStorage.getItem("gita-study-theme"); } catch (e) {}
  var night = matchMedia("(prefers-color-scheme: dark)").matches;
  document.documentElement.dataset.theme = saved || (night ? "dark" : "light");
`;

// The frame around every page. Each page is placed where {children} is.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${dela.variable} ${comic.variable} ${tiro.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: applyTheme }} />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
