
#!/usr/bin/env bash

# ==========================================
# Production Deployment Script
# Project: supportChatAssistant
# Server User: ubuntu
# ==========================================

# Stop deployment if any command fails
set -Eeuo pipefail

# Project directory
cd /var/www/html/supportChatAssistant

echo ""
echo "======================================"
echo " Starting Production Deployment"
echo "======================================"

# ==========================================
# 1. NODE.JS SETUP
# ==========================================

echo ""
echo "[1/3] Setting up Node.js..."

export NVM_DIR="$HOME/.nvm"
source "$NVM_DIR/nvm.sh"

nvm use 24

# ==========================================
# 2. FRONTEND DEPENDENCIES
# ==========================================

# echo ""
# echo "[2/3] Installing frontend dependencies..."

# npm ci

# ==========================================
# 3. BUILD FRONTEND
# ==========================================

echo ""
echo "[3/3] Building frontend..."

npm run build

# Reload PHP-FPM so opcache picks up the new PHP code. Without this,
# production can keep serving the OLD backend (stale opcache) while the
# freshly built frontend is already live — new UI, old API payload.
for svc in php8.4-fpm php8.3-fpm; do
    if systemctl is-active --quiet "$svc" 2>/dev/null; then
        echo "Reloading $svc..."
        sudo -n systemctl reload "$svc" || echo "WARNING: could not reload $svc (sudo?) — PHP opcache may serve stale code until FPM is reloaded manually."
        break
    fi
done


# ==========================================
# DEPLOYMENT COMPLETED
# ==========================================

echo ""
echo "======================================"
echo " Deployment Completed Successfully!"
echo "======================================"

# pm2 status
