# Codebase Audit Report

This report supersedes the previous audit snapshot (whose later sections had
encoding corruption). Date: 2026-12-28. Branch context: large uncommitted
"Sketch redesign" working-tree changes were present at audit start and were
treated as user work — preserved, not reverted.

## Project Overview

**Project:** Luminora — marketing/product website for a Visual Studio Code
theme pair (Luminora Light + Luminora Dark), built as a TanStack Start app.

**Stack:** TanStack Start 1.168 / TanStack Router 1.170, React 19, Vite 8,
Nitro 3.0.260603-beta (Cloudflare preset locally; Netlify preset via
`netlify.toml`), TypeScript strict, Tailwind CSS v4 (CSS-first config),
shadcn/ui + Radix primitives, Lucide React, Vitest + Testing Library.

**Architecture:** File-based routes in `src/routes/` (11 pages),
shared chrome in `src/components/site/`, UI kit in `src/components/ui/`,
central public config in `src/config/siteConfig.ts` (VITE_* env with
fallbacks), SSR wrappers in `src/server.ts` / `src/start.ts`.
No backend/API/database of its own: contact and newsletter forms POST to
externally configured endpoints (unconfigured → honest fallback message).

## Audit Scope

- Repository structure, git state (dirty worktree, untracked generated
  output), tracked vs. generated files.
- All routes (`src/routes/*.tsx`), site components, hooks, lib, config,
  `styles.css`, `routeTree.gen.ts`, tests.
- Build/lint/test config: `package.json`, `tsconfig.json`, `vite.config.ts`,
  `vitest.config.ts`, `eslint.config.js`, `.prettierrc`, `.gitattributes`,
  `components.json`, `netlify.toml`, `.env.example`, `.gitignore`.
- Public assets and SEO files: `public/*` (robots, sitemap, og-image).
- Docs: `README.md`, `AGENTS.md`, `DESIGN.md`, `DESIGN_SYSTEM.md`,
  `TECHNICAL_ARCHITECTURE.md`, `DEPLOYMENT.md`, `PROJECT_DESCRIPTION.md`.
- Pattern scans: TODO/FIXME/HACK (none in `src/`), `console.*` (error
  handling only), `dangerouslySetInnerHTML`, `__l5e` Lovable asset URLs,
  `target="_blank"` rel attributes, `as any`/ts-ignore (generated
  `routeTree.gen.ts` only), secret-like patterns (0 hits), marketplace URL
  liveness (verified live), per-package import counts across `src/`.
- Automated baseline before fixes and after fixes: `tsc --noEmit`,
  `vitest run`, `eslint .`, `vite build` (default + `NITRO_PRESET=netlify`).

## Issues Found

