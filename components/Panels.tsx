// Progress as a row of small hanging strokes, one for each lesson. A finished lesson fills its stroke.

export function Panel({ done }: { done: boolean }) {
  return <span className={done ? "panel panel-done" : "panel"} aria-hidden="true" />;
}
