#!/usr/bin/env bash
# Update itlalatalhijaz.com on the VPS:  bash /opt/itlalatalhijaz/deploy.sh
# Only touches the "itlalat" containers — other projects on the server are not affected.
set -e
cd /opt/itlalatalhijaz

git pull origin main
docker compose -f docker-compose.prod.yml up -d --build

echo "Rebuilding... follow progress with:  docker logs -f itlalat-app"
