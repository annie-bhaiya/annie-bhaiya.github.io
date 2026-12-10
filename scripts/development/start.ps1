# Start Astro's local development server.
$ErrorActionPreference = 'Stop'
Set-Location (Resolve-Path (Join-Path $PSScriptRoot '../..'))
pnpm dev @args
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
