#!/bin/bash

# Quick deployment script for Vercel (Node.js)
echo "🚀 Deploying to Vercel (Node.js)..."

# Check if Vercel CLI is installed
if ! command -v vercel &> /dev/null; then
    echo "📦 Installing Vercel CLI..."
    npm install -g vercel
fi

# Deploy to Vercel (will auto-detect vercel.json)
echo "☁️  Deploying to Vercel..."
vercel --prod

echo "✅ Deployment complete!"
echo "🌐 Your site should be live at the URL shown above"
echo ""
echo "To add a custom domain:"
echo "1. Go to Vercel dashboard"
echo "2. Select your project"
echo "3. Go to Settings → Domains"
echo "4. Add your custom domain (e.g., yourname.dev)"
echo "5. Follow the DNS instructions from Vercel"