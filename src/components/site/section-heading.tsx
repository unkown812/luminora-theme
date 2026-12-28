import { Reveal } from "./reveal";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  /** Heading level. Pass "h1" when this is the page's sole title. */
  as?: "h1" | "h2";
}

/** Editorial Newsreader display heading with Inter body copy. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  as: HeadingTag = "h2",
}: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <Reveal className={centered ? "mx-auto max-w-3xl text-center" : "max-w-2xl"}>
      {eyebrow && (
        <p className="mb-4 inline-flex items-center rounded-full bg-chip-fill px-3 py-1 text-[12px] font-semibold uppercase tracking-[0.06em] text-ink-muted">
          {eyebrow}
        </p>
      )}
      <HeadingTag className="font-display text-4xl font-medium leading-[1.08] tracking-[-1px] text-ink sm:text-[48px] sm:leading-[52px]">
        {title}
      </HeadingTag>
      {description && (
        <p className="mt-5 text-[18px] leading-[28px] text-ink-muted sm:text-[20px]">
          {description}
        </p>
      )}
    </Reveal>
  );
}
