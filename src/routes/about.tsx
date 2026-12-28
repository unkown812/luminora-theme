import { createFileRoute, Link } from "@tanstack/react-router";
import { Heart, Lightbulb, Palette, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { siteConfig } from "@/config/siteConfig";

export const Route = createFileRoute("/about")({
  head: () => {
    const url = `${siteConfig.siteUrl}/about`;
    return {
      meta: [
        { title: "About Luminora — Why a Consistent Light/Dark VS Code Theme Pair?" },
        {
          name: "description",
          content:
            "Learn about Luminora’s design philosophy: a pastel VS Code theme pair that keeps one syntax color language across Light and Dark, designed for readability and calm focus.",
        },
        {
          property: "og:title",
          content: "About Luminora — A Calmer Canvas for Your Code",
        },
        {
          property: "og:description",
          content:
            "Why Luminora pairs Light and Dark around one shared syntax language — and the readability principles behind it.",
        },
        { property: "og:url", content: url },
        { property: "og:image", content: `${siteConfig.siteUrl}/og-image.png` },
        { name: "twitter:title", content: "About Luminora — Consistent VS Code Theme Pair" },
        {
          name: "twitter:description",
          content: "The design philosophy behind Luminora's calm, readable Light/Dark theme pair.",
        },
        { name: "twitter:image", content: `${siteConfig.siteUrl}/og-image.png` },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="pb-20 sm:pb-28">
      <section className="lum-gradient-soft py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
            title="A calmer canvas for your code"
            description="Luminora is a thoughtfully crafted Visual Studio Code theme pair designed for developers who care about readability, visual harmony, and long-session comfort."
          />

          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            <Reveal>
              <article className="h-full rounded-[2rem] border border-border/60 bg-card/80 p-8 shadow-sm">
                <Heart
                  size={24}
                  strokeWidth={1.75}
                  className="text-lum-indigo dark:text-lum-blue"
                  aria-hidden="true"
                />
                <h2 className="mt-5 font-display text-2xl font-semibold text-foreground">
                  What is Luminora?
                </h2>
                <p className="mt-4 leading-relaxed text-muted-foreground">
                  Luminora is a Visual Studio Code theme focused on calm aesthetics and clear syntax
                  meaning. It provides two themes — Light and Dark — that share the same syntax
                  color language so switching modes feels natural, not like learning a new map.
                </p>
              </article>
            </Reveal>
            <Reveal delay={100}>
              <article className="h-full rounded-[2rem] border border-border/60 bg-card/80 p-8 shadow-sm">
                <Lightbulb
                  size={24}
                  strokeWidth={1.75}
                  className="text-lum-indigo dark:text-lum-blue"
                  aria-hidden="true"
                />
                <h2 className="mt-5 font-display text-2xl font-semibold text-foreground">
                  Why two consistent themes?
                </h2>
                <p className="mt-4 leading-relaxed text-muted-foreground">
                  Many developers move between bright days and late nights. Luminora keeps syntax
                  roles consistent across both modes so your attention stays on the code, while the
                  environment adapts to your light and mood.
                </p>
              </article>
            </Reveal>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-3">
            {[
              {
                icon: Palette,
                title: "Color and typography philosophy",
                text: "The palette draws from soft blues, indigo, blush, and rose tones to create a gentle, cohesive look. Typography and spacing are treated as part of readability, not decoration.",
              },
              {
                icon: ShieldCheck,
                title: "Accessibility principles",
                text: "Color choices prioritize contrast and clarity. The design process favors readable roles for keywords, strings, comments, and UI elements without relying on harsh saturation.",
              },
              {
                icon: Lightbulb,
                title: "Product vision",
                text: "Luminora aims to be a dependable, beautiful editor environment — a small design detail that makes daily coding feel calmer and more focused.",
              },
            ].map((card, i) => (
              <Reveal key={card.title} delay={i * 80}>
                <article className="h-full rounded-[1.75rem] border border-border/60 bg-card/70 p-7 shadow-sm">
                  <card.icon
                    size={24}
                    strokeWidth={1.75}
                    className="text-lum-indigo dark:text-lum-blue"
                    aria-hidden="true"
                  />
                  <h3 className="mt-5 font-display text-xl font-semibold text-foreground">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{card.text}</p>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-12">
            <div className="rounded-[2rem] border border-border/60 bg-card/80 p-8 sm:p-10">
              <h2 className="font-display text-2xl font-semibold text-foreground text-balance sm:text-3xl">
                Crafted with care by independent developers
              </h2>
              <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">
                Luminora is shaped by real editing habits — long debugging sessions, late-night
                refactors, and a belief that tools should feel humane. If you have feedback about
                readability, contrast, or consistency, it’s always welcome through the Contact page.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:-translate-y-0.5"
                >
                  Get in touch
                </Link>
                <Link
                  to="/gallery"
                  className="inline-flex items-center rounded-full border border-border px-6 py-3 text-sm font-semibold text-foreground transition hover:bg-accent"
                >
                  See the gallery
                </Link>
                <Link
                  to="/comparisons"
                  className="inline-flex items-center rounded-full border border-border px-6 py-3 text-sm font-semibold text-foreground transition hover:bg-accent"
                >
                  Compare themes
                </Link>
                <Link
                  to="/faq"
                  className="inline-flex items-center rounded-full border border-border px-6 py-3 text-sm font-semibold text-foreground transition hover:bg-accent"
                >
                  Read the FAQ
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
