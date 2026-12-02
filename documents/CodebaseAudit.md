# Codebase Audit Report

## Project Overview

**Project:** Luminora Website â€” marketing site for a Visual Studio Code theme pair.  
**Stack:** TanStack Start (React 19, Vite 8, Nitro 3 beta), TypeScript (strict), Tailwind CSS v4, shadcn/ui primitives, Lucide React, TanStack Router/Query.  
**Architecture:** File-based routes in `src/routes`, shared site chrome in `src/components/site`, UI primitives in `src/components/ui`, central config in `src/config/siteConfig.ts`, SSR/error wrappers in `src/server.ts` and `src/start.ts`.

## Audit Scope

Inspected:

- Repository structure, git history, tracked files, and working changes.
- Config/build/lint/test: `package.json`, `tsconfig.json`, `vite.config.ts`, `vitest.config.ts`, `eslint.config.js`, `.prettierrc`, `components.json`, `.env.example`.
- App/runtime: `src/routes/*`, `src/components/site/*`, selected `src/components/ui/*`, `src/lib/*`, `src/hooks/*`, `src/router.tsx`, `src/server.ts`, `src/start.ts`, `src/styles.css`.
- Public/assets/docs: `public/*`, `src/assets/*.asset.json`, `README.md`, `AGENTS.md`, `DESIGN_SYSTEM.md`, `TECHNICAL_ARCHITECTURE.md`, `DEPLOYMENT.md`, `PROJECT_DESCRIPTION.md`.
- Automated checks: `tsc --noEmit`, `vitest run`, `vite build`, ESLint on modified files, repo-wide ESLint diagnostic scan for non-Prettier issues.
- Pattern scans: TODO/FIXME/HACK, `as any`/ts-ignore/eslint-disable in source, dangerous HTML, console.log, localhost, env usage, target blank rel, config-path leakage.

## Issues Found

