# Architecture and development

This guide describes the current Astro site. For product and editorial requirements, see the [specification index](../specs/README.md).

## Project layout

```text
.
├── specs/                  Product, content, design, and page specifications
├── docs/                   Development guides and archived plans
├── scripts/                PowerShell workflows for local work and deployment
├── public/                 Static assets copied directly into the built site
│   ├── images/docyard/      Published DocYard screenshots
│   ├── images/logos/        Venture and product logos
│   └── images/me/           Personal photography
├── src/
│   ├── components/         Shared Astro UI components and icons
│   ├── data/profile.ts     Shared identity, links, projects, and ventures
│   ├── layouts/            Page shells and metadata
│   ├── pages/              File-based routes, including work/ and ventures/
│   ├── scripts/            Scroll interaction code
│   └── styles/             Global styles and design tokens
├── .github/workflows/      GitHub Pages deployment
└── astro.config.mjs        Static build configuration
```

The local `docyard/` directory contains private research and audit material. It is ignored by Git and is not required to build the site. Only reviewed, publishable images belong in `public/images/docyard/`.

## Rendering and data

Astro generates static HTML into `dist/`. Pages under `src/pages/` define the routes. `BaseLayout.astro` owns the shared document shell, metadata, navigation, and footer; `ArticleLayout.astro` is used for detail pages. Shared profile data lives in `src/data/profile.ts`. Update that registry when links, project summaries, or venture metadata change, then check any longer page copy in the corresponding `.astro` page.

Styles are in `src/styles/tokens.css` and `src/styles/global.css`, with component styles colocated in Astro files. The CSS token definitions are the implementation source for colors, spacing, and font stacks. The font stacks use local fallbacks; there is no `public/fonts/` directory.

## Local workflow

Use Node.js 20 and pnpm 9, matching the deployment workflow.

```sh
pnpm install --frozen-lockfile
pnpm dev
pnpm check
pnpm build
pnpm preview
```

`pnpm check` runs Astro and TypeScript diagnostics. `pnpm build` is the release gate. The preview command serves the built `dist/` output locally.

The [script index](../scripts/README.md) lists setup, verification, preview, and release commands. `scripts/testing/verify.ps1` combines diagnostics, Markdown links, a static build, and a generated route and asset check.

## Publishing

Pushes to `main` trigger `.github/workflows/deploy.yml`. The workflow installs dependencies with the lockfile, runs `scripts/production/build.ps1`, and deploys `dist/` to GitHub Pages. For a local release, `scripts/production/deploy.ps1` verifies, commits, pushes, and waits for the workflow result. `public/CNAME` sets the custom domain. Verify any new static asset path against `public/` and avoid adding private DocYard source files to the published directory.

## Documentation maintenance

Keep requirements in `specs/`, implementation guidance in `docs/`, and the project entry point in the root [README](../README.md). Update the relevant spec when content or behavior is intentionally changed. The [original implementation plan](archive/IMPLEMENTATION_PLAN.md) is historical; it does not describe the current site.
