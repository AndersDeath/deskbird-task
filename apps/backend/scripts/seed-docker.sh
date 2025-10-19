#!/bin/bash

set -e

if [ -f .env ]; then
    export $(cat .env | grep -v '^#' | xargs)
fi

DB_HOST=${DATABASE_HOST:-localhost}
DB_PORT=${DATABASE_PORT:-5432}
DB_NAME=${DATABASE_NAME:-deskbird}
DB_USER=${DATABASE_USER:-deskbird}
DB_PASSWORD=${DATABASE_PASSWORD:-deskbird123}

echo "🌱 Starting database seeding with Docker..."
echo "📊 Database: $DB_NAME"
echo "🏠 Host: $DB_HOST:$DB_PORT"
echo "👤 User: $DB_USER"

if ! command -v docker &> /dev/null; then
    echo "❌ Error: Docker command not found. Please install Docker."
    exit 1
fi

docker run --rm -i \
  -e PGPASSWORD="$DB_PASSWORD" \
  postgres:15-alpine \
  psql -h "$DB_HOST" -p "$DB_PORT" -U "$DB_USER" -d "$DB_NAME" < database/seed.sql

echo "✅ Database seeding completed successfully!"
