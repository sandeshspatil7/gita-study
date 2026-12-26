// Progress as a row of small suns. A finished lesson's sun is up.

export function Sun({ done }: { done: boolean }) {
  return <span className={done ? "sun sun-up" : "sun"} aria-hidden="true" />;
}
