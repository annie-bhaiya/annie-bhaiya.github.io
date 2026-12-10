# Portfolio design and build brief

Prepared 23 November 2026. Use [CONTENT.md](CONTENT.md) as the source of copy, exact URLs, route inventory, and publication gates.

## Direction

Editorial technical minimalism, a narrow reading column, a light-first palette, a restrained dark alternative, real evidence, and selective interaction.

The impression should be a carefully maintained engineer's notebook: clear type, generous space, factual labels, and visible decisions. Put DocYard's purpose ahead of credentials. Let the venture history and technical work earn attention through substance.

Specific choices made for this build: Instrument Serif headings, Instrument Sans body, system monospace metadata, and a Himalayan Pine accent. These are design decisions, not additional biographical facts. Avoid gradients, glass effects, animated status dots, skill bars, role carousels, scroll hijacking, and decorative 3D.

## Page composition

1. **Header:** name left; Work, Logs, Now, Contact and theme control right. Quiet, non-sticky, no logo needed.
2. **Hero:** name/context, large product-outcome heading, short intro, primary DocYard link, Copy email button, three social links, location. All content is readable at first paint.
3. **DocYard spotlight:** one softly filled surface with status ("In development"), role/year ("CEO · 2026–present"), problem, target audience (exam aspirants & civic IDs), capabilities, and product link. Genuine screenshots from `docyard/design-applied/` share the row on wider screens; text-only is the complete fallback.
4. **Venture log:** three editorial rows with name, period, concise description, and lifecycle status ("Closed"); thin dividers. HighLift Pages (Jun 2026 – Aug 2026), chehra.ai (2024), rutwa.in.
5. **Engineering work:** three compact entries with direct links to verified GitHub repositories (`annie-bhaiya/rp`, `annie-bhaiya/agentkey-policy-proxy`, `annie-bhaiya/midnight-ghost`).
6. **Writing:** hairline-separated title/date rows, rendered only for completed entries (omitted initially).
7. **Personal note & imagery:** one short paragraph accompanied by authentic portrait and photography field notes (`/public/images/me/`), framed in Warm Paper / Carbon Ink surfaces with responsive captions.
8. **Contact/footer:** invitation, single visible address (`divyansh@docyard.live`), copy/send actions, all six labelled social links.

Homepage navigation targets must match [CONTENT.md](CONTENT.md). On child pages use `/#work`, `/#logs`, `/now`, and `/#contact`. Detail pages use the same shell, a back link, one H1, metadata, readable prose, evidence, and limitations.

## Layout and spacing

| Token / rule | Value |
| --- | --- |
| Reading measure | 60ch; never stretch essay prose beyond 75ch |
| Outer gutter | `clamp(1.25rem, 4vw, 3rem)` |
| Spacing scale | 4, 8, 12, 16, 24, 32, 48, 64, 96px |
| Section separation | 64px mobile; 96px desktop |
| Paragraph gap | 16px |
| List / log row padding | 20–24px block |
| Filled surface padding | 20px mobile; 28px desktop |
| Border | 1px; use chiefly between rows |
| Surface radius | 8px |
| Action radius | 999px; pill shape reserved for controls |

Use a centered `width: min(60ch, calc(100% - 2 * var(--gutter)))` container. Allow code blocks to scroll within themselves. Avoid whole-page horizontal overflow. Apply `min-width: 0` to grid children and wrap long addresses.

At widths below 640px: single column, header navigation wraps into a second visible row, actions wrap, socials form a readable two-column list. At 640px and above: permit two-column spotlight and compact work cards only if each remains readable. Prioritize content fit over fixed device categories.

## Color tokens

Warm Paper / Carbon Ink palette:

| Token | Warm Paper (default) | Carbon Ink |
| --- | --- | --- |
| `--canvas` | `#FAF9F6` | `#111113` |
| `--surface` | `#F0EFEA` | `#1A1A1E` |
| `--text` | `#1C1C1A` | `#ECECEA` |
| `--secondary` | `#51514B` | `#B4B4AC` |
| `--muted` | `#66665E` | `#A0A098` |
| `--divider` | `#DADAD2` | `#36363B` |
| `--control-border` | `#76766C` | `#85857D` |
| `--accent` | `#0F6E4A` | `#34D399` |
| `--on-accent` | `#FFFFFF` | `#111113` |

Use accent for links, primary actions, focus outlines, and current-work indicators. Closed ventures use neutral text and an explicit "Closed" label, not red failure badges.

First visit defaults to Warm Paper. A Light/Dark toggle persists an explicit preference in `localStorage`; applied before paint to avoid flash of incorrect theme (FOIT).

## Typography

| Use | Typeface / treatment |
| --- | --- |
| Display and section headings | Instrument Serif, 400; Georgia fallback |
| Body and controls | Instrument Sans, 400 / 600; system sans fallback |
| Code, dates, numeric values | System monospace; tabular numerals |
| H1 | `clamp(2.25rem, 1.5rem + 3.5vw, 4.5rem)`, 1.05 line height, -0.03em tracking |
| H2 | `clamp(1.75rem, 1.4rem + 1vw, 2.5rem)`, 1.15 line height |
| H3 | 20–24px; sans 600 for project names |
| Body | 18px desktop, 16px minimum mobile; 1.6 line height |
| Metadata | 14px minimum; sufficient contrast |

## Components and interaction behavior

### Links and buttons

Links navigate; buttons perform actions. Underline inline links with a 0.25em offset. All actions get clear hover, keyboard focus, and pressed states with a minimum 44×44px touch target area. Use a 2px accent focus outline with 3px offset.

### Email control

Shows `divyansh@docyard.live` as selectable text plus Copy email and Send email.
Copy changes to "Email copied" only after clipboard success, announces state through an accessible `aria-live="polite"` region, and resets after two seconds. Mailto fallback remains immediately usable.

### Venture rows

Semantic list with heading, period, description, and status. Ordered chronologically newest to oldest:
1. HighLift Pages (Jun 2026 – Aug 2026)
2. chehra.ai (2024)
3. rutwa.in (Prior)

### DocYard evidence surface

Use reviewed screenshots in `public/images/docyard/` to show the document vault and health check, with intrinsic dimensions and responsive sizing. Private source captures in `docyard/design-applied/` are local reference material; do not publish them directly. If media is unavailable, fall back to text.

### Personal photography and portrait handling

Authentic portrait and field photography (`/images/me/main.png` and `/images/me/photography.jpg`) are embedded with intrinsic dimensions (1254 × 1254 and 1174 × 2087), semantic figure tags, and responsive scaling.

## Build architecture

Static-first Astro implementation with TypeScript and vanilla CSS custom properties:

```text
src/
  components/       Header, Footer, CopyEmail, VentureRow, WorkEntry, ThemeToggle
  layouts/          BaseLayout, ArticleLayout
  styles/           tokens.css, global.css
  data/             profile.ts
  pages/            index.astro, now.astro, colophon.astro, 404.astro, work/, ventures/
public/
  images/           docyard screenshots, logos, personal photography
specs/
  CONTENT.md        Full content specification
  DESIGN.md         Design brief & tokens
  DOCYARD.md        DocYard product & technical dossier
  VENTURES.md       Venture post-mortems and history
  PROJECTS.md       Engineering work dossiers and repository index
  NOW.md            /now page specifications
docs/
  ARCHITECTURE.md   Current architecture and development guide
```

Shared profile data holds name, canonical URL, primary email (`divyansh@docyard.live`), and all six social profiles from [CONTENT.md](CONTENT.md).
