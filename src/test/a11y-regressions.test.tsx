import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { BackToTop } from "@/components/site/back-to-top";
import { SectionHeading } from "@/components/site/section-heading";

// Regression tests for audit fixes:
// - pages whose only title came from SectionHeading had no <h1>
// - BackToTop stayed keyboard-focusable while visually hidden
// - a VITE_SITE_URL with a trailing slash produced double-slash canonicals
describe("a11y regressions", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.resetModules();
  });

  it("renders SectionHeading as h1 when as='h1'", () => {
    render(<SectionHeading as="h1" title="Page title" />);
    expect(screen.getByRole("heading", { level: 1, name: "Page title" })).toBeInTheDocument();
  });

  it("renders SectionHeading as h2 by default", () => {
    render(<SectionHeading title="Section title" />);
    expect(screen.getByRole("heading", { level: 2, name: "Section title" })).toBeInTheDocument();
  });

  it("keeps BackToTop out of the tab order while hidden at scroll top", () => {
    render(<BackToTop />);
    const button = screen.getByRole("button", { name: "Back to top" });
    expect(button.tabIndex).toBe(-1);
  });

  it("normalizes a trailing slash out of VITE_SITE_URL", async () => {
    vi.stubEnv("VITE_SITE_URL", "https://example.com///");
    vi.resetModules();
    const { siteConfig } = await import("@/config/siteConfig");
    expect(siteConfig.siteUrl).toBe("https://example.com");
  });
});
