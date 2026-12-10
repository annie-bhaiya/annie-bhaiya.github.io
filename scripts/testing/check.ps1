# Run Astro and TypeScript diagnostics.
$ErrorActionPreference = 'Stop'
Set-Location (Resolve-Path (Join-Path $PSScriptRoot '../..'))
pnpm check
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
