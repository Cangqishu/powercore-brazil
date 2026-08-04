$ErrorActionPreference = "Stop"

$GIT_PATH = "C:\Program Files\Git\cmd\git.exe"
$PROJECT_DIR = $PWD.Path

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "PowerCore Website Deployment Script" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

Write-Host "[1/3] Building project..." -ForegroundColor Yellow
try {
    npm run build 2>&1
    if (-not (Test-Path "$PROJECT_DIR\dist")) {
        Write-Host "ERROR: Build failed" -ForegroundColor Red
        exit 1
    }
    Write-Host "✓ Build successful" -ForegroundColor Green
} catch {
    Write-Host "ERROR: Build failed: $_" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "[2/3] Git operations..." -ForegroundColor Yellow

Write-Host "Checking git status..." -ForegroundColor Yellow
& $GIT_PATH status

Write-Host "Adding files..." -ForegroundColor Yellow
& $GIT_PATH add .

$COMMIT_MSG = "Deploy: $(Get-Date -Format 'yyyy-MM-dd HH:mm:ss')"
Write-Host "Committing: $COMMIT_MSG" -ForegroundColor Yellow
& $GIT_PATH commit -m $COMMIT_MSG

Write-Host "Pushing to GitHub..." -ForegroundColor Yellow
& $GIT_PATH push origin main
if ($LASTEXITCODE -ne 0) {
    Write-Host "ERROR: Push failed" -ForegroundColor Red
    exit 1
}
Write-Host "✓ Code pushed to GitHub" -ForegroundColor Green

Write-Host ""
Write-Host "[3/3] Vercel auto-deploy..." -ForegroundColor Yellow
Write-Host "Vercel will automatically detect the push and deploy" -ForegroundColor White
Write-Host "Check deployment status at: https://vercel.com/dashboard" -ForegroundColor White
Write-Host ""
Write-Host "✓ Deployment initiated" -ForegroundColor Green

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "DEPLOYMENT SCRIPT COMPLETE" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
