#!/bin/bash

# Lexoria Quick Start Script
# This script sets up the development environment

set -e  # Exit on error

echo "🚀 Lexoria Development Setup"
echo "=============================="
echo ""

# Check if pnpm is installed
if ! command -v pnpm &> /dev/null; then
    echo "❌ pnpm is not installed"
    echo "📦 Installing pnpm globally..."
    npm install -g pnpm
else
    echo "✅ pnpm is installed"
fi

# Check if Docker is running
if ! docker info &> /dev/null; then
    echo "❌ Docker is not running"
    echo "Please start Docker Desktop and run this script again"
    exit 1
else
    echo "✅ Docker is running"
fi

echo ""
echo "📦 Installing dependencies..."
pnpm install

echo ""
echo "🐳 Starting PostgreSQL..."
docker-compose up -d postgres

echo ""
echo "⏳ Waiting for PostgreSQL to be ready..."
sleep 5

echo ""
echo "🗄️  Generating Better Auth database schema..."
cd apps/backend
pnpm run generate:auth
cd ../..

echo ""
echo "✅ Setup complete!"
echo ""
echo "📝 Next steps:"
echo "1. Configure OAuth providers in .env file"
echo "2. Start backend: pnpm run dev:backend"
echo "3. Start mobile app: pnpm run dev"
echo ""
echo "📖 See README.md for detailed instructions"
