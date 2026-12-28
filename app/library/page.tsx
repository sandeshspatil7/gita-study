// "/library": the reader's own collection. Everything on it lives in their browser and nowhere else.

import type { Metadata } from "next";
import { Library } from "../../components/Trail.tsx";

export const metadata: Metadata = {
  title: "My library | Bhagavad Gita study site",
  description: "Your saved verses, your own reflections and what you've explored. Kept in your browser only.",
};

export default function LibraryPage() {
  return (
    <main className="page">
      <h1 className="poster">My library</h1>
      <p className="lead-line">What you’ve saved, what you’ve thought, and where you’ve been. Only you can see it.</p>
      <Library />
    </main>
  );
}
