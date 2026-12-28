import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Check, Eye, Moon, Sun } from "lucide-react";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { siteConfig } from "@/config/siteConfig";

export const Route = createFileRoute("/guides")({
  head: () => {
    const url = `${siteConfig.siteUrl}/guides`;
    return {
      meta: [
        { title: "VS Code Theme Guides — Readability, Light/Dark Consistency | Luminora" },
        {
          name: "description",
          content:
            "Practical guides on choosing a readable VS Code theme, keeping syntax consistent across light and dark modes, and setting up a calm coding environment.",
        },
        { property: "og:title", content: "VS Code Theme Guides — Luminora" },
        {
          property: "og:description",
          content: "Practical guides for choosing readable, consistent VS Code themes.",
        },
        { property: "og:url", content: url },
        { property: "og:image", content: `${siteConfig.siteUrl}/og-image.png` },
        { name: "twitter:image", content: `${siteConfig.siteUrl}/og-image.png` },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: GuidesPage,
});

function GuidesPage() {
  return (
    <div className="pb-20 sm:pb-28">
      <section className="lum-gradient-soft py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
            title="Guides for choosing a calm, readable VS Code theme"
            description="Practical, product-agnostic advice for evaluating VS Code themes — with notes on how Luminora approaches each concern."
          />

          <div className="mt-14 grid gap-8 lg:grid-cols-2">
            <Reveal>
              <article className="h-full rounded-[2rem] border border-border/60 bg-card/80 p-8 shadow-sm">
                <div className="flex items-center gap-3 text-lum-indigo dark:text-lum-blue">
                  <Eye size={22} strokeWidth={1.75} aria-hidden="true" />
                  <p className="text-sm font-semibold">Guide</p>
                </div>
                <h2 className="mt-4 font-display text-2xl font-semibold text-foreground">
                  How to choose a readable VS Code theme
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  A readable theme helps you scan code structure quickly without forcing your
                  attention. When evaluating themes, look for:
                </p>
                <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
                  {[
                    "Clear syntax role separation (keywords, strings, functions, types, comments).",
                    "Balanced contrast — readable without harsh neon saturation.",
                    "Consistent UI chrome (sidebar, tabs, panels) that supports the editor, not competes with it.",
                    "A palette you can comfortably use during long sessions.",
                  ].map((item) => (
                    <li key={item} className="flex gap-3">
                      <Check
                        size={16}
                        className="mt-0.5 shrink-0 text-lum-indigo dark:text-lum-blue"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
                  <strong className="text-foreground">How Luminora approaches it:</strong> Luminora
                  uses a soft pastel palette and consistent syntax mapping to keep code scannable in
                  both Light and Dark modes.
                </p>
              </article>
            </Reveal>

            <Reveal delay={80}>
              <article className="h-full rounded-[2rem] border border-border/60 bg-card/80 p-8 shadow-sm">
                <div className="flex items-center gap-3 text-lum-indigo dark:text-lum-blue">
                  <span className="inline-flex gap-1" aria-hidden="true">
                    <Sun size={18} />
                    <Moon size={18} />
                  </span>
                  <p className="text-sm font-semibold">Guide</p>
                </div>
                <h2 className="mt-4 font-display text-2xl font-semibold text-foreground">
                  Why light/dark syntax consistency matters
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  Many developers switch between light and dark modes depending on time of day,
                  ambient light, or preference. If syntax colors change meaning between modes, your
                  brain has to remap them.
                </p>
                <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
                  {[
                    "Keep syntax roles stable: the same token type should feel familiar in both modes.",
                    "Adjust background/contrast for environment, not semantic meaning.",
                    "Test common languages and UI states in both modes before committing.",
                  ].map((item) => (
                    <li key={item} className="flex gap-3">
                      <Check
                        size={16}
                        className="mt-0.5 shrink-0 text-lum-indigo dark:text-lum-blue"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
                  <strong className="text-foreground">How Luminora approaches it:</strong> Luminora
                  Light and Dark are designed as a pair with a shared syntax color language.
                </p>
              </article>
            </Reveal>
          </div>

          <Reveal className="mt-8 rounded-[2rem] border border-border/60 bg-card/80 p-8 shadow-sm">
            <div className="flex items-center gap-3 text-lum-indigo dark:text-lum-blue">
              <BookOpen size={22} strokeWidth={1.75} aria-hidden="true" />
              <p className="text-sm font-semibold">Quick setup</p>
            </div>
            <h2 className="mt-4 font-display text-2xl font-semibold text-foreground">
              Install Luminora in VS Code
            </h2>
            <ol className="mt-5 grid gap-3 text-sm text-muted-foreground sm:grid-cols-2">
              {[
                "Open Extensions (Ctrl+Shift+X / Cmd+Shift+X).",
                "Search for “Luminora Theme”.",
                "Install and open “Preferences: Color Theme”.",
                "Choose Luminora Light or Luminora Dark.",
              ].map((step, i) => (
                <li
                  key={step}
                  className="flex gap-3 rounded-2xl border border-border/50 bg-background/50 p-4"
                >
                  <span className="font-semibold text-lum-indigo dark:text-lum-blue">{i + 1}.</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/pricing"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:-translate-y-0.5"
              >
                Get started <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link
                to="/comparisons"
                className="inline-flex items-center rounded-full border border-border px-6 py-3 text-sm font-semibold text-foreground transition hover:bg-accent"
              >
                Compare themes
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
