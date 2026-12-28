import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { siteConfig } from "@/config/siteConfig";

export const Route = createFileRoute("/gallery")({
  head: () => {
    const url = `${siteConfig.siteUrl}/gallery`;
    return {
      meta: [
        {
          title: "Luminora Gallery — Illustrated Pastel Light & Dark VS Code Theme Moods",
        },
        {
          name: "description",
          content:
            "Illustrated glimpses of the Luminora mood: calm pastel Light and Dark editor workspaces, shared syntax language, and low visual noise.",
        },
        {
          property: "og:title",
          content: "Luminora Gallery — Calm Pastel Light & Dark Moods (Illustrated)",
        },
        {
          property: "og:description",
          content:
            "Illustrated Luminora workspace moods: airy Light surfaces and a quieter Dark editor.",
        },
        { property: "og:url", content: url },
        { property: "og:image", content: `${siteConfig.siteUrl}/og-image.png` },
        { name: "twitter:title", content: "Luminora Gallery — Pastel VS Code Theme Moods" },
        {
          name: "twitter:description",
          content: "Illustrated Light/Dark workspace moods behind the Luminora VS Code theme pair.",
        },
        { name: "twitter:image", content: `${siteConfig.siteUrl}/og-image.png` },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: GalleryPage,
});

type GalleryItem = {
  caption: string;
  tall?: boolean;
  variant: number;
};

const ITEMS: GalleryItem[] = [
  { caption: "Calm focus, day or night.", tall: true, variant: 1 },
  { caption: "Clarity in the details.", variant: 2 },
  { caption: "A quieter dark workspace.", variant: 3 },
  { caption: "A workspace with breathing room.", tall: true, variant: 4 },
  { caption: "Comfort for long sessions.", variant: 5 },
  { caption: "Minimal desk, maximal clarity.", variant: 6 },
  { caption: "Ambient light, ambient palette.", tall: true, variant: 7 },
  { caption: "Readable at every glance.", variant: 8 },
  { caption: "Blue tones, easy eyes.", variant: 9 },
];

function EditorIllustration({ variant, tall }: { variant: number; tall?: boolean }) {
  const h = tall ? 380 : 250;
  const dark = variant % 2 === 0;
  const bg = dark ? "oklch(0.26 0.03 255)" : "oklch(0.995 0.006 20)";
  const text = dark ? "oklch(0.96 0.015 20 / 35%)" : "oklch(0.5 0.035 255 / 30%)";
  const accentA = "oklch(0.81 0.045 215)";
  const accentB = "oklch(0.63 0.055 258)";
  const accentC = "oklch(0.88 0.045 18)";
  const xOffset = (variant % 3) * 12;
  return (
    <svg
      viewBox={`0 0 400 ${h}`}
      className="h-full w-full"
      aria-hidden="true"
      focusable="false"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={`g-bg-${variant}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={dark ? "oklch(0.28 0.04 255)" : "oklch(0.955 0.025 18)"} />
          <stop offset="50%" stopColor={dark ? "oklch(0.32 0.035 258)" : "oklch(0.93 0.03 215)"} />
          <stop offset="100%" stopColor={dark ? "oklch(0.25 0.03 230)" : "oklch(0.91 0.04 18)"} />
        </linearGradient>
      </defs>
      <rect width="400" height={h} fill={`url(#g-bg-${variant})`} />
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
        height="36"
        rx="16"
        fill={dark ? "oklch(0.32 0.035 255)" : "oklch(0.93 0.03 215)"}
        opacity="0.6"
      />
      <circle cx="48" cy="42" r="4.5" fill={accentB} opacity="0.75" />
      <circle cx="64" cy="42" r="4.5" fill={accentA} opacity="0.75" />
      <circle cx="80" cy="42" r="4.5" fill={accentC} opacity="0.75" />
      <rect x={44 + xOffset} y="80" width="110" height="8" rx="4" fill={accentB} opacity="0.65" />
      <rect x="44" y="102" width="280" height="6" rx="3" fill={text} />
      <rect x="44" y="120" width="230" height="6" rx="3" fill={text} />
      <rect x="44" y="146" width="84" height="8" rx="4" fill={accentA} opacity="0.75" />
      <rect x="138" y="147" width="190" height="6" rx="3" fill={text} />
      <rect x="44" y="172" width="210" height="6" rx="3" fill={text} />
      <rect x="44" y="190" width="160" height="6" rx="3" fill={text} />
      {tall && (
        <>
          <rect x="44" y="216" width="130" height="8" rx="4" fill={accentC} opacity="0.65" />
          <rect x="44" y="238" width="260" height="6" rx="3" fill={text} />
          <rect x="44" y="256" width="200" height="6" rx="3" fill={text} />
          <rect x="44" y="282" width="170" height="6" rx="3" fill={text} />
        </>
      )}
      <rect
        x="280"
        y={h - 90}
        width="76"
        height="46"
        rx="10"
        fill={dark ? "oklch(0.32 0.035 255 / 60%)" : "oklch(0.93 0.03 215 / 60%)"}
      />
      <rect x="292" y={h - 76} width="28" height="4" rx="2" fill={accentA} opacity="0.8" />
      <rect x="292" y={h - 66} width="52" height="4" rx="2" fill={text} />
    </svg>
  );
}

function GalleryPage() {
  return (
    <div className="pb-20 sm:pb-28">
      <section className="lum-gradient-soft py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
            title="Moments in Luminora"
            description="Illustrated glimpses of the calm, colorful mood behind the theme."
          />
          <div className="masonry mt-14">
            {ITEMS.map((item, i) => (
              <Reveal key={item.caption} delay={i * 50} className="masonry-item">
                <div className="group overflow-hidden rounded-[1.5rem] border border-border/50 bg-card text-left shadow-sm">
                  <div className="w-full overflow-hidden" style={{ height: item.tall ? 380 : 250 }}>
                    <EditorIllustration variant={item.variant} tall={item.tall ?? false} />
                  </div>
                  <div className="px-4 py-3">
                    <p className="text-sm text-muted-foreground">{item.caption}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10 text-center">
            <p className="text-sm leading-relaxed text-muted-foreground">
              These are illustrated moods, not screenshots. Explore the{" "}
              <Link
                to="/themes"
                className="font-medium text-lum-indigo underline decoration-lum-blue/50 underline-offset-4 dark:text-lum-blue"
              >
                Light and Dark themes
              </Link>{" "}
              and the published{" "}
              <Link
                to="/comparisons"
                className="font-medium text-lum-indigo underline decoration-lum-blue/50 underline-offset-4 dark:text-lum-blue"
              >
                theme comparison
              </Link>
              , then{" "}
              <Link
                to="/pricing"
                className="font-medium text-lum-indigo underline decoration-lum-blue/50 underline-offset-4 dark:text-lum-blue"
              >
                install Luminora free
              </Link>
              .
            </p>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
