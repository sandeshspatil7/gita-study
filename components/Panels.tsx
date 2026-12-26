// Progress as a row of small comic panels. A finished lesson fills its panel with Krishna's blue.

export function Panel({ done }: { done: boolean }) {
  return <span className={done ? "panel panel-done" : "panel"} aria-hidden="true" />;
}
