import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { Lightbox, type LightboxImage } from "@/components/site/lightbox";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — Luminora VS Code Themes" },
      {
        name: "description",
        content:
          "Explore Luminora theme screenshots, color moods, and workspace inspiration in a visual gallery.",
      },
    ],
  }),
  component: GalleryPage,
});

const IMAGES: (LightboxImage & { tall?: boolean })[] = [
  {
    src: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=1200&h=1500&fit=crop",
    alt: "Laptop displaying code in a warm workspace",
    caption: "Calm focus, day or night.",
    tall: true,
  },
  {
    src: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&h=800&fit=crop",
    alt: "Close-up of colorful syntax highlighting",
    caption: "Syntax that speaks clearly.",
  },
  {
    src: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=1200&h=900&fit=crop",
    alt: "Code editor screen with dark theme",
    caption: "Dark mode, soft contrast.",
  },
  {
    src: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=1200&h=1400&fit=crop",
    alt: "Programming setup with code on monitor",
    caption: "A workspace with breathing room.",
    tall: true,
  },
  {
    src: "https://images.unsplash.com/photo-1607799279861-4dd421887fb3?w=1200&h=800&fit=crop",
    alt: "Developer working with code on screen",
    caption: "Color you can live in.",
  },
  {
    src: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&h=900&fit=crop",
    alt: "Clean desk with laptop and code",
    caption: "Minimal desk, maximal clarity.",
  },
  {
    src: "https://images.unsplash.com/photo-1618477247222-acbdb0e159b3?w=1200&h=1400&fit=crop",
    alt: "Developer workspace with ambient lighting",
    caption: "Ambient light, ambient palette.",
    tall: true,
  },
  {
    src: "https://images.unsplash.com/photo-1484417894907-623942c8ee29?w=1200&h=800&fit=crop",
    alt: "Monitor showing source code",
    caption: "Readable at every glance.",
  },
  {
    src: "https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=1200&h=900&fit=crop",
    alt: "Code on screen with blue tones",
    caption: "Blue tones, easy eyes.",
  },
];

function GalleryPage() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <div className="pb-20 sm:pb-28">
      <section className="lum-gradient-soft py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Gallery"
            title="Moments in Luminora"
            description="A visual peek at the moods, workspaces, and color stories behind the theme. Click any image to view it up close."
          />
          <div className="masonry mt-14">
            {IMAGES.map((img, i) => (
              <Reveal key={img.src} delay={i * 50} className="masonry-item">
                <button
                  type="button"
                  onClick={() => setLightboxIndex(i)}
                  className="group block w-full overflow-hidden rounded-[1.5rem] border border-border/50 bg-card text-left shadow-sm"
                  aria-label={`Open image: ${img.alt}`}
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    loading="lazy"
                    className="w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                    style={{ height: img.tall ? 380 : 250 }}
                  />
                  <div className="px-4 py-3">
                    <p className="text-sm text-muted-foreground">{img.caption}</p>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {lightboxIndex !== null && (
        <Lightbox
          images={IMAGES}
          index={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onIndexChange={setLightboxIndex}
        />
      )}
    </div>
  );
}
