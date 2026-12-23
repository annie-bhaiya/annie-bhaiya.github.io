# Architecture and development

This guide describes the current Astro site. For product and editorial requirements, see the [specification index](../specs/README.md).

## Project layout

```text
.
├── specs/                  Product, content, design, and page specifications
├── docs/                   Development guides and archived plans
├── scripts/                PowerShell workflows for local work and deployment
├── deployment/             GitHub Pages CNAME and .nojekyll
├── src/
│   ├── components/         Shared Astro UI components and icons
│   ├── data/profile.ts     Shared identity, links, projects, and ventures
│   ├── layouts/            Page shells and metadata
│   ├── pages/              File-based routes, including work/ and ventures/
│   ├── scripts/            Procedural terrain renderer and worker
│   └── styles/             Global styles and design tokens
├── .github/workflows/      GitHub Pages deployment
└── astro.config.mjs        Static build configuration
```

The local `docyard/` directory contains private research and audit material. It is ignored by Git and is not required to build the site. Astro copies only `deployment/` as its public directory. Components import selected images from `public/images/` through Astro's asset pipeline. Sharp generates WebP versions at build time. The `src/data/marks.ts` registry maps detail routes to their logos.

## Rendering and data

Astro generates static HTML into `dist/`. Pages under `src/pages/` define the routes. `BaseLayout.astro` owns the shared document shell, metadata, navigation, and footer; `ArticleLayout.astro` is used for detail pages. Shared profile data lives in `src/data/profile.ts`. Update that registry when links, project summaries, or venture metadata change, then check any longer page copy in the corresponding `.astro` page.

Styles are in `src/styles/tokens.css`, `src/styles/global.css` and `src/styles/print.css`, with component styles colocated in Astro files. The CSS tokens define colors, spacing and font stacks. Fontsource packages supply local WOFF2 files for Anton, Archivo and IBM Plex Mono. The local print assets in `src/assets/print/` supply Instrument Serif Italic, Caveat, their licenses and the paper texture. See the [design system](../DESIGN.md) for visual rules.

`Nameplate.astro` sets the name in Anton and the role on a strip of lime. `Relief.astro` layers a halftone portrait and a lime brushstroke over terrain rendered by a web worker. The portrait and a fallback ridgeline remain visible without JavaScript. When replacing `public/images/me/main.png`, update the silhouette in `Relief.astro` to match the new photograph.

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

Pushes to `main` trigger `.github/workflows/deploy.yml`. The workflow installs dependencies with the lockfile, runs `scripts/production/build.ps1`, and deploys `dist/` to GitHub Pages. For a local release, `scripts/production/deploy.ps1` verifies, commits, pushes, and waits for the workflow result. `deployment/CNAME` sets the custom domain. Keep media and research files out of this directory.

## Documentation maintenance

Keep requirements in `specs/`, implementation guidance in `docs/`, and the project entry point in the root [README](../README.md). Update the relevant spec when content or behavior is intentionally changed. The [original implementation plan](archive/IMPLEMENTATION_PLAN.md) is historical; it does not describe the current site.

## Missing pages across repositories

GitHub Pages selects a project's own 404 handler before the account site's handler. Keep deployment/404.html for direct requests to missing parent pages. The parent registers /missing-page.js at the root of divyansh.live to redirect subsequent top-level GET navigations that return 404, including paths owned by other repositories. It does no caching and leaves subresources and other statuses alone.

A first visit directly to another project's missing URL still depends on that project's handler. Other domains and more specific service worker scopes are independent. To test, visit the homepage, wait for the worker to activate, then open a nonexistent path under /link-in-bio/ in the same browser profile.