| ID      | Severity | Category           | File(s)                                                                                    | Problem                                                                                                                                                                                                                                                 | Status   |
| ------- | -------- | ------------------ | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| BUG-001 | High     | Styling regression | `src/styles.css`; routes about/contact/faq/gallery/comparisons/guides/use-cases            | `.lum-gradient-soft`, `.masonry`, `.masonry-item` used by 7 routes but defined nowhere (definitions existed at HEAD; working-tree redesign dropped them). Gallery lost masonry layout; inner heroes lost their wash.                                    | Fixed    |
| BUG-002 | High     | SEO                | `src/routes/__root.tsx`                                                                    | Google verification meta malformed: `name="google-site-verification=<token>"` with no `content` — invalid, verification-via-meta broken.                                                                                                                | Fixed    |
| BUG-003 | High     | SEO                | all 11 routes + `__root.tsx`                                                               | Root declares `twitter:card=summary_large_image` but no route sets `og:image`/`twitter:image` — social cards render imageless.                                                                                                                          | Fixed    |
| BUG-004 | High     | A11y / SEO         | `section-heading.tsx`; about, contact, faq, gallery, comparisons, guides, use-cases routes | Seven pages had no `<h1>`: `SectionHeading` always rendered `<h2>` and was each page's sole title.                                                                                                                                                      | Fixed    |
| BUG-005 | Medium   | Logic / UX         | `src/components/site/site-layout.tsx`                                                      | Manual `scrollTo(top)` on every pathname change fought the router's `scrollRestoration: true`, breaking back-button position restore.                                                                                                                   | Fixed    |
| BUG-006 | Medium   | A11y               | `src/components/site/back-to-top.tsx`                                                      | Button stayed keyboard-focusable while visually hidden (`opacity-0`).                                                                                                                                                                                   | Fixed    |
| BUG-007 | Medium   | Dead code          | `preloader.tsx`, `custom-cursor.tsx`, `sticky-cta.tsx`, `stat-counter.tsx`, `lightbox.tsx` | Five exported components imported nowhere; lightbox orphaned by the gallery redesign; preloader/cursor also referenced CSS/keyframes that no longer exist.                                                                                              | Fixed    |
| BUG-008 | Medium   | Dead config / refs | `src/config/siteConfig.ts`, `src/assets/*.asset.json`                                      | `heroImage`/`markImage` never consumed and pointed at Lovable-only `/__l5e/...` URLs (would 404 off-Lovable); asset manifests unimported.                                                                                                               | Fixed    |
| BUG-009 | Medium   | Docs vs. code      | `README.md`, `TECHNICAL_ARCHITECTURE.md`, `DEPLOYMENT.md`, `DESIGN_SYSTEM.md`              | Docs claimed a website theme toggle + pre-hydration script (deleted with `theme.tsx`), "theme flash prevention", example.com placeholders, `.output`-only builds, and TAN Mon Cheri/Fraunces/Outfit fonts — none match current code (Newsreader/Inter). | Fixed    |
| BUG-010 | Medium   | Robustness         | `contact.tsx`, `footer.tsx` (newsletter)                                                   | Endpoint `fetch()` had no timeout; a hung endpoint left the form stuck in "submitting".                                                                                                                                                                 | Fixed    |
| BUG-011 | Medium   | Config / hygiene   | `.gitignore`                                                                               | `.env` files not ignored; 28 MB generated `brag-output/` untracked and unignored (accidental-commit risk).                                                                                                                                              | Fixed    |
| BUG-012 | Low      | A11y               | `src/routes/gallery.tsx`                                                                   | Nine decorative SVGs shared one identical `aria-label` — screen-reader repetition; captions already carry meaning.                                                                                                                                      | Fixed    |
| BUG-013 | Low      | A11y               | `src/routes/index.tsx` (EditorShowcase)                                                    | Light/Dark preview toggle buttons lacked `aria-pressed`.                                                                                                                                                                                                | Fixed    |
| BUG-014 | Low      | Robustness / A11y  | `src/styles.css` (`.reveal`)                                                               | Reveal content starts at `opacity: 0`; with scripting disabled it stayed invisible forever.                                                                                                                                                             | Fixed    |
| BUG-015 | Low      | Config             | `src/config/siteConfig.ts`                                                                 | `VITE_SITE_URL` with trailing slash would double-slash every canonical/og URL.                                                                                                                                                                          | Fixed    |
| BUG-016 | Low      | Tokens             | `navbar.tsx`, `footer.tsx`, `styles.css` (`.sketch-keycap`)                                | Hardcoded `#000000` text on token surfaces (would be unreadable if the reserved `.dark` set activates).                                                                                                                                                 | Fixed    |
| BUG-017 | Low      | Hygiene            | repo root, `package.json`, `eslint.config.js`                                              | Duplicate root `google...html` (public copy is the served one); package still named `tanstack_start_ts`; ESLint didn't ignore generated dirs.                                                                                                           | Fixed    |
| BUG-018 | Low      | Docs encoding      | `README.md`                                                                                | File was cp1252-double-encoded UTF-8 (14 mojibake em-dashes, garbled tree/emoji); route map omitted comparisons/guides/use-cases; validation snapshot stale.                                                                                            | Fixed    |
| BUG-019 | Low      | A11y               | `src/routes/contact.tsx`                                                                   | Submit `Send` icon missing `aria-hidden`.                                                                                                                                                                                                               | Fixed    |
| BUG-020 | Info     | Dependency surface | `package.json`, `src/components/ui/*`                                                      | ~40 shadcn components + most Radix/feature deps unused by the app (only Accordion is imported by routes); `@hookform/resolvers`, `zod`, `date-fns` have zero imports. Kept intentionally as the starter kit — see Remaining.                            | Open     |
| BUG-021 | Info     | Navigation design  | `navbar.tsx`                                                                               | Primary nav omits Gallery/FAQ/Guides/Use-cases/Contact (footer-only). Consistent with the minimal Sketch-style nav; accepted, unchanged.                                                                                                                | Accepted |
| BUG-022 | Info     | Dead theme tokens  | `src/styles.css` (`.dark`), `dark:` classes in routes                                      | No site dark-mode toggle exists, so the `.dark` token set and `dark:` variants are inert. Harmless; kept for a future toggle. README no longer claims otherwise.                                                                                        | Open     |
| BUG-023 | Info     | Security headers   | `netlify.toml`                                                                             | No CSP (would need nonces for TanStack inline scripts) and no frame policy (Lovable preview embeds cross-origin). Conservative nosniff/referrer headers added.                                                                                          | Partial  |
| BUG-024 | Info     | Test coverage      | `src/test/`                                                                                | Single routing test before this audit. Focused regression tests added (now 16 tests); broader component coverage still thin.                                                                                                                            | Partial  |

