import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  avatar: string;
}

/** Simple accessible testimonial carousel/slider. */
export function TestimonialCarousel({ items }: { items: Testimonial[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(() => setIndex((i) => (i + 1) % items.length), [items.length]);
  const prev = useCallback(
    () => setIndex((i) => (i - 1 + items.length) % items.length),
    [items.length],
  );

  useEffect(() => {
    if (paused || items.length < 2) return;
    const id = window.setInterval(next, 5000);
    return () => window.clearInterval(id);
  }, [paused, next, items.length]);

  const item = items[index];
  if (!item) return null;

  return (
    <div
      className="relative mx-auto max-w-4xl"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Testimonials"
    >
      <div className="overflow-hidden rounded-[2rem] border border-border/60 bg-card/80 p-8 shadow-sm backdrop-blur-sm sm:p-12">
        <Quote className="mb-6 h-10 w-10 text-lum-blue" aria-hidden="true" />
        <blockquote className="font-display text-2xl leading-relaxed text-foreground sm:text-3xl">
          “{item.quote}”
        </blockquote>
        <div className="mt-8 flex items-center gap-4">
          <img
            src={item.avatar}
            alt=""
            className="h-14 w-14 rounded-full object-cover"
            loading="lazy"
          />
          <div>
            <p className="font-semibold text-foreground">{item.name}</p>
            <p className="text-sm text-muted-foreground">{item.role}</p>
          </div>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={prev}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-background/80 transition hover:bg-accent"
          aria-label="Previous testimonial"
        >
          <ChevronLeft size={18} />
        </button>
        <div className="flex gap-2" aria-label="Slide navigation">
          {items.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIndex(i)}
              className={`h-2.5 rounded-full transition-all ${i === index ? "w-8 bg-lum-indigo" : "w-2.5 bg-lum-blue/40 hover:bg-lum-blue/70"}`}
              aria-label={`Go to testimonial ${i + 1}`}
              aria-current={i === index}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={next}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-background/80 transition hover:bg-accent"
          aria-label="Next testimonial"
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}
