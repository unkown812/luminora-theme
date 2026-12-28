import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Moon, Sun } from "lucide-react";
import { useState } from "react";
import { Reveal } from "@/components/site/reveal";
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
        { title: "Luminora — Calm, Readable Light & Dark VS Code Themes" },
        {
          name: "description",
          content:
            "Discover Luminora, a carefully crafted Visual Studio Code theme pair with consistent Light and Dark modes, thoughtful syntax highlighting, and a calm visual experience.",
        },
        { property: "og:title", content: "Luminora — Calm, Readable Light & Dark VS Code Themes" },
        {
          property: "og:description",
          content:
            "A calm, accessible VS Code theme pair with a consistent syntax color language across Light and Dark modes.",
        },
        { property: "og:url", content: siteConfig.siteUrl },
        { property: "og:image", content: `${siteConfig.siteUrl}/og-image.png` },
        {
          name: "twitter:title",
          content: "Luminora — Calm, Readable Light & Dark VS Code Themes",
        },
        {
          name: "twitter:description",
          content:
            "A calm, accessible VS Code theme pair with a consistent syntax color language across Light and Dark modes.",
        },
        { name: "twitter:image", content: `${siteConfig.siteUrl}/og-image.png` },
      ],
      links: [{ rel: "canonical", href: siteConfig.siteUrl }],
      scripts: [{ type: "application/ld+json", children: JSON.stringify(softwareSchema) }],
    };
  },
  component: HomePage,
});

