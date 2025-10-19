#!/bin/bash

set -e

if [ -f .env ]; then
    export $(cat .env | grep -v '^#' | xargs)
fi

DB_HOST=${DATABASE_HOST:-localhost}
DB_PORT=${DATABASE_PORT:-5432}
DB_NAME=${DATABASE_NAME:-deskbird}
DB_USER=${DATABASE_USER:-deskbird}
DB_PASSWORD=${DATABASE_PASSWORD}

if [ -z "$DB_PASSWORD" ]; then
    echo "❌ Error: DATABASE_PASSWORD environment variable is required"
    exit 1
fi

echo "🌱 Starting production database seeding..."
echo "📊 Database: $DB_NAME"
echo "🏠 Host: $DB_HOST:$DB_PORT"
echo "👤 User: $DB_USER"

if ! command -v psql &> /dev/null; then
    echo "❌ Error: psql command not found. Please install PostgreSQL client tools."
    exit 1
fi

## replace seed.sql when deploying to production
PGPASSWORD="$DB_PASSWORD" psql -h "$DB_HOST" -p "$DB_PORT" -U "$DB_USER" -d "$DB_NAME" -f database/seed.sql

echo "✅ Production database seeding completed successfully!"
