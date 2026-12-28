import { useEffect, useState } from "react";

/**
 * Reports when an element enters the viewport, for scroll-reveal animations.
 *
 * Takes the mounted DOM node (via callback ref) rather than querying the
 * document from a layout effect: a one-shot layout query races the router —
 * on a cold load it can run before the route content mounts and observe
 * nothing, leaving content stuck at opacity 0 until a refresh. Re-running
 * when the node identity changes also covers the node being replaced after
 * mount (e.g. streamed SSR swapped for the hydrated tree).
 */
export function useScrollReveal(el: HTMLElement | null) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!el) return;
    if (
      typeof window === "undefined" ||
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setVisible(true);
      return;
    }
    // Already on screen at mount: reveal now instead of waiting on the
    // observer callback, which can lag a cold first paint.
    const rect = el.getBoundingClientRect();
    if (rect.bottom > 0 && rect.top < window.innerHeight - 40) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [el]);

  return visible;
}