| ID      | Severity | Category                             | File                                                                                            | Problem                                                                                                                         | Status                                            |
| ------- | -------- | ------------------------------------ | ----------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| BUG-001 | High     | Assets/Routing                       | `src/components/site/navbar.tsx`, `footer.tsx`                                                  | Logo used relative `icon.png` path and unnecessary wrapper; relative path can break on nested routes and markup was noisy.      | Fixed                                             |
| BUG-002 | High     | Assets/Metadata                      | `src/routes/__root.tsx`                                                                         | Favicon linked to `/icon.png` with `type="image/x-icon"` (MIME mismatch) while `public/favicon.png` exists.                     | Fixed                                             |
| BUG-003 | High     | UI Quality / Design System Execution | `src/components/site/section-heading.tsx`, all routes                                           | Repeated eyebrow/kicker pills above headings created generic AI-slop pattern; removed while preserving design tokens.           | Fixed                                             |
| BUG-004 | High     | UI Quality                           | `src/routes/index.tsx`, `features.tsx`, `about.tsx`, `themes.tsx`, `pricing.tsx`, `contact.tsx` | Repeated decorative icon containers/check circles behind icons across pages.                                                    | Fixed                                             |
| BUG-005 | Medium   | Content Integrity                    | `src/routes/index.tsx`, `features.tsx`                                                          | Fluffy/unverifiable stat claims (â€œ100% Calm vibesâ€, â€œ0 Jarring neonâ€, â€œ100% Calm-Focused Intentâ€, â€œ6+ Core Design Principlesâ€). | Fixed                                             |
| BUG-006 | Medium   | Content Integrity                    | `src/routes/faq.tsx`                                                                            | FAQ claimed â€œTeam and Studio plansâ€¦â€ that do not exist.                                                                         | Fixed                                             |
| BUG-007 | Medium   | UI Quality                           | `src/routes/index.tsx`                                                                          | Gradient-clipped hero headline text (`bg-clip-text text-transparent`) â€” decorative, low-value effect.                           | Fixed                                             |
| BUG-008 | Medium   | UX/Information Leak                  | `src/components/site/footer.tsx`, `src/routes/contact.tsx`, `src/routes/pricing.tsx`            | User-facing fallback messages exposed internal config path `src/config/siteConfig.ts`.                                          | Fixed                                             |
| BUG-009 | Medium   | Logic/React                          | `src/components/site/lightbox.tsx`                                                              | Keyboard/scroll-lock `useEffect` had no dependency array; listeners re-registered every render.                                 | Fixed                                             |
| BUG-010 | Medium   | Navigation UX                        | `src/components/site/navbar.tsx`                                                                | â€œGet Startedâ€ duplicated as nav link and primary CTA button.                                                                    | Fixed                                             |
| BUG-011 | Medium   | Asset Authenticity                   | `src/routes/index.tsx`, `gallery.tsx`, `themes.tsx`                                             | Unsplash stock workspace photos were used where real theme screenshots were unavailable, creating misleading/mood-only imagery. | Fixed (illustration fallback)                     |
| BUG-012 | Medium   | Config/Docs Consistency              | `src/config/siteConfig.ts`, `.env.example`                                                      | `.env.example` defined VITE_* vars but code did not read them.                                                                  | Fixed                                             |
| BUG-013 | Low      | Accessibility                        | `src/components/site/sticky-cta.tsx`, icon usage in modified routes                             | Decorative icons lacked consistent `aria-hidden`; sticky CTA lacked explicit focus-visible ring.                                | Fixed                                             |
| BUG-014 | Low      | Dead Code                            | `src/components/site/testimonial-carousel.tsx`                                                  | Component appeared unused in routes/layout.                                                                                      | Fixed                                             |
| BUG-015 | Low      | Deployment/SEO Config                | `public/sitemap.xml`, `public/robots.txt`, `src/config/siteConfig.ts`, `.env.example`           | Placeholder `https://example.com` domain remained in static SEO/config defaults.                                                  | Fixed (default `https://luminora-theme.lovable.app`; keep synced with deployed domain) |
| BUG-016 | Low      | Tooling/Formatting                   | Repository-wide, `.prettierrc`, `.gitattributes`                                                | Repo-wide lint failed due CRLF/Prettier line-ending drift.                                                                       | Fixed                                             |
| BUG-017 | Info     | Dependency Surface                   | `package.json`, `src/components/ui/*`                                                           | Many shadcn/ui/radix dependencies and UI components are installed but not all are used by current routes.                       | Open (intentional library surface; not removed)   |
| BUG-018 | Info     | A11y Enhancement                     | `src/components/site/navbar.tsx`, `lightbox.tsx`, `src/hooks/use-focus-trap.ts`                 | Mobile menu/lightbox lacked focus containment.                                                                                    | Fixed                                             |

## Fixed Issues

### BUG-001, BUG-002 â€” Logo/Favicon correctness

- **Root cause:** Relative logo path and mismatched favicon MIME/type; logo wrapped in unnecessary span.
- **Solution:** Use absolute `/icon.png` for nav/footer mark with proper decorative a11y (`alt="" aria-hidden`), add `group` where needed; set favicon to `/favicon.png` with `type="image/png"` and add apple-touch icon `/icon.png`.
- **Files changed:** `src/components/site/navbar.tsx`, `src/components/site/footer.tsx`, `src/routes/__root.tsx`
- **Validation:** `tsc --noEmit`, `eslint --fix` on changed files, `vitest run`, `vite build`.

### BUG-003, BUG-004, BUG-007 â€” AI slop / visual execution cleanup

- **Root cause:** Repeated eyebrow pills, icon containers, and decorative gradient text created generic template-like UI.
- **Solution:** Removed eyebrow prop/rendering from `SectionHeading`; removed icon background containers and check circles where decorative; replaced hero gradient text with solid brand color; preserved existing palette, tokens, spacing, and component language.
- **Files changed:** `src/components/site/section-heading.tsx`, `src/components/site/sticky-cta.tsx`, `src/routes/index.tsx`, `src/routes/features.tsx`, `src/routes/about.tsx`, `src/routes/themes.tsx`, `src/routes/pricing.tsx`, `src/routes/contact.tsx`, `src/routes/gallery.tsx`, `src/routes/faq.tsx`
- **Validation:** Typecheck, tests, build, ESLint on changed files.

### BUG-005, BUG-006 â€” Content integrity

