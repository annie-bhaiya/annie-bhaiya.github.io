# Project scripts

Run these PowerShell scripts from any directory. Use Node.js 20 and pnpm 9. From the repository root, commands look like `pwsh ./scripts/development/start.ps1` (or `powershell -File .\scripts\development\start.ps1` on Windows PowerShell).

## Development

| Script | Purpose |
| --- | --- |
| [`development/setup.ps1`](development/setup.ps1) | Install the lockfile dependencies |
| [`development/start.ps1`](development/start.ps1) | Start the Astro development server |
| [`development/build.ps1`](development/build.ps1) | Build `dist/` locally |

## Testing

| Script | Purpose |
| --- | --- |
| [`testing/check.ps1`](testing/check.ps1) | Run Astro and TypeScript diagnostics |
| [`testing/validate-docs.ps1`](testing/validate-docs.ps1) | Check local links in Markdown documentation |
| [`testing/smoke.ps1`](testing/smoke.ps1) | Check generated routes and local asset links |
| [`testing/verify.ps1`](testing/verify.ps1) | Run diagnostics, documentation checks, build, and smoke checks |

There is no unit test suite in this repository. `verify.ps1` runs the checks that currently exist and is also the GitHub Actions build gate.

## Production

| Script | Purpose |
| --- | --- |
| [`production/build.ps1`](production/build.ps1) | Run all release checks and build `dist/` |
| [`production/preview.ps1`](production/preview.ps1) | Preview an existing build locally |
| [`production/deploy.ps1`](production/deploy.ps1) | Commit, push, and confirm the GitHub Pages workflow |

To deploy reviewed changes from `main`:

```powershell
pwsh ./scripts/production/deploy.ps1 -StageAll -CommitMessage "Describe the change"
```

`-StageAll` stages all unignored changes, so review the printed file list before answering `yes`. Omit `-StageAll` to use only files already staged. `-Yes` skips the interactive confirmation when you have already reviewed the changes. The script refuses to push if the branch is not `main`, the local branch is behind the remote, verification fails, or any uncommitted files remain. A successful push triggers `.github/workflows/deploy.yml`; the script waits for that workflow to finish and reports its result. It never pushes `dist/` directly.
