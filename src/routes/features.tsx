import { createFileRoute, Link } from "@tanstack/react-router";
import { Accessibility, Eye, Layers, Palette, RefreshCcw, Zap } from "lucide-react";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { StatCounter } from "@/components/site/stat-counter";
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
        { name: "twitter:title", content: "Luminora Features — Readable VS Code Theme Pair" },
        {
          name: "twitter:description",
          content:
            "Consistent Light/Dark syntax mapping, complete workbench theming, and accessibility-minded contrast.",
        },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: FeaturesPage,
});

const FEATURES = [
  {
    icon: Eye,
    title: "Readability tuned",
    text: "Token colors are chosen for fast scanning, not just aesthetics. Structure pops, noise fades.",
  },
  {
    icon: Palette,
    title: "Unified syntax language",
    text: "Light and Dark share the same semantic color mapping so your muscle memory stays intact.",
  },
  {
    icon: Accessibility,
    title: "Accessibility minded",
    text: "Designed around WCAG AA principles — a minimum 4.5:1 text-contrast target, comfortable comment visibility, and balanced saturation across both modes.",
  },
  {
    icon: Layers,
    title: "UI harmony",
    text: "Editor chrome, panels, and syntax all belong to the same visual system — no clashing accents.",
  },
  {
    icon: RefreshCcw,
    title: "Consistent updates",
    text: "We refine Luminora based on real developer feedback and evolving VS Code UI patterns.",
  },
  {
    icon: Zap,
    title: "Lightweight install",
    text: "No setup rituals. Install, pick Light or Dark, and get back to building something great.",
  },
];

function FeaturesPage() {
  return (
    <div className="pb-20 sm:pb-28">
      <section className="lum-gradient-soft py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            level={1}
            title="The details that make it feel right"
            description="Luminora's magic is in the small, careful choices — the ones you feel after an hour of coding, not just in a screenshot."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {FEATURES.map((f, i) => (
              <Reveal key={f.title} delay={i * 80}>
                <article className="h-full rounded-[1.75rem] border border-border/60 bg-card/75 p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                  <f.icon
                    size={24}
                    strokeWidth={1.75}
                    className="text-lum-indigo dark:text-lum-blue"
                    aria-hidden="true"
                  />
                  <h3 className="mt-5 font-display text-xl font-semibold text-foreground">
                    {f.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-4 pt-2">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center">
            <p className="text-sm leading-relaxed text-muted-foreground">
              See the pair in{" "}
              <Link
                to="/themes"
                className="font-medium text-lum-indigo underline decoration-lum-blue/50 underline-offset-4 dark:text-lum-blue"
              >
                Light and Dark
              </Link>
              , check contrast with the{" "}
              <Link
                to="/guides"
                className="font-medium text-lum-indigo underline decoration-lum-blue/50 underline-offset-4 dark:text-lum-blue"
              >
                readability guide
              </Link>
              ,{" "}
              <Link
                to="/comparisons"
                className="font-medium text-lum-indigo underline decoration-lum-blue/50 underline-offset-4 dark:text-lum-blue"
              >
                compare against popular themes
              </Link>
              , or browse the{" "}
              <Link
                to="/faq"
                className="font-medium text-lum-indigo underline decoration-lum-blue/50 underline-offset-4 dark:text-lum-blue"
              >
                FAQ
              </Link>
              .
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:grid-cols-3 sm:px-6 lg:px-8">
          {[
            { value: 2, suffix: "", label: "Theme modes" },
            { value: 1, suffix: "", label: "Shared syntax language" },
            { value: 0, prefix: "$", suffix: "", label: "To install" },
          ].map((s) => (
            <Reveal key={s.label}>
              <StatCounter {...s} />
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
