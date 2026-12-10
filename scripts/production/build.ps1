# Create a checked production build for deployment.
$ErrorActionPreference = 'Stop'
& (Join-Path $PSScriptRoot '../testing/verify.ps1')
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
