# Bootstrap a local dev environment for LifeReplay
param(
  [switch]$NoDocker,
  [switch]$NoSeed
)

$ROOT = Resolve-Path "$PSScriptRoot\.."

Write-Host "=== LifeReplay Dev Setup ===" -ForegroundColor Cyan

# 1. Docker infrastructure
if (-not $NoDocker) {
  Write-Host "Starting Docker services..." -ForegroundColor Yellow
  docker compose -f "$ROOT\docker-compose.yml" up -d
  Write-Host "Docker services started (PostgreSQL+TimescaleDB, Redis, MinIO)." -ForegroundColor Green
}

# 2. Backend setup
Write-Host "Setting up backend..." -ForegroundColor Yellow
$BACKEND = "$ROOT\backend"
Set-Location -LiteralPath $BACKEND

if (-not (Test-Path -LiteralPath ".venv")) {
  python -m venv .venv
  Write-Host "Virtual environment created." -ForegroundColor Green
}

& ".venv\Scripts\pip" install -r requirements.txt
Write-Host "Backend dependencies installed." -ForegroundColor Green

# 3. Run migrations
& ".venv\Scripts\alembic" upgrade head
Write-Host "Database migrations applied." -ForegroundColor Green

# 4. Seed data
if (-not $NoSeed) {
  & ".venv\Scripts\python" seeds/generator.py
  Write-Host "Seed data generated." -ForegroundColor Green
}

# 5. Mobile setup
Write-Host "Setting up mobile..." -ForegroundColor Yellow
Set-Location -LiteralPath "$ROOT\mobile"
npm install
Write-Host "Mobile dependencies installed." -ForegroundColor Green

Set-Location -LiteralPath $ROOT

# 6. Done
Write-Host "=== Setup complete ===" -ForegroundColor Cyan
Write-Host "Run: cd lifereplay\backend; .venv\Scripts\uvicorn app.main:app --reload"
Write-Host "Run: cd lifereplay\mobile; npx expo start"
