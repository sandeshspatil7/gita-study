// One manga picture from public/art. Some have a day and a night version,
// and globals.css shows the one that matches the page.

type Props = { name: string; alt: string; nightToo?: boolean; className?: string };

export function Art({ name, alt, nightToo = false, className = "" }: Props) {
  if (!nightToo) return <img src={`/art/${name}.webp`} alt={alt} className={className} />;
  // A lazy picture that is hidden is never downloaded, so readers only fetch the version they see.
  return (
    <>
      <img src={`/art/${name}-day.webp`} alt={alt} className={`only-day ${className}`} loading="lazy" />
      <img src={`/art/${name}-night.webp`} alt={alt} className={`only-night ${className}`} loading="lazy" />
    </>
  );
}
