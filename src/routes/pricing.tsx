import { createFileRoute } from "@tanstack/react-router";
import { Check, Download, ExternalLink, Package, Search, Settings2 } from "lucide-react";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { siteConfig } from "@/config/siteConfig";

export const Route = createFileRoute("/pricing")({
  head: () => {
    const url = `${siteConfig.siteUrl}/pricing`;
    return {
      meta: [
        { title: "Install Luminora Free — Light & Dark VS Code Theme (Get Started)" },
        {
          name: "description",
          content:
            "Install Luminora free from the VS Code Marketplace: open Extensions, search Luminora, install, then pick Luminora Light or Dark with Preferences: Color Theme.",
        },
        { property: "og:title", content: "Install Luminora Free — VS Code Theme Pair" },
        {
          property: "og:description",
          content:
            "Free on the Marketplace. Four quick steps to a calm, consistent Light/Dark VS Code theme.",
        },
        { property: "og:url", content: url },
        { name: "twitter:title", content: "Install Luminora Free — Light & Dark VS Code Theme" },
        {
          name: "twitter:description",
          content:
            "Free on the VS Code Marketplace. Install in under a minute, choose Light or Dark.",
        },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "HowTo",
            name: "How to install the Luminora theme in Visual Studio Code",
            description:
              "Install Luminora Light or Luminora Dark from the VS Code Marketplace and select it with Preferences: Color Theme.",
            step: [
              {
                "@type": "HowToStep",
                position: 1,
                name: "Open Extensions",
                text: "In Visual Studio Code, open the Extensions view from the sidebar or press Ctrl+Shift+X / Cmd+Shift+X.",
              },
              {
                "@type": "HowToStep",
                position: 2,
                name: "Search for Luminora",
                text: "Type “Luminora” in the Extensions search field and locate the Luminora Theme listing.",
              },
              {
                "@type": "HowToStep",
                position: 3,
                name: "Install the theme",
                text: "Click Install. Installing makes the theme available; it does not activate it automatically.",
              },
              {
                "@type": "HowToStep",
                position: 4,
                name: "Select a variant",
                text: "Open the Command Palette and choose “Preferences: Color Theme”, then select Luminora Light or Luminora Dark.",
              },
            ],
          }),
        },
      ],
    };
  },
  component: GetStartedPage,
});

const INSTALL_STEPS = [
  {
    icon: Package,
    title: "Open Extensions",
    text: "In Visual Studio Code, open the Extensions view from the sidebar or press Ctrl+Shift+X / Cmd+Shift+X.",
  },
  {
    icon: Search,
    title: "Search for Luminora",
    text: "Type “Luminora” in the Extensions search field and locate the Luminora Theme listing.",
  },
  {
    icon: Download,
    title: "Install the theme",
    text: "Click Install. If you’re using the Marketplace link below, VS Code can open the listing directly.",
  },
  {
    icon: Settings2,
    title: "Select a variant",
    text: "Open the Command Palette and choose “Preferences: Color Theme”, then select Luminora Light or Luminora Dark.",
  },
];

function GetStartedPage() {
  const marketplace = siteConfig.links.marketplace;
  const github = siteConfig.links.github;

  return (
    <div className="pb-20 sm:pb-28">
      <section className="lum-gradient-soft py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            level={1}
            title="Bring Luminora to your editor"
            description="Luminora is available as a Visual Studio Code theme. Start with the free theme, choose Light or Dark, and keep the same calm syntax language."
          />

          <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_1.2fr]">
            <Reveal>
              <article className="h-full rounded-[2rem] border border-lum-indigo/30 bg-card/85 p-8 shadow-lg shadow-lum-indigo/10">
                <p className="inline-flex rounded-full bg-lum-blue/20 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-lum-indigo dark:text-lum-blue">
                  Free Theme
                </p>
                <h2 className="mt-4 font-display text-3xl font-semibold text-foreground">
                  Luminora
                </h2>
                <p className="mt-3 text-muted-foreground">
                  A carefully crafted Light and Dark VS Code theme pair with a consistent syntax
                  color language.
                </p>
                <div className="mt-6 flex items-end gap-2">
                  <span className="font-display text-5xl font-semibold text-foreground">$0</span>
                  <span className="pb-1 text-sm text-muted-foreground">free to install</span>
                </div>
                <ul className="mt-8 space-y-3">
                  {[
                    "Luminora Light and Luminora Dark",
                    "Consistent syntax color language",
                    "Readability and accessibility-minded palette",
                    "Designed for calm, long coding sessions",
                  ].map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sm text-muted-foreground"
                    >
                      <Check
                        size={16}
                        strokeWidth={2}
                        className="mt-0.5 shrink-0 text-lum-indigo dark:text-lum-blue"
                        aria-hidden="true"
                      />
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-col gap-3">
                  {marketplace ? (
                    <a
                      href={marketplace}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:-translate-y-0.5"
                    >
                      View on Marketplace <ExternalLink size={16} />
                    </a>
                  ) : (
                    <div className="rounded-2xl border border-dashed border-border px-4 py-3 text-sm text-muted-foreground">
                      Marketplace listing coming soon.
                    </div>
                  )}
                  {github ? (
                    <a
                      href={github}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-background/70 px-6 py-3 text-sm font-semibold text-foreground transition hover:bg-accent"
                    >
                      View on GitHub <ExternalLink size={16} />
                    </a>
                  ) : (
                    <div className="rounded-2xl border border-dashed border-border px-4 py-3 text-sm text-muted-foreground">
                      Source repository link coming soon.
                    </div>
                  )}
                </div>
              </article>
            </Reveal>

            <Reveal delay={100}>
              <div className="rounded-[2rem] border border-border/60 bg-card/80 p-8 shadow-sm">
                <h2 className="font-display text-2xl font-semibold text-foreground">
                  Installation guide
                </h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  General Visual Studio Code installation steps. Exact listing details depend on the
                  published Marketplace entry.
                </p>
                <ol className="mt-8 space-y-5">
                  {INSTALL_STEPS.map((step, i) => (
                    <li key={step.title} className="flex gap-4">
                      <step.icon
                        size={20}
                        strokeWidth={1.75}
                        className="mt-0.5 shrink-0 text-lum-indigo dark:text-lum-blue"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                          Step {i + 1}
                        </p>
                        <h3 className="mt-1 font-semibold text-foreground">{step.title}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                          {step.text}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
