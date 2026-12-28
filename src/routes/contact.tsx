import { createFileRoute } from "@tanstack/react-router";
import { Mail, MessageSquare, Send, MapPin, Linkedin, Instagram, Github, User } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { siteConfig } from "@/config/siteConfig";

export const Route = createFileRoute("/contact")({
  head: () => {
    const url = `${siteConfig.siteUrl}/contact`;
    return {
      meta: [
        { title: "Contact Luminora — Theme Support, Contrast Feedback & Questions" },
        {
          name: "description",
          content:
            "Get in touch with the Luminora team for support, readability or contrast feedback, and theme questions. Include your editor, OS, and screenshots when reporting contrast issues.",
        },
        { property: "og:title", content: "Contact Luminora — Support & Feedback" },
        {
          property: "og:description",
          content:
            "Send theme support questions or readability/contrast feedback to the Luminora team.",
        },
        { property: "og:url", content: url },
        { property: "og:image", content: `${siteConfig.siteUrl}/og-image.png` },
        { name: "twitter:title", content: "Contact Luminora" },
        {
          name: "twitter:description",
          content: "Theme support and readability feedback for the Luminora VS Code theme pair.",
        },
        { name: "twitter:image", content: `${siteConfig.siteUrl}/og-image.png` },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: ContactPage,
});

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}
type FormErrors = Partial<Record<keyof FormState, string>>;

// Contact info items with optional href for clickable links
const CONTACT_ITEMS = [
  {
    icon: Mail,
    label: "Email",
    value: siteConfig.contact.email || "work.jayjogane@gmail.com",
    href: `mailto:${siteConfig.contact.email || "work.jayjogane@gmail.com"}`,
  },
  {
    icon: MessageSquare,
    label: "Community",
    value: "VS Code Marketplace listing",
    href:
      siteConfig.links.marketplace ||
      "https://marketplace.visualstudio.com/items?itemName=ukown812.luminora-theme",
  },
  {
    icon: MapPin,
    label: "Based",
    value: "Remote",
    href: null,
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/jay-jogane",
    href: "https://linkedin.com/in/jay-jogane",
  },
  {
    icon: Instagram,
    label: "Instagram",
    value: "@jayjogane.official",
    href: "https://instagram.com/jayjogane.official",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "github.com/unkown812",
    href: "https://github.com/unkown812",
  },
  {
    icon: User,
    label: "Name",
    value: "Jay Jogane",
    href: null,
  },
] as const;

function ContactPage() {
  const [form, setForm] = useState<FormState>({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim()) next.name = "Please tell us your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "Enter a valid email address.";
    if (!form.subject.trim()) next.subject = "A short subject helps us route your message.";
    if (form.message.trim().length < 20)
      next.message = "Please write at least 20 characters so we have enough context.";
    return next;
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const endpoint = siteConfig.contact.formEndpoint;

    // No backend endpoint — open mailto: so the message reaches Jay directly
    if (!endpoint) {
      const subject = encodeURIComponent(form.subject || "Message via Luminora site");
      const body = encodeURIComponent(
        `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`,
      );
      window.location.href = `mailto:${siteConfig.contact.email}?subject=${subject}&body=${body}`;
      setStatus("success");
      setStatusMessage(
        "Your email client opened with the message pre-filled — just hit Send from there.",
      );
      setForm({ name: "", email: "", subject: "", message: "" });
      return;
    }

    setStatus("submitting");
    setStatusMessage("");
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
        signal: AbortSignal.timeout(10_000),
      });
      if (!res.ok) throw new Error("Submission failed");
      setStatus("success");
      setStatusMessage("Thanks for reaching out. Your message was submitted successfully.");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch {
      setStatus("error");
      setStatusMessage(
        "The message could not be submitted. Please try again or use a configured contact channel.",
      );
    }
  };

  const set = (key: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const inputClass = (key: keyof FormState) =>
    `w-full rounded-2xl border bg-background/80 px-4 py-3 text-sm outline-none transition focus:ring-2 focus:ring-ring ${
      errors[key] ? "border-destructive" : "border-input"
    }`;

  return (
    <div className="pb-20 sm:pb-28">
      <section className="lum-gradient-soft py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
            title="Say hello to Luminora"
            description="Have a question, feedback, or a team request? We'd love to hear from you. We read every message."
          />
          <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_1.4fr]">
            <Reveal>
              <div className="space-y-6 rounded-[2rem] border border-border/60 bg-card/75 p-8 shadow-sm">
                <h3 className="font-display text-2xl font-semibold text-foreground">
                  Let&apos;s make your editor happier
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Whether you found a contrast issue, want to share feedback, or have a question
                  about the theme, we&apos;d love to hear from you.
                </p>
                {CONTACT_ITEMS.map((item) => {
                  const Icon = item.icon;
                  const valueEl = item.href ? (
                    <a
                      href={item.href}
                      target={item.href.startsWith("mailto") ? undefined : "_blank"}
                      rel="noreferrer noopener"
                      className="text-sm text-muted-foreground underline-offset-2 transition-colors hover:text-foreground hover:underline"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-sm text-muted-foreground">{item.value}</p>
                  );

                  return (
                    <div key={item.label} className="flex items-start gap-3">
                      <Icon
                        size={18}
                        strokeWidth={1.75}
                        className="mt-0.5 shrink-0 text-lum-indigo dark:text-lum-blue"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-sm font-semibold text-foreground">{item.label}</p>
                        {valueEl}
                      </div>
                    </div>
                  );
                })}
              </div>
            </Reveal>

            <Reveal delay={100}>
              <div className="rounded-[2rem] border border-border/60 bg-card/80 p-8 shadow-sm backdrop-blur-sm">
                {status === "success" ? (
                  <div className="py-12 text-center" role="status">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-lum-blue/20 text-lum-indigo dark:text-lum-blue">
                      <Send size={24} />
                    </div>
                    <h3 className="mt-5 font-display text-2xl font-semibold text-foreground">
                      Message submitted
                    </h3>
                    <p className="mt-3 text-muted-foreground">{statusMessage}</p>
                    <button
                      onClick={() => setStatus("idle")}
                      className="mt-6 rounded-full border border-border px-5 py-2.5 text-sm font-medium hover:bg-accent"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={onSubmit} noValidate className="space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="name"
                          className="mb-2 block text-sm font-medium text-foreground"
                        >
                          Name
                        </label>
                        <input
                          id="name"
                          value={form.name}
                          onChange={(e) => set("name", e.target.value)}
                          className={inputClass("name")}
                          autoComplete="name"
                          aria-invalid={!!errors.name}
                          aria-describedby={errors.name ? "name-error" : undefined}
                        />
                        {errors.name && (
                          <p id="name-error" className="mt-2 text-xs text-destructive">
                            {errors.name}
                          </p>
                        )}
                      </div>
                      <div>
                        <label
                          htmlFor="email"
                          className="mb-2 block text-sm font-medium text-foreground"
                        >
                          Email
                        </label>
                        <input
                          id="email"
                          type="email"
                          value={form.email}
                          onChange={(e) => set("email", e.target.value)}
                          className={inputClass("email")}
                          autoComplete="email"
                          aria-invalid={!!errors.email}
                          aria-describedby={errors.email ? "email-error" : undefined}
                        />
                        {errors.email && (
                          <p id="email-error" className="mt-2 text-xs text-destructive">
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>
                    <div>
                      <label
                        htmlFor="subject"
                        className="mb-2 block text-sm font-medium text-foreground"
                      >
                        Subject
                      </label>
                      <input
                        id="subject"
                        value={form.subject}
                        onChange={(e) => set("subject", e.target.value)}
                        className={inputClass("subject")}
                        aria-invalid={!!errors.subject}
                        aria-describedby={errors.subject ? "subject-error" : undefined}
                      />
                      {errors.subject && (
                        <p id="subject-error" className="mt-2 text-xs text-destructive">
                          {errors.subject}
                        </p>
                      )}
                    </div>
                    <div>
                      <label
                        htmlFor="message"
                        className="mb-2 block text-sm font-medium text-foreground"
                      >
                        Message
                      </label>
                      <textarea
                        id="message"
                        rows={5}
                        value={form.message}
                        onChange={(e) => set("message", e.target.value)}
                        className={inputClass("message")}
                        aria-invalid={!!errors.message}
                        aria-describedby={errors.message ? "message-error" : undefined}
                      />
                      {errors.message && (
                        <p id="message-error" className="mt-2 text-xs text-destructive">
                          {errors.message}
                        </p>
                      )}
                    </div>
                    {status === "error" && (
                      <p className="text-sm text-destructive" role="status">
                        {statusMessage}
                      </p>
                    )}
                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="submit"
                        disabled={status === "submitting"}
                        className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground transition hover:-translate-y-0.5 disabled:opacity-60"
                      >
                        {status === "submitting" ? "Sending..." : "Send message"}{" "}
                        <Send size={16} aria-hidden="true" />
                      </button>
                      {/* WhatsApp direct message fallback */}
                      <a
                        href={`https://wa.me/?text=${encodeURIComponent("Hi Jay, I wanted to reach out about Luminora theme.")}`}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3.5 text-sm font-medium text-foreground transition hover:-translate-y-0.5 hover:bg-accent"
                      >
                        {/* WhatsApp icon inline SVG */}
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          aria-hidden="true"
                        >
                          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
                        </svg>
                        WhatsApp
                      </a>
                    </div>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
