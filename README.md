<!-- markdownlint-disable MD033 MD041 -->
<p align="center">
  <img src="./assets/logo/project-logo.png" alt="Luminora logo" width="96" />
</p>

<h1 align="center">Luminora</h1>

<p align="center">
  <strong>A calm, readable Visual Studio Code theme pair — presented through a polished TanStack Start product website.</strong>
</p>

<p align="center">
  <a href="https://github.com/unkown812/luminora-theme"><img src="https://img.shields.io/github/stars/unkown812/luminora-theme?style=for-the-badge&logo=github&label=Stars" alt="GitHub stars" /></a>
  <a href="https://github.com/unkown812/luminora-theme/issues"><img src="https://img.shields.io/github/issues/unkown812/luminora-theme?style=for-the-badge&logo=github&label=Issues" alt="GitHub issues" /></a>
  <a href="https://github.com/unkown812/luminora-theme/commits/UI-furnish"><img src="https://img.shields.io/github/last-commit/unkown812/luminora-theme/UI-furnish?style=for-the-badge&logo=github&label=Last%20Commit" alt="Last commit" /></a>
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=white" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-Strict-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS v4" />
</p>

<p align="center">
  <a href="https://luminora-theme.netlify.app"><img src="https://img.shields.io/badge/Live_Site-Netlify-00C7B7?style=for-the-badge&logo=netlify&logoColor=white" alt="Live site" /></a>
  <a href="https://marketplace.visualstudio.com/items?itemName=ukown812.luminora-theme"><img src="https://img.shields.io/badge/Install_on-Marketplace-748DAE?style=for-the-badge&logo=visualstudiocode&logoColor=white" alt="Install on VS Code Marketplace" /></a>
  <a href="#getting-started"><img src="https://img.shields.io/badge/Get_Started-Locally-9ECAD6?style=for-the-badge&logo=vite&logoColor=1f2937" alt="Get started locally" /></a>
  <a href="./documents/CodebaseAudit.md"><img src="https://img.shields.io/badge/Audit-Report-F5CBCB?style=for-the-badge&logo=checkmarx&logoColor=1f2937" alt="Audit report" /></a>
</p>

<p align="center">
  <img src="https://readme-typing-svg.demolab.com?font=Outfit&weight=600&size=22&duration=2800&pause=900&color=748DAE&center=true&vCenter=true&width=900&lines=Calm%2C+readable+VS+Code+themes;Consistent+Light+%26+Dark+syntax+language;Built+with+TanStack+Start+%2B+React+19+%2B+Tailwind+v4" alt="Animated project tagline" />
</p>

<p align="center">
  <img src="./assets/banner/project-banner.svg" alt="Luminora project banner" width="92%" />
</p>

<p align="center">
  <em>Luminora's product website showcases the theme's visual identity, design philosophy, installation flow, and calm coding experience.</em>
</p>

---

<h2 align="center">Overview</h2>

Luminora is a product website for a **Visual Studio Code theme pair** built around readability, accessibility-minded contrast, and a consistent syntax color language across **Light** and **Dark** modes. This repository contains the marketing/site experience — not just a static landing page, but a routed TanStack Start application with shared layout, theme support, responsive UI, and production-ready build tooling.

<table>
  <tr>
    <td align="center" width="33%">
      <h3>🎨 Design-Driven</h3>
      <p>Pastel Luminora palette, deliberate typography, and consistent visual language across pages.</p>
    </td>
    <td align="center" width="33%">
      <h3>⚡ Modern Stack</h3>
      <p>TanStack Start, React 19, Vite 8, Nitro, TypeScript, and Tailwind CSS v4.</p>
    </td>
    <td align="center" width="33%">
      <h3>✅ Audited</h3>
      <p>Includes a codebase audit report with fixes, validation results, and remaining deployment notes.</p>
    </td>
  </tr>
</table>

---

