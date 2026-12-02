/**
 * Central site/product configuration.
 * Replace placeholder URLs/endpoints with real values when available.
 * Never put secrets in frontend code; use environment variables for private credentials.
 */

export const siteConfig = {
  productName: "Luminora",
  tagline: "VS Code Themes",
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
    github: "", // Set to real repository URL when available.
    marketplace: "https://marketplace.visualstudio.com/items?itemName=ukown812.luminora-theme",
    documentation: "https://marketplace.visualstudio.com/items?itemName=ukown812.luminora-theme",
  },
  contact: {
    email: "info.canvasbuilds@gmail.com", // Set to real contact email when available.
    formEndpoint: "", // Set to a real form endpoint or server function integration.
  },
  newsletter: {
    endpoint: "", // Set to a real newsletter endpoint when available.
  },
  social: {
    github: "", // Set to verified profile URL when available.
  },
} as const;

export type SiteConfig = typeof siteConfig;
