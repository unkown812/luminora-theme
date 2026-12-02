import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Eye, MoonStar, Palette, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { StatCounter } from "@/components/site/stat-counter";
import { siteConfig } from "@/config/siteConfig";

export const Route = createFileRoute("/")({
  head: () => ({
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
    ],
  }),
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

const MASONRY_PREVIEW = [
  {
    src: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&h=1000&fit=crop",
    alt: "Code editor on a laptop in a calm workspace",
    tall: true,
  },
  {
    src: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=800&h=560&fit=crop",
    alt: "Colorful code syntax on a screen",
    tall: false,
  },
  {
    src: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=800&h=900&fit=crop",
    alt: "Developer workspace with code displayed",
    tall: true,
  },
  {
    src: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=560&fit=crop",
    alt: "Close up of code in an editor",
    tall: false,
  },
  {
    src: "https://images.unsplash.com/photo-1607799279861-4dd421887fb3?w=800&h=920&fit=crop",
    alt: "Developer coding with colorful syntax highlighting",
    tall: true,
  },
  {
    src: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&h=560&fit=crop",
    alt: "Laptop and desk setup for programming",
    tall: false,
  },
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
              <p className="mb-5 inline-flex rounded-full border border-lum-blue/40 bg-background/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.24em] text-lum-indigo backdrop-blur-sm dark:text-lum-blue">
                VS Code Themes
              </p>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="font-display text-5xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
                Make every line feel
                <span className="block bg-gradient-to-r from-lum-indigo via-lum-blue to-lum-blush bg-clip-text text-transparent">
                  a little lighter.
                </span>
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
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
          {[
            { value: 2, suffix: "", label: "Harmonized Themes" },
            { value: 1, suffix: "", label: "Shared Syntax Language" },
            { value: 6, suffix: "+", label: "Core Design Principles" },
            { value: 100, suffix: "%", label: "Calm-Focused Intent" },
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
            eyebrow="Why Luminora"
            title="Designed to feel good, hour after hour"
            description="Every color choice has a job: guide your eyes, reduce fatigue, and keep syntax meaningful whether you're debugging at noon or shipping at midnight."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {PRINCIPLES.map((f, i) => (
              <Reveal key={f.title} delay={i * 90}>
                <article className="group h-full rounded-[1.75rem] border border-border/60 bg-card/70 p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-lum-blue/30 to-lum-blush/40 text-lum-indigo dark:text-lum-blue">
                    <f.icon size={22} />
                  </div>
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

      <section className="lum-gradient-soft py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="The Vibe"
            title="A workspace that feels like you"
            description="Luminora isn't just syntax colors — it's the mood of your whole development flow. Here's a glimpse of the calm."
          />
          <div className="masonry mt-14">
            {MASONRY_PREVIEW.map((img, i) => (
              <Reveal key={img.src} delay={i * 70} className="masonry-item">
                <figure className="group overflow-hidden rounded-[1.5rem] border border-border/50 bg-card shadow-sm">
                  <img
                    src={img.src}
                    alt={img.alt}
                    loading="lazy"
                    className="w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                    style={{ height: img.tall ? 360 : 240 }}
                  />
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
            eyebrow="Design philosophy"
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
                  <p className="font-display text-2xl font-semibold text-lum-indigo dark:text-lum-blue">
                    0{i + 1}
                  </p>
                  <h3 className="mt-4 font-display text-2xl font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{item.text}</p>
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
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/80">
                    Ready for calmer code?
                  </p>
                  <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl lg:text-5xl">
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
