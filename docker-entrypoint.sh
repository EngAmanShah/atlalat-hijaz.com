#!/bin/sh
set -e

echo "▶ Running database migrations..."
npm run migrate

echo "▶ Building the site..."
npm run build

echo "▶ Starting on port 3000"
exec npm start -- -H 0.0.0.0 -p 3000
