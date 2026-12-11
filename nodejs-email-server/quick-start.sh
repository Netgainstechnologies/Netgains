#!/bin/bash

# NetGains Email Service - Quick Start Script
# This script helps you set up and run the email service quickly

set -e  # Exit on error

echo ""
echo "╔═══════════════════════════════════════════════════════════════╗"
echo "║                                                               ║"
echo "║         NetGains Email Service - Quick Start Setup           ║"
echo "║                                                               ║"
echo "╚═══════════════════════════════════════════════════════════════╝"
echo ""

# Check if Node.js is installed
echo "🔍 Checking prerequisites..."
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed!"
    echo "   Please install Node.js 16+ from https://nodejs.org/"
    exit 1
fi

NODE_VERSION=$(node -v)
echo "✅ Node.js detected: $NODE_VERSION"

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed!"
    exit 1
fi

NPM_VERSION=$(npm -v)
echo "✅ npm detected: $NPM_VERSION"

# Install dependencies
echo ""
echo "📦 Installing dependencies..."
npm install

if [ $? -eq 0 ]; then
    echo "✅ Dependencies installed successfully"
else
    echo "❌ Failed to install dependencies"
    exit 1
fi

# Check if .env file exists
echo ""
echo "🔧 Checking environment configuration..."
if [ ! -f .env ]; then
    echo "⚠️  .env file not found!"
    echo "   Creating .env from example..."
    cp .env.example .env
    echo ""
    echo "┌─────────────────────────────────────────────────────────────┐"
    echo "│ ⚠️  ACTION REQUIRED                                          │"
    echo "│                                                             │"
    echo "│ Please edit the .env file with your actual credentials:    │"
    echo "│                                                             │"
    echo "│ 1. SUPABASE_URL - Your Supabase project URL                │"
    echo "│ 2. SUPABASE_SERVICE_ROLE_KEY - Service role key            │"
    echo "│ 3. SMTP_HOST - SMTP server (secure.netgains.in)            │"
    echo "│ 4. SMTP_PORT - SMTP port (587)                             │"
    echo "│ 5. SMTP_USER - SMTP username                               │"
    echo "│ 6. SMTP_PASS - SMTP password                               │"
    echo "│                                                             │"
    echo "│ After editing .env, run this script again.                 │"
    echo "└─────────────────────────────────────────────────────────────┘"
    echo ""
    
    # Ask if user wants to edit now
    read -p "Do you want to edit .env now? (y/n) " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        ${EDITOR:-nano} .env
    else
        echo "Please edit .env manually and run: npm start"
        exit 0
    fi
fi

echo "✅ .env file exists"

# Test connections
echo ""
echo "🧪 Testing connections..."
echo "   This will verify Supabase and SMTP connectivity..."
echo ""

if npm test; then
    echo ""
    echo "╔═══════════════════════════════════════════════════════════════╗"
    echo "║                                                               ║"
    echo "║              ✅ ALL TESTS PASSED!                             ║"
    echo "║                                                               ║"
    echo "║         Your email service is ready to run!                  ║"
    echo "║                                                               ║"
    echo "╚═══════════════════════════════════════════════════════════════╝"
    echo ""
    echo "🚀 Starting the email service..."
    echo ""
    
    # Ask if user wants to start the service
    read -p "Start the email service now? (y/n) " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        echo ""
        echo "Starting server..."
        echo "Press Ctrl+C to stop the service"
        echo ""
        npm start
    else
        echo ""
        echo "To start the service later, run:"
        echo "  npm start           # Production mode"
        echo "  npm run dev         # Development mode"
        echo ""
        echo "For production deployment with PM2:"
        echo "  npm install -g pm2"
        echo "  pm2 start server.js --name netgains-email-service"
        echo "  pm2 startup"
        echo "  pm2 save"
        echo ""
    fi
else
    echo ""
    echo "╔═══════════════════════════════════════════════════════════════╗"
    echo "║                                                               ║"
    echo "║              ❌ CONNECTION TESTS FAILED                       ║"
    echo "║                                                               ║"
    echo "║         Please check the errors above and:                   ║"
    echo "║                                                               ║"
    echo "║   1. Verify your .env file has correct credentials           ║"
    echo "║   2. Check SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY        ║"
    echo "║   3. Verify SMTP credentials (host, port, user, pass)        ║"
    echo "║   4. Ensure network/firewall allows connections              ║"
    echo "║                                                               ║"
    echo "║         After fixing, run this script again.                 ║"
    echo "║                                                               ║"
    echo "╚═══════════════════════════════════════════════════════════════╝"
    echo ""
    exit 1
fi
