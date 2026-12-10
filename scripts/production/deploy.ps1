param(
    [string]$CommitMessage,
    [switch]$StageAll,
    [switch]$Yes,
    [int]$TimeoutMinutes = 10
)

# Push main to origin. The GitHub Actions workflow builds and publishes the site.
$ErrorActionPreference = 'Stop'
$root = (Resolve-Path (Join-Path $PSScriptRoot '../..')).Path
Set-Location $root

function Invoke-Git {
    & git @args
    if ($LASTEXITCODE -ne 0) { throw "git $($args -join ' ') failed with exit code $LASTEXITCODE." }
}

if (-not (Test-Path -LiteralPath '.git')) { throw 'Run this script from a Git checkout.' }
if ((& git branch --show-current) -ne 'main') { throw 'Deployment requires the main branch.' }
$remote = (& git remote get-url origin)
if ($LASTEXITCODE -ne 0 -or $remote -notmatch 'github\.com[:/]([^/]+)/([^/]+?)(?:\.git)?$') {
    throw 'origin must point to a GitHub repository.'
}
$owner = $Matches[1]
$repo = $Matches[2]
if ($TimeoutMinutes -lt 1) { throw 'TimeoutMinutes must be at least 1.' }

Invoke-Git fetch origin main
& git merge-base --is-ancestor origin/main HEAD
if ($LASTEXITCODE -ne 0) { throw 'Local main is behind or diverged from origin/main. Integrate remote changes before deploying.' }

& (Join-Path $PSScriptRoot 'build.ps1')
if ($LASTEXITCODE -ne 0) { throw 'Production verification failed.' }

if ($StageAll) { Invoke-Git add -A }
& git diff --quiet
$hasUnstagedChanges = $LASTEXITCODE -ne 0
$untracked = @(& git ls-files --others --exclude-standard)
if ($LASTEXITCODE -ne 0) { throw 'Could not inspect untracked files.' }
if ($hasUnstagedChanges -or $untracked.Count -gt 0) {
    throw 'Unstaged or untracked files remain. Use -StageAll or stage them before deploying.'
}
$staged = @(& git diff --cached --name-only)
if ($LASTEXITCODE -ne 0) { throw 'Could not inspect staged changes.' }
if ($staged.Count -gt 0) {
    if ([string]::IsNullOrWhiteSpace($CommitMessage)) { throw 'Provide -CommitMessage to commit staged changes.' }
    Write-Host 'Files to commit:'
    $staged | ForEach-Object { Write-Host "  $_" }
    if (-not $Yes) {
        $answer = Read-Host 'Commit and push these files to main? Type yes to continue'
        if ($answer -ne 'yes') { throw 'Deployment cancelled.' }
    }
    Invoke-Git commit -m $CommitMessage
}

$localSha = (& git rev-parse HEAD).Trim()
$remoteSha = (& git rev-parse origin/main).Trim()
if ($localSha -eq $remoteSha) { throw 'No new commit to push; no deployment will be triggered.' }

if ($staged.Count -eq 0 -and -not $Yes) {
    $answer = Read-Host "Push existing commit $localSha to main? Type yes to continue"
    if ($answer -ne 'yes') { throw 'Deployment cancelled.' }
}

Invoke-Git push origin HEAD:main
Write-Host "Pushed $localSha. Waiting for GitHub Pages deployment..."

$deadline = (Get-Date).AddMinutes($TimeoutMinutes)
$uri = "https://api.github.com/repos/$owner/$repo/actions/workflows/deploy.yml/runs?head_sha=$localSha&per_page=10"
$headers = @{ Accept = 'application/vnd.github+json'; 'User-Agent' = 'divyansh-live-deploy-script' }
do {
    try {
        $runs = Invoke-RestMethod -Uri $uri -Headers $headers -Method Get
    } catch {
        throw "Push succeeded, but the GitHub Actions status could not be checked: $($_.Exception.Message)"
    }
    $run = @($runs.workflow_runs | Where-Object { $_.head_sha -eq $localSha -and $_.event -eq 'push' } | Select-Object -First 1)
    if ($run.Count -gt 0) {
        if ($run[0].status -eq 'completed') {
            if ($run[0].conclusion -ne 'success') {
                throw "Deployment $($run[0].conclusion): $($run[0].html_url)"
            }
            Write-Host "GitHub Pages deployment succeeded: $($run[0].html_url)"
            Write-Host 'Website: https://divyansh.live'
            exit 0
        }
        Write-Host "Deployment status: $($run[0].status)"
    } else {
        Write-Host 'Waiting for the deployment workflow to start...'
    }
    Start-Sleep -Seconds 10
} while ((Get-Date) -lt $deadline)

throw "Push succeeded, but deployment was not confirmed within $TimeoutMinutes minutes. Check https://github.com/$owner/$repo/actions/workflows/deploy.yml"
