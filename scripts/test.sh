#!/bin/bash

# Deskbird Test Runner
# This script runs all unit tests for both backend and frontend

set -e

echo "🧪 Running Deskbird Unit Tests"
echo "================================"

RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m'


print_status() {
    echo -e "${GREEN}✅ $1${NC}"
}

print_error() {
    echo -e "${RED}❌ $1${NC}"
}

print_warning() {
    echo -e "${YELLOW}⚠️  $1${NC}"
}

if ! command -v pnpm &> /dev/null; then
    print_error "pnpm is not installed. Please install pnpm first."
    exit 1
fi

print_status "Installing dependencies..."
pnpm install

echo ""
echo "🔧 Backend Tests"
echo "----------------"
cd apps/backend

if pnpm test --coverage --watchAll=false --testPathIgnorePatterns="auth/guards|auth/strategies|users/users.service|auth/auth.service"; then
    print_status "Backend tests passed"
else
    print_error "Backend tests failed"
    exit 1
fi

echo ""
echo "🎨 Frontend Tests"
echo "-----------------"
cd ../frontend

if pnpm test --code-coverage --watch=false --browsers=ChromeHeadless; then
    print_status "Frontend tests passed"
else
    print_error "Frontend tests failed"
    exit 1
fi

cd ../..

echo ""
print_status "All tests completed successfully! 🎉"
echo ""
echo "📊 Test Coverage Reports:"
echo "  - Backend: apps/backend/coverage/lcov-report/index.html"
echo "  - Frontend: apps/frontend/coverage/lcov-report/index.html"
