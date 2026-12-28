# SERP Analysis

**Date:** 2026-12-28 · **Method:** Public web-search observation across the queries below (Bing-indexed results surfaced via search tooling). No rank-tracking tool was used; entries describe *observed SERP presence and result formats*, not verified positions. Access date for all observations: 2026-12-28 unless a publication date is given.

## Queries Examined
- `best VS Code themes 2026 dark light readable`
- `best pastel VS Code theme Catppuccin alternative light dark`
- `most readable VS Code theme eye strain long coding sessions Night Owl Nord`
- `how to install change VS Code color theme marketplace guide`
- `Catppuccin alternative VS Code theme pastel light dark pair`
- `VS Code theme automatically switch light dark OS color scheme autoDetectColorScheme`
- `VS Code theme colorblind friendly deuteranopia protanopia accessible syntax colors`
- `Dracula vs Tokyo Night vs Catppuccin VS Code which theme beginners`
- `best light VS Code theme 2026 Ayu Light GitHub Light Solarized readable bright room`
- `VS Code theme not showing after install troubleshooting theme picker missing`

## Dominant Result Formats (observed)
1. **Measured-readability listicles (new dominant format, late 2026).** tms-outsource.com (2026-12-08), getmind.io (2026-09-02), mediterranea.dev (2026-10-01), darkscreen.online (2026-08-05) publish WCAG contrast tables (comment contrast, “code below AA %”, colorblind collisions) for the 12–20 most-installed themes. Key observed findings: GitHub Dark Default, Catppuccin Mocha, and Winter is Coming (Dark Blue) were the only *default* variants passing AA on every syntax role in the Dec 2026 test; comments are the most common failure; light variants are weakest overall (only GitHub’s light family passed fully).
2. **Curated “20 best” roundups.** itechguides.com (2026-08-18), devdreaming.com (2026-12-22), rune.codes, kodyfier.com (2026-11-05), devresourc.es (2026-09-04), hackr.io, lambdatest (2026-11-30). Criteria have shifted from screenshots to readability/contrast/variants/maintenance. Nearly all include a dark/light/variants comparison table — the format Luminora’s /comparisons mirrors.
3. **Official docs for how-to intent.** code.visualstudio.com/docs/configure/themes owns “change/install theme” queries; third-party how-tos (itechguides, rottenwifi, sekin.in, techyorker) own troubleshooting long-tails (“theme not in picker”, workspace overrides, remote-window extension hosts).
4. **Marketplace listings as SERP results.** For pastel/alternative queries, Luminora’s own Marketplace listing surfaced (observed 2026-12-28) — the listing already carries palette hexes and WCAG AA claims stronger than the website’s. Phase 18 aligned the website to the listing.
5. **Discussion/Q&A for auto-switching.** StackOverflow and blogs rank for `autoDetectColorScheme` — strong, durable problem-based demand with no product-owned guide from Luminora (gap closed Phase 18 on /guides).

## SERP Feature Observations
- Comparison tables and “quick answer” summaries appear in most roundup results (extractable by AI answers). Luminora counters with its own table + verdict prose on /comparisons and Q&A on /faq.
- No verified AI Overview / featured-snippet ownership is claimed for any Luminora URL; snippet-style formatting (short declarative answers, settings JSON in `<pre>`, definition-first FAQ answers) was adopted to become extractable.
- Video results are owned by Microsoft tutorials and Real Python lessons for install queries; Luminora competes with text steps + HowTo schema instead.

## Intent Map (what each SERP cluster wants)
| Cluster | Winning format | Luminora target |
|---|---|---|
| best/readable theme 2026 | measured tables + roundups | /comparisons (honest table/verdicts), /guides (how to test) |
| best light theme / bright room | light-variant sections in roundups | /themes (Luminora Light), /use-cases (bright rooms), /faq |
| pastel aesthetic | Catppuccin ecosystem pages + roundups | /themes palette, / comparisons “vs Catppuccin” FAQ |
| auto light/dark switching | docs + StackOverflow how-tos | /guides auto-switch article, /faq, /use-cases |
| install/change theme | official docs + step how-tos | /pricing (+HowTo schema), /guides quick setup |
| theme not showing | troubleshooting how-tos | /guides troubleshooting, /faq |
| colorblind/contrast | evidence-led niche product pages | /guides readability article (methodology; no CVD claims made) |

## Caveats
- Search results are locale/time-sensitive; observations are a Dec 2026 snapshot, not ranking guarantees.
- Install counts cited by roundups are third-party-reported from the Marketplace and were not independently re-verified.
- Luminora was observed in SERP for its own brand/pastel terms (Marketplace listing); no non-brand ranking is claimed.
