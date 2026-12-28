import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { Reveal } from "@/components/site/reveal";
import { siteConfig } from "@/config/siteConfig";

export const Route = createFileRoute("/features")({
  head: () => {
    const url = `${siteConfig.siteUrl}/features`;
    return {
      meta: [
        {
          title:
            "Luminora Features — Readable Light & Dark VS Code Theme Pair with WCAG AA Design Principles",
        },
        {
          name: "description",
          content:
            "Features of Luminora, a free VS Code theme pair: one shared syntax color language across Light and Dark, readability-tuned tokens, complete workbench theming, and contrast designed around WCAG AA principles.",
        },
        {
          property: "og:title",
          content: "Luminora Features — Readable Light & Dark VS Code Theme Pair",
        },
        {
          property: "og:description",
          content:
            "One shared syntax language across Light and Dark, readability-tuned tokens, and WCAG AA contrast design principles.",
        },
        { property: "og:url", content: url },
        { property: "og:image", content: `${siteConfig.siteUrl}/og-image.png` },
        { name: "twitter:title", content: "Luminora Features — Readable VS Code Theme Pair" },
        {
          name: "twitter:description",
          content:
            "Consistent Light/Dark syntax mapping, complete workbench theming, and accessibility-minded contrast.",
        },
        { name: "twitter:image", content: `${siteConfig.siteUrl}/og-image.png` },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: FeaturesPage,
});

const HIGHLIGHTS = [
  "Light & Dark pair",
  "Unified syntax",
  "Accessibility minded",
  "Quiet editor chrome",
  "Zero setup",
  "Free on Marketplace",
];

const FEATURE_CELLS = [
  {
    chip: "SYNTAX",
    title: "Readability tuned",
    text: "Token colors are chosen for fast scanning, so structure stands out and visual noise fades.",
  },
  {
    chip: "PAIR",
    title: "Unified syntax language",
    text: "Light and Dark share the same semantic color mapping so your muscle memory stays intact.",
  },
  {
    chip: "CONTRAST",
    title: "Accessibility minded",
    text: "Designed around WCAG AA principles — a minimum 4.5:1 text-contrast target, comfortable comment visibility, and balanced saturation across both modes.",
  },
  {
    chip: "WORKBENCH",
    title: "UI harmony",
    text: "Activity bar, sidebar, status bar, and tabs belong to the same calm visual system.",
  },
  {
    chip: "WORKFLOW",
    title: "Instant theme switching",
    text: "Switch between Luminora Light and Dark in seconds with the VS Code theme picker.",
    keys: ["⌘", "K", "⌘", "T"],
  },
  {
    chip: "INSTALL",
    title: "Lightweight & free",
    text: "No configuration files or companion extensions required. Install and start coding.",
  },
];

function FeaturesPage() {
  return (
    <div className="bg-canvas-soft">
      {/* Announcement Ribbon */}
      <div className="flex min-h-[64px] items-center justify-center bg-ink px-6 py-3 text-center text-[15px] text-canvas-soft">
        <p>
          <strong className="font-semibold text-white">Luminora for VS Code:</strong> Two harmonized
          themes with one shared syntax language.{" "}
          <Link to="/themes" className="ml-1 underline underline-offset-4 hover:text-white">
            Explore themes
          </Link>
        </p>
      </div>

      {/* Hero */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
          <Reveal className="max-w-[780px]">
            <h1 className="font-display text-[48px] font-medium leading-[1.02] tracking-[-1.5px] text-ink sm:text-[64px] lg:text-[76px] lg:leading-[76px]">
              The details that make it feel right.
            </h1>
            <p className="mt-6 text-[18px] leading-[28px] text-ink-muted sm:text-[22px] sm:leading-[32px]">
              Luminora&apos;s craft is in the small, deliberate choices — the ones you feel after an
              hour of coding, not just in a quick preview.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-2.5">
              <span className="mr-2 text-[13px] font-semibold uppercase tracking-[0.06em] text-ink-muted">
                Highlights:
              </span>
              {HIGHLIGHTS.map((item) => (
                <span
                  key={item}
                  className="inline-flex h-8 items-center rounded-full bg-chip-fill px-3 text-[14px] font-medium text-ink"
                >
                  {item}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Hairline Feature Grid (right & bottom rules only) */}
      <section className="border-t border-hairline">
        <div className="mx-auto max-w-[1200px]">
          <div className="grid md:grid-cols-2 lg:grid-cols-3">
            {FEATURE_CELLS.map((cell, i) => (
              <Reveal key={cell.title} delay={i * 50}>
                <article className="flex h-full flex-col justify-between border-b border-r border-hairline bg-canvas-soft px-8 py-9 sm:px-11 sm:py-10">
                  <div>
                    <span className="inline-flex h-5 items-center rounded-full bg-hairline px-2 text-[11px] font-semibold uppercase tracking-[0.04em] text-ink-soft">
                      {cell.chip}
                    </span>
                    <h2 className="mt-4 flex items-center gap-1.5 font-sans text-[19px] font-semibold text-ink">
                      {cell.title}
                      <ChevronRight size={16} className="text-ink-muted" aria-hidden="true" />
                    </h2>
                    <p className="mt-2.5 text-[16px] leading-[24px] text-ink-muted">{cell.text}</p>
                  </div>
                  {cell.keys && (
                    <div className="mt-5 flex items-center gap-1.5">
                      {cell.keys.map((k, idx) => (
                        <kbd key={`${k}-${idx}`} className="sketch-keycap font-sans">
                          {k}
                        </kbd>
                      ))}
                    </div>
                  )}
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Closing Sunset Halo CTA */}
      <section className="py-24 text-center">
        <div className="mx-auto max-w-[680px] px-6">
          <Reveal>
            <h2 className="font-display text-[40px] font-medium leading-[1.05] tracking-[-1.2px] text-ink sm:text-[56px] sm:leading-[56px]">
              Try Luminora in your editor.
            </h2>
            <p className="mt-4 text-[18px] leading-[28px] text-ink-muted">
              Free on the Visual Studio Code Marketplace.
            </p>
            <div className="mt-8 flex justify-center">
              <span className="sketch-halo-sunset">
                <Link
                  to="/pricing"
                  className="sketch-pill inline-flex h-[47px] items-center rounded-[24px] px-7 text-[16px] font-semibold"
                >
                  Get started for free
                </Link>
              </span>
            </div>
            <p className="mt-8 text-[15px] leading-6 text-ink-muted">
              See the pair in{" "}
              <Link to="/themes" className="font-medium text-ink underline underline-offset-4">
                Light and Dark
              </Link>
              , check contrast with the{" "}
              <Link to="/guides" className="font-medium text-ink underline underline-offset-4">
                readability guide
              </Link>
              ,{" "}
              <Link to="/comparisons" className="font-medium text-ink underline underline-offset-4">
                compare against popular themes
              </Link>
              , or browse the{" "}
              <Link to="/faq" className="font-medium text-ink underline underline-offset-4">
                FAQ
              </Link>
              .
            </p>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