function EditorShowcase() {
  const [mode, setMode] = useState<"light" | "dark">("light");
  const isDark = mode === "dark";

  return (
    <div className="mx-auto mt-14 max-w-[1040px]">
      <div
        className={`overflow-hidden rounded-[20px] border transition-colors duration-300 ${
          isDark
            ? "border-white/10 bg-[#181c28] text-[#eef1f8] shadow-[0_24px_60px_rgba(20,29,51,0.28)]"
            : "border-hairline bg-surface text-ink shadow-[0_24px_60px_rgba(0,0,0,0.06)]"
        }`}
      >
        {/* Window Titlebar */}
        <div
          className={`flex items-center justify-between border-b px-5 py-3.5 ${
            isDark ? "border-white/10 bg-[#141824]" : "border-hairline bg-canvas-soft"
          }`}
        >
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-[#fc7a9b]/80" />
            <span className="h-3 w-3 rounded-full bg-[#f7bd2f]/80" />
            <span className="h-3 w-3 rounded-full bg-[#9ecad6]" />
            <span
              className={`ml-3 text-[13px] font-medium ${
                isDark ? "text-white/60" : "text-ink-muted"
              }`}
            >
              theme-preview.tsx — Luminora {isDark ? "Dark" : "Light"}
            </span>
          </div>

          {/* Interactive Light / Dark Switcher */}
          <div
            className={`inline-flex items-center rounded-full p-1 ${
              isDark ? "bg-white/10" : "bg-canvas"
            }`}
            role="group"
            aria-label="Preview theme mode"
          >
            <button
              type="button"
              aria-pressed={!isDark}
              onClick={() => setMode("light")}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[13px] font-medium transition ${
                !isDark ? "bg-ink text-white shadow-sm" : "text-white/70 hover:text-white"
              }`}
            >
              <Sun size={13} aria-hidden="true" />
              Light
            </button>
            <button
              type="button"
              aria-pressed={isDark}
              onClick={() => setMode("dark")}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[13px] font-medium transition ${
                isDark ? "bg-white text-ink shadow-sm" : "text-ink-muted hover:text-ink"
              }`}
            >
              <Moon size={13} aria-hidden="true" />
              Dark
            </button>
          </div>
        </div>

        {/* Editor Body */}
        <div className="grid md:grid-cols-[210px_1fr]">
          {/* Sidebar */}
          <aside
            className={`hidden border-r p-4 text-[13px] md:block ${
              isDark
                ? "border-white/10 bg-[#151926] text-white/60"
                : "border-hairline bg-canvas-soft/70 text-ink-muted"
            }`}
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] opacity-70">
              Explorer
            </p>
            <ul className="mt-3 space-y-1.5 font-mono text-[12px]">
              <li className={isDark ? "text-white/90" : "text-ink font-medium"}>src/</li>
              <li
                className={`rounded-md px-2 py-1 ${
                  isDark ? "bg-white/10 text-[#9ecad6]" : "bg-[#dceefe]/60 text-ink font-medium"
                }`}
              >
                theme-preview.tsx
              </li>
              <li className="px-2 py-0.5 opacity-75">tokens.json</li>
              <li className="px-2 py-0.5 opacity-75">palette.css</li>
              <li className="px-2 py-0.5 opacity-75">README.md</li>
            </ul>
          </aside>

          {/* Code Canvas */}
          <div className="overflow-x-auto p-6 font-mono text-[13.5px] leading-[1.75] sm:p-8">
            <pre className="m-0">
              <code>
                <span className={isDark ? "text-[#9ecad6]" : "text-[#587498]"}>import</span>{" "}
                <span className={isDark ? "text-[#eef1f8]" : "text-[#212123]"}>
                  {"{ createTheme }"}
                </span>{" "}
                <span className={isDark ? "text-[#9ecad6]" : "text-[#587498]"}>from</span>{" "}
                <span className={isDark ? "text-[#f5cbcb]" : "text-[#b05b6d]"}>
                  &quot;@luminora/core&quot;
                </span>
                ;{"\n\n"}
                <span className={isDark ? "text-white/40" : "text-ink-muted/60"}>
                  {"// Consistent syntax roles across Light and Dark modes"}
                </span>
                {"\n"}
                <span className={isDark ? "text-[#9ecad6]" : "text-[#587498]"}>
                  export const
                </span>{" "}
                <span className={isDark ? "text-[#b47eee]" : "text-[#748dae]"}>luminora</span> ={" "}
                <span className={isDark ? "text-[#9ecad6]" : "text-[#587498]"}>createTheme</span>(
                {"{\n"}
                {"  "}
                <span className={isDark ? "text-[#eef1f8]" : "text-[#212123]"}>variant</span>:{" "}
                <span className={isDark ? "text-[#f5cbcb]" : "text-[#b05b6d]"}>
                  &quot;{mode}&quot;
                </span>
                ,{"\n"}
                {"  "}
                <span className={isDark ? "text-[#eef1f8]" : "text-[#212123]"}>
                  readability
                </span>:{" "}
                <span className={isDark ? "text-[#f5cbcb]" : "text-[#b05b6d]"}>
                  &quot;accessibility-minded&quot;
                </span>
                ,{"\n"}
                {"  "}
                <span className={isDark ? "text-[#eef1f8]" : "text-[#212123]"}>tokens</span>:{" "}
                {"{\n"}
                {"    "}
                <span className={isDark ? "text-[#eef1f8]" : "text-[#212123]"}>keyword</span>:{" "}
                <span className={isDark ? "text-[#9ecad6]" : "text-[#587498]"}>
                  &quot;#748DAE&quot;
                </span>
                ,{"\n"}
                {"    "}
                <span className={isDark ? "text-[#eef1f8]" : "text-[#212123]"}>string</span>:{" "}
                <span className={isDark ? "text-[#f5cbcb]" : "text-[#b05b6d]"}>
                  &quot;#F5CBCB&quot;
                </span>
                ,{"\n"}
                {"    "}
                <span className={isDark ? "text-[#eef1f8]" : "text-[#212123]"}>accent</span>:{" "}
                <span className={isDark ? "text-[#b47eee]" : "text-[#748dae]"}>
                  &quot;#9ECAD6&quot;
                </span>
                ,{"\n"}
                {"  }\n});"}
              </code>
            </pre>
          </div>
        </div>

        {/* Status Bar */}
        <div
          className={`flex items-center justify-between border-t px-5 py-2 text-[12px] ${
            isDark
              ? "border-white/10 bg-[#141824] text-white/55"
              : "border-hairline bg-canvas-soft text-ink-muted"
          }`}
        >
          <span>Luminora {isDark ? "Dark" : "Light"} · UTF-8 · TypeScript React</span>
          <span>VS Code Color Theme</span>
        </div>
      </div>
    </div>
  );
}