<h2 align="center">Features</h2>

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>Product Experience</h3>
      <ul>
        <li><strong>Multi-page marketing site</strong> — Home, Features, Themes, Comparisons, Gallery, Guides, Use cases, Pricing/Get Started, About, FAQ, Contact.</li>
        <li><strong>Light &amp; Dark VS Code theme pair</strong> — Luminora Light and Luminora Dark share one syntax color language (the website itself uses a fixed light editorial design).</li>
        <li><strong>Honest content</strong> — no fabricated testimonials, download counts, or unsupported claims.</li>
        <li><strong>Illustrated visual fallbacks</strong> — inline SVG illustrations where real screenshots are unavailable.</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <h3>Engineering Quality</h3>
      <ul>
        <li><strong>File-based routing</strong> with TanStack Router and per-route head metadata.</li>
        <li><strong>Typed configuration</strong> via <code>src/config/siteConfig.ts</code> and public <code>VITE_*</code> env support.</li>
        <li><strong>Accessibility-minded UI</strong> — semantic structure, labels, keyboard/focus considerations, reduced-motion support.</li>
        <li><strong>Validation</strong> — TypeScript, Vitest, ESLint, and production build checks.</li>
      </ul>
    </td>
  </tr>
</table>

---

<h2 align="center">Visuals &amp; Marketing Assets</h2>

<p align="center">
  <img src="./marketing-assets/banners/overview/github-readme-banner.png" alt="Luminora — Calm, readable VS Code themes" width="92%" />
</p>

<p align="center">
  <em>Authentic captures and promotional visuals from <a href="https://luminora-theme.netlify.app">luminora-theme.netlify.app</a>. Full asset kit documented in <a href="./marketing-assets/README.md">marketing-assets/README.md</a>.</em>
</p>

<table>
  <tr>
    <td align="center" width="50%">
      <img src="./marketing-assets/banners/launch/product-launch-banner.png" alt="Luminora Product Launch Banner" width="100%" />
      <br /><sub><strong>Product Launch Banner</strong> — Light Hero &amp; Dark Preview</sub>
    </td>
    <td align="center" width="50%">
      <img src="./marketing-assets/banners/overview/product-overview-banner.png" alt="Luminora Product Overview Banner" width="100%" />
      <br /><sub><strong>Product Overview</strong> — Two Moods, One Syntax Language</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="./marketing-assets/screenshots/features/code-preview-light.png" alt="Luminora Light interactive code preview" width="100%" />
      <br /><sub><strong>Luminora Light</strong> — Live Interactive Editor Preview</sub>
    </td>
    <td align="center" width="50%">
      <img src="./marketing-assets/screenshots/features/code-preview-dark.png" alt="Luminora Dark interactive code preview" width="100%" />
      <br /><sub><strong>Luminora Dark</strong> — Live Interactive Editor Preview</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="./marketing-assets/mockups/mobile/mobile-smartphone-showcase.png" alt="Luminora Mobile Responsive Showcase" width="100%" />
      <br /><sub><strong>Mobile Showcase</strong> — Responsive Desktop &amp; Mobile UI</sub>
    </td>
    <td align="center" width="50%">
      <img src="./marketing-assets/feature-cards/card-consistent-syntax.png" alt="Unified Syntax Language Feature Card" width="100%" />
      <br /><sub><strong>Feature Spotlight</strong> — Unified Syntax Language</sub>
    </td>
  </tr>
</table>

<details>
<summary><strong>Browse full marketing asset kit (<code>marketing-assets/</code>)</strong></summary>

| Category                   | Location                                                                                                     | Highlights                                                                                                                  |
| -------------------------- | ------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------- |
| **Screenshots**            | [`marketing-assets/screenshots/`](./marketing-assets/screenshots/)                                           | Desktop (`2880×1800`) &amp; mobile (`780×1688`) Light/Dark captures across all routes                                       |
| **Banners**                | [`marketing-assets/banners/`](./marketing-assets/banners/)                                                   | Launch (`1920×1080`), Overview, Features, Problem–Solution, CTA, Product Hunt (`1270×760`), GitHub (`1280×640`)             |
| **Social Media**           | [`marketing-assets/social/`](./marketing-assets/social/)                                                     | LinkedIn (`1200×627`, `1584×396`), Instagram (`1080×1080`, `1080×1350`, `1080×1920`), X (`1600×900`), Facebook (`1200×630`) |
| **Feature Cards**          | [`marketing-assets/feature-cards/`](./marketing-assets/feature-cards/)                                       | 4 feature spotlight cards (`1200×900`)                                                                                      |
| **Device Mockups**         | [`marketing-assets/mockups/`](./marketing-assets/mockups/)                                                   | Desktop browser frames &amp; dual smartphone mockups                                                                        |
| **QR Codes &amp; Exports** | [`marketing-assets/qr-codes/`](./marketing-assets/qr-codes/) &amp; [`exports/`](./marketing-assets/exports/) | Verified QR codes (PNG/SVG), WebP exports, printable PDF kit, and HTML sources                                              |

