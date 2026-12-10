# Check local Markdown links in tracked project documentation.
$ErrorActionPreference = 'Stop'
$root = (Resolve-Path (Join-Path $PSScriptRoot '../..')).Path
$files = @(Get-Item -LiteralPath (Join-Path $root 'README.md'))
$files += @(Get-ChildItem -LiteralPath (Join-Path $root 'docs') -Recurse -File -Filter '*.md')
$files += @(Get-ChildItem -LiteralPath (Join-Path $root 'specs') -Recurse -File -Filter '*.md')
$broken = @()

foreach ($file in $files) {
    $content = Get-Content -LiteralPath $file.FullName -Raw
    foreach ($match in [regex]::Matches($content, '!?(?:\[[^\]]*\])\(([^)]+)\)')) {
        $target = $match.Groups[1].Value.Trim()
        if ($target -match '^(?:[a-z][a-z0-9+.-]*:|#|//)' ) { continue }
        $relative = ($target -split '[?#]', 2)[0]
        if (-not $relative) { continue }
        $path = [System.IO.Path]::GetFullPath((Join-Path $file.DirectoryName ([uri]::UnescapeDataString($relative))))
        if (-not (Test-Path -LiteralPath $path)) {
            $broken += "${file}: $target"
        }
    }
}

if ($broken.Count -gt 0) {
    $broken | ForEach-Object { Write-Error "Broken Markdown link: $_" }
    exit 1
}

Write-Host "Checked local Markdown links in $($files.Count) files."
