import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  Check,
  Contrast,
  Eye,
  Moon,
  RefreshCw,
  Sun,
  Wrench,
} from "lucide-react";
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
        { name: "twitter:title", content: "VS Code Theme Guides — Luminora" },
        {
          name: "twitter:description",
          content:
            "Choosing readable themes, checking WCAG AA contrast, auto Light/Dark switching, and fixing picker problems.",
        },
        { name: "twitter:image", content: `${siteConfig.siteUrl}/og-image.png` },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "VS Code theme guides",
            itemListElement: [
              "How to choose a readable VS Code theme",
              "Why light/dark syntax consistency matters",
              "Automatically switch between Luminora Light and Dark",
              "How to check readability: contrast, comments first",
              "Troubleshooting: theme missing from the picker",
              "Install Luminora in VS Code",
            ].map((name, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name,
              url: `${siteConfig.siteUrl}/guides`,
            })),
          }),
        },
      ],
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

          <div className="mt-8 grid gap-8 lg:grid-cols-2">
            <Reveal>
              <article className="h-full rounded-[2rem] border border-border/60 bg-card/80 p-8 shadow-sm">
                <div className="flex items-center gap-3 text-lum-indigo dark:text-lum-blue">
                  <RefreshCw size={22} strokeWidth={1.75} aria-hidden="true" />
                  <p className="text-sm font-semibold">Guide</p>
                </div>
                <h2 className="mt-4 font-display text-2xl font-semibold text-foreground">
                  Automatically switch between Luminora Light and Dark
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  VS Code can follow your operating system’s light/dark appearance. Because Luminora
                  Light and Dark share one syntax language, switching never forces you to relearn
                  token colors. Add this to your user{" "}
                  <code className="font-mono text-[0.85em]">settings.json</code>:
                </p>
                <pre className="mt-5 overflow-x-auto rounded-2xl border border-border/50 bg-background/60 p-4 font-mono text-xs leading-relaxed text-muted-foreground">
                  {`{
  "window.autoDetectColorScheme": true,
  "workbench.preferredLightColorTheme": "Luminora Light",
  "workbench.preferredDarkColorTheme": "Luminora Dark"
}`}
                </pre>
                <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
                  {[
                    "Open settings.json from the Command Palette (Preferences: Open User Settings (JSON)).",
                    "Paste the three settings above and save.",
                    "Toggle your OS between light and dark — VS Code picks the matching Luminora variant.",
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
              </article>
            </Reveal>

            <Reveal delay={80}>
              <article className="h-full rounded-[2rem] border border-border/60 bg-card/80 p-8 shadow-sm">
                <div className="flex items-center gap-3 text-lum-indigo dark:text-lum-blue">
                  <Contrast size={22} strokeWidth={1.75} aria-hidden="true" />
                  <p className="text-sm font-semibold">Guide</p>
                </div>
                <h2 className="mt-4 font-display text-2xl font-semibold text-foreground">
                  How to check readability: contrast, comments first
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  Independent testing published in late 2026 measured the syntax colors of the
                  most-installed VS Code themes against WCAG AA (4.5:1 for normal text) — and found
                  comments are where most themes fall below the line, even when the main text looks
                  crisp. When you evaluate any theme, including Luminora:
                </p>
                <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
                  {[
                    "Open a real, comment-heavy file in your main language and dim the screen a little.",
                    "Check comments, strings, and error squiggles — not just the editor background.",
                    "Test Light and Dark separately; light themes have less room for pale syntax colors.",
                    "Use the theme for a full workday in your usual lighting before judging screenshots.",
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
                  <strong className="text-foreground">Luminora’s design principles:</strong> the
                  Marketplace listing states a minimum 4.5:1 text-contrast target, comfortable
                  comment visibility, balanced saturation, and one consistent semantic mapping. From
                  the published palette, the main editor pair — Cream #F5ECCB on Deep Purple #844EA6
                  (Dark) and Deep Purple on Cream (Light) — computes to about 4.9:1 with the WCAG
                  formula. Shipped token colors include adjusted variants, so treat that as the
                  design target and verify in your own setup.
                </p>
              </article>
            </Reveal>
          </div>

          <Reveal className="mt-8 rounded-[2rem] border border-border/60 bg-card/80 p-8 shadow-sm">
            <div className="flex items-center gap-3 text-lum-indigo dark:text-lum-blue">
              <Wrench size={22} strokeWidth={1.75} aria-hidden="true" />
              <p className="text-sm font-semibold">Troubleshooting</p>
            </div>
            <h2 className="mt-4 font-display text-2xl font-semibold text-foreground">
              Theme missing from the picker, or changes not applying?
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Installing a theme makes it available — it does not activate it. Work through this
              checklist:
            </p>
            <ol className="mt-5 grid gap-3 text-sm text-muted-foreground sm:grid-cols-2">
              {[
                "Confirm the extension is installed and enabled in the Extensions view (Ctrl+Shift+X / Cmd+Shift+X), then search for Luminora again.",
                "Use the Color Theme picker (Preferences: Color Theme, or Ctrl+K Ctrl+T) — file-icon and product-icon themes have separate pickers.",
                "Reload or restart VS Code after installing, then reopen the picker and press Enter on Luminora Light or Luminora Dark.",
                "Check for a workspace .vscode/settings.json overriding workbench.colorTheme — workspace settings win inside that folder.",
                "Check the active Profile and window context: remote SSH, WSL, and dev-container windows can use separate extension hosts.",
                "Switch to a built-in theme to confirm the theme system works; if built-ins switch but Luminora does not, the extension context is the likely cause.",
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
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              Still stuck? Message us via the{" "}
              <Link
                to="/contact"
                className="font-medium text-lum-indigo underline decoration-lum-blue/50 underline-offset-4 dark:text-lum-blue"
              >
                Contact page
              </Link>{" "}
              with your OS, VS Code version, and whether you are in a remote window — or browse the{" "}
              <Link
                to="/faq"
                className="font-medium text-lum-indigo underline decoration-lum-blue/50 underline-offset-4 dark:text-lum-blue"
              >
                FAQ answers
              </Link>
              .
            </p>
          </Reveal>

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
