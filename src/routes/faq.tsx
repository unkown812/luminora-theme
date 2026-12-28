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
        { title: "FAQ — Luminora VS Code Themes" },
        {
          name: "description",
          content:
            "Answers to common questions about Luminora VS Code themes, installation, light/dark consistency, readability, and comparisons.",
        },
        { property: "og:url", content: url },
        { property: "og:image", content: `${siteConfig.siteUrl}/og-image.png` },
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
              Still curious?{" "}
              <Link
                to="/contact"
                className="font-medium text-lum-indigo underline decoration-lum-blue/50 underline-offset-4 dark:text-lum-blue"
              >
                Send us a message
              </Link>
              .
            </p>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
