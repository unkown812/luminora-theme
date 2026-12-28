import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, Moon, Sun } from "lucide-react";
import { Reveal } from "@/components/site/reveal";
import { siteConfig } from "@/config/siteConfig";

export const Route = createFileRoute("/themes")({
  head: () => {
    const url = `${siteConfig.siteUrl}/themes`;
    return {
      meta: [
        { title: "Themes — Luminora VS Code Themes" },
        {
          name: "description",
          content:
            "Explore Luminora Light and Dark — two VS Code themes with the same syntax color language and calm readability.",
        },
        { property: "og:url", content: url },
        { property: "og:image", content: `${siteConfig.siteUrl}/og-image.png` },
        { name: "twitter:image", content: `${siteConfig.siteUrl}/og-image.png` },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: ThemesPage,
});

const THEMES = [
  {
    name: "Luminora Light",
    badge: "DAYLIGHT",
    icon: Sun,
    darkCard: false,
    description:
      "Airy, warm, and crisp. Crafted for daytime coding, sunlit studios, and anyone who loves a clean paper-like canvas.",
    points: [
      "Soft rose-tinted canvas warmth",
      "Indigo anchors for structural keywords",
      "Calm blue accents for focus",
      "Gentle contrast for long sessions",
    ],
  },
  {
    name: "Luminora Dark",
    badge: "NIGHTTIME",
    icon: Moon,
    darkCard: true,
    description:
      "Deep, calm, and luminous. Built for late-night flow states without harsh neon glare.",
    points: [
      "Rich indigo-slate base",
      "Pastel syntax that glows softly",
      "Identical token meaning as Light",
      "Low fatigue in dim environments",
    ],
  },
] as const;

function ThemesPage() {
  return (
    <div className="bg-canvas pb-24 pt-16 sm:pt-20">
      <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
        <Reveal className="max-w-[720px]">
          <span
            className="inline-flex h-[29px] items-center rounded-full px-3 text-[12px] font-semibold uppercase tracking-[0.06em] text-black/65"
            style={{ background: "linear-gradient(90deg, #b9e8de 0%, #9cdbd0 100%)" }}
          >
            Themes
          </span>
          <h1 className="mt-4 font-display text-[48px] font-medium leading-[1.04] tracking-[-1.5px] text-ink sm:text-[68px] sm:leading-[70px]">
            Two moods, one language.
          </h1>
          <p className="mt-5 text-[18px] leading-[28px] text-ink-muted sm:text-[22px] sm:leading-[32px]">
            Luminora Light and Luminora Dark are designed as a pair. Switch modes whenever your
            environment changes — your syntax colors keep their meaning.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          {THEMES.map((theme, i) => (
            <Reveal key={theme.name} delay={i * 90}>
              <article
                className={`flex h-full flex-col justify-between overflow-hidden rounded-[20px] p-8 sm:p-10 ${
                  theme.darkCard
                    ? "sketch-bento-midnight text-white"
                    : "sketch-bento text-ink shadow-[0_2px_12px_rgba(0,0,0,0.04)]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.06em] ${
                        theme.darkCard ? "bg-white/10 text-white/80" : "bg-canvas text-ink-soft"
                      }`}
                    >
                      <theme.icon size={13} aria-hidden="true" />
                      {theme.badge}
                    </span>
                  </div>

                  <h2 className="mt-6 font-display text-[36px] font-medium leading-[42px] tracking-[-0.5px]">
                    {theme.name}
                  </h2>
                  <p
                    className={`mt-3 text-[16px] leading-[25px] ${
                      theme.darkCard ? "text-white/75" : "text-ink-muted"
                    }`}
                  >
                    {theme.description}
                  </p>

                  <ul className="mt-7 space-y-3">
                    {theme.points.map((pt) => (
                      <li
                        key={pt}
                        className={`flex items-center gap-3 text-[15px] ${
                          theme.darkCard ? "text-white/85" : "text-ink-soft"
                        }`}
                      >
                        <Check
                          size={16}
                          className={theme.darkCard ? "text-[#9ecad6]" : "text-ink"}
                          aria-hidden="true"
                        />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Mini Code Sample */}
                <div
                  className={`mt-8 rounded-[14px] border p-5 font-mono text-[13px] leading-6 ${
                    theme.darkCard
                      ? "border-white/10 bg-[#0d1323] text-white/85"
                      : "border-hairline bg-canvas-soft text-ink"
                  }`}
                >
                  <div>
                    <span className={theme.darkCard ? "text-[#9ecad6]" : "text-[#587498]"}>
                      const
                    </span>{" "}
                    theme ={" "}
                    <span className={theme.darkCard ? "text-[#f5cbcb]" : "text-[#b05b6d]"}>
                      &quot;{theme.name}&quot;
                    </span>
                    ;
                  </div>
                  <div className={theme.darkCard ? "text-white/45" : "text-ink-muted"}>
                    {"// Consistent syntax roles across modes"}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={160} className="mt-14 flex justify-center">
          <Link
            to="/pricing"
            className="sketch-pill inline-flex h-[47px] items-center gap-2 rounded-[24px] px-7 text-[16px] font-semibold"
          >
            Install Luminora for free <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </div>
  );
}
