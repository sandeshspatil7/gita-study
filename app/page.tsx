// The home page. The file app/page.tsx becomes the address "/".

import { Shelf } from "../components/Shelf.tsx";
import { fearOfFailure } from "../data/topics/fear-of-failure.ts";

export default function HomePage() {
  return <Shelf topic={fearOfFailure} />;
}
