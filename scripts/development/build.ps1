# Build a local production artifact in dist/.
$ErrorActionPreference = 'Stop'
Set-Location (Resolve-Path (Join-Path $PSScriptRoot '../..'))
pnpm build
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
