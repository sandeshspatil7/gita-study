import type { Metadata } from "next";
import { Tiro_Devanagari_Sanskrit } from "next/font/google";
import { SiteMenu } from "../components/SiteMenu.tsx";
import "./globals.css";

// The title shown in the browser tab and in search results.
export const metadata: Metadata = {
  title: "Bhagavad Gita study site",
  description: "The Bhagavad Gita for real life, one verse at a time.",
};

// A typeface made for Sanskrit verses. Everything else uses the reader's own device font.
// Next.js downloads it once, when the site is built.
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
    <html lang="en" className={tiro.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: applyTheme }} />
      </head>
      <body>
        <SiteMenu />
        {children}
      </body>
    </html>
  );
}
