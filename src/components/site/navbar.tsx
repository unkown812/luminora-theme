import { Link, useRouterState } from "@tanstack/react-router";
import { Download, Menu, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useFocusTrap } from "@/hooks/use-focus-trap";
import { siteConfig } from "@/config/siteConfig";

const NAV_LINKS = [
  { to: "/features", label: "Features" },
  { to: "/themes", label: "Themes" },
  { to: "/comparisons", label: "Compare" },
  { to: "/about", label: "About" },
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const closeMenu = useCallback(() => setOpen(false), []);
  useFocusTrap(headerRef, open, closeMenu);

  const isPricing = pathname === "/pricing";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      ref={headerRef}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
        isPricing
          ? "h-[81px] border-b border-hairline bg-surface/95 backdrop-blur-md"
          : scrolled
            ? "h-20 border-b border-hairline bg-canvas/90 backdrop-blur-md"
            : "h-20 bg-canvas"
      }`}
    >
      <nav
        className="mx-auto flex h-full max-w-[1400px] items-center justify-between px-6 sm:px-8"
        aria-label="Primary"
      >
        <div className="flex items-center gap-10">
          <Link
            to="/"
            className="group inline-flex items-center gap-2.5"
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

          <div className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`text-[16px] font-semibold leading-4 transition-colors ${
                    active ? "text-ink" : "text-ink-soft hover:text-ink"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-5">
          <a
            href={siteConfig.links.marketplace}
            target="_blank"
            rel="noreferrer noopener"
            className="hidden text-[15px] font-medium text-ink-soft transition-colors hover:text-ink md:inline-flex"
          >
            Marketplace
          </a>
          <Link
            to="/pricing"
            className="sketch-pill hidden h-[47px] items-center gap-2.5 rounded-[24px] pl-6 pr-4 text-[16px] font-semibold md:inline-flex"
          >
            <span>Get started</span>
            <Download size={16} strokeWidth={2.2} aria-hidden="true" />
          </Link>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-hairline bg-surface text-ink transition hover:bg-mist lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <div
        id="mobile-nav"
        className={`border-b border-hairline bg-surface px-6 py-5 shadow-lg lg:hidden ${
          open ? "block" : "hidden"
        }`}
      >
        <div className="mx-auto flex max-w-[1400px] flex-col gap-1">
          {[...NAV_LINKS, { to: "/contact" as const, label: "Contact" }].map((link) => {
            const active = pathname === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`rounded-xl px-4 py-3 text-[16px] font-semibold transition-colors ${
                  active ? "bg-canvas text-ink" : "text-ink-soft hover:bg-canvas"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            to="/pricing"
            className="sketch-pill mt-3 inline-flex h-[47px] items-center justify-center gap-2 rounded-[24px] px-6 text-[16px] font-semibold"
          >
            Get started
            <Download size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </header>
  );
}
