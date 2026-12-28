import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, Moon, Sun } from "lucide-react";
import { Reveal } from "@/components/site/reveal";
import { siteConfig } from "@/config/siteConfig";

export const Route = createFileRoute("/themes")({
  head: () => {
    const url = `${siteConfig.siteUrl}/themes`;
    return {
      meta: [
        {
          title:
            "Luminora Light & Dark — a Consistent, Pastel VS Code Theme Pair (Free on Marketplace)",
        },
        {
          name: "description",
          content:
            "Explore Luminora Light for bright rooms and Luminora Dark for night coding — two pastel VS Code themes that share one syntax color language, plus the published Luminora palette.",
        },
        {
          property: "og:title",
          content: "Luminora Light & Dark — One Consistent VS Code Theme Pair",
        },
        {
          property: "og:description",
          content:
            "Two moods, one syntax language. Light for bright rooms, Dark for night — same token meaning in both.",
        },
        { property: "og:url", content: url },
        { property: "og:image", content: `${siteConfig.siteUrl}/og-image.png` },
        { name: "twitter:title", content: "Luminora Light & Dark — Consistent VS Code Theme Pair" },
        {
          name: "twitter:description",
          content:
            "A pastel Light/Dark VS Code theme pair with one shared syntax color language, free on the Marketplace.",
        },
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

        <Reveal className="mt-14">
          <article className="rounded-[20px] border border-hairline bg-canvas-soft p-8 sm:p-10">
            <h2 className="font-display text-[32px] font-medium leading-[38px] tracking-[-0.5px] text-ink">
              The Luminora palette, as published
            </h2>
            <p className="mt-3 max-w-3xl text-[15px] leading-6 text-ink-muted">
              Five named colors carry the whole pair. Cream is the Light editor background and the
              Dark foreground text; Deep Purple reverses those roles — one reason the syntax
              language stays recognizable when you switch. From these published values, that main
              editor pair computes to about 4.9:1 contrast (WCAG formula), above the 4.5:1 AA
              minimum for normal text. Shipped syntax tokens use adjusted variants of these colors,
              so judge the installed theme in your own lighting. Our{" "}
              <Link to="/guides" className="font-medium text-ink underline underline-offset-4">
                readability guide
              </Link>{" "}
              shows how to check comments-first.
            </p>
            <div className="mt-8 overflow-x-auto">
              <table className="w-full min-w-[640px] text-left text-sm">
                <caption className="sr-only">
                  Luminora palette colors and their roles in Light and Dark modes
                </caption>
                <thead>
                  <tr className="border-b border-hairline text-ink">
                    <th className="px-3 py-3 font-semibold">Color</th>
                    <th className="px-3 py-3 font-semibold">Hex</th>
                    <th className="px-3 py-3 font-semibold">In Luminora Light</th>
                    <th className="px-3 py-3 font-semibold">In Luminora Dark</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    {
                      name: "Periwinkle",
                      hex: "#A2B4EB",
                      light: "Comments, accents",
                      dark: "Keywords, comments, accents",
                    },
                    {
                      name: "Aqua",
                      hex: "#B1E3E0",
                      light: "Strings (adjusted)",
                      dark: "Strings, numbers",
                    },
                    {
                      name: "Cream",
                      hex: "#F5ECCB",
                      light: "Editor background",
                      dark: "Foreground text",
                    },
                    {
                      name: "Rose",
                      hex: "#B564B4",
                      light: "Status bar, badges",
                      dark: "Status bar, badges",
                    },
                    {
                      name: "Deep Purple",
                      hex: "#844EA6",
                      light: "Foreground text",
                      dark: "Editor background",
                    },
                  ].map((row) => (
                    <tr key={row.name} className="border-b border-hairline last:border-0">
                      <th scope="row" className="px-3 py-3 font-medium text-ink">
                        <span className="inline-flex items-center gap-2.5">
                          <span
                            aria-hidden="true"
                            className="inline-block h-4 w-4 rounded-full border border-hairline"
                            style={{ backgroundColor: row.hex }}
                          />
                          {row.name}
                        </span>
                      </th>
                      <td className="px-3 py-3 font-mono text-xs text-ink-muted">{row.hex}</td>
                      <td className="px-3 py-3 text-ink-muted">{row.light}</td>
                      <td className="px-3 py-3 text-ink-muted">{row.dark}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-5 text-[15px] leading-6 text-ink-muted">
              Palette values as published on the VS Code Marketplace listing for Luminora. Switch
              modes with your OS color scheme using VS Code’s{" "}
              <code className="font-mono text-[0.9em]">window.autoDetectColorScheme</code> setting —
              see the Use Cases page.
            </p>
          </article>
        </Reveal>

        <Reveal delay={160} className="mt-14 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/pricing"
            className="sketch-pill inline-flex h-[47px] items-center gap-2 rounded-[24px] px-7 text-[16px] font-semibold"
          >
            Install Luminora for free <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <Link
            to="/comparisons"
            className="inline-flex h-[47px] items-center rounded-[24px] border border-hairline px-7 text-[16px] font-semibold text-ink transition hover:bg-accent"
          >
            Compare with other themes
          </Link>
          <Link
            to="/faq"
            className="inline-flex h-[47px] items-center rounded-[24px] border border-hairline px-7 text-[16px] font-semibold text-ink transition hover:bg-accent"
          >
            Read the FAQ
          </Link>
        </Reveal>
      </div>
    </div>
  );
}
