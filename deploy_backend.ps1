# Deployment Script for SoFast POS Backend
# Run this from the root of the project: .\deploy_backend.ps1

$SERVER_IP = "134.199.167.129"
$SERVER_USER = "root"
$REMOTE_PATH = "/root/sofast-backend" # Based on your server's ls output
$ZIP_NAME = "backend_deploy.zip"

Write-Host "--- Starting Backend Deployment ---" -ForegroundColor Cyan

# 1. Zip the backend (excluding node_modules)
Write-Host "1. Zipping backend (excluding node_modules)..." -ForegroundColor Yellow
if (Test-Path $ZIP_NAME) { Remove-Item $ZIP_NAME }
Get-ChildItem -Path "backend" -Exclude "node_modules", "backend_deploy.zip", ".env", "scratch" | Compress-Archive -DestinationPath $ZIP_NAME

# 2. Upload to server
Write-Host "2. Uploading $ZIP_NAME to $SERVER_IP..." -ForegroundColor Yellow
scp $ZIP_NAME ${SERVER_USER}@${SERVER_IP}:${REMOTE_PATH}/

# 3. Connect and update on server
Write-Host "3. Extracting and restarting service on server..." -ForegroundColor Yellow
$SSH_COMMAND = "cd $REMOTE_PATH && unzip -o $ZIP_NAME && npm install --production && pm2 restart sofast-backend || pm2 start server.js --name 'sofast-backend'"
ssh ${SERVER_USER}@${SERVER_IP} $SSH_COMMAND

Write-Host "--- Deployment Complete! ---" -ForegroundColor Green