function HomePage() {
  return (
    <>
      {/* HERO: Soft grey canvas with subtle sunlit radial wash, Newsreader 76px display, single halo CTA */}
      <section className="relative overflow-hidden bg-canvas pb-20 pt-14 sm:pb-28 sm:pt-20">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-[560px]"
          style={{
            background:
              "radial-gradient(52% 60% at 50% 18%, rgba(255, 217, 140, 0.42) 0%, rgba(252, 122, 155, 0.14) 48%, rgba(245, 245, 245, 0) 80%)",
          }}
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-[1200px] px-6 sm:px-8">
          <div className="mx-auto max-w-[820px] text-center">
            <Reveal>
              <h1 className="font-display text-[44px] font-medium leading-[1.02] tracking-[-1.5px] text-ink sm:text-[64px] lg:text-[76px] lg:leading-[76px]">
                Code in calm,
                <br />
                readable light.
              </h1>
            </Reveal>

            <Reveal delay={100}>
              <p className="mx-auto mt-6 max-w-[640px] text-[18px] leading-[28px] text-ink-muted sm:text-[24px] sm:leading-[32px]">
                Luminora is a carefully crafted Visual Studio Code theme pair — consistent syntax
                colors across Light and Dark modes.
              </p>
            </Reveal>

            <Reveal delay={180} className="mt-9 flex flex-wrap items-center justify-center gap-5">
              <span className="sketch-halo">
                <Link
                  to="/pricing"
                  className="sketch-pill inline-flex h-[47px] items-center gap-2 rounded-[24px] px-6 text-[16px] font-semibold"
                >
                  Get started for free
                </Link>
              </span>
              <Link
                to="/themes"
                className="inline-flex items-center gap-1.5 text-[16px] font-medium text-ink underline decoration-black/20 underline-offset-4 transition hover:decoration-black/60"
              >
                Explore Light &amp; Dark <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </Reveal>
          </div>

          {/* Promo Strip */}
          <Reveal delay={240}>
            <Link
              to="/themes"
              className="mx-auto mt-12 flex max-w-[792px] items-center justify-between gap-4 rounded-[20px] bg-surface px-7 py-4 shadow-[0_2px_10px_rgba(0,0,0,0.04)] transition hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)]"
            >
              <div className="flex items-center gap-4">
                <img
                  src="/icon.png"
                  alt=""
                  aria-hidden="true"
                  width={36}
                  height={36}
                  className="h-9 w-9 rounded-xl"
                />
                <p className="text-[16px] font-semibold leading-6 text-ink sm:text-[17px]">
                  Two moods, one syntax language:{" "}
                  <span className="font-normal text-ink-muted">
                    Switch between Light and Dark without relearning your editor.
                  </span>
                </p>
              </div>
              <ArrowRight size={18} className="shrink-0 text-ink-muted" aria-hidden="true" />
            </Link>
          </Reveal>

          {/* Authentic Interactive VS Code Preview */}
          <Reveal delay={280}>
            <EditorShowcase />
          </Reveal>
        </div>
      </section>

      {/* CHAPTER 1: DESIGN (Peach Capsule) */}
      <section className="bg-canvas py-20 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
              <div className="max-w-[620px]">
                <span
                  className="inline-flex h-[29px] items-center rounded-full px-3 text-[12px] font-semibold uppercase tracking-[0.06em] text-black/65"
                  style={{
                    background: "linear-gradient(90deg, #f7e5c6 0%, #f5d3b3 100%)",
                  }}
                >
                  Design
                </span>
                <h2 className="mt-4 font-display text-[40px] font-medium leading-[1.04] tracking-[-1.2px] text-ink sm:text-[56px] sm:leading-[58px]">
                  Every color has a job.
                </h2>
                <p className="mt-4 text-[18px] leading-[28px] text-ink-muted sm:text-[20px]">
                  Syntax roles are tuned for fast scanning, so structure stands out and visual noise
                  fades into the background.
                </p>
              </div>
              <Link
                to="/features"
                className="sketch-pill inline-flex h-[47px] shrink-0 items-center gap-2 self-start rounded-[24px] px-6 text-[16px] font-semibold md:self-end"
              >
                Explore features
              </Link>
            </div>
          </Reveal>

          {/* Bento Row 1 */}
          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <article className="sketch-bento flex h-full flex-col justify-between overflow-hidden px-8 pt-8">
                <div>
                  <h3 className="text-[22px] font-semibold leading-6 text-ink">
                    Readability first
                  </h3>
                  <p className="mt-2 max-w-md text-[16px] leading-6 text-ink-muted">
                    Calm pastel accents highlight keywords, strings, and types without harsh neon
                    glare.
                  </p>
                </div>
                <div className="mt-8 overflow-hidden rounded-t-[16px] border border-b-0 border-hairline bg-canvas-soft p-6 font-mono text-[13px] leading-7">
                  <div className="text-[#587498]">
                    function <span className="text-ink font-semibold">renderToken</span>(role:
                    SyntaxRole) {"{"}
                  </div>
                  <div className="pl-5 text-ink-muted">
                    return <span className="text-[#b05b6d]">&quot;balanced-contrast&quot;</span>;
                  </div>
                  <div className="text-[#587498]">{"}"}</div>
                </div>
              </article>
            </Reveal>

            <Reveal delay={80} className="lg:col-span-5">
              <article className="sketch-bento-dark relative flex h-full min-h-[290px] flex-col justify-between overflow-hidden px-8 pt-8">
                <div>
                  <h3 className="text-[22px] font-semibold leading-6 text-white">
                    Quiet editor chrome
                  </h3>
                  <p className="mt-2 text-[16px] leading-6 text-white/70">
                    Sidebars, tabs, and panels share one visual system so nothing competes with your
                    code.
                  </p>
                </div>
                <div className="mt-8 flex items-end justify-between pb-6">
                  <div className="flex gap-2">
                    <span className="h-8 w-8 rounded-lg bg-[#9ecad6]" title="#9ECAD6" />
                    <span className="h-8 w-8 rounded-lg bg-[#748dae]" title="#748DAE" />
                    <span className="h-8 w-8 rounded-lg bg-[#f5cbcb]" title="#F5CBCB" />
                    <span className="h-8 w-8 rounded-lg bg-[#ffeaea]" title="#FFEAEA" />
                  </div>
                  <Link
                    to="/themes"
                    aria-label="Inspect theme colors"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-black transition hover:scale-105"
                  >
                    <ArrowUpRight size={18} />
                  </Link>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* CHAPTER 2: SYNTAX (Mint Capsule) */}
      <section className="bg-canvas py-20 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
              <div className="max-w-[620px]">
                <span
                  className="inline-flex h-[29px] items-center rounded-full px-3 text-[12px] font-semibold uppercase tracking-[0.06em] text-black/65"
                  style={{
                    background: "linear-gradient(90deg, #b9e8de 0%, #9cdbd0 100%)",
                  }}
                >
                  Syntax
                </span>
                <h2 className="mt-4 font-display text-[40px] font-medium leading-[1.04] tracking-[-1.2px] text-ink sm:text-[56px] sm:leading-[58px]">
                  Two moods, one language.
                </h2>
                <p className="mt-4 text-[18px] leading-[28px] text-ink-muted sm:text-[20px]">
                  Luminora Light and Luminora Dark share the exact same semantic token mapping —
                  switch with the time of day without breaking flow.
                </p>
              </div>
              <Link
                to="/comparisons"
                className="sketch-pill inline-flex h-[47px] shrink-0 items-center gap-2 self-start rounded-[24px] px-6 text-[16px] font-semibold md:self-end"
              >
                Compare modes
              </Link>
            </div>
          </Reveal>

          {/* Bento Row 2 */}
          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <article className="sketch-bento-midnight flex h-full min-h-[300px] flex-col justify-end overflow-hidden px-8 pb-8 pt-10">
                <div className="mb-auto rounded-xl border border-white/10 bg-white/5 p-4 font-mono text-[12.5px] leading-6 text-white/80">
                  <span className="text-[#9ecad6]">const</span> mode ={" "}
                  <span className="text-[#f5cbcb]">&quot;Luminora Dark&quot;</span>;
                </div>
                <div className="mt-8">
                  <h3 className="text-[22px] font-semibold leading-6 text-white">
                    Luminous night mode
                  </h3>
                  <p className="mt-2 text-[16px] leading-6 text-white/75">
                    Deep indigo-slate surfaces that keep syntax crisp in dim rooms.
                  </p>
                </div>
              </article>
            </Reveal>

            <Reveal delay={80} className="lg:col-span-7">
              <article className="sketch-bento flex h-full flex-col justify-between overflow-hidden px-8 pt-8">
                <div>
                  <h3 className="text-[22px] font-semibold leading-6 text-ink">
                    Muscle memory intact
                  </h3>
                  <p className="mt-2 max-w-lg text-[16px] leading-6 text-ink-muted">
                    Keywords, strings, functions, and comments keep their visual hierarchy whether
                    you&apos;re in bright daylight or late-night focus.
                  </p>
                </div>
                <div className="mt-8 grid grid-cols-2 gap-3 rounded-t-[16px] border border-b-0 border-hairline bg-canvas-soft p-5">
                  <div className="rounded-xl bg-surface p-4 shadow-xs">
                    <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-ink-muted">
                      Daylight
                    </p>
                    <p className="mt-1 font-display text-[20px] font-medium text-ink">
                      Luminora Light
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#141d33] p-4 text-white">
                    <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-white/60">
                      Nighttime
                    </p>
                    <p className="mt-1 font-display text-[20px] font-medium text-white">
                      Luminora Dark
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* CHAPTER 3: ACCESSIBILITY (Sky Capsule) */}
      <section className="bg-canvas py-20 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
              <div className="max-w-[620px]">
                <span
                  className="inline-flex h-[29px] items-center rounded-full px-3 text-[12px] font-semibold uppercase tracking-[0.06em] text-black/65"
                  style={{
                    background: "linear-gradient(90deg, #dceefe 0%, #c4e1fc 100%)",
                  }}
                >
                  Accessibility
                </span>
                <h2 className="mt-4 font-display text-[40px] font-medium leading-[1.04] tracking-[-1.2px] text-ink sm:text-[56px] sm:leading-[58px]">
                  Designed for long sessions.
                </h2>
                <p className="mt-4 text-[18px] leading-[28px] text-ink-muted sm:text-[20px]">
                  Free to install, zero setup rituals, and thoughtfully balanced contrast for
                  comfortable reading hour after hour.
                </p>
              </div>
              <Link
                to="/guides"
                className="sketch-pill inline-flex h-[47px] shrink-0 items-center gap-2 self-start rounded-[24px] px-6 text-[16px] font-semibold md:self-end"
              >
                Read the guide
              </Link>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                title: "Accessible contrast",
                text: "Token colors are chosen to keep text legible and distinct without harsh saturation.",
              },
              {
                title: "Lightweight install",
                text: "Install directly from the Visual Studio Code Marketplace in seconds — no extra plugins required.",
              },
              {
                title: "Honest by design",
                text: "Built around clarity and calm craft, with zero gimmicks or visual clutter.",
              },
            ].map((card, idx) => (
              <Reveal key={card.title} delay={idx * 70}>
                <article className="sketch-bento h-full p-8">
                  <h3 className="text-[22px] font-semibold leading-6 text-ink">{card.title}</h3>
                  <p className="mt-3 text-[16px] leading-6 text-ink-muted">{card.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CLOSING CTA: Rounded app tile + Newsreader 56px + Sunset Halo */}
      <section className="bg-canvas pb-28 pt-16 text-center">
        <div className="mx-auto max-w-[720px] px-6 sm:px-8">
          <Reveal>
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-[22px] bg-surface p-3 shadow-[0_8px_24px_rgba(0,0,0,0.08)]">
              <img
                src="/icon.png"
                alt="Luminora icon"
                width={56}
                height={56}
                className="h-14 w-14 rounded-xl"
              />
            </div>
            <h2 className="mt-8 font-display text-[40px] font-medium leading-[1.05] tracking-[-1.2px] text-ink sm:text-[56px] sm:leading-[56px]">
              Your editor deserves a little Luminora.
            </h2>
            <p className="mt-5 text-[18px] leading-[28px] text-ink-muted sm:text-[20px]">
              Install Luminora for free on Visual Studio Code and bring calm consistency to every
              file you open.
            </p>
            <div className="mt-9 flex justify-center">
              <span className="sketch-halo-sunset">
                <Link
                  to="/pricing"
                  className="sketch-pill inline-flex h-[47px] items-center gap-2 rounded-[24px] px-7 text-[16px] font-semibold"
                >
                  Get started for free
                </Link>
              </span>
            </div>
            <p className="mt-8 text-[15px] leading-6 text-ink-muted">
              New to Luminora?{" "}
              <Link to="/comparisons" className="font-medium text-ink underline underline-offset-4">
                Compare it with Catppuccin, Dracula, and more
              </Link>
              , read the{" "}
              <Link to="/guides" className="font-medium text-ink underline underline-offset-4">
                readability and auto-switching guides
              </Link>
              , see{" "}
              <Link to="/use-cases" className="font-medium text-ink underline underline-offset-4">
                where a theme pair fits
              </Link>
              , or start with the{" "}
              <Link to="/faq" className="font-medium text-ink underline underline-offset-4">
                FAQ
              </Link>
              .
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
