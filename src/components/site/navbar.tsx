import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useFocusTrap } from "@/hooks/use-focus-trap";
import { useTheme } from "./theme";

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/features", label: "Features" },
  { to: "/themes", label: "Themes" },
  { to: "/comparisons", label: "Compare" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

/** Fixed top navigation with responsive mobile menu and theme toggle. */
export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const { theme, toggleTheme, mounted } = useTheme();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const closeMenu = useCallback(() => setOpen(false), []);
  useFocusTrap(headerRef, open, closeMenu);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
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
      className={`fixed inset-x-0 top-0 z-[60] transition-all duration-300 ${
        scrolled ? "lum-glass border-b border-border/60 shadow-sm" : "bg-transparent"
      }`}
    >
      <nav
        className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
        aria-label="Primary"
      >
        <Link to="/" className="group inline-flex items-center gap-2.5" aria-label="Luminora home">
          <img
            src="/icon.png"
            alt=""
            aria-hidden="true"
            width={40}
            height={40}
            className="h-10 w-10 transition-transform duration-300 group-hover:scale-105"
          />
          <span className="font-display text-2xl font-semibold tracking-tight text-foreground">
            Luminora
          </span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-lum-blue/20 text-foreground"
                    : "text-muted-foreground hover:bg-accent/60 hover:text-foreground"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          {/* <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border/70 bg-background/60 text-foreground transition hover:bg-accent"
            aria-label={
              mounted && theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
          >
            {mounted && theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button> */}
          <Link
            to="/pricing"
            className="hidden rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition hover:scale-[1.02] md:inline-flex"
          >
            Get Started
          </Link>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border/70 bg-background/60 text-foreground transition hover:bg-accent lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-nav"
        className={`lum-glass border-t border-border/50 lg:hidden ${open ? "block" : "hidden"}`}
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`rounded-2xl px-4 py-3 text-sm font-medium transition-colors ${
                  active
                    ? "bg-lum-blue/20 text-foreground"
                    : "text-muted-foreground hover:bg-accent/60"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            to="/pricing"
            className="mt-2 inline-flex items-center justify-center rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground"
          >
            Get Started
          </Link>
        </div>
      </div>
    </header>
  );
}
