# divyansh.live

Divyansh Jain's personal portfolio, built with Astro and deployed as a static site to GitHub Pages.

## Get started

Use Node.js 20 and pnpm 9.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open the local URL printed by Astro. Before publishing, run:

```sh
pnpm check
pnpm build
```

## Where things live

| Path | Purpose |
| --- | --- |
| [`specs/`](specs/README.md) | Product, content, design, and page requirements |
| [`docs/`](docs/README.md) | Architecture guide and archived planning notes |
| [`scripts/`](scripts/README.md) | Development, testing, and production commands |
| `src/pages/` | Routes and page copy |
| `src/components/` | Shared Astro components |
| `src/data/profile.ts` | Shared identity, links, project, and venture data |
| `src/styles/` | Global styles and design tokens |
| `deployment/` | GitHub Pages domain and publishing markers |

The private local `docyard/` research directory and `divyansh.md` draft are excluded from Git. The site imports selected photographs, brand marks and DocYard screenshots from `public/images/`. Astro generates WebP images at build time, and the cover combines the portrait with SVG and canvas artwork.

See the [architecture and development guide](docs/ARCHITECTURE.md) for data flow, asset handling, and deployment.
