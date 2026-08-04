$ErrorActionPreference = "Stop"

$GIT_PATH = "C:\Program Files\Git\cmd\git.exe"
$PROJECT_DIR = $PWD.Path

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "PowerCore Direct Vercel Deployment" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

Write-Host "[1/4] Building project..." -ForegroundColor Yellow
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
Write-Host "[2/4] Checking Vercel CLI..." -ForegroundColor Yellow
$VERCEL_CMD = Get-Command vercel -ErrorAction SilentlyContinue
if (-not $VERCEL_CMD) {
    Write-Host "Installing Vercel CLI..." -ForegroundColor Yellow
    npm install -g vercel 2>&1
    $VERCEL_CMD = Get-Command vercel -ErrorAction SilentlyContinue
    if (-not $VERCEL_CMD) {
        Write-Host "ERROR: Failed to install Vercel CLI" -ForegroundColor Red
        exit 1
    }
}
Write-Host "✓ Vercel CLI ready" -ForegroundColor Green

Write-Host ""
Write-Host "[3/4] Checking Vercel login..." -ForegroundColor Yellow
$LOGIN_CHECK = vercel whoami 2>&1
if ($LASTEXITCODE -ne 0) {
    Write-Host "NOT LOGGED IN - Opening browser for login..." -ForegroundColor Yellow
    vercel login 2>&1
    Start-Sleep -Seconds 5
}
Write-Host "✓ Vercel authenticated" -ForegroundColor Green

Write-Host ""
Write-Host "[4/4] Deploying to production..." -ForegroundColor Yellow
try {
    vercel --prod --confirm --force 2>&1
    Write-Host ""
    Write-Host "✓ DEPLOYMENT COMPLETE!" -ForegroundColor Green
    Write-Host "========================================" -ForegroundColor Cyan
} catch {
    Write-Host "ERROR: Deployment failed: $_" -ForegroundColor Red
    Write-Host ""
    Write-Host "If you see 'No project found', run: vercel init" -ForegroundColor Yellow
    exit 1
}
