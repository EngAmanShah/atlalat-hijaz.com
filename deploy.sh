#!/usr/bin/env bash
# Update itlalatalhijaz.com on the VPS:  bash /var/www/itlalatalhijaz/deploy.sh
set -e
cd /var/www/itlalatalhijaz

git pull origin main
npm ci
npm run migrate          # apply new database migrations (safe if none)
npm run build
pm2 restart itlalatalhijaz
pm2 save

echo "Deployed: https://itlalatalhijaz.com"
