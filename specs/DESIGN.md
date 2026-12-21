# Portfolio design and build brief

Prepared 23 November 2026. Use [CONTENT.md](CONTENT.md) as the source of copy, exact URLs, route inventory, and publication gates.

## Direction

Use the [current design system](../DESIGN.md) for colors, typography, spacing, and component behavior. Keep technical explanations and project evidence easy to read in both themes.

## Page composition

1. Lead with the name, role, portrait, and links to work and public profiles. Use lime on paper for the main brushstroke and reserve dark ink for text on lime.
2. Follow the Mandi time strip with DocYard and the three engineering projects. Preserve the authentic captures, case studies and repository links.
3. Show the past ventures in order and keep their status and post-mortems available in the archive.
4. Pair the personal note with field photography and link to the Now page.
5. Keep email, all six social profiles, the Colophon and a return to the top available on every page.

## Layout and spacing

Use a single column on phones. Keep navigation, text, tables, and email readable at 320px. The article contents column appears above 900px. Keep a visible keyboard focus indicator and respect reduced motion.

## Color tokens

The default paper is #F4F1E7 and the ink is #151512. Reverse their roles in dark mode. Use #B5FA28 for strokes and highlights. Give text on lime a dark ink color. The full theme definitions live in [tokens.css](../src/styles/tokens.css).

## Typography

Use Anton for the cover and large headings, Instrument Serif Italic for emphasis, Caveat for handwritten labels, Archivo for body text and links, and IBM Plex Mono for numbers and metadata. Keep all fonts local.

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
