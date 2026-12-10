# Run every available check before releasing. No unit test suite is configured yet.
$ErrorActionPreference = 'Stop'
& (Join-Path $PSScriptRoot 'check.ps1')
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
& (Join-Path $PSScriptRoot 'validate-docs.ps1')
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
& (Join-Path $PSScriptRoot '../development/build.ps1')
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
& (Join-Path $PSScriptRoot 'smoke.ps1')
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
