import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Eye, MoonStar, Palette, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { StatCounter } from "@/components/site/stat-counter";
import { siteConfig } from "@/config/siteConfig";

export const Route = createFileRoute("/")({
  head: () => {
    const softwareSchema = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebSite",
          "@id": `${siteConfig.siteUrl}/#website`,
          name: "Luminora",
          url: siteConfig.siteUrl,
          description: siteConfig.description,
        },
        {
          "@type": "SoftwareApplication",
          "@id": `${siteConfig.siteUrl}/#software`,
          name: "Luminora",
          applicationCategory: "DeveloperApplication",
          operatingSystem: "Windows, macOS, Linux",
          description: siteConfig.description,
          url: siteConfig.siteUrl,
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          downloadUrl: siteConfig.links.marketplace,
          isPartOf: { "@id": `${siteConfig.siteUrl}/#website` },
        },
      ],
    };
    return {
      meta: [
        { title: "Luminora | Beautiful Light & Dark VS Code Themes" },
        {
          name: "description",
          content:
            "Discover Luminora, a carefully crafted Visual Studio Code theme with consistent Light and Dark modes, thoughtful syntax highlighting, and a calm visual experience.",
        },
        { property: "og:title", content: "Luminora | Beautiful Light & Dark VS Code Themes" },
        {
          property: "og:description",
          content:
            "A calm, accessible VS Code theme pair with a consistent syntax color language across Light and Dark modes.",
        },
        { property: "og:url", content: siteConfig.siteUrl },
      ],
      links: [{ rel: "canonical", href: siteConfig.siteUrl }],
      scripts: [{ type: "application/ld+json", children: JSON.stringify(softwareSchema) }],
    };
  },
  component: HomePage,
});

const PRINCIPLES = [
  {
    icon: Eye,
    title: "Readability first",
    text: "Syntax roles are tuned for fast scanning, so structure is clear without visual noise.",
  },
  {
    icon: Palette,
    title: "Consistent color language",
    text: "Light and Dark share the same syntax mapping, so switching modes never means relearning your editor.",
  },
  {
    icon: MoonStar,
    title: "Calm by design",
    text: "Pastel-inspired colors and balanced contrast create a comfortable workspace for long sessions.",
  },
  {
    icon: Sparkles,
    title: "Accessibility minded",
    text: "Color choices prioritize clarity and contrast, with an accessibility-first design philosophy.",
  },
];

