import { Sparkles } from "lucide-react";
import { Link } from "@tanstack/react-router";

/** Persistent call-to-action that keeps the primary conversion close at hand. */
export function StickyCTA() {
  return (
    <Link
      to="/pricing"
      className="fixed bottom-6 left-6 z-50 inline-flex items-center gap-2 rounded-full border border-lum-blue/40 bg-background/85 px-4 py-3 text-sm font-medium text-foreground shadow-lg backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-lum-indigo/50 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      aria-label="Get started with Luminora"
    >
      <Sparkles size={16} className="text-lum-indigo dark:text-lum-blue" aria-hidden="true" />
      <span className="hidden sm:inline">Get Started</span>
    </Link>
  );
}