</details>

---

<h2 align="center">Technology Stack</h2>

<p align="center">
  <img src="https://skillicons.dev/icons?i=react,ts,vite,tailwind,vitest,git,github&perline=7" alt="Technology stack icons" />
</p>

<table>
  <tr>
    <th align="left">Layer</th>
    <th align="left">Technology</th>
    <th align="left">Purpose</th>
  </tr>
  <tr>
    <td>Framework</td>
    <td>TanStack Start + TanStack Router</td>
    <td>App shell, SSR, file-based routing, route head metadata</td>
  </tr>
  <tr>
    <td>UI</td>
    <td>React 19</td>
    <td>Component-driven interface and interactions</td>
  </tr>
  <tr>
    <td>Build</td>
    <td>Vite 8 + Nitro</td>
    <td>Fast dev/build pipeline and production output</td>
  </tr>
  <tr>
    <td>Styling</td>
    <td>Tailwind CSS v4 + CSS variables</td>
    <td>Design tokens, responsive layout, theme styling</td>
  </tr>
  <tr>
    <td>UI Primitives</td>
    <td>shadcn/ui + Radix</td>
    <td>Accessible UI primitives where useful</td>
  </tr>
  <tr>
    <td>Icons</td>
    <td>Lucide React</td>
    <td>Consistent icon system</td>
  </tr>
  <tr>
    <td>Testing</td>
    <td>Vitest + Testing Library</td>
    <td>Route/app behavior verification</td>
  </tr>
</table>

> [!NOTE]
> Badges and icons above reflect technologies actually used in this repository. No download counts, coverage percentages, or fabricated project metrics are included.

---

<h2 align="center">Architecture</h2>

```mermaid
flowchart TD
    A["User Browser"] --> B["TanStack Router"]
    B --> C["Root Shell (__root.tsx)"]
    C --> D["ThemeProvider + SiteLayout"]
    D --> E["Route Pages"]
    E --> E1["Home / Features / Gallery"]
    E --> E2["Themes / Pricing / About"]
    E --> E3["FAQ / Contact"]
    D --> F["Shared Site Components"]
    F --> F1["Navbar / Footer"]
    F --> F2["Reveal / StatCounter / Lightbox"]
    F --> F3["Theme / Preloader / Cursor / CTA"]
    E --> G["siteConfig.ts"]
    G --> H["Public VITE_* Env Vars / Fallbacks"]
    C --> I["server.ts + start.ts"]
    I --> J["SSR Error Handling / CSRF Middleware"]
```

<h3 align="center">Route Map</h3>

```mermaid
flowchart LR
    Home["/ Home"] --> Features["/features"]
    Home --> Gallery["/gallery"]
    Home --> Themes["/themes"]
    Home --> Pricing["/pricing (Get Started)"]
    Home --> About["/about"]
    Home --> FAQ["/faq"]
    Home --> Contact["/contact"]
    Home --> Comparisons["/comparisons"]
    Home --> Guides["/guides"]
    Home --> UseCases["/use-cases"]
```

---

<h2 align="center">Project Structure</h2>

```text
.
├── assets/                     # README/showcase assets
│   ├── banner/
│   └── logo/
├── documents/
│   └── CodebaseAudit.md        # Audit report and validation summary
├── public/                     # Static public files (favicon, icons, robots, sitemap)
├── src/
│   ├── components/
│   │   ├── site/               # Shared site components/layout
│   │   └── ui/                 # shadcn/ui primitives
│   ├── config/
│   │   └── siteConfig.ts       # Central public config + env fallbacks
│   ├── lib/                    # Utilities/error handling
│   ├── routes/                 # File-based TanStack routes
│   ├── styles.css              # Tailwind v4 + design tokens
│   ├── router.tsx
│   ├── server.ts
│   └── start.ts
├── README.md
└── package.json
```

---

<h2 align="center">Getting Started</h2>

### Prerequisites

- **Node.js** (LTS recommended)
- **npm** (repository includes `package-lock.json`; `bun.lock` also exists)

### Installation

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

### Production Build

```bash
npm run build
```

### Preview Build

```bash
npm run preview
```

---

<h2 align="center">Available Scripts</h2>

