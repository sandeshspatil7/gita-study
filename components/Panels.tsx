// Progress as a row of small squares, one for each lesson. A finished lesson fills its square.

export function Panel({ done }: { done: boolean }) {
  return <span className={done ? "panel panel-done" : "panel"} aria-hidden="true" />;
}
