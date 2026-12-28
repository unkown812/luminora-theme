import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { siteConfig } from "@/config/siteConfig";

const FAQS = [
  {
    q: "What is Luminora?",
    a: "Luminora is a carefully crafted pair of Visual Studio Code themes — one Light, one Dark — designed for readability, accessibility-minded contrast, and a calm coding experience. Both themes share the same syntax color language so switching modes feels natural.",
  },
  {
    q: "How do I install the theme?",
    a: "Open VS Code, go to Extensions, search for “Luminora Theme”, and click Install. Then open the Command Palette and select “Preferences: Color Theme” to choose Luminora Light or Luminora Dark.",
  },
  {
    q: "Are Light and Dark modes visually consistent?",
    a: "Yes. That’s a core Luminora principle. Keywords, strings, functions, types, and other syntax roles keep the same color meaning across both modes, so your brain doesn’t need to remap colors when the lights change.",
  },
  {
    q: "Is Luminora designed for readability?",
    a: "Readability is a primary design goal. Luminora uses a calm pastel palette, balanced contrast, and consistent syntax roles to help code structure stay clear during long sessions.",
  },
  {
    q: "How does Luminora compare to other VS Code themes?",
    a: "Luminora focuses on calm readability and consistent Light/Dark syntax mapping. Other popular themes may prioritize different aesthetics, ecosystems, or contrast styles. See the Comparisons page for an honest, high-level comparison.",
  },
  {
    q: "Is Luminora accessible?",
    a: "Accessibility is considered throughout the design process. We tune contrast, avoid overly saturated combinations, and test syntax roles for clarity. If you find a contrast or readability issue, we want to hear about it on the Contact page.",
  },
  {
    q: "Can I use Luminora for commercial work?",
    a: "Yes. Luminora is free to install and use from the Visual Studio Code Marketplace. Review the listing for the most current license and distribution details.",
  },
  {
    q: "Will Luminora support more editors?",
    a: "VS Code is our home base, but we’re exploring ports for other editors that support similar theming models. Join the newsletter in the footer to get updates when new platforms land.",
  },
  {
    q: "Can Luminora switch automatically between Light and Dark?",
    a: 'Yes — that is exactly what a theme pair is for. In VS Code settings.json, set "window.autoDetectColorScheme": true, "workbench.preferredLightColorTheme": "Luminora Light", and "workbench.preferredDarkColorTheme": "Luminora Dark". VS Code then follows your operating system’s light/dark appearance and picks the matching Luminora variant, keeping the same syntax meanings in both modes.',
  },
  {
    q: "Why doesn’t Luminora appear in the Color Theme picker?",
    a: "Installing a theme makes it available; it does not activate it automatically. Check that the Luminora extension is installed and enabled in the Extensions view, then open “Preferences: Color Theme” (Ctrl+K Ctrl+T on Windows/Linux, Cmd+K Cmd+T on macOS) — not the file-icon or product-icon picker. If it is still missing, reload VS Code, check that a workspace .vscode/settings.json is not overriding workbench.colorTheme, and remember that profiles and remote windows (WSL, SSH, dev containers) can have separate extension hosts. See the troubleshooting guide on the Guides page.",
  },
  {
    q: "Does Luminora meet WCAG AA contrast guidelines?",
    a: "Luminora’s Marketplace listing states that the theme is built to satisfy WCAG AA guidelines wherever possible, with a minimum 4.5:1 text-contrast design principle, comfortable comment visibility, and balanced saturation. From the published palette values, the main editor foreground/background pair — Cream #F5ECCB with Deep Purple #844EA6 — computes to about 4.9:1 using the WCAG contrast formula. Shipped token colors include adjusted variants, so always judge readability in your own editor, font, and lighting.",
  },
  {
    q: "What colors make up the Luminora palette?",
    a: "The published palette has five named colors: Periwinkle #A2B4EB, Aqua #B1E3E0, Cream #F5ECCB, Rose #B564B4, and Deep Purple #844EA6. Cream is the Light editor background and the Dark foreground text; Deep Purple is the Light foreground text and the Dark editor background. The full palette table with each color’s role in both modes is on the Themes page.",
  },
  {
    q: "Is Luminora a good light theme for bright rooms?",
    a: "Luminora Light uses a warm Cream background instead of stark white, which suits daylight and brightly lit rooms. Light themes need darker, more saturated syntax colors to stay readable on light surfaces — comment contrast is where many popular light themes fall short in independent testing — so check comments, strings, and errors in your usual brightness before committing. Try it alongside your current light theme for a day.",
  },
  {
    q: "What is a VS Code theme pair?",
    a: "A theme pair is a Light theme and a Dark theme designed together as one system, rather than two unrelated palettes. Luminora Light and Luminora Dark share the same semantic syntax mapping, so keywords, strings, types, functions, and comments keep their meaning when you switch modes — manually, or automatically with your OS color scheme.",
  },
  {
    q: "How is Luminora different from Catppuccin?",
    a: "Catppuccin offers four coordinated flavors (Latte, Frappé, Macchiato, Mocha), a configurable accent color, and ports for many apps. Luminora is a focused pastel pair — one Light and one Dark variant built around a single shared syntax language and WCAG AA contrast design principles. If you want many brightness steps and a whole-app palette system, Catppuccin may fit better; if you want one calm pair that stays consistent day and night, try Luminora. See the Comparisons page for an honest side-by-side.",
  },
];

