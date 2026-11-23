# Portfolio Architecture and Technical Implementation Guide

Prepared 23 November 2026. Implementation blueprint for `divyansh.live`.

## 1. System Principles

* **Static-First Performance:** Built with Astro, fully pre-rendered to static HTML. Zero runtime server dependencies.
* **Zero Third-Party Trackers:** No tracking pixels, heavy analytics widgets, or third-party fonts loaded at initial render.
* **Editorial Typography & Space:** Centered 60ch reading column, Instrument Serif headings, Instrument Sans body, system monospace code/dates.
* **Accessible by Default:** Full keyboard navigability, visible 2px focus outlines, screen-reader polite live regions, and contrast compliance across light and dark themes.

---

## 2. Directory Structure

```text
e:/divyansh.live/
├── docs/                     # Project specifications & source dossiers
│   ├── ARCHITECTURE.md       # Architecture & technical guide
│   ├── CONTENT.md            # Master content specification
│   ├── DESIGN.md             # Design tokens, layout & typography rules
│   ├── DOCYARD.md            # DocYard product & engineering dossier
│   ├── NOW.md                # /now route specification
│   ├── PROJECTS.md           # Engineering projects & repository index
│   └── VENTURES.md           # Venture histories & post-mortems
├── docyard/                  # Authentic DocYard source files & screenshots
│   ├── design-applied/       # Production screenshots (documents, health, editor)
│   ├── google-play/          # Store listings & metadata
│   └── company.md            # Core company problem & audience brief
├── public/
│   ├── fonts/                # Self-hosted Instrument Serif and Instrument Sans WOFF2
│   ├── images/               # Redacted screenshots & share card assets
│   └── favicon.svg           # Minimal SVG favicon
├── src/
│   ├── components/           # Reusable UI components
│   │   ├── Header.astro      # Site identity & primary navigation
│   │   ├── Footer.astro      # Contact section & social links
│   │   ├── CopyEmail.astro   # Interactive email copy button with aria-live
│   │   ├── ThemeToggle.astro # Warm Paper / Carbon Ink toggle
│   │   ├── DocYardCard.astro # Flagship project spotlight surface
│   │   ├── VentureRow.astro  # Factual venture rows
│   │   └── WorkCard.astro    # Compact engineering project entry
│   ├── content/              # Content collections
│   │   ├── ventures/         # Markdown post-mortems
│   │   └── work/             # Markdown case studies
│   ├── layouts/
│   │   ├── BaseLayout.astro  # HTML shell, metadata, theme script, skip-to-content
│   │   └── ArticleLayout.astro # Clean reading template for detail pages
│   ├── styles/
│   │   ├── tokens.css        # Color variables, typography tokens, spacing scale
│   │   └── global.css        # Reset, base styles, selection, focus indicators
│   ├── data/
│   │   └── profile.ts        # Single source of truth for links, title, email
│   └── pages/
│       ├── index.astro       # Homepage
│       ├── now.astro         # Dated /now page
│       └── 404.astro         # Accessible error page
├── astro.config.mjs          # Astro configuration (static output)
├── package.json              # Project dependencies & build scripts
└── tsconfig.json             # TypeScript configuration
```

---

## 3. Data Registry (`src/data/profile.ts`)

```typescript
export const profile = {
  name: "Divyansh Jain",
  title: "CEO, DocYard",
  institution: "IIT Mandi",
  degree: "B.Tech General Engineering",
  location: "Mandi, India",
  email: "divyansh@docyard.live",
  website: "https://divyansh.live",
  docyardUrl: "https://docyard.live",
  socials: [
    { label: "GitHub", url: "https://github.com/annie-bhaiya", hero: true },
    { label: "LinkedIn", url: "https://linkedin.com/in/annie-bhaiya", hero: true },
    { label: "X", url: "https://x.com/anniebhaiya", hero: true },
    { label: "Instagram", url: "https://instagram.com/annie.bhaiya", hero: false },
    { label: "YouTube", url: "https://youtube.com/@annie-bhaiya", hero: false },
    { label: "Telegram", url: "https://t.me/anniebhaiya", hero: false },
  ],
  verifiedRepos: {
    resolvePay: "https://github.com/annie-bhaiya/rp",
    agentKey: "https://github.com/annie-bhaiya/agentkey-policy-proxy",
    aegis9: "https://github.com/annie-bhaiya/midnight-ghost",
    circuitBreaker: "https://github.com/annie-bhaiya/cryptowall",
    docyardWeb: "https://github.com/annie-bhaiya/docyard-website",
    highlift: "https://github.com/annie-bhaiya/highlift"
  }
};
```

---

## 4. Key Component Implementations

### Theme Toggle (`ThemeToggle.astro`)
* Persists preference in `localStorage`.
* Inline script runs in `<head>` before render to eliminate theme flicker.
* Supports keyboard access and exposes `aria-pressed`.

### Copy Email (`CopyEmail.astro`)
* Single target: `divyansh@docyard.live`.
* Provides immediate visual state transition to "Email copied".
* Uses an off-screen `<span role="status" aria-live="polite">` element to announce the copied state to screen readers.
* Resets after 2000ms.
* Retains immediate `mailto:divyansh@docyard.live` fallback if clipboard API is unavailable.

### Portrait Handling
* In `src/components/AboutSection.astro`:
  ```astro
  ---
  const showPortrait = import.meta.env.DEV;
  ---
  <div class="about-container">
    <p>I'm studying B.Tech General Engineering at IIT Mandi...</p>
    {showPortrait && <img src="/images/portrait.jpg" alt="Divyansh Jain" class="dev-portrait" />}
  </div>
  ```
* In production builds, `showPortrait` evaluates to `false`, rendering an elegant text-only personal note without missing asset placeholders.

---

## 5. Performance and Accessibility Acceptance Criteria

* **LCP (Largest Contentful Paint):** $\le 2.5\text{s}$ on standard mobile network emulation.
* **CLS (Cumulative Layout Shift):** $\le 0.1$.
* **Initial First-Party JS:** $< 30\text{KB}$ compressed.
* **No-JS Fallback:** Full portfolio text, navigation anchors, social links, and email mailto links remain 100% usable with JavaScript disabled.
* **Contrast:** Minimum 4.5:1 for body copy and 3:1 for interactive borders/focus rings against adjacent backgrounds.
