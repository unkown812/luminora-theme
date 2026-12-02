import { useRouterState } from "@tanstack/react-router";
import { type ReactNode, useEffect } from "react";
import { Navbar } from "./navbar";
import { Footer } from "./footer";
import { Preloader } from "./preloader";
import { CustomCursor } from "./custom-cursor";
import { BackToTop } from "./back-to-top";
import { StickyCTA } from "./sticky-cta";
import { useScrollReveal } from "./reveal";

/** Shared site chrome: nav, footer, global UI effects, and route-change reveal. */
export function SiteLayout({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  useScrollReveal(pathname);

  // Ensure new pages start at top unless hash navigation is used.
  useEffect(() => {
    if (!window.location.hash) window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Preloader />
      <CustomCursor />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[130] focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main-content" className="pt-20">
        {children}
      </main>
      <Footer />
      <StickyCTA />
      <BackToTop />
    </div>
  );
}
