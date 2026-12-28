# Search Opportunity Map

**Updated:** 2026-12-28 · Phase 18 status included.

## Implemented (Phase 18, 2026-12-28)

| Opportunity | Intent | Target Page | Implementation | Evidence |
|---|---|---|---|---|
| One `<h1>` per page | Technical SEO | All 10 subpages | `SectionHeading level={1}` | Codebase audit: previously zero h1s |
| Full OG/Twitter + targeted titles | Technical/social | All routes | Per-route meta rewrite | Audit: og:url-only gaps |
| Canonical + OG URL (prior phase, retained) | Technical | All routes | `siteConfig.siteUrl` | — |
| WebSite+SoftwareApplication graph | AEO/entity | `/` | JSON-LD `@graph` | Competitors’ entity clarity |
| HowTo schema | How-to SERP | `/pricing` | 4-step HowTo from INSTALL_STEPS | Docs/how-to SERP format |
| ItemList schema | AEO | `/guides` | Article list JSON-LD | — |
| FAQ expansion (+7) | Informational | `/faq` (+FAQPage schema auto) | Auto-switch, troubleshooting, WCAG, palette, bright-room, pair definition, vs Catppuccin | SERPAnalysis clusters |
| Auto-switch guide | Problem/how-to | `/guides`, `/use-cases` | settings.json (`window.autoDetectColorScheme`, preferred Light/Dark = Luminora pair) | VS Code docs + StackOverflow observed |
| Comments-first readability guide | Informational/technical | `/guides` | Methodology + Luminora principles + computed ≈4.9:1 editor pair (Cream #F5ECCB ↔ Deep Purple #844EA6) with adjusted-token disclaimer | Dec 2026 measured-test SERP; Marketplace listing |
| Palette table | Commercial/informational | `/themes` | 5 published hexes w/ Light/Dark roles + swatches | Own Marketplace listing; Catppuccin/Nord palette-page pattern |
| Comparison expansion | Commercial | `/comparisons` | +light-variant & brightness-step rows; verdict cards vs Dracula, Tokyo Night, One Dark Pro; Dec-2026 testing note | Roundup table format; kodyfier/devresourc.es variant data |
| Internal linking | UX/SEO | Home, Features, Themes, Gallery, About, Use-cases, FAQ | Contextual links to guides/comparisons/faq/themes/pricing | Link audit (dead-ends) |
| AI-crawler allowances | AEO | `public/robots.txt` | Explicit GPTBot/ClaudeBot/PerplexityBot/etc. Allow | 18.10 citation readiness |
| Sitemap | Technical | `public/sitemap.xml` | Verified: all 11 routes listed | — |

## Future Opportunities (evidence-gated)
| Opportunity | Gate |
|---|---|
| Publish measured per-token WCAG ratios for Luminora | Requires contrast audit over shipped theme JSON (reproducible script, clearsight pattern) |
| Per-route `og:image` (1200×630) | Requires deployed-static social asset (not Lovable-temporary path) |
| Ports content (other editors/terminal) | Requires actual ports to exist |
| Changelog/release-notes page | Requires real release data |
| Resolve deployed-site vs repo drift | Confirm canonical build (live homepage ≠ `src/` observed 2026-12-28) |

## Consolidation Note
No new routes created in Phase 18. New intents (auto-switching, troubleshooting, measured readability, palette) were consolidated into /guides, /faq, /themes, /comparisons, /use-cases per §18.4 — same-intent queries share one comprehensive page.
