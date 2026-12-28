import { Link, useRouterState } from "@tanstack/react-router";
import { Download, Menu, X } from "lucide-react";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { useFocusTrap } from "@/hooks/use-focus-trap";
import { siteConfig } from "@/config/siteConfig";
import {
  LiquidGlassFilter,
  LiquidGlassLayers,
  LiquidRefractor,
  useBackdropRefractionSupport,
  useDisplacementMap,
} from "./liquid-glass";

const NAV_LINKS = [
  { to: "/features", label: "Features" },
  { to: "/themes", label: "Themes" },
  { to: "/comparisons", label: "Compare" },
  { to: "/about", label: "About" },
] as const;

type NavTarget = (typeof NAV_LINKS)[number]["to"];

/** Layout effect on the client, plain effect during SSR (avoids warnings). */
const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  /** Desktop link the sliding indicator rests on: hovered/focused, else active route. */
  const [hovered, setHovered] = useState<NavTarget | null>(null);
  const [pill, setPill] = useState<{ x: number; w: number; visible: boolean }>({
    x: 0,
    w: 0,
    visible: false,
  });

  const headerRef = useRef<HTMLElement>(null);
  const capsuleRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);
  const pointerFrame = useRef(0);

  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const closeMenu = useCallback(() => setOpen(false), []);
  useFocusTrap(headerRef, open, closeMenu);

  const isPricing = pathname === "/pricing";
  const activeTarget = (NAV_LINKS.find((link) => link.to === pathname)?.to ??
    null) as NavTarget | null;
  const pillTarget = hovered ?? activeTarget;

  // Real backdrop refraction where supported; frosted glass elsewhere.
  const refractionSupported = useBackdropRefractionSupport();
  const navMap = useDisplacementMap(capsuleRef, "pill");
  const panelMap = useDisplacementMap(panelRef, 28, open);
  const navRefracts = refractionSupported && Boolean(navMap?.url);
  const panelRefracts = refractionSupported && Boolean(panelMap?.url);

  // Scroll state, rAF-throttled so it never runs per scroll event.
  useEffect(() => {
    let frame = 0;
    const update = () => setScrolled(window.scrollY > 12);
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    setOpen(false);
    setHovered(null);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Measure the pill target inside the (relatively positioned) link cluster.
  const measurePill = useCallback(() => {
    const container = linksRef.current;
    if (!container || !pillTarget) {
      setPill((prev) => (prev.visible ? { ...prev, visible: false } : prev));
      return;
    }
    const target = container.querySelector<HTMLElement>(`[data-nav-to="${pillTarget}"]`);
    if (!target) {
      setPill((prev) => (prev.visible ? { ...prev, visible: false } : prev));
      return;
    }
    setPill({ x: target.offsetLeft, w: target.offsetWidth, visible: true });
  }, [pillTarget]);

  useIsomorphicLayoutEffect(measurePill, [measurePill]);

  useEffect(() => {
    const container = linksRef.current;
    if (!container) return;
    const observer = new ResizeObserver(measurePill);
    observer.observe(container);
    window.addEventListener("resize", measurePill);
    document.fonts?.ready.then(measurePill).catch(() => undefined);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measurePill);
    };
  }, [measurePill]);

  // Pointer-responsive specular: writes CSS vars only (no React re-render),
  // rAF-throttled, fine pointers only, off under reduced motion.
  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const el = capsuleRef.current;
    if (!el || event.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const { clientX: x, clientY: y } = event;
    cancelAnimationFrame(pointerFrame.current);
    pointerFrame.current = requestAnimationFrame(() => {
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      el.style.setProperty("--lg-mx", `${(((x - rect.left) / rect.width) * 100).toFixed(2)}%`);
      el.style.setProperty("--lg-my", `${(((y - rect.top) / rect.height) * 100).toFixed(2)}%`);
      el.style.setProperty("--lg-spec-opacity", "1");
    });
  };

  const handlePointerLeave = () => {
    cancelAnimationFrame(pointerFrame.current);
    capsuleRef.current?.style.setProperty("--lg-spec-opacity", "0");
  };

  useEffect(() => () => cancelAnimationFrame(pointerFrame.current), []);

  const pillStyle = {
    "--pill-x": `${pill.x}px`,
    "--pill-w": `${pill.w}px`,
    "--pill-opacity": pill.visible ? 1 : 0,
  } as CSSProperties;

  return (
    <header
      ref={headerRef}
      data-scrolled={scrolled}
      data-pricing={isPricing}
      className="pointer-events-none fixed inset-x-0 top-0 z-50 flex flex-col items-center px-3 pt-3 sm:px-6 sm:pt-4"
    >
      {/* SVG refraction filters (displacement maps generated per element) */}
      <svg aria-hidden="true" focusable="false" className="absolute h-0 w-0">
        <defs>
          <LiquidGlassFilter id="liquid-glass-nav" map={navMap} />
          <LiquidGlassFilter id="liquid-glass-panel" map={panelMap} />
        </defs>
      </svg>

      {/* Floating liquid-glass capsule */}
      <div
        ref={capsuleRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="liquid-glass pointer-events-auto flex h-14 w-full max-w-[1240px] items-center sm:h-16"
      >
        <LiquidRefractor filterId="liquid-glass-nav" refract={navRefracts} dense={scrolled} />
        <LiquidGlassLayers />

        <nav
          aria-label="Primary"
          className="relative z-10 flex w-full items-center justify-between gap-3 pl-3 pr-1.5 sm:pl-4 sm:pr-2"
        >
          <Link
            to="/"
            className="group inline-flex shrink-0 items-center gap-2.5 rounded-full py-1.5 pl-1.5 pr-2"
            aria-label="Luminora home"
          >
            <img
              src="/icon.png"
              alt=""
              aria-hidden="true"
              width={30}
              height={30}
              className="h-7 w-7 rounded-lg transition-transform duration-200 group-hover:scale-105"
            />
            <span className="font-display text-xl font-medium tracking-[-0.02em] text-ink">
              Luminora
            </span>
          </Link>

          {/* Desktop links: sliding glass indicator rests on the active route,
              follows hover/focus. */}
          <div
            ref={linksRef}
            onMouseLeave={() => setHovered(null)}
            className="absolute left-1/2 hidden -translate-x-1/2 items-center lg:flex"
          >
            <span aria-hidden="true" className="liquid-nav-pill" style={pillStyle} />
            {NAV_LINKS.map((link) => {
              const active = pathname === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  data-nav-to={link.to}
                  aria-current={active ? "page" : undefined}
                  onMouseEnter={() => setHovered(link.to)}
                  onFocus={() => setHovered(link.to)}
                  onBlur={() => setHovered(null)}
                  className={`relative z-10 inline-flex items-center rounded-full px-4 py-2 text-[15px] font-semibold leading-5 transition-colors duration-200 ${
                    active ? "text-ink" : "text-ink-soft hover:text-ink"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          <div className="flex shrink-0 items-center gap-2 sm:gap-4">
            <a
              href={siteConfig.links.marketplace}
              target="_blank"
              rel="noreferrer noopener"
              className="hidden rounded-full px-2 py-1.5 text-[15px] font-medium text-ink-soft transition-colors hover:text-ink md:inline-flex"
            >
              Marketplace
            </a>
            <Link
              to="/pricing"
              aria-current={isPricing ? "page" : undefined}
              className="sketch-pill hidden h-10 items-center gap-2 rounded-full pl-5 pr-4 text-[15px] font-semibold sm:h-11 md:inline-flex"
            >
              <span>Get started</span>
              <Download size={16} strokeWidth={2.2} aria-hidden="true" />
            </Link>
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/50 bg-white/35 text-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-sm transition hover:bg-white/55 dark:border-white/15 dark:bg-white/10 dark:hover:bg-white/20 lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-nav"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile menu: matching glass panel under the capsule */}
      {open && (
        <div
          id="mobile-nav"
          ref={panelRef}
          className="liquid-glass liquid-glass--panel liquid-glass-panel pointer-events-auto mt-2 w-full max-w-[1240px] lg:hidden"
        >
          <LiquidRefractor filterId="liquid-glass-panel" refract={panelRefracts} dense />
          <LiquidGlassLayers />
          <div className="relative z-10 flex flex-col gap-1 p-3">
            {[...NAV_LINKS, { to: "/contact" as const, label: "Contact" }].map((link) => {
              const active = pathname === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-full px-4 py-3 text-[16px] font-semibold transition-colors ${
                    active
                      ? "bg-white/55 text-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] dark:bg-white/15"
                      : "text-ink-soft hover:bg-white/40 hover:text-ink dark:hover:bg-white/10"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              to="/pricing"
              aria-current={isPricing ? "page" : undefined}
              className="sketch-pill mt-2 inline-flex h-[47px] items-center justify-center gap-2 rounded-full px-6 text-[16px] font-semibold"
            >
              Get started
              <Download size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