| Command              | Description                          |
| -------------------- | ------------------------------------ |
| `npm run dev`        | Start Vite/TanStack Start dev server |
| `npm run build`      | Create production build              |
| `npm run build:dev`  | Create development-mode build        |
| `npm run preview`    | Preview production build             |
| `npm run lint`       | Run ESLint                           |
| `npm run format`     | Format with Prettier                 |
| `npm run test`       | Run Vitest once                      |
| `npm run test:watch` | Run Vitest in watch mode             |

Additional checks:

```bash
npx tsc --noEmit
npx vitest run src/test/app-routing.test.tsx
```

---

<h2 align="center">Configuration</h2>

Public configuration lives in `src/config/siteConfig.ts` and supports `VITE_*` environment variables (see `.env.example`).

```bash
# .env.example
VITE_SITE_URL=https://example.com
VITE_CONTACT_FORM_ENDPOINT=
VITE_NEWSLETTER_ENDPOINT=
VITE_GITHUB_URL=
VITE_MARKETPLACE_URL=https://marketplace.visualstudio.com/items?itemName=ukown812.luminora-theme
VITE_DOCS_URL=https://marketplace.visualstudio.com/items?itemName=ukown812.luminora-theme
VITE_CONTACT_EMAIL=
```

> [!IMPORTANT]
> Do not expose secrets in frontend code. Only public `VITE_*` values should be used in client-facing configuration.

---

<h2 align="center">Quality & Audit</h2>

The repository includes a detailed audit report: **[documents/CodebaseAudit.md](./documents/CodebaseAudit.md)**.

It documents:

- Issues found during a codebase audit
- Fixes applied
- Validation results
- Remaining deployment/config follow-ups

Recent validation snapshot (from the audit):

| Check                           | Status                                                            |
| ------------------------------- | ----------------------------------------------------------------- |
| TypeScript (`npx tsc --noEmit`) | PASS                                                              |
| Tests (`npm run test`)          | PASS (2 files / 16 tests)                                         |
| Build (`npm run build`)         | PASS                                                              |
| ESLint (`npm run lint`)         | PASS — 0 errors (6 pre-existing react-refresh warnings in shadcn) |

---

<h2 align="center">Deployment Notes</h2>

- Build output: `.output/` with the default preset; on Netlify (`NITRO_PRESET=netlify` in `netlify.toml`) static assets go to `dist/` and the server function to `.netlify/functions-internal/`.
- Keep `VITE_SITE_URL`, `public/robots.txt`, and `public/sitemap.xml` on the deployed domain (`https://luminora-theme.netlify.app`).
- Configure real contact/newsletter endpoints before relying on form submissions.
- This project is Lovable-connected; follow `AGENTS.md` for platform-managed constraints.

---

<h2 align="center">Documentation</h2>

- [AGENTS.md](./AGENTS.md) — Repository/agent instructions and Lovable constraints
- [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md) — Design system notes
- [TECHNICAL_ARCHITECTURE.md](./TECHNICAL_ARCHITECTURE.md) — Architecture summary
- [DEPLOYMENT.md](./DEPLOYMENT.md) — Deployment checklist
- [PROJECT_DESCRIPTION.md](./PROJECT_DESCRIPTION.md) — Product overview
- [LICENSE](./LICENSE) — MIT License
- [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md) — Community standards
- [CONTRIBUTING.md](./CONTRIBUTING.md) — Contribution guidelines
- [SECURITY.md](./SECURITY.md) — Security policy and vulnerability reporting
- [SUPPORT.md](./SUPPORT.md) — Support channels and getting help
- [documents/CodebaseAudit.md](./documents/CodebaseAudit.md) — Audit report

---

<h2 align="center">Community & Repository</h2>

<p align="center">
  <a href="https://github.com/unkown812/luminora-theme"><img src="https://img.shields.io/badge/GitHub-Repository-181717?style=for-the-badge&logo=github" alt="GitHub repository" /></a>
  <a href="https://github.com/unkown812/luminora-theme/issues"><img src="https://img.shields.io/badge/Report-Issue-F5CBCB?style=for-the-badge&logo=github&logoColor=1f2937" alt="Report issue" /></a>
  <a href="https://marketplace.visualstudio.com/items?itemName=ukown812.luminora-theme"><img src="https://img.shields.io/badge/VS_Code-Marketplace-748DAE?style=for-the-badge&logo=visualstudiocode&logoColor=white" alt="VS Code Marketplace" /></a>
</p>

<p align="center">
  <sub>Built for a calmer coding experience. README visuals use real repository assets, Mermaid diagrams, and verified badge URLs; no fake metrics were added.</sub>
</p>
