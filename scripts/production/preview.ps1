# Serve the latest production build locally.
$ErrorActionPreference = 'Stop'
Set-Location (Resolve-Path (Join-Path $PSScriptRoot '../..'))
if (-not (Test-Path -LiteralPath 'dist')) {
    Write-Error 'No dist/ build found. Run scripts/development/build.ps1 first.'
    exit 1
}
pnpm preview @args
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
