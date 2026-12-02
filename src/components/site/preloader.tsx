import { useEffect, useState } from "react";

/** Brief loading overlay for a polished first impression. */
export function Preloader() {
  const [visible, setVisible] = useState(true);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const finish = () => {
      setLeaving(true);
      window.setTimeout(() => setVisible(false), 450);
    };
    if (document.readyState === "complete") {
      const t = window.setTimeout(finish, 350);
      return () => window.clearTimeout(t);
    }
    window.addEventListener("load", finish, { once: true });
    const fallback = window.setTimeout(finish, 1800);
    return () => {
      window.removeEventListener("load", finish);
      window.clearTimeout(fallback);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[120] flex items-center justify-center bg-background transition-opacity duration-500 ${
        leaving ? "opacity-0" : "opacity-100"
      }`}
    >
      <div className="flex flex-col items-center gap-5">
        <div className="relative h-16 w-16">
          <div className="absolute inset-0 rounded-full border-2 border-lum-blue/30" />
          <div
            className="absolute inset-0 rounded-full border-2 border-transparent border-t-lum-indigo border-r-lum-blue"
            style={{ animation: "lum-spin 1s linear infinite" }}
          />
          <div
            className="absolute inset-3 rounded-full bg-gradient-to-br from-lum-rose to-lum-blue"
            style={{ animation: "lum-pulse 1.6s ease-in-out infinite" }}
          />
        </div>
        <p className="font-display text-lg tracking-wide text-foreground/80">Luminora</p>
      </div>
    </div>
  );
}
