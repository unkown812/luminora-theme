import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, Minus } from "lucide-react";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { siteConfig } from "@/config/siteConfig";

export const Route = createFileRoute("/comparisons")({
  head: () => {
    const url = `${siteConfig.siteUrl}/comparisons`;
    return {
      meta: [
        { title: "Luminora vs Popular VS Code Themes — Honest Comparison" },
        {
          name: "description",
          content:
            "Compare Luminora with popular VS Code themes like Catppuccin, Nord, GitHub Theme, and Night Owl. See differences in light/dark consistency, palette style, and readability focus.",
        },
        { property: "og:title", content: "Luminora vs Popular VS Code Themes" },
        {
          property: "og:description",
          content:
            "An honest comparison of Luminora against popular VS Code themes, focused on light/dark consistency, readability, and palette style.",
        },
        { property: "og:url", content: url },
        { property: "og:image", content: `${siteConfig.siteUrl}/og-image.png` },
        { name: "twitter:image", content: `${siteConfig.siteUrl}/og-image.png` },
        { name: "twitter:title", content: "Luminora vs Popular VS Code Themes" },
        {
          name: "twitter:description",
          content:
            "Compare Luminora with popular VS Code themes by palette style, light/dark consistency, and readability focus.",
        },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: ComparisonsPage,
});

type ComparisonRow = {
  feature: string;
  luminora: string | boolean;
  catppuccin: string | boolean;
  nord: string | boolean;
  github: string | boolean;
  nightOwl: string | boolean;
};

const ROWS: ComparisonRow[] = [
  {
    feature: "Light & dark variants",
    luminora: true,
    catppuccin: true,
    nord: "Dark-focused",
    github: true,
    nightOwl: true,
  },
  {
    feature: "Consistent syntax mapping across modes",
    luminora: "Core focus",
    catppuccin: "Flavor-based",
    nord: "Variant-based",
    github: "Variant-based",
    nightOwl: "Variant-based",
  },
  {
    feature: "Palette style",
    luminora: "Soft pastel blue/indigo/blush",
    catppuccin: "Pastel flavors",
    nord: "Arctic muted blue-grey",
    github: "GitHub-inspired neutral",
    nightOwl: "Deep blue night palette",
  },
  {
    feature: "Readability-focused positioning",
    luminora: true,
    catppuccin: true,
    nord: true,
    github: true,
    nightOwl: true,
  },
  {
    feature: "Free to install",
    luminora: true,
    catppuccin: true,
    nord: true,
    github: true,
    nightOwl: true,
  },
];

function Cell({ value }: { value: string | boolean }) {
  if (value === true)
    return (
      <span className="inline-flex items-center gap-1 text-lum-indigo dark:text-lum-blue">
        <Check size={16} aria-hidden="true" /> <span className="sr-only">Yes</span>
      </span>
    );
  if (value === false)
    return (
      <span className="inline-flex items-center text-muted-foreground">
        <Minus size={16} aria-hidden="true" /> <span className="sr-only">No</span>
      </span>
    );
  return <span className="text-sm text-muted-foreground">{value}</span>;
}

function ComparisonsPage() {
  return (
    <div className="pb-20 sm:pb-28">
      <section className="lum-gradient-soft py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
            title="Compare Luminora with popular VS Code themes"
            description="An honest, high-level comparison to help you choose a theme that fits your workflow. Luminora focuses on calm readability and a consistent syntax color language across Light and Dark modes."
          />

          <Reveal className="mt-14 overflow-x-auto rounded-[2rem] border border-border/60 bg-card/80 p-4 shadow-sm sm:p-6">
            <table className="w-full min-w-[720px] text-left text-sm">
              <caption className="sr-only">
                Comparison of Luminora with Catppuccin, Nord, GitHub Theme, and Night Owl
              </caption>
              <thead>
                <tr className="border-b border-border/60 text-foreground">
                  <th className="px-3 py-4 font-semibold">Feature</th>
                  <th className="px-3 py-4 font-semibold">Luminora</th>
                  <th className="px-3 py-4 font-semibold">Catppuccin</th>
                  <th className="px-3 py-4 font-semibold">Nord</th>
                  <th className="px-3 py-4 font-semibold">GitHub Theme</th>
                  <th className="px-3 py-4 font-semibold">Night Owl</th>
                </tr>
              </thead>
              <tbody>
                {ROWS.map((row) => (
                  <tr
                    key={row.feature}
                    className="border-b border-border/40 align-top last:border-0"
                  >
                    <th scope="row" className="px-3 py-4 font-medium text-foreground">
                      {row.feature}
                    </th>
                    <td className="px-3 py-4">
                      <Cell value={row.luminora} />
                    </td>
                    <td className="px-3 py-4">
                      <Cell value={row.catppuccin} />
                    </td>
                    <td className="px-3 py-4">
                      <Cell value={row.nord} />
                    </td>
                    <td className="px-3 py-4">
                      <Cell value={row.github} />
                    </td>
                    <td className="px-3 py-4">
                      <Cell value={row.nightOwl} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <Reveal>
              <article className="h-full rounded-[1.75rem] border border-border/60 bg-card/70 p-7 shadow-sm">
                <h2 className="font-display text-2xl font-semibold text-foreground">
                  When Luminora may be a good fit
                </h2>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground">
                  <li className="flex gap-3">
                    <Check
                      size={16}
                      className="mt-0.5 shrink-0 text-lum-indigo dark:text-lum-blue"
                      aria-hidden="true"
                    />
                    You want Light and Dark themes that keep the same syntax color language.
                  </li>
                  <li className="flex gap-3">
                    <Check
                      size={16}
                      className="mt-0.5 shrink-0 text-lum-indigo dark:text-lum-blue"
                      aria-hidden="true"
                    />
                    You prefer a calm pastel palette over high-saturation neon accents.
                  </li>
                  <li className="flex gap-3">
                    <Check
                      size={16}
                      className="mt-0.5 shrink-0 text-lum-indigo dark:text-lum-blue"
                      aria-hidden="true"
                    />
                    You value readability and a low-distraction coding environment.
                  </li>
                </ul>
              </article>
            </Reveal>
            <Reveal delay={80}>
              <article className="h-full rounded-[1.75rem] border border-border/60 bg-card/70 p-7 shadow-sm">
                <h2 className="font-display text-2xl font-semibold text-foreground">
                  When another theme may be a better fit
                </h2>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground">
                  <li className="flex gap-3">
                    <Minus
                      size={16}
                      className="mt-0.5 shrink-0 text-muted-foreground"
                      aria-hidden="true"
                    />
                    You want a bold, high-contrast purple aesthetic (Dracula may fit).
                  </li>
                  <li className="flex gap-3">
                    <Minus
                      size={16}
                      className="mt-0.5 shrink-0 text-muted-foreground"
                      aria-hidden="true"
                    />
                    You want a large flavor/ecosystem palette system (Catppuccin may fit).
                  </li>
                  <li className="flex gap-3">
                    <Minus
                      size={16}
                      className="mt-0.5 shrink-0 text-muted-foreground"
                      aria-hidden="true"
                    />
                    You want a GitHub-native look or strict arctic minimalism (GitHub Theme/Nord may
                    fit).
                  </li>
                </ul>
              </article>
            </Reveal>
          </div>

          <Reveal className="mt-10 rounded-[2rem] border border-border/60 bg-card/70 p-7 shadow-sm sm:p-8">
            <p className="text-sm leading-relaxed text-muted-foreground">
              <strong className="font-semibold text-foreground">Note on fairness:</strong> This
              comparison is informational and based on publicly visible product positioning. Theme
              preference is subjective. Evaluate themes in your own VS Code setup before deciding.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/pricing"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:-translate-y-0.5"
              >
                Install Luminora <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link
                to="/themes"
                className="inline-flex items-center rounded-full border border-border px-6 py-3 text-sm font-semibold text-foreground transition hover:bg-accent"
              >
                Explore themes
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
