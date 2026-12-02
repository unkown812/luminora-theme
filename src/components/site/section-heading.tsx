import { Reveal } from "./reveal";

interface SectionHeadingProps {
  title: string;
  description?: string;
  align?: "left" | "center";
}

/** Consistent section heading with title and supporting copy. */
export function SectionHeading({ title, description, align = "center" }: SectionHeadingProps) {
  const center = align === "center";
  return (
    <Reveal className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground text-balance sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-muted-foreground text-pretty sm:text-lg">
          {description}
        </p>
      )}
    </Reveal>
  );
}