## Fixed Issues

### BUG-001 — Restored lost CSS definitions (`src/styles.css`)

Restored `.lum-gradient-soft` (adapted from HEAD's version to current
`--color-lum-*` theme tokens via `color-mix`, plus the `.dark` variant) and
`.masonry` / `.masonry-item` column layout. Verified by grep that every
class used in routes now has a definition.

### BUG-002 — Fixed verification meta (`src/routes/__root.tsx`)

`{ name: "google-site-verification", content: "iBa7wIDQ9dhwM98pkgWUoy_KQCMCNRap73qb5Tvsy8Y" }`.
The hosted-file verification (`public/googled...html`) is untouched.

### BUG-003 — Per-route social images

Copied `assets/banner/project-banner.png` (332 KB) to `public/og-image.png`
and added `og:image` + `twitter:image` to all 11 route `head()`s (per-route,
per AGENTS.md guidance — nothing inherited in root).

### BUG-004 — Real `<h1>`s (`section-heading.tsx` + 7 routes)

Added an `as?: "h1" | "h2"` prop (default `h2`, backward compatible) and
passed `as="h1"` on about, contact, faq, gallery, comparisons, guides,
use-cases. Regression-tested.

### BUG-005 — Router owns scroll (`site-layout.tsx`)

Removed the manual scroll-to-top effect; `scrollRestoration: true` in
`src/router.tsx` now governs (top on new navigation, restore on
back/forward).

### BUG-006 — Hidden-means-unfocusable (`back-to-top.tsx`)

`tabIndex={show ? 0 : -1}` (plus explicit `type="button"`). Regression-tested.

### BUG-007 — Deleted orphaned components; split reveal hook

Deleted `preloader.tsx`, `custom-cursor.tsx`, `sticky-cta.tsx`,
`stat-counter.tsx`, `lightbox.tsx` (zero importers; verified by grep +
typecheck). Moved `useScrollReveal` from `reveal.tsx` to
`src/hooks/use-scroll-reveal.ts`, clearing the only non-shadcn
react-refresh lint warning (7 → 6 warnings).

### BUG-008 — Removed dead Lovable asset config

Removed `heroImage`/`markImage` from `siteConfig` and deleted the two
unimported `src/assets/*.asset.json` manifests (and the empty `src/assets/`
dir, closing the `/__l5e` reference class in `src/`).

### BUG-009 — Documentation aligned with code

README (no website theme-toggle claim; full route list/map; current
validation snapshot; Netlify output dirs), `TECHNICAL_ARCHITECTURE.md`
(removed theme-flash/theme/lightbox/counter claims), `DEPLOYMENT.md`
(domain sync + endpoint checklist), `DESIGN_SYSTEM.md` (Newsreader/Inter,
hex `@theme` tokens, reserved `.dark` set explained).

