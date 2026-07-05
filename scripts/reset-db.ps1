# Drop and recreate the database + reapply migrations
$ROOT = Resolve-Path "$PSScriptRoot\.."
$BACKEND = "$ROOT\backend"

Write-Host "Resetting database..." -ForegroundColor Yellow
docker compose -f "$ROOT\docker-compose.yml" stop db
docker compose -f "$ROOT\docker-compose.yml" rm -f db
docker compose -f "$ROOT\docker-compose.yml" up -d db

Write-Host "Waiting for DB to be ready..." -ForegroundColor Yellow
Start-Sleep -Seconds 5

Set-Location -LiteralPath $BACKEND
& ".venv\Scripts\alembic" upgrade head
Write-Host "Database reset complete." -ForegroundColor Green
