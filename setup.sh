#!/bin/bash
# AnnoteAI Website Quick Setup Script

echo "🚀 AnnoteAI Website Setup"
echo "========================="
echo ""

# Check Node.js installation
if ! command -v node &> /dev/null
then
    echo "❌ Node.js is not installed. Please install Node.js from https://nodejs.org/"
    exit 1
fi

echo "✓ Node.js version: $(node --version)"
echo "✓ npm version: $(npm --version)"
echo ""

# Install dependencies
echo "📦 Installing dependencies..."
npm install

if [ $? -eq 0 ]; then
    echo "✓ Dependencies installed successfully"
else
    echo "❌ Error installing dependencies"
    exit 1
fi

echo ""
echo "⚙️  Configuration"
echo "================"
echo ""
echo "Before starting the server, please configure email:"
echo "1. Open the .env file"
echo "2. Add your Gmail credentials:"
echo "   - EMAIL_USER: your Gmail address"
echo "   - EMAIL_PASSWORD: your App Password (16 characters from https://myaccount.google.com/apppasswords)"
echo ""
echo "3. Update ADMIN_EMAIL if needed"
echo ""

read -p "Have you configured the .env file? (y/n) " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]
then
    echo ""
    echo "✓ Starting AnnoteAI website..."
    npm start
else
    echo "Please edit .env and run 'npm start' when ready"
fi
