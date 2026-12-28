# Competitor Comparison — Positioning Matrix

**Date:** 2026-12-28 · Based on official sites, Marketplace listings, and 2026 roundups listed in CompetitorResearchSources.md. Install counts are as reported by those third-party sources (checked Sep–Dec 2026), not independently re-verified. “Evidence” = publicly observed positioning; no superiority is claimed for Luminora.

## Positioning Matrix

| Product | Core promise | Light variant? | Variants / steps | Ecosystem | Contrast story (observed) | Price |
|---|---|---|---|---|---|---|
| **Luminora** | Calm pastel pair, one syntax language Light↔Dark | Yes — designed first-class | Light + Dark pair | VS Code (Marketplace) | Listing: WCAG AA design principles, 4.5:1 minimum text-contrast target; editor pair from published hexes ≈4.9:1 (computed, Phase 18) | Free |
| Catppuccin | Soothing pastel system, many platforms | Yes (Latte) | 4 flavors, accent overrides | Very broad ports | Dark flavors pass AA in Dec 2026 test; Latte comments 3.49:1* | Free |
| Dracula | Iconic vivid dark, everywhere | No (official VS Code) | Classic (+ Soft/Alucard elsewhere) | Broadest cross-app ports | High text contrast; comments 3.03:1* | Free (Pro paid) |
| Tokyo Night | Muted navy night palette | Lighter variants exist | Night / Storm / Light | VS Code + other editors | Low-saturation; comments 2.50:1 in base dark* | Free |
| One Dark Pro | Atom One Dark, safe default | No | Darker / Flat / Mix | VS Code | Default comments 3.73:1; Night Flat 4.70:1* | Free |
| GitHub Theme | github.com look in your editor | Yes | 9 variants incl. high-contrast & colorblind (beta) | GitHub ecosystem | Dark Default & light family pass AA in Dec 2026 test* | Free |
| Night Owl | Night coding, accessibility-minded | Yes (Light Owl) | Dark + Light | VS Code | Dark comments 3.87:1*; designed incl. colorblindness considerations | Free |
| Nord | Arctic muted palette | No | Single dark palette | Ports + swatches | Mid editor contrast (~9.2:1 bg/fg*) | Free |
| Rosé Pine | Muted minimalist rose/pine | Yes (Dawn) | Main / Moon / Dawn | 240+ apps | Lower-saturation; may feel subtle in dense code | Free |
| Ayu | Bright minimal trio | Yes (+ Mirage) | Light / Mirage / Dark | VS Code + ports | Warm light; variant-dependent* | Free |
| Gruvbox | Warm retro, contrast steps | Yes | Hard/Medium/Soft × Light/Dark | Broad | Warm low-blue; steppable contrast | Free |
| Winter is Coming | Deep navy, readable comments | Yes (Light) | Dark Blue/Black/Light | VS Code | Dark Blue comments 6.44:1* | Free |
| Monokai Pro | Premium classic Monokai | Yes | Many machine/classic variants | Paid licensing | Comments 2.88:1* | Paid (trial) |
| VS Code built-ins (2026) | Zero-install default | Yes | Dark/Light 2026 + Modern family | Ships with VS Code | Pass AA on all roles in Dec 2026 test* | Included |

\* Third-party measured values (tms-outsource Dec 2026 test and corroborating roundups). Luminora has **not** been independently measured in those tests; do not present Luminora as measured.

## Luminora — Genuine Strengths (evidence-based)
1. **Pair-first design:** Light and Dark are one system with a shared semantic mapping (Marketplace listing + site). Most rivals are dark-first with light as an add-on or absent.
2. **Published palette with roles:** Five named hex colors with per-mode roles — content most Marketplace-only rivals don’t publish on an owned site.
3. **Honest owned content:** Comparisons/guides/FAQ that concede when rivals fit better — trust differentiator against listicle SERPs.
4. **Free, single install, both variants.**

## Luminora — Genuine Weaknesses / Gaps
1. **No ecosystem ports** (terminals, other editors) — Dracula/Catppuccin/Nord/Rosé win “theme for <app>” queries.
2. **No independent contrast measurement** — the Dec 2026 measured-readability SERP cannot be won with design-principle statements alone. *Future evidence opportunity:* publish a reproducible check of the shipped theme files (like clearsight-vscode’s public script) — a content/engineering project, not a copy change.
3. **Tiny install base** (77 installs shown on Marketplace listing, observed 2026-12-28; 1 rating) vs rivals’ millions — popularity queries (“most popular VS Code themes”) are unwinnable honestly; focus on fit-based queries.
4. **No customization surface** (accent overrides, flavors, contrast steps) vs Catppuccin/Gruvbox.
5. **No colorblind variants** (GitHub Theme beta, Dalton Dark, Mediterranea) — Luminora makes no CVD claim; accessibility-minded ≠ colorblind-validated.
6. **Deployed site ≠ this repo’s content** (live homepage observed 2026-12-28 differs from `src/`): verify which build ships before measuring content impact.

## Differentiation Opportunities (honest)
- **Own “consistent pair + auto-switch”**: OS-following Light/Dark with identical token meaning — rivals with light variants (Catppuccin flavors) change brightness steps; dark-only rivals can’t auto-switch within one family.
- **Own “comments-first testing” methodology** content: teach users to evaluate any theme including Luminora.
- **Light-first pastel**: roundups are dark-heavy; a credible designed-light option is under-served.
