import { createFileRoute } from "@tanstack/react-router";
import { Check, Download, ExternalLink, Package, Search, Settings2 } from "lucide-react";
import { Reveal } from "@/components/site/reveal";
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
        { property: "og:image", content: `${siteConfig.siteUrl}/og-image.png` },
        { name: "twitter:title", content: "Install Luminora Free — Light & Dark VS Code Theme" },
        {
          name: "twitter:description",
          content:
            "Free on the VS Code Marketplace. Install in under a minute, choose Light or Dark.",
        },
        { name: "twitter:image", content: `${siteConfig.siteUrl}/og-image.png` },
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
    title: "1. Open Extensions",
    text: "In Visual Studio Code, open the Extensions view from the sidebar or press Ctrl+Shift+X / Cmd+Shift+X.",
  },
  {
    icon: Search,
    title: "2. Search for Luminora",
    text: "Type “Luminora” in the Extensions search field and locate the Luminora Theme listing.",
  },
  {
    icon: Download,
    title: "3. Install the theme",
    text: "Click Install, or use the Marketplace button above to open the listing directly in VS Code.",
  },
  {
    icon: Settings2,
    title: "4. Choose Light or Dark",
    text: "Open the Command Palette, run “Preferences: Color Theme”, and select Luminora Light or Luminora Dark.",
  },
];

function GetStartedPage() {
  const marketplace = siteConfig.links.marketplace;
  const github = siteConfig.links.github;

  return (
    <div className="bg-surface pb-24 pt-12 sm:pt-16">
      <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
        {/* Sunlit Plan Panel */}
        <section className="sketch-plan-panel px-6 py-14 sm:px-14 sm:py-16">
          <Reveal className="mx-auto max-w-[680px] text-center">
            <h1 className="font-display text-[44px] font-medium leading-[1.04] tracking-[-1.5px] text-ink sm:text-[56px] sm:leading-[56px]">
              Bring Luminora to your editor.
            </h1>
            <p className="mt-4 text-[18px] leading-[28px] text-ink-muted sm:text-[20px]">
              Free to install on Visual Studio Code. Includes both Luminora Light and Luminora Dark.
            </p>
          </Reveal>

          <div className="mx-auto mt-12 max-w-[440px]">
            <Reveal>
              <article className="sketch-plan-card p-9 sm:p-10">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-[32px] font-medium leading-[40px] tracking-[-0.5px] text-ink">
                    Luminora
                  </h2>
                  <span className="inline-flex h-5 items-center rounded-full bg-[#d5910c] px-2 text-[11px] font-semibold uppercase tracking-[0.04em] text-white">
                    FREE
                  </span>
                </div>
                <p className="mt-2 text-[15px] leading-6 text-ink-muted">
                  Complete Light &amp; Dark VS Code theme pair with unified syntax tokens.
                </p>

                <div className="mt-6 flex items-baseline gap-2">
                  <span className="font-display text-[64px] font-medium leading-none tracking-[-1.5px] text-ink">
                    $0
                  </span>
                  <span className="text-[15px] text-ink-muted">forever free</span>
                </div>

                <ul className="mt-8 space-y-3">
                  {[
                    "Luminora Light and Luminora Dark",
                    "Consistent syntax color language",
                    "Readability and accessibility-minded palette",
                    "Works on macOS, Windows, and Linux",
                  ].map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-[15px] text-ink-soft">
                      <Check
                        size={16}
                        strokeWidth={2.2}
                        className="mt-1 shrink-0 text-ink"
                        aria-hidden="true"
                      />
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-col gap-3">
                  <a
                    href={marketplace}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="sketch-pill inline-flex h-[47px] items-center justify-center gap-2 rounded-[24px] px-6 text-[16px] font-semibold"
                  >
                    Install from Marketplace <ExternalLink size={16} aria-hidden="true" />
                  </a>
                  {github && (
                    <a
                      href={github}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex h-[46px] items-center justify-center rounded-[24px] border border-black bg-surface px-6 text-[16px] font-medium text-black transition hover:bg-canvas"
                    >
                      View on GitHub
                    </a>
                  )}
                </div>
              </article>
            </Reveal>
          </div>
        </section>

        {/* Offer-style Install Guide Cards */}
        <section className="mt-20">
          <Reveal className="mx-auto max-w-[640px] text-center">
            <h2 className="font-display text-[36px] font-medium leading-[42px] tracking-[-1px] text-ink sm:text-[48px] sm:leading-[52px]">
              Four steps to calm code.
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {INSTALL_STEPS.map((step, i) => (
              <Reveal key={step.title} delay={i * 60}>
                <article className="h-full rounded-[24px] bg-surface-muted p-8 sm:p-10">
                  <step.icon size={22} className="text-ink" aria-hidden="true" />
                  <h3 className="mt-4 text-[19px] font-semibold text-ink">{step.title}</h3>
                  <p className="mt-2 text-[16px] leading-[25px] text-ink-muted">{step.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
