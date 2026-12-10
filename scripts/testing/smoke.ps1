# Check that generated pages and their root-relative file links exist in dist/.
$ErrorActionPreference = 'Stop'
$root = (Resolve-Path (Join-Path $PSScriptRoot '../..')).Path
$dist = Join-Path $root 'dist'
if (-not (Test-Path -LiteralPath (Join-Path $dist 'index.html'))) {
    throw 'No production build found. Run scripts/development/build.ps1 first.'
}

$pages = @(Get-ChildItem -LiteralPath $dist -Recurse -File -Filter '*.html')
$missing = @()
foreach ($page in $pages) {
    $html = Get-Content -LiteralPath $page.FullName -Raw
    foreach ($match in [regex]::Matches($html, '(?i)(?:href|src)="(/[^"#?]*)')) {
        $urlPath = [uri]::UnescapeDataString($match.Groups[1].Value)
        if ($urlPath.StartsWith('//')) { continue }
        $relative = $urlPath.TrimStart('/')
        $candidates = if ($relative) {
            @(
                (Join-Path $dist $relative),
                (Join-Path $dist ($relative + '.html')),
                (Join-Path $dist (Join-Path $relative 'index.html'))
            )
        } else {
            @(Join-Path $dist 'index.html')
        }
        if (-not @($candidates | Where-Object { Test-Path -LiteralPath $_ }).Count) {
            $missing += "$($page.Name): $urlPath"
        }
    }
}

if ($missing.Count -gt 0) {
    $missing | ForEach-Object { Write-Host "Missing built route or asset: $_" }
    exit 1
}

Write-Host "Checked routes and local assets in $($pages.Count) generated pages."
