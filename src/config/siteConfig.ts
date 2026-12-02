/**
 * Central site/product configuration.
 * Public VITE_* values are inlined at build time; never put secrets in frontend code.
 */

const env = import.meta.env;

export const siteConfig = {
  productName: "Luminora",
  tagline: "VS Code Themes",
  siteUrl: (env["VITE_SITE_URL"] as string | undefined) || "https://luminora-theme.netlify.app",
  description:
    "Luminora is a carefully crafted Visual Studio Code theme designed for readability, accessibility, and a calm coding experience. It provides two visually consistent themes that preserve the same syntax color language across Light and Dark modes.",
  heroImage: {
    src: "/__l5e/assets-v1/192039d0-222a-40f3-a298-dfa5db4b1628/luminora-banner.svg",
    alt: "Luminora theme artwork showing the brand's pastel visual identity",
  },
  markImage: {
    src: "/__l5e/assets-v1/01d9538b-7617-4cde-a487-31d8c8a19a93/luminora-mark.png",
    alt: "Luminora logo mark",
  },
  links: {
    github: (env["VITE_GITHUB_URL"] as string | undefined) || "",
    marketplace:
      (env["VITE_MARKETPLACE_URL"] as string | undefined) ||
      "https://marketplace.visualstudio.com/items?itemName=ukown812.luminora-theme",
    documentation:
      (env["VITE_DOCS_URL"] as string | undefined) ||
      "https://marketplace.visualstudio.com/items?itemName=ukown812.luminora-theme",
  },
  contact: {
    email: (env["VITE_CONTACT_EMAIL"] as string | undefined) || "info.canvasbuilds@gmail.com",
    formEndpoint: (env["VITE_CONTACT_FORM_ENDPOINT"] as string | undefined) || "",
  },
  newsletter: {
    endpoint: (env["VITE_NEWSLETTER_ENDPOINT"] as string | undefined) || "",
  },
  social: {
    github: (env["VITE_GITHUB_URL"] as string | undefined) || "",
  },
} as const;

export type SiteConfig = typeof siteConfig;

