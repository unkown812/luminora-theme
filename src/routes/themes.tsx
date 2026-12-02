import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, Moon, Sun, ArrowRight } from "lucide-react";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { siteConfig } from "@/config/siteConfig";

export const Route = createFileRoute("/themes")({
  head: () => {
    const url = `${siteConfig.siteUrl}/themes`;
    return {
      meta: [
        { title: "Themes — Luminora VS Code Themes" },
        {
          name: "description",
          content:
            "Explore Luminora Light and Dark — two VS Code themes with the same syntax color language and calm readability.",
        },
        { property: "og:url", content: url },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: ThemesPage,
});

function ThemeIllustration({ variant }: { variant: "light" | "dark" }) {
  const dark = variant === "dark";
  const panel = dark ? "oklch(0.27 0.03 255)" : "oklch(0.995 0.006 20)";
  const chrome = dark ? "oklch(0.32 0.035 255)" : "oklch(0.93 0.03 215)";
  const text = dark ? "oklch(0.96 0.015 20 / 30%)" : "oklch(0.5 0.035 255 / 28%)";
  const blue = "oklch(0.81 0.045 215)";
  const indigo = dark ? "oklch(0.72 0.06 258)" : "oklch(0.63 0.055 258)";
  const blush = "oklch(0.88 0.045 18)";
  return (
    <svg
      viewBox="0 0 600 400"
      className="h-full w-full"
      role="img"
      aria-label={`${dark ? "Dark" : "Light"} theme illustration`}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={`theme-bg-${variant}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={dark ? "oklch(0.25 0.03 255)" : "oklch(0.955 0.025 18)"} />
          <stop offset="100%" stopColor={dark ? "oklch(0.3 0.04 258)" : "oklch(0.93 0.03 215)"} />
        </linearGradient>
      </defs>
      <rect width="600" height="400" fill={`url(#theme-bg-${variant})`} />
      <rect
        x="40"
        y="36"
        width="520"
        height="328"
        rx="18"
        fill={panel}
        stroke={dark ? "oklch(1 0 0 / 12%)" : "oklch(0.89 0.03 215 / 60%)"}
      />
      <rect x="40" y="36" width="520" height="44" rx="18" fill={chrome} opacity="0.65" />
      <circle cx="68" cy="58" r="5" fill={indigo} opacity="0.8" />
      <circle cx="86" cy="58" r="5" fill={blue} opacity="0.8" />
      <circle cx="104" cy="58" r="5" fill={blush} opacity="0.8" />
      <rect x="70" y="110" width="140" height="10" rx="5" fill={indigo} opacity="0.7" />
      <rect x="70" y="136" width="360" height="7" rx="3.5" fill={text} />
      <rect x="70" y="156" width="300" height="7" rx="3.5" fill={text} />
      <rect x="70" y="188" width="100" height="10" rx="5" fill={blue} opacity="0.75" />
      <rect x="180" y="190" width="250" height="7" rx="3.5" fill={text} />
      <rect x="70" y="220" width="280" height="7" rx="3.5" fill={text} />
      <rect x="70" y="240" width="220" height="7" rx="3.5" fill={text} />
      <rect x="70" y="272" width="120" height="10" rx="5" fill={blush} opacity="0.7" />
      <rect x="70" y="296" width="320" height="7" rx="3.5" fill={text} />
      <rect x="70" y="316" width="260" height="7" rx="3.5" fill={text} />
    </svg>
  );
}

const THEMES = [
  {
    name: "Luminora Light",
    icon: Sun,
    variant: "light" as const,
    description:
      "Airy, warm, and crisp. Perfect for daytime coding, bright offices, and anyone who loves a clean canvas.",
    points: [
      "Soft rose background warmth",
      "Indigo anchors for structure",
      "Blue accents for focus",
      "Gentle contrast for long sessions",
    ],
  },
  {
    name: "Luminora Dark",
    icon: Moon,
    variant: "dark" as const,
    description:
      "Deep, calm, and luminous. Built for late-night flow states without the harsh neon glare.",
    points: [
      "Rich indigo-slate base",
      "Pastel syntax that glows softly",
      "Same token meaning as Light",
      "Low fatigue in dim environments",
    ],
  },
];

function ThemesPage() {
  return (
    <div className="pb-20 sm:pb-28">
      <section className="lum-gradient-soft py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Two moods, one language"
            description="Luminora Light and Dark are designed as a pair. Switch modes whenever you want — your syntax colors keep their meaning."
          />
          <div className="mt-14 space-y-10">
            {THEMES.map((theme, i) => (
              <Reveal key={theme.name} delay={i * 100}>
                <article
                  className={`grid overflow-hidden rounded-[2rem] border border-border/60 bg-card/80 shadow-sm lg:grid-cols-2 ${i % 2 === 1 ? "lg:[direction:rtl]" : ""}`}
                >
                  <div className="min-h-[280px] lg:[direction:ltr]">
                    <ThemeIllustration variant={theme.variant} />
                  </div>
                  <div className="p-8 sm:p-10 lg:p-12 lg:[direction:ltr]">
                    <theme.icon
                      size={24}
                      strokeWidth={1.75}
                      className="text-lum-indigo dark:text-lum-blue"
                      aria-hidden="true"
                    />
                    <h3 className="mt-5 font-display text-3xl font-semibold text-foreground">
                      {theme.name}
                    </h3>
                    <p className="mt-4 leading-relaxed text-muted-foreground">
                      {theme.description}
                    </p>
                    <ul className="mt-6 space-y-3">
                      {theme.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-3 text-sm text-muted-foreground"
                        >
                          <Check
                            size={16}
                            strokeWidth={2}
                            className="mt-0.5 shrink-0 text-lum-indigo dark:text-lum-blue"
                            aria-hidden="true"
                          />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-12 text-center">
            <Link
              to="/pricing"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground transition hover:-translate-y-0.5"
            >
              Get both themes <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
