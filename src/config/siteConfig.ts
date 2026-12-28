/**
 * Central site/product configuration.
 * Public VITE_* values are inlined at build time; never put secrets in frontend code.
 */

const env = import.meta.env;

// Normalize so canonical/og URLs never get a double slash if the env var
// is configured with a trailing slash.
const rawSiteUrl =
  (env["VITE_SITE_URL"] as string | undefined) || "https://luminora-theme.netlify.app";
const siteUrl = rawSiteUrl.replace(/\/+$/, "");

export const siteConfig = {
  productName: "Luminora",
  tagline: "VS Code Themes",
  siteUrl,
  description:
    "Luminora is a carefully crafted Visual Studio Code theme designed for readability, accessibility, and a calm coding experience. It provides two visually consistent themes that preserve the same syntax color language across Light and Dark modes.",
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