export const Route = createFileRoute("/faq")({
  head: () => {
    const url = `${siteConfig.siteUrl}/faq`;
    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAQS.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    };
    return {
      meta: [
        {
          title:
            "Luminora FAQ — Install, Automatic Light/Dark Switching, Readability & Troubleshooting",
        },
        {
          name: "description",
          content:
            "Answers about Luminora VS Code themes: how to install, how to auto-switch between Light and Dark with your OS, WCAG AA design principles, the palette, and fixes when a theme does not appear in the picker.",
        },
        { property: "og:title", content: "Luminora FAQ — VS Code Theme Pair Questions Answered" },
        {
          property: "og:description",
          content:
            "Installation, automatic Light/Dark switching, readability and contrast, the palette, and troubleshooting.",
        },
        { property: "og:url", content: url },
        { property: "og:image", content: `${siteConfig.siteUrl}/og-image.png` },
        { name: "twitter:title", content: "Luminora FAQ — VS Code Theme Pair" },
        {
          name: "twitter:description",
          content:
            "Install steps, auto Light/Dark switching settings, palette colors, and picker troubleshooting.",
        },
        { name: "twitter:image", content: `${siteConfig.siteUrl}/og-image.png` },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [{ type: "application/ld+json", children: JSON.stringify(faqSchema) }],
    };
  },
  component: FAQPage,
});

function FAQPage() {
  return (
    <div className="pb-20 sm:pb-28">
      <section className="lum-gradient-soft py-20 sm:py-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
            title="Questions, calmly answered"
            description="Everything you need to know before bringing Luminora into your editor."
          />
          <Reveal className="mt-14 rounded-[2rem] border border-border/60 bg-card/80 p-4 shadow-sm backdrop-blur-sm sm:p-8">
            <Accordion type="single" collapsible className="w-full">
              {FAQS.map((item, i) => (
                <AccordionItem key={item.q} value={`faq-${i}`} className="border-border/60 px-2">
                  <AccordionTrigger className="py-5 text-left font-display text-lg font-medium text-foreground hover:no-underline">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="pb-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
          <Reveal className="mt-10 text-center">
            <p className="text-muted-foreground">
              Still curious? Read the{" "}
              <Link
                to="/guides"
                className="font-medium text-lum-indigo underline decoration-lum-blue/50 underline-offset-4 dark:text-lum-blue"
              >
                theme guides
              </Link>
              , compare Luminora with{" "}
              <Link
                to="/comparisons"
                className="font-medium text-lum-indigo underline decoration-lum-blue/50 underline-offset-4 dark:text-lum-blue"
              >
                popular VS Code themes
              </Link>
              , or{" "}
              <Link
                to="/contact"
                className="font-medium text-lum-indigo underline decoration-lum-blue/50 underline-offset-4 dark:text-lum-blue"
              >
                send us a message
              </Link>
              .
            </p>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