### BUG-010 — Form timeouts

Both `fetch()` calls (contact, newsletter) now pass
`AbortSignal.timeout(10_000)`; timeouts land in the existing error states.

### BUG-011 — `.gitignore` hardened

Added `.env`, `.env.*` (with `!.env.example` negation) and `brag-output/`.

### BUG-012–BUG-019 — Small a11y/config/hygiene fixes

Gallery SVGs are now `aria-hidden` decorative (captions describe them);
preview toggle buttons carry `aria-pressed`; `@media (scripting: none)`
keeps `.reveal` content visible without JS; `siteUrl` trailing slashes
normalized (tested); `#000000` text replaced with `text-ink`/`var(--ink)`;
root duplicate verification file removed (public copy retained); package
renamed to `luminora-theme`; ESLint ignores generated dirs; README
encoding repaired via a verified cp1252-reverse transcode (em-dashes 14,
remaining mojibake 0, replacement chars 0); contact icon `aria-hidden`.

### BUG-024 (partial) — Regression tests added

`src/test/a11y-regressions.test.tsx` (SectionHeading level, BackToTop
tabIndex, siteUrl normalization) and all-11-paths coverage in
`app-routing.test.tsx`. Suite: 2 files, 16 tests, all passing.

## Remaining Issues

| ID      | Severity | Why not fixed now                                                                                                                                                                                                                                            | Recommended action                                                                                           |
| ------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------ |
| BUG-020 | Info     | The shadcn kit + deps are the project's starter surface (Lovable scaffolding); pruning ~25 deps + 40 components is a product decision, and unused code is tree-shaken out of the bundle. Zero-import declarations: `@hookform/resolvers`, `zod`, `date-fns`. | Owner decision: prune unused UI components/deps in a dedicated change, or keep as kit.                       |
| BUG-021 | Info     | Minimal primary nav matches the Sketch-derived design; secondary pages remain reachable via footer/CTAs/sitemap.                                                                                                                                             | No change unless shorter IA is desired.                                                                      |
| BUG-022 | Info     | `.dark` tokens/`dark:` classes are inert without a toggle; removing them touches many files for no user benefit.                                                                                                                                             | Either implement a site theme toggle (and wire the existing tokens) or strip the dead variants deliberately. |
| BUG-023 | Info     | CSP needs nonce support for TanStack's inline hydration scripts; `X-Frame-Options` would break Lovable's cross-origin preview embed. `X-Content-Type-Options` + `Referrer-Policy` were added in `netlify.toml`.                                              | Add CSP with nonces if/when the hosting setup supports it.                                                   |
| BUG-024 | Info     | Full component/E2E coverage is out of scope for this pass; critical regression paths are now covered.                                                                                                                                                        | Grow coverage around forms and navigation as features change.                                                |

Deployment follow-ups (not code defects): set real
`VITE_CONTACT_FORM_ENDPOINT` / `VITE_NEWSLETTER_ENDPOINT` values; keep
`VITE_SITE_URL`, `public/sitemap.xml`, `public/robots.txt` in sync with the
deployed domain; decide the fate of untracked `marketing-assets/`,
`sketch/`, `.impeccable/`, and the 12 MB source `.zip` (left untouched).

## Validation Results

Baseline (before fixes): `tsc` PASS, tests PASS (1/1), lint PASS
(0 errors, 7 warnings), build PASS.

Final (after fixes):

| Check                                        | Result | Notes                                                                                                                           |
| -------------------------------------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------- |
| Type Check (`npx tsc --noEmit`)              | PASS   | No errors.                                                                                                                      |
| Tests (`npm run test`)                       | PASS   | 2 files, 16 tests.                                                                                                              |
| Lint (`npm run lint`)                        | PASS   | 0 errors; 6 pre-existing react-refresh warnings in untouched shadcn/ui files.                                                   |
| Format (Prettier, touched files)             | PASS   | All touched TS/TSX/CSS/MD files formatted (toml has no Prettier parser here).                                                   |
| Build (`npm run build`)                      | PASS   | Default preset; `og-image.png` present in `.output/public/`.                                                                    |
| Build (`NITRO_PRESET=netlify npm run build`) | PASS   | Emits `dist/` (publish dir in `netlify.toml` ✓) + `.netlify/functions-internal/server/server.mjs`; `dist/og-image.png` present. |
| Re-audit greps                               | PASS   | No `__l5e`, dead-component, or TODO references remain in `src/`; secret-pattern scan 0 hits.                                    |

