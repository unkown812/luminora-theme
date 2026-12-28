import { Reveal } from "./reveal";

interface SectionHeadingProps {
  title: string;
  description?: string;
  align?: "left" | "center";
  /** Use `level={1}` for the page's primary heading so each route has exactly one `<h1>`. */
  level?: 1 | 2;
}

/** Consistent section heading with title and supporting copy. */
export function SectionHeading({
  title,
  description,
  align = "center",
  level = 2,
}: SectionHeadingProps) {
  const center = align === "center";
  const Heading = level === 1 ? "h1" : "h2";
  return (
    <Reveal className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <Heading className="font-display text-3xl font-semibold tracking-tight text-foreground text-balance sm:text-4xl lg:text-5xl">
        {title}
      </Heading>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-muted-foreground text-pretty sm:text-lg">
          {description}
        </p>
      )}
    </Reveal>
  );
}
