import { Sparkles } from "lucide-react";
import { Link } from "@tanstack/react-router";

/** Persistent call-to-action that keeps the primary conversion close at hand. */
export function StickyCTA() {
  return (
    <Link
      to="/pricing"
      className="fixed bottom-6 left-6 z-50 inline-flex items-center gap-2 rounded-full border border-lum-blue/40 bg-background/85 px-4 py-3 text-sm font-medium text-foreground shadow-lg backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-lum-indigo/50 hover:shadow-xl"
      aria-label="Get started with Luminora"
    >
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-lum-blue/25 text-lum-indigo">
        <Sparkles size={14} />
      </span>
      <span className="hidden sm:inline">Get Started</span>
    </Link>
  );
}
