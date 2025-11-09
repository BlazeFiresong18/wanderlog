# PowerShell script to push WanderLog to GitHub
# Make sure you've created the repository on GitHub first!

Write-Host "🚀 Pushing WanderLog to GitHub..." -ForegroundColor Green

# Check if remote already exists
$remoteExists = git remote | Select-String -Pattern "origin"
if ($remoteExists) {
    Write-Host "⚠️  Remote 'origin' already exists. Removing it..." -ForegroundColor Yellow
    git remote remove origin
}

# Add remote repository
Write-Host "📡 Adding remote repository..." -ForegroundColor Cyan
git remote add origin https://github.com/BlazeFiresong18/wanderlog.git

# Set main branch
Write-Host "🌿 Setting main branch..." -ForegroundColor Cyan
git branch -M main

# Push to GitHub
Write-Host "⬆️  Pushing to GitHub..." -ForegroundColor Cyan
git push -u origin main

if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Successfully pushed to GitHub!" -ForegroundColor Green
    Write-Host "🌐 Repository URL: https://github.com/BlazeFiresong18/wanderlog" -ForegroundColor Cyan
} else {
    Write-Host "❌ Failed to push. Make sure you've created the repository on GitHub first!" -ForegroundColor Red
    Write-Host "💡 Go to: https://github.com/new" -ForegroundColor Yellow
    Write-Host "💡 Repository name: wanderlog" -ForegroundColor Yellow
    Write-Host "💡 DO NOT initialize with README, .gitignore, or license" -ForegroundColor Yellow
}

