import { Link } from "@tanstack/react-router";
import { Github } from "lucide-react";
import { useState, type FormEvent } from "react";
import { siteConfig } from "@/config/siteConfig";

const FOOTER_COLUMNS = {
  Product: [
    { label: "Features", to: "/features" },
    { label: "Themes", to: "/themes" },
    { label: "Compare", to: "/comparisons" },
    { label: "Get started", to: "/pricing" },
  ],
  Resources: [
    { label: "Use cases", to: "/use-cases" },
    { label: "Guides", to: "/guides" },
    { label: "Gallery", to: "/gallery" },
    { label: "FAQ", to: "/faq" },
  ],
  Company: [
    { label: "About", to: "/about" },
    { label: "Contact", to: "/contact" },
  ],
} as const;

/** Sketch-inspired off-white studio footer with newsletter signup and quiet link columns. */
export function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "success" | "submitting">("idle");
  const [message, setMessage] = useState("");

  const onNewsletterSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!valid) {
      setStatus("error");
      setMessage("Please enter a valid email address.");
      return;
    }

    const endpoint = siteConfig.newsletter.endpoint;

    // No backend — open a pre-filled mailto: so the subscription request lands in Jay's inbox
    if (!endpoint) {
      const subject = encodeURIComponent("Newsletter subscription request");
      const body = encodeURIComponent(
        `Hi Jay,\n\nPlease add me to the Luminora newsletter.\n\nEmail: ${email}`,
      );
      window.location.href = `mailto:${siteConfig.contact.email}?subject=${subject}&body=${body}`;
      setStatus("success");
      setMessage("Your email client opened — just hit Send to subscribe.");
      setEmail("");
      return;
    }

    setStatus("submitting");
    setMessage("");
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
        signal: AbortSignal.timeout(10_000),
      });
      if (!res.ok) throw new Error("Newsletter submission failed");
      setStatus("success");
      setMessage("Thanks! Your subscription was submitted.");
      setEmail("");
    } catch {
      setStatus("error");
      setMessage("Subscription could not be submitted. Please try again later.");
    }
  };

  return (
    <footer className="border-t border-hairline bg-canvas-soft text-ink-muted">
      <div className="mx-auto max-w-[1200px] px-6 py-16 sm:px-8 lg:py-20">
        {/* Top Newsletter Row */}
        <div className="flex flex-col justify-between gap-8 border-b border-hairline pb-14 lg:flex-row lg:items-center">
          <div className="max-w-md">
            <h3 className="text-[17px] font-semibold leading-6 text-ink">
              Stay up to date with Luminora
            </h3>
            <p className="mt-1.5 text-[15px] leading-6 text-ink-soft">
              Release notes, syntax refinements, and new editor themes — only when there's something
              worth sharing.
            </p>
          </div>
          <div className="w-full max-w-md">
            <form
              onSubmit={onNewsletterSubmit}
              className="flex flex-col gap-3 sm:flex-row"
              noValidate
            >
              <label htmlFor="footer-email" className="sr-only">
                Email address
              </label>
              <input
                id="footer-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address"
                className="h-12 flex-1 rounded-[16px] border border-hairline bg-field px-3.5 text-[16px] text-ink placeholder:text-ink-muted outline-none transition focus:border-ink"
                autoComplete="email"
              />
              <button
                type="submit"
                disabled={status === "submitting"}
                className="sketch-pill inline-flex h-12 items-center justify-center rounded-[24px] px-6 text-[16px] font-semibold disabled:opacity-60"
              >
                Sign up
              </button>
            </form>
            {status !== "idle" && (
              <p
                role="status"
                aria-live="polite"
                className={`mt-2 text-[13px] ${status === "error" ? "text-destructive" : "text-ink"}`}
              >
                {message}
              </p>
            )}
          </div>
        </div>

        {/* Link Columns */}
        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link to="/" className="inline-flex items-center gap-2.5">
              <img
                src="/icon.png"
                alt=""
                aria-hidden="true"
                width={28}
                height={28}
                className="h-7 w-7 rounded-lg"
              />
              <span className="font-display text-xl font-medium tracking-[-0.02em] text-ink">
                Luminora
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-[15px] leading-6 text-ink-muted">
              A calm, accessibility-minded Visual Studio Code theme pair with one shared syntax
              language across Light and Dark modes.
            </p>
          </div>

          {Object.entries(FOOTER_COLUMNS).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-[15px] font-semibold text-ink">{title}</h4>
              <ul className="mt-4 space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-[15px] leading-6 text-ink-muted transition-colors hover:text-ink"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Copyright */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-hairline pt-8 text-[13px] text-ink-muted sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Luminora Theme. Designed for Visual Studio Code.</p>
          <div className="flex items-center gap-5">
            <a
              href={siteConfig.links.marketplace}
              target="_blank"
              rel="noreferrer noopener"
              className="transition-colors hover:text-ink"
            >
              VS Code Marketplace
            </a>
            {siteConfig.social.github && (
              <a
                href={siteConfig.social.github}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="GitHub"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-ink"
              >
                <Github size={15} />
                <span>GitHub</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