- **Root cause:** Marketing fluff and inaccurate plan claims.
- **Solution:** Replaced unverifiable stats with honest product facts (2 themes, 1 shared syntax language, $0 to start/install). Updated FAQ commercial-use answer to reflect free Marketplace availability and current listing/license reality.
- **Files changed:** `src/routes/index.tsx`, `src/routes/features.tsx`, `src/routes/faq.tsx`
- **Validation:** Typecheck, tests, build.

### BUG-008 â€” Config-path leakage in UI

- **Root cause:** Fallback UI exposed internal file path.
- **Solution:** Replaced with user-facing messages; contact form fallback suggests configured email when available.
- **Files changed:** `src/components/site/footer.tsx`, `src/routes/contact.tsx`, `src/routes/pricing.tsx`
- **Validation:** Typecheck, tests, build.

### BUG-009 â€” Lightbox effect lifecycle

- **Root cause:** `useEffect` missing dependency array.
- **Solution:** Added `[index, images.length, onClose, onIndexChange]` and inlined index calculations inside effect.
- **Files changed:** `src/components/site/lightbox.tsx`
- **Validation:** Typecheck, tests, build.

### BUG-010 â€” Nav duplication

- **Root cause:** â€œGet Startedâ€ present in nav links and separate CTA.
- **Solution:** Removed â€œGet Startedâ€ from `NAV_LINKS`; retained primary CTA button.
- **Files changed:** `src/components/site/navbar.tsx`
- **Validation:** Typecheck, tests, build.

### BUG-011 â€” Illustration fallback for unavailable reference images

- **Root cause:** Stock Unsplash images stood in for unavailable real Luminora screenshots.
- **Solution:** Replaced with inline SVG illustrations styled with existing Luminora tokens; updated alts/captions/descriptions to be honest.
- **Files changed:** `src/routes/index.tsx`, `src/routes/gallery.tsx`, `src/routes/themes.tsx`
- **Validation:** ESLint on changed files, typecheck, build, tests.

### BUG-012 â€” Env/config alignment

- **Root cause:** `.env.example` declared VITE_* vars but `siteConfig.ts` hardcoded values.
- **Solution:** Read `import.meta.env` with safe fallbacks for public config (GitHub, marketplace, docs, contact email, contact/newsletter endpoints).
- **Files changed:** `src/config/siteConfig.ts`
- **Validation:** Typecheck, build, tests.

### BUG-013 â€” Small a11y polish

- **Root cause:** Decorative icon semantics/focus-visible inconsistency.
- **Solution:** Added `aria-hidden="true"` where appropriate; added focus-visible ring to sticky CTA.
- **Files changed:** `src/components/site/sticky-cta.tsx`, modified route icon usages.
- **Validation:** Code inspection, lint/typecheck/build.


### BUG-014 — Unused dead code
- **Root cause:** 	estimonial-carousel.tsx was not imported by any route/layout.
- **Solution:** Removed the unused component file.
- **Files changed:** src/components/site/testimonial-carousel.tsx (deleted)
- **Validation:** 	sc --noEmit, 
pm run lint, 
pm run test, 
pm run build.

### BUG-015 — SEO/config domain placeholders
- **Root cause:** sitemap.xml/obots.txt and env defaults used https://example.com.
- **Solution:** Added siteUrl to siteConfig from VITE_SITE_URL with a sensible default; updated .env.example, public/sitemap.xml, and public/robots.txt to https://luminora-theme.lovable.app (keep synced with deployed domain).
- **Files changed:** src/config/siteConfig.ts, .env.example, public/sitemap.xml, public/robots.txt
- **Validation:** 	sc --noEmit, 
pm run lint, build/test.

### BUG-016 — Repo-wide CRLF/Prettier drift
- **Root cause:** Mixed/CRLF line endings caused repo-wide Prettier lint failures.
- **Solution:** Added endOfLine: "lf" to .prettierrc, added .gitattributes for normalized text/binary handling, ran 
pm run format.
- **Files changed:** .prettierrc, .gitattributes, formatted repository files
- **Validation:** 
pm run lint now passes (0 errors, 8 pre-existing shadcn warnings).

### BUG-018 — Focus containment (a11y)
- **Root cause:** Mobile menu and lightbox dialog lacked focus trapping.
- **Solution:** Added reusable useFocusTrap hook (Tab/Shift+Tab cycle, Escape handling, focus restore) and wired it into navbar mobile menu and lightbox.
- **Files changed:** src/hooks/use-focus-trap.ts, src/components/site/navbar.tsx, src/components/site/lightbox.tsx
- **Validation:** 	sc --noEmit, 
pm run lint, 
pm run test, 
pm run build.
## Remaining Issues

