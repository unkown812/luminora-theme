# Content Gap Analysis

**Updated:** 2026-12-28 · Status column reflects Phase 18 implementation.

| Topic / Query | Competitor Coverage | Luminora Coverage Before Phase 18 | Gap | Priority | Phase 18 Action / Status |
|---|---|---|---|---|---|
| Light/dark consistent syntax | Often mentioned; Catppuccin flavors, GitHub variants | Partial (Home/Themes) | Medium | High | Strengthened (themes palette roles, FAQ definition) — **Done** |
| Measured readability / WCAG AA (comments first) | Dominant Dec 2026 SERP format (tms-outsource, mediterranea, getmind) | Vague “accessibility-minded” only | **High** | High | /guides comments-first article + /faq WCAG answer (principles + computed ≈4.9:1 editor pair, disclaimers) — **Done** |
| Automatic Light/Dark switching (`autoDetectColorScheme`) | VS Code docs + StackOverflow how-tos | None | **High** | High | /guides article w/ settings JSON, /faq Q, /use-cases case — **Done** |
| Theme picker troubleshooting | Many how-tos rank | Install-only FAQ | High | High | /guides 6-step checklist + /faq answer — **Done** |
| Best light theme / bright rooms | Light sections in roundups (GitHub/Ayu/Latte) | Luminora Light named, thin | Medium-High | High | /themes emphasis, /use-cases, /faq bright-room Q — **Done** |
| VS Code theme comparisons | Ubiquitous tables/verdicts | 5-row table only | High | High | +rows, +Dracula/Tokyo Night/One Dark Pro verdicts — **Done** |
| Palette (hex + roles) | Catppuccin/Nord/Rosé palette pages | None on owned site | Medium | Medium | /themes palette table from own Marketplace listing — **Done** |
| Installation/how-to | Docs + how-tos | Pricing + FAQ | Low | Medium | HowTo schema added — **Done** |
| Structured data / entity clarity | Varies | SoftwareApplication + FAQPage only | Medium | High | WebSite graph, HowTo, ItemList — **Done** |
| Heading semantics (one h1/page) | Standard | **No h1 on any subpage** | High (technical) | High | `level` prop on SectionHeading; level={1} on all subpages — **Done** |
| Social meta completeness | Standard | og:url only on most routes | Medium | Medium | Full OG/Twitter on all routes — **Done** |
| Internal linking from content pages | Footer-only on Luminora | Features/Themes/Gallery dead-ends | Medium | Medium | Contextual links added (features, themes, gallery, about, use-cases, home, faq) — **Done** |
| Independent measured ratios for Luminora | Clearsight etc. publish scripts + tables | No shipped-theme measurement available | High | Medium (future) | **Not done** — requires theme-JSON contrast audit; blocked on evidence, see ContentImplementationPlan |
| Ports to other editors / terminal | Dracula/Catppuccin/Nord ecosystems | VS Code only (honestly stated) | High | Low | Not applicable until product ships ports; FAQ already hedges honestly |
| og:image social cards | Standard | No verified local asset | Low | Low | Deferred — needs deployed-static 1200×630 asset |

## Prioritization Rationale
Priority = relevance to the actual (single-extension, Light+Dark pair) product × observed SERP demand × feasibility without fabrication. Measured-readability and auto-switching scored highest: both are top-observed 2026 intents and both are answerable truthfully from Luminora’s published facts.
