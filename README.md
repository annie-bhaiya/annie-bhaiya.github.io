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
| `public/` | Files included in the published site |

The private local `docyard/` research directory and `divyansh.md` draft are excluded from Git. Published DocYard images are in `public/images/docyard/`.

See the [architecture and development guide](docs/ARCHITECTURE.md) for data flow, asset handling, and deployment.
