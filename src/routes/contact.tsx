import { createFileRoute } from "@tanstack/react-router";
import { Mail, MessageSquare, Send, MapPin, Linkedin, Instagram, User, Github } from "lucide-react";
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
    if (!endpoint) {
      setStatus("error");
      setStatusMessage(
        siteConfig.contact.email
          ? `The contact form isn’t available right now. Please email us at ${siteConfig.contact.email}.`
          : "The contact form isn’t available right now. Please try again later.",
      );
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
                {[
                  {
                    icon: Mail,
                    label: "Email",
                    value: siteConfig.contact.email || "Email not available yet",
                  },
                  {
                    icon: MessageSquare,
                    label: "Community",
                    value: siteConfig.links.marketplace
                      ? "VS Code Marketplace listing"
                      : "Configure marketplace link",
                  },
                  { icon: MapPin, label: "Based", value: "Remote" },
                  {
                    icon: Linkedin,
                    label: "LinkedIn",
                    value: "linkedin.com/in/jay-jogane",
                  },
                  {
                    icon: Instagram,
                    label: "Instagram",
                    value: "@jayjogane.official",
                  },
                  {
                    icon: Github,
                    label: "GitHub",
                    value: "github.com/unkown812",
                  },
                  {
                    icon: "User",
                    label: "Name",
                    value: "Jay Jogane",
                  },
                ].map((item) => (
                  <div key={item.label} className="flex items-start gap-3">
                    <item.icon
                      size={18}
                      strokeWidth={1.75}
                      className="mt-0.5 shrink-0 text-lum-indigo dark:text-lum-blue"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-sm font-semibold text-foreground">{item.label}</p>
                      <p className="text-sm text-muted-foreground">{item.value}</p>
                    </div>
                  </div>
                ))}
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
                    <button
                      type="submit"
                      disabled={status === "submitting"}
                      className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground transition hover:-translate-y-0.5 disabled:opacity-60"
                    >
                      {status === "submitting" ? "Sending..." : "Send message"}{" "}
                      <Send size={16} aria-hidden="true" />
                    </button>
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
