import { useRouterState } from "@tanstack/react-router";
import { type ReactNode } from "react";
import { Navbar } from "./navbar";
import { Footer } from "./footer";
import { BackToTop } from "./back-to-top";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

/** Shared site chrome: nav, footer, and route-change reveal. */
export function SiteLayout({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  useScrollReveal(pathname);

  // Scroll position is owned by the router (scrollRestoration: true in
  // src/router.tsx): new navigations go to top, back/forward restore.
  // A manual scroll-to-top here would break back-button restoration.

  const isPricing = pathname === "/pricing";

  return (
    <div className={`min-h-screen text-ink ${isPricing ? "bg-surface" : "bg-canvas"}`}>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[130] focus:rounded-full focus:bg-[#151515] focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main-content" className="pt-20">
        {children}
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