function MoodIllustration({ tall, variant }: { tall: boolean; variant: number }) {
  const h = tall ? 360 : 240;
  const dark = variant % 2 === 0;
  const bg = dark ? "oklch(0.27 0.03 255)" : "oklch(0.995 0.006 20)";
  const text = dark ? "oklch(0.96 0.015 20 / 32%)" : "oklch(0.5 0.035 255 / 28%)";
  return (
    <svg
      viewBox={`0 0 400 ${h}`}
      className="h-full w-full"
      role="img"
      aria-label="Illustrated Luminora workspace mood"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={`home-mood-${variant}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={dark ? "oklch(0.28 0.04 255)" : "oklch(0.955 0.025 18)"} />
          <stop offset="100%" stopColor={dark ? "oklch(0.32 0.035 258)" : "oklch(0.93 0.03 215)"} />
        </linearGradient>
      </defs>
      <rect width="400" height={h} fill={`url(#home-mood-${variant})`} />
      <rect
        x="24"
        y="24"
        width="352"
        height={h - 48}
        rx="16"
        fill={bg}
        stroke={dark ? "oklch(1 0 0 / 12%)" : "oklch(0.89 0.03 215 / 60%)"}
      />
      <rect
        x="24"
        y="24"
        width="352"
        height="34"
        rx="16"
        fill={dark ? "oklch(0.32 0.035 255)" : "oklch(0.93 0.03 215)"}
        opacity="0.6"
      />
      <circle cx="46" cy="41" r="4.5" fill="oklch(0.63 0.055 258)" opacity="0.75" />
      <circle cx="62" cy="41" r="4.5" fill="oklch(0.81 0.045 215)" opacity="0.75" />
      <circle cx="78" cy="41" r="4.5" fill="oklch(0.88 0.045 18)" opacity="0.75" />
      <rect
        x="44"
        y="78"
        width="110"
        height="8"
        rx="4"
        fill="oklch(0.63 0.055 258)"
        opacity="0.65"
      />
      <rect x="44" y="100" width="270" height="6" rx="3" fill={text} />
      <rect x="44" y="118" width="220" height="6" rx="3" fill={text} />
      <rect
        x="44"
        y="144"
        width="86"
        height="8"
        rx="4"
        fill="oklch(0.81 0.045 215)"
        opacity="0.75"
      />
      <rect x="140" y="145" width="180" height="6" rx="3" fill={text} />
      {tall && (
        <>
          <rect x="44" y="172" width="200" height="6" rx="3" fill={text} />
          <rect x="44" y="190" width="160" height="6" rx="3" fill={text} />
          <rect
            x="44"
            y="216"
            width="120"
            height="8"
            rx="4"
            fill="oklch(0.88 0.045 18)"
            opacity="0.65"
          />
          <rect x="44" y="238" width="240" height="6" rx="3" fill={text} />
        </>
      )}
    </svg>
  );
}

const MASONRY_PREVIEW = [
  { tall: true, variant: 1 },
  { tall: false, variant: 2 },
  { tall: true, variant: 3 },
  { tall: false, variant: 4 },
  { tall: true, variant: 5 },
  { tall: false, variant: 6 },
];

function HomePage() {
  const [scrollY, setScrollY] = useState(0);
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const onScroll = () => setScrollY(window.scrollY);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* HERO: supplied brand visual as the central anchor, with ambient pastel layers */}
      <section
        className="relative overflow-hidden pb-16 pt-10 sm:pb-24 sm:pt-16 lg:pb-28"
        aria-label="Hero"
      >
        <div className="absolute inset-0 lum-gradient-soft" aria-hidden="true" />
        <div
          className="absolute -left-24 top-24 h-72 w-72 rounded-full bg-lum-blue/25 blur-3xl"
          style={{ transform: `translateY(${scrollY * 0.12}px)` }}
          aria-hidden="true"
        />
        <div
          className="absolute -right-16 top-10 h-80 w-80 rounded-full bg-lum-blush/35 blur-3xl"
          style={{ transform: `translateY(${scrollY * -0.08}px)` }}
          aria-hidden="true"
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.05fr] lg:px-8">
          <div className="text-center lg:text-left">
            <Reveal>
              <h1 className="font-display text-5xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
                Make every line feel
                <span className="block text-lum-indigo dark:text-lum-blue">a little lighter.</span>
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl lg:mx-0">
                Meet Luminora, a thoughtfully crafted VS Code theme designed for readability, visual
                harmony, and a calmer coding experience.
              </p>
            </Reveal>
            <Reveal
              delay={240}
              className="mt-10 flex flex-wrap items-center justify-center gap-4 lg:justify-start"
            >
              <Link
                to="/themes"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-lum-indigo/20 transition hover:-translate-y-0.5 hover:shadow-xl"
              >
                Explore Themes <ArrowRight size={16} />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-background/70 px-7 py-3.5 text-sm font-semibold text-foreground backdrop-blur-sm transition hover:bg-accent"
              >
                Discover Luminora
              </Link>
            </Reveal>
            <Reveal
              delay={320}
              className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground lg:justify-start"
            >
              {[
                "Accessible contrast",
                "Light & Dark harmony",
                "No eye strain claims, just care",
              ].map((item) => (
                <span key={item} className="inline-flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-lum-indigo dark:text-lum-blue" /> {item}
                </span>
              ))}
            </Reveal>
          </div>

          <Reveal delay={120} className="relative">
            <div
              className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-lum-blue/25 via-lum-rose/30 to-lum-blush/25 blur-2xl"
              aria-hidden="true"
            />
            <div className="relative overflow-hidden rounded-[2rem] border border-border/60 bg-card/60 p-3 shadow-2xl shadow-lum-indigo/10 backdrop-blur-sm">
              <img
                src={siteConfig.heroImage.src}
                alt={siteConfig.heroImage.alt}
                className="h-auto w-full rounded-[1.5rem] object-contain"
                width={1200}
                height={630}
                loading="eager"
                fetchPriority="high"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Honest product metrics/principles - no fabricated user stats */}
      <section
        className="border-y border-border/50 bg-card/40 py-16 sm:py-20"
        aria-label="Product principles"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:grid-cols-3 sm:px-6 lg:px-8">
          {[
            { value: 2, suffix: "", label: "Harmonized themes" },
            { value: 1, suffix: "", label: "Shared syntax language" },
            { value: 0, prefix: "$", suffix: "", label: "To get started" },
          ].map((stat) => (
            <Reveal key={stat.label}>
              <StatCounter {...stat} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Designed to feel good, hour after hour"
            description="Every color choice has a job: guide your eyes, reduce fatigue, and keep syntax meaningful whether you're debugging at noon or shipping at midnight."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {PRINCIPLES.map((f, i) => (
              <Reveal key={f.title} delay={i * 90}>
                <article className="group h-full rounded-[1.75rem] border border-border/60 bg-card/70 p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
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
          <Reveal className="mt-12 text-center">
            <p className="text-sm leading-relaxed text-muted-foreground">
              New to Luminora?{" "}
              <Link
                to="/comparisons"
                className="font-medium text-lum-indigo underline decoration-lum-blue/50 underline-offset-4 dark:text-lum-blue"
              >
                Compare it with Catppuccin, Dracula, and more
              </Link>
              , read the{" "}
              <Link
                to="/guides"
                className="font-medium text-lum-indigo underline decoration-lum-blue/50 underline-offset-4 dark:text-lum-blue"
              >
                readability and auto-switching guides
              </Link>
              , see{" "}
              <Link
                to="/use-cases"
                className="font-medium text-lum-indigo underline decoration-lum-blue/50 underline-offset-4 dark:text-lum-blue"
              >
                where a theme pair fits
              </Link>
              , or start with the{" "}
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

      <section className="lum-gradient-soft py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="A workspace that feels like you"
            description="Luminora isn't just syntax colors — it's the mood of your whole development flow. Here's a glimpse of the calm."
          />
          <div className="masonry mt-14">
            {MASONRY_PREVIEW.map((item, i) => (
              <Reveal key={item.variant} delay={i * 70} className="masonry-item">
                <figure className="group overflow-hidden rounded-[1.5rem] border border-border/50 bg-card shadow-sm">
                  <div style={{ height: item.tall ? 360 : 240 }}>
                    <MoodIllustration tall={item.tall} variant={item.variant} />
                  </div>
                </figure>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10 text-center">
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:-translate-y-0.5"
            >
              View full gallery <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="A calmer canvas for your code"
            description="Luminora is built around consistency, readability, and a gentle visual rhythm. It’s meant to support focus, not compete for it."
          />
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {[
              {
                title: "Thoughtful syntax highlighting",
                text: "Color roles are chosen to communicate structure and meaning, helping you scan code with confidence.",
              },
              {
                title: "Light and Dark harmony",
                text: "Both modes preserve the same syntax color language, so your mental model stays intact when the environment changes.",
              },
              {
                title: "Comfort for long sessions",
                text: "The palette favors calm, balanced tones to make extended coding sessions feel more comfortable.",
              },
            ].map((item, i) => (
              <Reveal key={item.title} delay={i * 90}>
                <article className="h-full rounded-[1.75rem] border border-border/60 bg-card/70 p-8 shadow-sm">
                  <h3 className="font-display text-2xl font-semibold text-foreground text-balance">
                    {item.title}
                  </h3>
                  <p className="mt-4 leading-relaxed text-muted-foreground">{item.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-20 sm:pb-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-r from-lum-indigo to-lum-blue p-8 text-white sm:p-12 lg:p-16">
              <div
                className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/10 blur-2xl"
                aria-hidden="true"
              />
              <div
                className="absolute -bottom-10 left-10 h-40 w-40 rounded-full bg-lum-blush/20 blur-2xl"
                aria-hidden="true"
              />
              <div className="relative grid gap-8 lg:grid-cols-2 lg:items-center">
                <div>
                  <h2 className="font-display text-3xl font-semibold text-balance sm:text-4xl lg:text-5xl">
                    Your editor deserves a little Luminora.
                  </h2>
                  <p className="mt-4 max-w-xl text-white/85">
                    Install the theme, pick your mood, and keep the same beautiful syntax language
                    all day long.
                  </p>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
                  <Link
                    to="/pricing"
                    className="inline-flex items-center justify-center rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-lum-indigo transition hover:scale-[1.02]"
                  >
                    Get Started
                  </Link>
                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center rounded-full border border-white/40 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
                  >
                    Contact
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