## Architecture Concerns

- **Generated boundary:** `src/routeTree.gen.ts` is auto-generated (contains
  the only `as any`/eslint-disable in the tree) — never hand-edit.
- **Static SEO files:** `sitemap.xml`/`robots.txt` cannot read env at
  runtime; domain sync is a deploy-time checklist item (now documented).
- **Broad UI-kit surface:** see BUG-020. Bundle impact is nil today because
  routes import only `Accordion` from the kit.
- **Dual lockfiles:** both `package-lock.json` (documented) and `bun.lock`
  are tracked and can drift (only the npm lock was updated in the worktree).
  Pick one package manager going forward.
- **Lovable coupling:** server/error-reporting helpers and
  `@lovable.dev/vite-tanstack-config` are load-bearing per `AGENTS.md`;
  left untouched.

## Security Findings

- No hardcoded secrets, tokens, or keys in source (pattern scan: 0 hits);
  `.env.example` holds public `VITE_*` placeholders only. The default
  contact email in `siteConfig` is a public contact address, overridable
  by env — not a credential.
- All `target="_blank"` links carry `rel="noreferrer noopener"`.
- `dangerouslySetInnerHTML` exists only in the unused shadcn `chart.tsx`.
  JSON-LD payloads are static strings. Forms POST JSON to env-configured
  endpoints with no client-side secret handling; add honeypot/rate-limiting
  at the chosen endpoint if spam becomes a problem.
- CSRF middleware remains explicitly wired in `src/start.ts` (per
  AGENTS.md); SSR error pages leak no stack traces to users.
- Marketplace URL (`ukown812.luminora-theme`) verified live externally —
  note the publisher id genuinely differs from the GitHub handle
  (`unkown812`); not a typo.

## Performance Findings

- Per-route code splitting is healthy (small route chunks in build output);
  the unused UI kit does not reach the client bundle.
- `og-image.png` is 332 KB — acceptable for social cards.
- Google Fonts stylesheet is render-blocking with `display=swap` and
  preconnect hints; self-hosting would be a future optimization.
- Fixed the lightbox-style listener churn class of bugs remains absent:
  all remaining effects clean up listeners/observers/RAF correctly.

## Documentation Findings

- README encoding damage repaired; route map, theme-support claim,
  validation snapshot, and deployment notes corrected (BUG-009/018).
- `DESIGN_SYSTEM.md`, `TECHNICAL_ARCHITECTURE.md`, `DEPLOYMENT.md`
  corrected to describe the current implementation (fonts, tokens, output
  dirs, domain/endpoint checklist).
- `DESIGN.md` (untracked) is the third-party Sketch analysis the redesign
  follows; `styles.css` token mapping to it is accurate.

## Final Health Summary

- **Total issues discovered:** 24
- **Critical:** 0
- **High:** 4
- **Medium:** 7
- **Low:** 8
- **Info:** 5
- **Issues fixed:** 19 (+1 partial: security headers BUG-023, +1 partial: tests BUG-024)
- **Issues remaining:** 3 open info items, 1 accepted design decision, 2 partials (see Remaining)
- **Tests passing:** Yes (16/16, 2 files)
- **Build status:** Passing (default and Netlify presets)
- **Overall project health:** Good — typecheck, tests, lint (0 errors), and
  both production builds pass; the one styling regression class, SEO/a11y
  heading gaps, dead code/config, and documentation drift from the
  in-progress redesign are resolved. Remaining work is owner decisions
  (dependency pruning, endpoint provisioning, optional dark-mode toggle)
  rather than defects.
