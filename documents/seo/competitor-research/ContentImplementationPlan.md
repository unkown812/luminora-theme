# Content Implementation Plan

**Phase:** 18 (2026-12-28) · **Rule:** every item maps to a real product capability or published Marketplace fact; no fabricated metrics, ratings, or health claims.

## Implemented in Codebase (Phase 18)

### Technical / metadata
| Item | Where | Notes |
|---|---|---|
| Exactly one `<h1>` per page | `section-heading.tsx` `level` prop → all 10 subpages | Previously every subpage had **no** h1 (SectionHeading rendered h2) |
| OG/Twitter title+description on every route | features, themes, pricing, faq, about, gallery, use-cases, contact, guides | Previously most routes had only `og:url` |
| Query-targeted titles/descriptions | All routes | e.g. auto-switching, troubleshooting, WCAG principles in titles where supported |
| WebSite + SoftwareApplication `@graph` | `/` | Extends prior single SoftwareApplication schema |
| HowTo schema (4 install steps) | `/pricing` | Mirrors visible INSTALL_STEPS |
| ItemList schema (guide articles) | `/guides` | Mirrors visible article headings |
| FAQPage schema auto-extension | `/faq` | Schema maps the FAQS array; 7 new Q&As added |
| AI-crawler allowances | `public/robots.txt` | GPTBot, ChatGPT-User, OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended explicitly allowed (already covered by `Allow: /`, now explicit) |

### Content
| Page | Addition | Search clusters served |
|---|---|---|
| `/faq` | +7 Q&As: auto-switch settings, picker troubleshooting, WCAG AA + computed 4.9:1 editor pair, palette, bright-room light theme, “theme pair” definition, vs Catppuccin | troubleshooting, auto-switch, readability, alternatives |
| `/guides` | +3 articles: automatic Light/Dark switching (settings.json), comments-first readability checking (incl. Luminora design principles + 4.9:1 computed pair w/ disclaimer), 6-step picker troubleshooting | auto-switch, measured readability, problem-based |
| `/comparisons` | +2 table rows (light variant, brightness steps); + verdict cards vs Dracula / Tokyo Night / One Dark Pro; + Dec-2026 testing note linking /guides | comparison/alternative long-tails |
| `/themes` | + published palette table (5 hexes with Light/Dark roles, swatches) + contrast-computation note; + links to comparisons/FAQ | palette colors, pastel, light-theme |
| `/features` | Accessibility card aligned to listing’s WCAG AA/4.5:1 principles; + contextual links row | secondary keywords |
| `/use-cases` | +2 cases: automatic OS switching, beginners; + guide/FAQ links | conversational/contextual |
| `/` | + internal-link row (comparisons/guides/use-cases/FAQ) after principles | internal linking |
| `/gallery` | + honest “illustrated moods, not screenshots” links to themes/comparisons/pricing | image/alt intent, internal linking |
| `/about` | + comparisons/FAQ CTAs | internal linking |

### Sitemap
`public/sitemap.xml` already listed all 11 routes (incl. /comparisons, /guides, /use-cases) — verified, no change needed. No new routes were created: new intent clusters were consolidated into existing pages per §18.4.

## Explicitly NOT Implemented (and why)
- **No per-token WCAG ratios for Luminora.** Raw palette hexes applied to some roles compute below 4.5:1 (e.g. Periwinkle-on-Cream ≈1.73:1), consistent with the listing’s “Strings (adjusted)” note — shipped tokens differ from raw palette. Only the editor fg/bg pair (4.9:1) is published, with methodology + disclaimer.
- **No “best VS Code theme” claim, no eye-strain/health claims, no colorblind claim.** SERP evidence says measured themes win these queries; Luminora lacks independent measurement.
- **No standalone /alternatives/[brand] pages.** One consolidated /comparisons with sections serves the intent without doorway risk.
- **og:image:** resolved by the main-branch redesign merge (2026-12-28) — `public/og-image.png` now exists and every route serving it from main kept it during conflict resolution; Phase 18 ports preserved those tags while adding the missing og:title/description and twitter:title/description.

## Merge Note (2026-12-28)
Phase 18 was merged with `main` (“website redesign”: new editorial design, deleted legacy components — ThemeProvider/StatCounter/Lightbox/Preloader/CustomCursor/StickyCta — added `public/og-image.png`, `use-scroll-reveal`, a11y tests). Resolution: main’s redesign taken as base for all conflicting code/assets; Phase 18 SEO content re-applied onto it (FAQ +7, guides articles, comparisons verdicts, themes palette, use-case additions, HowTo/ItemList/`@graph` schemas, complete OG/Twitter metadata, internal links). Main’s SectionHeading `as` prop already provides the one-`<h1>`-per-page fix. Research docs kept at Phase 18 versions.

## Next Evidence Opportunity (future, optional)
Publish a reproducible contrast check over the *shipped theme JSON* (pattern: clearsight-vscode public scripts) and only then add measured Luminora ratios to /guides. Until then, design-principle language stands.