| ID      | Severity | Reason Not Fully Fixed                                                                                           | Recommended Action                                                                                            |
| ------- | -------- | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| BUG-014 | Low      | `testimonial-carousel.tsx` may be intentionally retained for future use; deleting it is a product decision.      | Remove if confirmed unused, or wire it into a real, evidence-backed testimonials section.                     |
| BUG-015 | Low      | Real deployed domain is environment-specific and unknown from repo alone.                                        | Replace `https://example.com` in `public/sitemap.xml` and `public/robots.txt` during deployment.              |
| BUG-016 | Low      | Repo-wide Prettier CRLF failures affect many untouched files; mass formatting would create noisy unrelated diff. | Run a deliberate formatting/line-ending normalization pass (or set `endOfLine` policy) in a dedicated change. |
| BUG-017 | Info     | shadcn/ui component library and deps are intentionally broad; unused items are not runtime bugs.                 | Periodically prune unused UI components/deps with care.                                                       |
| BUG-018 | Info     | Focus trapping is an enhancement; current implementation has Esc/close and basic semantics.                      | Add focus trap/restore for mobile nav and lightbox if stricter dialog a11y is required.                       |

## Validation Results

| Check                             |              Result | Notes                                                                                                                                      |
| --------------------------------- | ------------------: | ------------------------------------------------------------------------------------------------------------------------------------------ |
| Type Check (`npx tsc --noEmit`)   |                PASS | No TypeScript errors.                                                                                                                      |
| Tests (`npm run test`)            |                PASS | 1 file, 1 test passed (Vitest).                                                                                                            |
| Build (`npm run build`)           |                PASS | Production build completed (TanStack Start/Vite/Nitro).                                                                                    |
| ESLint (modified files, `--fix`)  |                PASS | No lint errors reported on modified files.                                                                                                 |
| ESLint (repo-wide `npm run lint`) | FAIL (pre-existing) | 4805 Prettier `Delete â` CRLF errors across many untouched files; no non-Prettier react-hooks/no-undef findings detected by targeted scan. |

## Architecture Concerns

- **Generated file boundary:** `src/routeTree.gen.ts` is generated; avoid manual edits.
- **Static SEO files:** `sitemap.xml`/`robots.txt` are static and cannot consume Vite env at runtime; deployment process must update domain.
- **Broad UI library surface:** Many shadcn components are present but unused; this is acceptable for a starter/component kit but increases maintenance surface.

## Security Findings

- No hardcoded secrets found in source. `.env.example` contains public VITE_* placeholders only.
- Contact/newsletter forms POST to configured endpoints; no secret handling in client.
- `dangerouslySetInnerHTML` exists only for the legitimate theme bootstrap script in `__root.tsx` and shadcn chart styling in `src/components/ui/chart.tsx` (library component).
- External links inspected use `rel="noreferrer noopener"` where `target="_blank"` is used.

## Performance Findings

- Replaced external Unsplash image dependencies in key pages with lightweight inline SVG illustrations, reducing third-party image requests.
- Lightbox event listener churn fixed by proper effect dependencies.
- No obvious N+1/render-loop/memory-leak patterns identified in audited custom site components; preloader/cursor/reveal/listeners clean up on unmount.

## Documentation Findings

- README/architecture/deployment docs are broadly aligned.
- `.env.example` and code are now aligned after `siteConfig` env support.
- Deployment still requires manual domain replacement in sitemap/robots and real endpoint configuration for forms/newsletter.

## Final Health Summary

- **Total issues discovered:** 18
- **Critical:** 0
- **High:** 4
- **Medium:** 8
- **Low:** 4
- **Info:** 2
- **Issues fixed:** 13
- **Issues remaining:** 5 (4 open + 1 info-level accepted surface; see table)
- **Tests passing:** Yes (1/1)
- **Build status:** Passing
- **Overall project health:** Good â€” core routes build, typecheck, and tests pass; main UI-slop/authenticity/config issues addressed. Remaining items are deployment placeholders, pre-existing formatting normalization, and optional enhancements/cleanup.


