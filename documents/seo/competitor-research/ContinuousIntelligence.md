# Continuous Competitive Intelligence

**Date:** 2026-12-28 · No paid tools, no new dependencies. A manual quarterly ritual + lightweight checks that fit this repo.

## Quarterly Review (45–60 min)
1. **SERP refresh:** Repeat the 10 queries in SERPAnalysis.md. Note new result formats or entrants (e.g. new measured-readability studies, new defaults from Microsoft). Update SERPAnalysis.md with a dated addendum — never edit history silently.
2. **Competitor diff:** Re-fetch official pages (catppuccin.com, draculatheme.com, nordtheme.com, rosepinetheme.com, monokai.pro) and the Luminora + top-5 rival Marketplace listings. Record: new variants, new flavors, price changes, palette changes, new settings. Update CompetitorComparison.md.
3. **Gap sweep:** Any query rivals answer that Luminora doesn’t (check their FAQs/docs headings) → add to ContentGapAnalysis.md with priority. Implement only items backed by real Luminora capability.
4. **Luminora facts audit:** Re-read the live Marketplace listing. Palette hexes, variant names, WCAG wording, and install steps on the site must match it exactly (the /themes palette table and /faq answers are derived from it). If the listing changes, update site copy the same week.

## Monthly (10 min)
- Fetch `https://luminora-theme.netlify.app` and confirm deployed content matches `src/` (Phase 18 found drift: live homepage ≠ repo — resolve which build is canonical).
- Run local validation if code changed: `npm run lint`, `npx tsc --noEmit`, `npm run test`, `npm run build`.
- Check `public/sitemap.xml` still lists every route in `src/routes/` and robots.txt sitemap URL matches the deployed domain.

## Trigger-Based (act when observed, don’t schedule)
- **Microsoft ships new default themes / VS Code theming changes** → re-check /guides auto-switch instructions against current VS Code docs (code.visualstudio.com/docs/configure/themes).
- **A new independent readability study drops** → update the /guides methodology note and /comparisons fairness note with attribution + date.
- **Catppuccin/Dracula/etc. launch a designed light variant or major version** → revisit /comparisons rows.
- **Luminora ships ports (other editors) or customization** → new comparison rows and FAQ entries become factual; remove “exploring ports” hedging.

## Evidence Rules (permanent)
- Label every claim: **Observed** (seen on page/SERP), **Third-party reported** (roundup/study, attributed), **Computed** (formula shown from published hexes), or **Recommendation**.
- Never publish install counts, ratings, or contrast ratios for Luminora that weren’t measured from shipped theme files.
- Store access dates; a claim without a date is not evidence.

## Backlink / Discovery Opportunities to Watch (no outreach automation)
- VS Code theme roundups that accept submissions; “awesome-vscode” lists; Catppuccin/ Dracula port directories do NOT fit Luminora (no ports) — don’t force it.
- Mirror the strategy that already worked: the Marketplace listing surfaces in SERP for pastel queries — keep its keyword/palette content in sync with the site.
