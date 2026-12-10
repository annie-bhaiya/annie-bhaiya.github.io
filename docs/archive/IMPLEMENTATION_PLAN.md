# Portfolio Implementation Plan: divyansh.live

> Historical plan from 23 November 2026. The site has evolved since this was written; use the [current architecture guide](../ARCHITECTURE.md) and [specification index](../../specs/README.md) for active guidance. Paths and implementation details below are preserved as originally planned.

Prepared on 23 November 2026. This plan details the execution steps to build and verify the personal engineering portfolio for Divyansh Jain (`divyansh.live`) following the approved specifications now stored in `specs/`, with the current architecture guide at `docs/ARCHITECTURE.md`.

---

## 1. Objectives & Principles

* **Identity & Position:** Divyansh Jain, CEO of DocYard, General Engineering student at IIT Mandi.
* **Sole Contact:** `divyansh@docyard.live` across all actions, controls, and footers.
* **Design Philosophy:** Editorial technical minimalism, Warm Paper (`#FAF9F6`) default with Carbon Ink (`#111113`) dark theme, 60ch reading measure, Himalayan Pine accent (`#0F6E4A` / `#34D399`), zero decorative fluff (no skill bars, no 3D gimmicks, no fake metrics).
* **Authentic Evidence:** Real DocYard screenshots from `docyard/design-applied/` and verified public GitHub repository links for engineering systems.
* **Production Gating:** Personal portrait restricted to development mode (`import.meta.env.DEV`); production layout uses text-first presentation. Writing and build updates omitted initially.

---

## 2. Implementation Phases

### Phase 1: Project Initialization & Configuration
- Set up `package.json` with Astro 5 and TypeScript.
- Configure `astro.config.mjs` for static pre-rendering (`output: 'static'`).
- Configure `tsconfig.json` with strict TypeScript checks.
- Set up directory structure: `src/components/`, `src/layouts/`, `src/pages/`, `src/styles/`, `src/data/`, `public/images/`.

### Phase 2: Design Tokens, Typography & Assets
- Create `src/styles/tokens.css` defining Warm Paper and Carbon Ink color tokens, font families, and spacing scale.
- Create `src/styles/global.css` with semantic CSS reset, container constraint (`min(60ch, calc(100% - 2 * var(--gutter)))`), typography scale, and focus outlines.
- Import Google Fonts (`Instrument Serif` and `Geist`) with robust system fallbacks (`Georgia` and system sans-serif).
- Copy verified screenshots from `docyard/design-applied/` into `public/images/` (`documents-1440.png`, `health-restored-1440.png`, `applications-1440.png`, `editor-desktop.png`).

### Phase 3: Data Architecture & Components
- Implement `src/data/profile.ts` with single source of truth:
  - Role: CEO, DocYard
  - Email: `divyansh@docyard.live`
  - Socials: GitHub, LinkedIn, X, Instagram, YouTube, Telegram
  - Repositories: `annie-bhaiya/rp`, `annie-bhaiya/agentkey-policy-proxy`, `annie-bhaiya/midnight-ghost`, `annie-bhaiya/cryptowall`, `annie-bhaiya/docyard-website`, `annie-bhaiya/highlift`.
- Build UI components:
  - `Header.astro`: Quiet, non-sticky, identity link, navigation anchors (`Work`, `Logs`, `Now`, `Contact`), and theme toggle.
  - `ThemeToggle.astro`: Fast inline theme script in `<head>` to prevent flash of incorrect theme, accessible button with `aria-pressed`.
  - `CopyEmail.astro`: Interactive button copying `divyansh@docyard.live` with `aria-live="polite"` status and mailto fallback.
  - `DocYardCard.astro`: Softly filled surface featuring status, CEO title, problem statement, target audience (JEE/NEET/CUET aspirants & civic IDs), capabilities, live link, and screenshot.
  - `VentureRow.astro`: Factual editorial rows for HighLift Pages (Jun–Aug 2026), chehra.ai (2024), and rutwa.in.
  - `WorkCard.astro`: Selected engineering work with verified GitHub repository links.
  - `Footer.astro`: Contact invitation, single visible email address, copy/send buttons, and all 6 social profiles.

### Phase 4: Layouts & Pages
- `src/layouts/BaseLayout.astro`:
  - Semantic landmarks (`<header>`, `<main id="main">`, `<footer>`).
  - Skip-to-content link for keyboard users.
  - OpenGraph, Twitter card metadata, and JSON-LD structured data (`WebSite` and `Person` with all 6 `sameAs` links).
  - Head theme initialization script.
- `src/pages/index.astro`:
  - Hero with H1 ("Building simpler ways to manage sensitive documents."), supporting bio, CTA buttons, and context line.
  - DocYard spotlight (`#work`).
  - Previous ventures log (`#logs`).
  - Selected engineering work (`#lab`).
  - Personal note ("A little beyond the work" with dev-mode portrait logic).
  - Contact section (`#contact`).
- `src/pages/now.astro`:
  - Dated `/now` page with last updated timestamp ("23 November 2026").
- `src/pages/404.astro`:
  - Minimalist 404 page with return link.

### Phase 5: Verification & Acceptance
- Run `pnpm build` (or `npm run build`) to ensure clean compilation.
- Verify static HTML output in `dist/`.
- Validate that:
  - No references to "Co-founder" or "CTO" exist in user-facing copy.
  - Only `divyansh@docyard.live` is displayed.
  - No calls to or dependencies on `divyansh.md` exist.
  - All 6 social links and verified GitHub repo links resolve accurately.
  - Light and dark themes function seamlessly without layout shift.
