import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, Moon, Sun, ArrowRight } from "lucide-react";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";

export const Route = createFileRoute("/themes")({
  head: () => ({
    meta: [
      { title: "Themes — Luminora VS Code Themes" },
      {
        name: "description",
        content:
          "Explore Luminora Light and Dark — two VS Code themes with the same syntax color language and calm readability.",
      },
    ],
  }),
  component: ThemesPage,
});

const THEMES = [
  {
    name: "Luminora Light",
    icon: Sun,
    description:
      "Airy, warm, and crisp. Perfect for daytime coding, bright offices, and anyone who loves a clean canvas.",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200&h=800&fit=crop",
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
    description:
      "Deep, calm, and luminous. Built for late-night flow states without the harsh neon glare.",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&h=800&fit=crop",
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
            eyebrow="The Themes"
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
                    <img
                      src={theme.image}
                      alt={`${theme.name} preview`}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-8 sm:p-10 lg:p-12 lg:[direction:ltr]">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-lum-blue/20 text-lum-indigo dark:text-lum-blue">
                      <theme.icon size={22} />
                    </div>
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
                          className="flex items-center gap-3 text-sm text-muted-foreground"
                        >
                          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-lum-blue/20 text-lum-indigo dark:text-lum-blue">
                            <Check size={12} />
                          </span>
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
