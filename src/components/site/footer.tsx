import { Link } from "@tanstack/react-router";
import { Github, Mail, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { siteConfig } from "@/config/siteConfig";

const FOOTER_LINKS = {
  Product: [
    { label: "Features", to: "/features" },
    { label: "Themes", to: "/themes" },
    { label: "Comparisons", to: "/comparisons" },
    { label: "Use Cases", to: "/use-cases" },
    { label: "Get Started", to: "/pricing" },
  ],
  Resources: [
    { label: "Guides", to: "/guides" },
    { label: "Gallery", to: "/gallery" },
    { label: "FAQ", to: "/faq" },
    { label: "About", to: "/about" },
    { label: "Contact", to: "/contact" },
  ],
} as const;

/** Footer with newsletter signup, navigation, and configured social/contact links. */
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
    if (!endpoint) {
      setStatus("error");
      setMessage("Newsletter signups aren’t available yet. Please check back soon.");
      return;
    }

    setStatus("submitting");
    setMessage("");
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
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

  const socialLinks = [
    siteConfig.social.github
      ? { label: "GitHub", href: siteConfig.social.github, icon: Github }
      : null,
  ].filter(Boolean) as Array<{ label: string; href: string; icon: typeof Github }>;

  return (
    <footer className="relative border-t border-border/60 bg-gradient-to-b from-background to-lum-rose/20 dark:to-lum-indigo/10">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.2fr_1fr_1fr_1.2fr] lg:px-8">
        <div>
          <Link to="/" className="group inline-flex items-center gap-2.5">
            <img
              src="/icon.png"
              alt=""
              aria-hidden="true"
              width={40}
              height={40}
              className="h-10 w-10 transition-transform duration-300 group-hover:scale-105"
            />
            <span className="font-display text-2xl font-semibold">Luminora</span>
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
            VS Code themes crafted for readability, accessibility, and a calm coding experience.
            Same syntax language, two beautiful moods.
          </p>
          {socialLinks.length > 0 && (
            <div className="mt-6 flex gap-3">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border/70 bg-background/70 text-muted-foreground transition hover:-translate-y-0.5 hover:text-foreground"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          )}
        </div>

        {Object.entries(FOOTER_LINKS).map(([title, links]) => (
          <div key={title}>
            <h3 className="font-display text-lg font-semibold text-foreground">{title}</h3>
            <ul className="mt-4 space-y-3">
              {links.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-sm text-muted-foreground transition hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h3 className="font-display text-lg font-semibold text-foreground">Stay in the glow</h3>
          <p className="mt-4 text-sm text-muted-foreground">
            Get theme updates and release notes. Configure a newsletter endpoint before collecting
            subscriptions.
          </p>
          <form onSubmit={onNewsletterSubmit} className="mt-4 space-y-3" noValidate>
            <label htmlFor="footer-email" className="sr-only">
              Email address
            </label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Mail
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                />
                <input
                  id="footer-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-full border border-input bg-background/80 py-2.5 pl-9 pr-3 text-sm outline-none ring-ring transition focus:ring-2"
                  autoComplete="email"
                />
              </div>
              <button
                type="submit"
                disabled={status === "submitting"}
                className="inline-flex items-center justify-center rounded-full bg-primary px-4 text-primary-foreground transition hover:scale-[1.02] disabled:opacity-60"
                aria-label="Subscribe to newsletter"
              >
                <Send size={16} />
              </button>
            </div>
            {status !== "idle" && (
              <p
                className={`text-xs ${status === "error" ? "text-destructive" : "text-lum-indigo dark:text-lum-blue"}`}
                role="status"
              >
                {message}
              </p>
            )}
          </form>
          <div className="mt-6 rounded-2xl border border-border/60 bg-background/60 p-4 text-sm text-muted-foreground">
            <p className="font-medium text-foreground">Resources</p>
            <ul className="mt-3 space-y-2">
              {siteConfig.links.documentation && (
                <li>
                  <a
                    href={siteConfig.links.documentation}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="transition hover:text-foreground"
                  >
                    Documentation
                  </a>
                </li>
              )}
              {siteConfig.links.marketplace && (
                <li>
                  <a
                    href={siteConfig.links.marketplace}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="transition hover:text-foreground"
                  >
                    Marketplace
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-border/60">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-5 text-xs text-muted-foreground sm:flex-row sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} Luminora. Designed for calm, readable code.</p>
          <p>Built with care for the VS Code community.</p>
        </div>
      </div>
    </footer>
  );
}
