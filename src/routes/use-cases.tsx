import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Code2, Laptop, MoonStar, SunMedium } from "lucide-react";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { siteConfig } from "@/config/siteConfig";

export const Route = createFileRoute("/use-cases")({
  head: () => {
    const url = `${siteConfig.siteUrl}/use-cases`;
    return {
      meta: [
        { title: "VS Code Theme Use Cases — Luminora" },
        {
          name: "description",
          content:
            "See where Luminora fits: day/night coding, long sessions, readability-focused workflows, and developers who want consistent light and dark syntax.",
        },
        { property: "og:url", content: url },
        { property: "og:image", content: `${siteConfig.siteUrl}/og-image.png` },
        { name: "twitter:image", content: `${siteConfig.siteUrl}/og-image.png` },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: UseCasesPage,
});

const CASES = [
  {
    icon: SunMedium,
    title: "Daytime coding in bright environments",
    text: "Luminora Light uses a warm, airy palette designed to stay readable in bright rooms and daylight setups.",
  },
  {
    icon: MoonStar,
    title: "Night coding with lower visual noise",
    text: "Luminora Dark keeps the same syntax meaning while shifting the environment to a calmer, deeper palette.",
  },
  {
    icon: Code2,
    title: "Long development sessions",
    text: "Balanced contrast and consistent syntax roles help reduce visual friction when you spend hours in the editor.",
  },
  {
    icon: Laptop,
    title: "Switching between devices or lighting conditions",
    text: "Because Light and Dark share a syntax language, switching modes doesn’t force you to relearn token colors.",
  },
];

function UseCasesPage() {
  return (
    <div className="pb-20 sm:pb-28">
      <section className="lum-gradient-soft py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
            title="Where Luminora fits best"
            description="Common workflows and environments where a calm, consistent VS Code theme pair is useful."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {CASES.map((item, i) => (
              <Reveal key={item.title} delay={i * 80}>
                <article className="h-full rounded-[1.75rem] border border-border/60 bg-card/75 p-7 shadow-sm">
                  <item.icon
                    size={24}
                    strokeWidth={1.75}
                    className="text-lum-indigo dark:text-lum-blue"
                    aria-hidden="true"
                  />
                  <h2 className="mt-5 font-display text-2xl font-semibold text-foreground">
                    {item.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10 text-center">
            <Link
              to="/pricing"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground transition hover:-translate-y-0.5"
            >
              Install Luminora <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
